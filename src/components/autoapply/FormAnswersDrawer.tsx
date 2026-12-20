"use client";

import React from "react";
import { X, Check } from "lucide-react";
import { AutoApplyPersona } from "./types";
import { WaterButton } from "../ui/WaterButton";

interface FormAnswersDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  persona: AutoApplyPersona;
  onUpdatePersona: (updates: Partial<AutoApplyPersona>) => void;
  onSaveAndContinue?: () => void;
  startOnSave?: boolean;
}

export default function FormAnswersDrawer({
  isOpen,
  onClose,
  persona,
  onUpdatePersona,
  onSaveAndContinue,
  startOnSave = false,
}: FormAnswersDrawerProps) {
  if (!isOpen) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdatePersona({ screeningCompleted: true });
    try {
      localStorage.setItem("jobmerge_screening_completed", "true");
    } catch (_) {}
    onClose();
    if (startOnSave) {
      onSaveAndContinue?.();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex justify-end"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl h-full bg-[#EBEAE6] border-l border-black/15 flex flex-col overflow-hidden"
      >
        {/* Header */}
        <div className="px-6 py-5 bg-white border-b border-black/10 flex items-center justify-between gap-4 shrink-0">
          <div>
            <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#FF5400]">
              Autofill Profile
            </span>
            <h2
              className="text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-black leading-none mt-1"
              style={{ fontFamily: '"Barlow Condensed", Inter, sans-serif' }}
            >
              APPLICATION FORM ANSWERS
            </h2>
          </div>
          <WaterButton
            type="button"
            onClick={onClose}
            aria-label="Close form answers"
            className="w-9 h-9 rounded-full bg-[#EBEAE6] hover:bg-black text-black hover:text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </WaterButton>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSave} className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Contact & Links */}
          <div className="bg-white rounded-2xl border border-black/10 p-5 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[#5c5652]">
              01 — Contact &amp; Links
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <label className="space-y-1.5 block">
                <span className="text-xs font-bold text-black">First Name</span>
                <input
                  type="text"
                  required
                  value={persona.firstName}
                  onChange={(e) => onUpdatePersona({ firstName: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl border border-black/15 text-xs font-medium text-black focus:outline-none focus:border-[#FF5400]"
                />
              </label>
              <label className="space-y-1.5 block">
                <span className="text-xs font-bold text-black">Last Name</span>
                <input
                  type="text"
                  value={persona.lastName}
                  onChange={(e) => onUpdatePersona({ lastName: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl border border-black/15 text-xs font-medium text-black focus:outline-none focus:border-[#FF5400]"
                />
              </label>
              <label className="space-y-1.5 block">
                <span className="text-xs font-bold text-black">Phone Number</span>
                <input
                  type="tel"
                  required
                  value={persona.phoneNumber}
                  onChange={(e) => onUpdatePersona({ phoneNumber: e.target.value })}
                  placeholder="+91 98765 43210"
                  className="w-full px-3.5 py-2 rounded-xl border border-black/15 text-xs font-medium text-black focus:outline-none focus:border-[#FF5400]"
                />
              </label>
              <label className="space-y-1.5 block">
                <span className="text-xs font-bold text-black">Current City</span>
                <input
                  type="text"
                  required
                  value={persona.currentCity}
                  onChange={(e) => onUpdatePersona({ currentCity: e.target.value })}
                  placeholder="Bengaluru"
                  className="w-full px-3.5 py-2 rounded-xl border border-black/15 text-xs font-medium text-black focus:outline-none focus:border-[#FF5400]"
                />
              </label>
              <label className="space-y-1.5 block sm:col-span-2">
                <span className="text-xs font-bold text-black">LinkedIn Profile URL</span>
                <input
                  type="url"
                  value={persona.linkedinUrl}
                  onChange={(e) => onUpdatePersona({ linkedinUrl: e.target.value })}
                  placeholder="https://linkedin.com/in/your-handle"
                  className="w-full px-3.5 py-2 rounded-xl border border-black/15 text-xs font-medium text-black focus:outline-none focus:border-[#FF5400]"
                />
              </label>
              <label className="space-y-1.5 block sm:col-span-2">
                <span className="text-xs font-bold text-black">Portfolio / GitHub URL</span>
                <input
                  type="url"
                  value={persona.websiteUrl}
                  onChange={(e) => onUpdatePersona({ websiteUrl: e.target.value })}
                  placeholder="https://github.com/your-handle"
                  className="w-full px-3.5 py-2 rounded-xl border border-black/15 text-xs font-medium text-black focus:outline-none focus:border-[#FF5400]"
                />
              </label>
            </div>
          </div>

          {/* Experience & Compensation */}
          <div className="bg-white rounded-2xl border border-black/10 p-5 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[#5c5652]">
              02 — Experience &amp; Compensation
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <label className="space-y-1.5 block">
                <span className="text-xs font-bold text-black">Candidate Level</span>
                <select
                  value={persona.candidateType}
                  onChange={(e) =>
                    onUpdatePersona({
                      candidateType: e.target.value as AutoApplyPersona["candidateType"],
                    })
                  }
                  className="w-full px-3.5 py-2 rounded-xl border border-black/15 text-xs font-medium text-black bg-white focus:outline-none focus:border-[#FF5400]"
                >
                  <option value="student_intern">Student / Intern</option>
                  <option value="fresher">Fresher / Graduate</option>
                  <option value="experienced">Experienced Professional</option>
                </select>
              </label>
              <label className="space-y-1.5 block">
                <span className="text-xs font-bold text-black">Years of Experience</span>
                <input
                  type="text"
                  value={persona.experienceYears}
                  onChange={(e) => onUpdatePersona({ experienceYears: e.target.value })}
                  placeholder="e.g. 2"
                  className="w-full px-3.5 py-2 rounded-xl border border-black/15 text-xs font-medium text-black focus:outline-none focus:border-[#FF5400]"
                />
              </label>
              <label className="space-y-1.5 block">
                <span className="text-xs font-bold text-black">Notice Period (Days)</span>
                <input
                  type="text"
                  value={persona.noticePeriod}
                  onChange={(e) => onUpdatePersona({ noticePeriod: e.target.value })}
                  placeholder="Immediate or 30"
                  className="w-full px-3.5 py-2 rounded-xl border border-black/15 text-xs font-medium text-black focus:outline-none focus:border-[#FF5400]"
                />
              </label>
              <label className="space-y-1.5 block">
                <span className="text-xs font-bold text-black">Expected Salary</span>
                <input
                  type="text"
                  value={persona.desiredSalary}
                  onChange={(e) => onUpdatePersona({ desiredSalary: e.target.value })}
                  placeholder="e.g. 12 LPA"
                  className="w-full px-3.5 py-2 rounded-xl border border-black/15 text-xs font-medium text-black focus:outline-none focus:border-[#FF5400]"
                />
              </label>
            </div>
          </div>

          {/* Screening Questions */}
          <div className="bg-white rounded-2xl border border-black/10 p-5 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[#5c5652]">
              03 — Screening Questions
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              <label className="space-y-1.5 block">
                <span className="text-xs font-bold text-black">Legally Authorized?</span>
                <select
                  value={persona.legallyAuthorized}
                  onChange={(e) => onUpdatePersona({ legallyAuthorized: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-black/15 text-xs font-medium text-black bg-white focus:outline-none focus:border-[#FF5400]"
                >
                  <option value="Yes">Yes</option>
                  <option value="No">No</option>
                </select>
              </label>
              <label className="space-y-1.5 block">
                <span className="text-xs font-bold text-black">Need Visa Sponsorship?</span>
                <select
                  value={persona.requireVisa}
                  onChange={(e) => onUpdatePersona({ requireVisa: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-black/15 text-xs font-medium text-black bg-white focus:outline-none focus:border-[#FF5400]"
                >
                  <option value="No">No</option>
                  <option value="Yes">Yes</option>
                </select>
              </label>
              <label className="space-y-1.5 block">
                <span className="text-xs font-bold text-black">Willing to Relocate?</span>
                <select
                  value={persona.willingToRelocate}
                  onChange={(e) => onUpdatePersona({ willingToRelocate: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-black/15 text-xs font-medium text-black bg-white focus:outline-none focus:border-[#FF5400]"
                >
                  <option value="Yes">Yes</option>
                  <option value="No">No</option>
                </select>
              </label>
            </div>
          </div>

          {/* Sticky Footer Actions */}
          <div className="pt-2 flex items-center justify-end gap-3">
            <WaterButton
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-full bg-white border border-black/15 text-xs font-bold text-black hover:bg-[#EBEAE6] cursor-pointer"
            >
              Cancel
            </WaterButton>
            <WaterButton
              type="submit"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-black hover:bg-[#FF5400] text-white text-xs font-bold transition-colors cursor-pointer"
            >
              <Check className="w-3.5 h-3.5" />
              <span>{startOnSave ? "Save & Start Auto-Apply" : "Save Form Answers"}</span>
            </WaterButton>
          </div>
        </form>
      </div>
    </div>
  );
}
