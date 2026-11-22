export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.18"
  }
  public: {
    Tables: {
      admin_audit_logs: {
        Row: {
          action: string
          admin_email: string
          created_at: string
          id: string
          new_state: Json | null
          previous_state: Json | null
          reason: string | null
          target_user_email: string
        }
        Insert: {
          action: string
          admin_email: string
          created_at?: string
          id?: string
          new_state?: Json | null
          previous_state?: Json | null
          reason?: string | null
          target_user_email: string
        }
        Update: {
          action?: string
          admin_email?: string
          created_at?: string
          id?: string
          new_state?: Json | null
          previous_state?: Json | null
          reason?: string | null
          target_user_email?: string
        }
        Relationships: []
      }
      admin_notes: {
        Row: {
          admin_email: string
          category: string
          created_at: string
          id: string
          note: string
          target_user_email: string
        }
        Insert: {
          admin_email: string
          category?: string
          created_at?: string
          id?: string
          note: string
          target_user_email: string
        }
        Update: {
          admin_email?: string
          category?: string
          created_at?: string
          id?: string
          note?: string
          target_user_email?: string
        }
        Relationships: [
          {
            foreignKeyName: "admin_notes_target_user_email_fkey"
            columns: ["target_user_email"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["email"]
          },
        ]
      }
      applications: {
        Row: {
          applied_date: string
          company: string
          created_at: string | null
          id: string
          job_id: string
          job_title: string
          logo_url: string | null
          notes: string | null
          platform: string | null
          status: string
          user_email: string | null
        }
        Insert: {
          applied_date: string
          company: string
          created_at?: string | null
          id: string
          job_id: string
          job_title: string
          logo_url?: string | null
          notes?: string | null
          platform?: string | null
          status?: string
          user_email?: string | null
        }
        Update: {
          applied_date?: string
          company?: string
          created_at?: string | null
          id?: string
          job_id?: string
          job_title?: string
          logo_url?: string | null
          notes?: string | null
          platform?: string | null
          status?: string
          user_email?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "applications_user_email_fkey"
            columns: ["user_email"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["email"]
          },
        ]
      }
      ats_scans: {
        Row: {
          category_breakdown: Json
          created_at: string
          id: string
          matched_skills: Json
          missing_skills: Json
          overall_score: number
          quality_score: number | null
          recommendations: string[] | null
          resume_id: string | null
          target_company: string | null
          target_role: string | null
          user_email: string
        }
        Insert: {
          category_breakdown?: Json
          created_at?: string
          id?: string
          matched_skills?: Json
          missing_skills?: Json
          overall_score: number
          quality_score?: number | null
          recommendations?: string[] | null
          resume_id?: string | null
          target_company?: string | null
          target_role?: string | null
          user_email: string
        }
        Update: {
          category_breakdown?: Json
          created_at?: string
          id?: string
          matched_skills?: Json
          missing_skills?: Json
          overall_score?: number
          quality_score?: number | null
          recommendations?: string[] | null
          resume_id?: string | null
          target_company?: string | null
          target_role?: string | null
          user_email?: string
        }
        Relationships: [
          {
            foreignKeyName: "ats_scans_resume_id_fkey"
            columns: ["resume_id"]
            isOneToOne: false
            referencedRelation: "resumes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ats_scans_user_email_fkey"
            columns: ["user_email"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["email"]
          },
        ]
      }
      autoapply_early_access: {
        Row: {
          created_at: string
          email: string
          id: string
          name: string
          purpose: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          status: string
          target_role: string | null
        }
        Insert: {
          created_at?: string
          email: string
          id: string
          name: string
          purpose?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          target_role?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          name?: string
          purpose?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          target_role?: string | null
        }
        Relationships: []
      }
      custom_job_descriptions: {
        Row: {
          categorized_keywords: Json | null
          company: string | null
          created_at: string
          id: string
          raw_text: string
          title: string
          user_email: string
        }
        Insert: {
          categorized_keywords?: Json | null
          company?: string | null
          created_at?: string
          id: string
          raw_text: string
          title: string
          user_email: string
        }
        Update: {
          categorized_keywords?: Json | null
          company?: string | null
          created_at?: string
          id?: string
          raw_text?: string
          title?: string
          user_email?: string
        }
        Relationships: [
          {
            foreignKeyName: "custom_job_descriptions_user_email_fkey"
            columns: ["user_email"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["email"]
          },
        ]
      }
      job_posts: {
        Row: {
          benefits: string[] | null
          category: string | null
          company: string
          company_about: string | null
          created_at: string | null
          description: string | null
          experience_required: string | null
          id: string
          job_type: string | null
          location: string | null
          logo_url: string | null
          original_url: string
          platform: Database["public"]["Enums"]["platform_source"] | null
          pos_type: Database["public"]["Enums"]["position_type"] | null
          posted_time: string | null
          requirements: string[] | null
          salary_range: string | null
          status: Database["public"]["Enums"]["job_status"] | null
          tags: string[] | null
          title: string
          work_type: string | null
        }
        Insert: {
          benefits?: string[] | null
          category?: string | null
          company: string
          company_about?: string | null
          created_at?: string | null
          description?: string | null
          experience_required?: string | null
          id: string
          job_type?: string | null
          location?: string | null
          logo_url?: string | null
          original_url: string
          platform?: Database["public"]["Enums"]["platform_source"] | null
          pos_type?: Database["public"]["Enums"]["position_type"] | null
          posted_time?: string | null
          requirements?: string[] | null
          salary_range?: string | null
          status?: Database["public"]["Enums"]["job_status"] | null
          tags?: string[] | null
          title: string
          work_type?: string | null
        }
        Update: {
          benefits?: string[] | null
          category?: string | null
          company?: string
          company_about?: string | null
          created_at?: string | null
          description?: string | null
          experience_required?: string | null
          id?: string
          job_type?: string | null
          location?: string | null
          logo_url?: string | null
          original_url?: string
          platform?: Database["public"]["Enums"]["platform_source"] | null
          pos_type?: Database["public"]["Enums"]["position_type"] | null
          posted_time?: string | null
          requirements?: string[] | null
          salary_range?: string | null
          status?: Database["public"]["Enums"]["job_status"] | null
          tags?: string[] | null
          title?: string
          work_type?: string | null
        }
        Relationships: []
      }
      portfolio_templates: {
        Row: {
          accent_color: string
          author: string
          category: string
          code: string | null
          created_at: string
          description: string
          id: string
          is_new: boolean
          is_premium: boolean
          name: string
          preview_url: string | null
          prompt: string
          rating: string
          reviews_count: number
          role: string
          role_category: string
          slug: string
          tags: Json
          thumbnail: string
          updated_at: string
          video_preview: string | null
        }
        Insert: {
          accent_color?: string
          author?: string
          category?: string
          code?: string | null
          created_at?: string
          description?: string
          id: string
          is_new?: boolean
          is_premium?: boolean
          name: string
          preview_url?: string | null
          prompt: string
          rating?: string
          reviews_count?: number
          role: string
          role_category?: string
          slug: string
          tags?: Json
          thumbnail: string
          updated_at?: string
          video_preview?: string | null
        }
        Update: {
          accent_color?: string
          author?: string
          category?: string
          code?: string | null
          created_at?: string
          description?: string
          id?: string
          is_new?: boolean
          is_premium?: boolean
          name?: string
          preview_url?: string | null
          prompt?: string
          rating?: string
          reviews_count?: number
          role?: string
          role_category?: string
          slug?: string
          tags?: Json
          thumbnail?: string
          updated_at?: string
          video_preview?: string | null
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          desired_salary: string | null
          email: string
          experience_years: number | null
          is_admin: boolean
          last_login_at: string | null
          name: string
          plan: string
          profile_completeness: number | null
          quota_overrides: Json | null
          resume_text: string | null
          role: string | null
          skills: string[] | null
          status: string
          status_reason: string | null
          updated_at: string | null
          updated_by: string | null
        }
        Insert: {
          avatar_url?: string | null
          desired_salary?: string | null
          email: string
          experience_years?: number | null
          is_admin?: boolean
          last_login_at?: string | null
          name: string
          plan?: string
          profile_completeness?: number | null
          quota_overrides?: Json | null
          resume_text?: string | null
          role?: string | null
          skills?: string[] | null
          status?: string
          status_reason?: string | null
          updated_at?: string | null
          updated_by?: string | null
        }
        Update: {
          avatar_url?: string | null
          desired_salary?: string | null
          email?: string
          experience_years?: number | null
          is_admin?: boolean
          last_login_at?: string | null
          name?: string
          plan?: string
          profile_completeness?: number | null
          quota_overrides?: Json | null
          resume_text?: string | null
          role?: string | null
          skills?: string[] | null
          status?: string
          status_reason?: string | null
          updated_at?: string | null
          updated_by?: string | null
        }
        Relationships: []
      }
      resume_versions: {
        Row: {
          change_summary: string | null
          created_at: string
          id: string
          resume_id: string
          snapshot_content: Json
          version_number: number
        }
        Insert: {
          change_summary?: string | null
          created_at?: string
          id?: string
          resume_id: string
          snapshot_content: Json
          version_number: number
        }
        Update: {
          change_summary?: string | null
          created_at?: string
          id?: string
          resume_id?: string
          snapshot_content?: Json
          version_number?: number
        }
        Relationships: [
          {
            foreignKeyName: "resume_versions_resume_id_fkey"
            columns: ["resume_id"]
            isOneToOne: false
            referencedRelation: "resumes"
            referencedColumns: ["id"]
          },
        ]
      }
      resumes: {
        Row: {
          content: Json
          created_at: string
          file_hash: string | null
          file_name: string | null
          id: string
          is_master: boolean | null
          is_primary: boolean | null
          master_resume_id: string | null
          parser_version: string | null
          tailored_at: string | null
          target_company: string | null
          target_job_id: string | null
          target_job_title: string | null
          template_id: string
          title: string
          updated_at: string
          user_email: string | null
          version: number
        }
        Insert: {
          content?: Json
          created_at?: string
          file_hash?: string | null
          file_name?: string | null
          id?: string
          is_master?: boolean | null
          is_primary?: boolean | null
          master_resume_id?: string | null
          parser_version?: string | null
          tailored_at?: string | null
          target_company?: string | null
          target_job_id?: string | null
          target_job_title?: string | null
          template_id?: string
          title?: string
          updated_at?: string
          user_email?: string | null
          version?: number
        }
        Update: {
          content?: Json
          created_at?: string
          file_hash?: string | null
          file_name?: string | null
          id?: string
          is_master?: boolean | null
          is_primary?: boolean | null
          master_resume_id?: string | null
          parser_version?: string | null
          tailored_at?: string | null
          target_company?: string | null
          target_job_id?: string | null
          target_job_title?: string | null
          template_id?: string
          title?: string
          updated_at?: string
          user_email?: string | null
          version?: number
        }
        Relationships: [
          {
            foreignKeyName: "resumes_master_resume_id_fkey"
            columns: ["master_resume_id"]
            isOneToOne: false
            referencedRelation: "resumes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "resumes_user_email_fkey"
            columns: ["user_email"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["email"]
          },
        ]
      }
      saved_jobs: {
        Row: {
          created_at: string | null
          job_id: string
          user_email: string
        }
        Insert: {
          created_at?: string | null
          job_id: string
          user_email: string
        }
        Update: {
          created_at?: string | null
          job_id?: string
          user_email?: string
        }
        Relationships: [
          {
            foreignKeyName: "saved_jobs_user_email_fkey"
            columns: ["user_email"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["email"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      job_status: "active" | "expired"
      platform_source:
        | "linkedin"
        | "indeed"
        | "internshala"
        | "unstop"
        | "google"
        | "glassdoor"
        | "greenhouse"
        | "lever"
        | "ziprecruiter"
      position_type: "full-time" | "internship"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      job_status: ["active", "expired"],
      platform_source: [
        "linkedin",
        "indeed",
        "internshala",
        "unstop",
        "google",
        "glassdoor",
        "greenhouse",
        "lever",
        "ziprecruiter",
      ],
      position_type: ["full-time", "internship"],
    },
  },
} as const
