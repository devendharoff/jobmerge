import { supabase } from "../src/supabaseClient";
import { runDeterministicExtractionEngine } from "./deterministicExtractor/engine";
import { CanonicalResume } from "./deterministicExtractor/types";

// In-memory resume store fallback with bounded LRU eviction to prevent Out-Of-Memory (OOM) under 1,000+ concurrent users
const MAX_IN_MEMORY_RESUMES = 150;
const inMemoryResumes = new Map<string, { resume: CanonicalResume; buffer: Buffer; fileName: string; timestamp: number; userId?: string }>();

function enforceStoreLimit() {
  while (inMemoryResumes.size >= MAX_IN_MEMORY_RESUMES) {
    const oldestKey = inMemoryResumes.keys().next().value;
    if (oldestKey) {
      inMemoryResumes.delete(oldestKey);
    } else {
      break;
    }
  }
}

export async function saveDeterministicResume(
  resume: CanonicalResume,
  buffer: Buffer,
  userId?: string
): Promise<void> {
  // 1. Enforce memory bound before setting to prevent memory leaks
  enforceStoreLimit();
  inMemoryResumes.set(resume.resume_id, {
    resume,
    buffer,
    fileName: resume.metadata.file_name,
    timestamp: Date.now(),
    userId
  });

  // 2. Persist to Supabase DB if client is connected
  try {
    const { data, error } = await supabase
      .from("resumes")
      .upsert({
        user_email: userId && userId.includes('@') ? userId : null,
        title: resume.metadata.file_name || 'Uploaded Resume',
        template_id: 'modern',
        content: resume,
        file_name: resume.metadata.file_name,
        file_hash: resume.metadata.file_hash,
        parser_version: resume.metadata.parser_version,
        created_at: resume.metadata.extracted_at || new Date().toISOString(),
        updated_at: new Date().toISOString()
      });

    if (error) {
      console.warn("[DeterministicDB] Supabase upsert notice (using in-memory store):", error.message);
    } else {
      console.log(`[DeterministicDB] Successfully stored resume ${resume.resume_id} in Supabase DB.`);
    }
  } catch (err: any) {
    console.warn("[DeterministicDB] Supabase DB write skipped (fallback active):", err.message);
  }
}

export async function getDeterministicResumeOwner(resumeId: string): Promise<string | null> {
  const memoryRecord = inMemoryResumes.get(resumeId);
  if (memoryRecord?.userId) {
    return memoryRecord.userId;
  }
  try {
    const { data } = await supabase
      .from("resumes")
      .select("user_email")
      .eq("id", resumeId)
      .single();
    if (data?.user_email) return data.user_email;
  } catch (_) {}
  return null;
}

export async function getDeterministicResumeById(resumeId: string): Promise<CanonicalResume | null> {
  // Check in-memory store first
  const memoryRecord = inMemoryResumes.get(resumeId);
  if (memoryRecord) {
    return memoryRecord.resume;
  }

  // Check Supabase DB
  try {
    const { data, error } = await supabase
      .from("resumes")
      .select("content")
      .eq("id", resumeId)
      .single();

    if (data && data.content) {
      return data.content as CanonicalResume;
    }
  } catch (err: any) {
    console.warn("[DeterministicDB] Supabase DB lookup warning:", err.message);
  }

  return null;
}

export async function getDeterministicResumeRaw(resumeId: string): Promise<{
  full_text: string;
  pages: any[];
  sections: any[];
} | null> {
  const resume = await getDeterministicResumeById(resumeId);
  if (resume) {
    return resume.raw;
  }
  return null;
}

export async function reprocessDeterministicResume(resumeId: string): Promise<CanonicalResume | null> {
  const memoryRecord = inMemoryResumes.get(resumeId);
  if (!memoryRecord) {
    return null;
  }

  const freshResume = await runDeterministicExtractionEngine(
    memoryRecord.buffer,
    memoryRecord.fileName
  );

  // Update stores
  inMemoryResumes.set(resumeId, {
    resume: freshResume,
    buffer: memoryRecord.buffer,
    fileName: memoryRecord.fileName,
    timestamp: Date.now()
  });

  return freshResume;
}

export function updateDeterministicResume(
  resumeId: string,
  updatedResume: CanonicalResume
): boolean {
  const memoryRecord = inMemoryResumes.get(resumeId);
  if (memoryRecord) {
    inMemoryResumes.set(resumeId, {
      ...memoryRecord,
      resume: updatedResume
    });
    return true;
  }
  return false;
}
