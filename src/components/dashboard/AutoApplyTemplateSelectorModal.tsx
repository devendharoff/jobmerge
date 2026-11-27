import React, { useState, useEffect } from 'react';
import { 
  X, Check, ShieldCheck, Sparkles, CheckCircle2, ChevronRight, 
  Eye, Sliders, Palette, Type, AlertCircle, FileText
} from 'lucide-react';
import { 
  ATS_CORE_SIX_TEMPLATES, 
  AtsCoreTemplateConfig, 
  AutoApplyStylePreference, 
  getStoredAutoApplyPreference, 
  saveStoredAutoApplyPreference 
} from '../../data/atsCoreTemplates';
import GoResumeTemplateRenderer, { ResumeData } from '../goresume/GoResumeTemplateRenderer';
import { WaterButton } from '../ui/WaterButton';

interface AutoApplyTemplateSelectorModalProps {
  isOpen: boolean;
  onClose: () => void;
  candidateResumeData?: ResumeData;
  onSavedPreference?: (pref: AutoApplyStylePreference) => void;
}

const ACCENT_COLORS = [
  '#00416A', // Classic Navy
  '#084c41', // Deep Emerald
  '#312e81', // Executive Indigo
  '#4a154b', // Deep Plum
  '#1e293b', // Modern Slate
  '#000000', // Pure Monochrome ATS
];

export default function AutoApplyTemplateSelectorModal({
  isOpen,
  onClose,
  candidateResumeData,
  onSavedPreference
}: AutoApplyTemplateSelectorModalProps) {
  const [currentPref, setCurrentPref] = useState<AutoApplyStylePreference>(getStoredAutoApplyPreference);
  const [selectedTemplateId, setSelectedTemplateId] = useState<string>(currentPref.templateId);
  const [selectedColor, setSelectedColor] = useState<string>(currentPref.color);
  const [selectedFont, setSelectedFont] = useState<AutoApplyStylePreference['fontFamily']>(currentPref.fontFamily);
  const [previewTemplate, setPreviewTemplate] = useState<AtsCoreTemplateConfig | null>(null);
  const [showSavedToast, setShowSavedToast] = useState(false);

  useEffect(() => {
    if (isOpen) {
      const pref = getStoredAutoApplyPreference();
      setCurrentPref(pref);
      setSelectedTemplateId(pref.templateId);
      setSelectedColor(pref.color);
      setSelectedFont(pref.fontFamily);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const activeTemplate = ATS_CORE_SIX_TEMPLATES.find(t => 
    t.id.toLowerCase() === selectedTemplateId?.toLowerCase() || 
    t.name.toLowerCase() === selectedTemplateId?.toLowerCase()
  ) || ATS_CORE_SIX_TEMPLATES[0];

  const handleSave = () => {
    const newPref: AutoApplyStylePreference = {
      templateId: selectedTemplateId,
      color: selectedColor,
      fontFamily: selectedFont,
      updatedAt: new Date().toISOString()
    };
    saveStoredAutoApplyPreference(newPref);
    setCurrentPref(newPref);
    setShowSavedToast(true);
    if (onSavedPreference) onSavedPreference(newPref);
    setTimeout(() => {
      setShowSavedToast(false);
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      <div className="bg-white rounded-3xl w-full max-w-5xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[92vh] animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="px-6 py-5 border-b border-slate-200 flex items-center justify-between bg-slate-50/80">
          <div>
            <div className="flex items-center gap-2">
              <span className="p-1.5 rounded-lg bg-emerald-100 text-emerald-800">
                <ShieldCheck className="w-4 h-4" />
              </span>
              <h2 className="text-lg font-black text-slate-900 tracking-tight">
                Select Auto-Apply ATS Resume Style
              </h2>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-indigo-100 text-indigo-700">
                Core 6 ATS Pack
              </span>
            </div>
            <p className="text-xs text-slate-600 mt-1">
              Choose your default resume layout. JobMerge will keep this exact structure for every job while dynamically tailoring keywords and content to each job description.
            </p>
          </div>

          <WaterButton
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </WaterButton>
        </div>

        {/* Body Split: 6 Templates Grid + Style Customizer */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          
          {/* Top Banner Notice */}
          <div className="p-4 rounded-2xl bg-indigo-50 border border-indigo-200/80 flex items-start gap-3">
            <Sparkles className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
            <div className="text-xs text-indigo-900 leading-relaxed">
              <span className="font-bold">How JobMerge Auto-Apply Works:</span> Your chosen template defines the professional typography, spacing, and layout signature. When auto-applying, JobMerge automatically aligns your verified skills, adapts your summary, and emphasizes role-specific terminology for each opening—guaranteeing 100% ATS readability.
            </div>
          </div>

          {/* 6 ATS Templates Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {ATS_CORE_SIX_TEMPLATES.map((tmpl) => {
              const isSelected = tmpl.id === selectedTemplateId;

              return (
                <div
                  key={tmpl.id}
                  onClick={() => setSelectedTemplateId(tmpl.id)}
                  className={`group relative rounded-2xl border-2 p-4 transition-all cursor-pointer flex flex-col justify-between ${
                    isSelected
                      ? 'border-[#4f46e5] bg-indigo-50/40 ring-2 ring-[#4f46e5]/20 shadow-md'
                      : 'border-slate-200 hover:border-slate-300 bg-white hover:shadow-md'
                  }`}
                >
                  {/* Top Header Badge & Selection Indicator */}
                  <div className="flex items-center justify-between mb-3">
                    <span className="px-2.5 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider bg-slate-100 text-slate-700">
                      {tmpl.badge}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full flex items-center gap-1 border border-emerald-200">
                        <ShieldCheck className="w-3 h-3" /> 100% ATS
                      </span>
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center border transition-all ${
                        isSelected ? 'bg-[#4f46e5] border-[#4f46e5] text-white' : 'border-slate-300 bg-white'
                      }`}>
                        {isSelected && <Check className="w-3 h-3" />}
                      </div>
                    </div>
                  </div>

                  {/* Thumbnail Preview */}
                  <div className="relative aspect-[1/1.2] rounded-xl overflow-hidden bg-slate-100 border border-slate-200/80 mb-3 shadow-2xs group-hover:shadow-xs transition-shadow">
                    <img 
                      src={tmpl.thumbnail} 
                      alt={tmpl.name} 
                      className="w-full h-full object-cover object-top"
                    />
                    <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/10 transition-colors flex items-center justify-center">
                      <WaterButton
                        onClick={(e) => {
                          e.stopPropagation();
                          setPreviewTemplate(tmpl);
                        }}
                        className="opacity-0 group-hover:opacity-100 transition-opacity px-3 py-1.5 bg-white/95 backdrop-blur-md rounded-lg text-xs font-bold text-slate-800 shadow-md flex items-center gap-1.5 hover:bg-white"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>Preview</span>
                      </WaterButton>
                    </div>
                  </div>

                  {/* Title & Tagline */}
                  <div className="space-y-1">
                    <div className="flex items-baseline justify-between">
                      <h3 className="text-sm font-black text-slate-900">{tmpl.name}</h3>
                      <span className="text-[10px] font-semibold text-slate-400">Single Column</span>
                    </div>
                    <p className="text-xs font-bold text-[#4f46e5]">{tmpl.tagline}</p>
                    <p className="text-[11px] text-slate-500 leading-snug line-clamp-2 mt-1">{tmpl.description}</p>
                  </div>

                  {/* Recommended Roles Pills */}
                  <div className="mt-3 pt-3 border-t border-slate-100 flex flex-wrap gap-1">
                    {tmpl.recommendedRoles.slice(0, 2).map((role, rIdx) => (
                      <span key={rIdx} className="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded font-medium">
                        {role}
                      </span>
                    ))}
                    {tmpl.recommendedRoles.length > 2 && (
                      <span className="text-[10px] text-slate-400 font-medium">
                        +{tmpl.recommendedRoles.length - 2}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Accent Color & Typography Selection */}
          <div className="p-5 rounded-2xl border border-slate-200 bg-slate-50/80 space-y-4">
            <h4 className="text-xs font-black uppercase tracking-wider text-slate-700 flex items-center gap-2">
              <Palette className="w-4 h-4 text-indigo-600" />
              <span>Accent Color & Typography</span>
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Color Swatches */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-2">Accent Color</label>
                <div className="flex items-center gap-2">
                  {ACCENT_COLORS.map((col, idx) => (
                    <WaterButton
                      key={idx}
                      onClick={() => setSelectedColor(col)}
                      style={{ backgroundColor: col }}
                      className={`w-7 h-7 rounded-full transition-transform border border-slate-300 flex items-center justify-center ${
                        selectedColor === col ? 'ring-2 ring-indigo-600 scale-110 shadow-xs' : 'hover:scale-105'
                      }`}
                    >
                      {selectedColor === col && <Check className="w-3.5 h-3.5 text-white" />}
                    </WaterButton>
                  ))}
                  <input
                    type="color"
                    value={selectedColor}
                    onChange={(e) => setSelectedColor(e.target.value)}
                    className="w-7 h-7 rounded-full overflow-hidden cursor-pointer opacity-80 hover:opacity-100 border-none p-0"
                    title="Custom Hex"
                  />
                </div>
              </div>

              {/* Font Family */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-2">Font Family</label>
                <div className="flex items-center gap-2">
                  {[
                    { id: 'inter', name: 'Inter (Clean Sans)' },
                    { id: 'dmsans', name: 'DM Sans (Modern)' },
                    { id: 'serif', name: 'Merriweather (Serif)' },
                    { id: 'mono', name: 'JetBrains (Mono)' }
                  ].map((f) => (
                    <WaterButton
                      key={f.id}
                      onClick={() => setSelectedFont(f.id as any)}
                      className={`px-3 py-1 rounded-lg text-xs font-bold border transition-all ${
                        selectedFont === f.id
                          ? 'bg-[#4f46e5] text-white border-[#4f46e5]'
                          : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      {f.name.split(' ')[0]}
                    </WaterButton>
                  ))}
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-slate-200 flex items-center justify-between bg-white">
          <div className="text-xs text-slate-500">
            Active: <span className="font-bold text-slate-900">{activeTemplate.name}</span> ({activeTemplate.tagline})
          </div>

          <div className="flex items-center gap-3">
            <WaterButton
              onClick={onClose}
              className="px-4 py-2 text-xs font-bold text-slate-600 hover:text-slate-900 transition-colors"
            >
              Cancel
            </WaterButton>
            <WaterButton
              onClick={handleSave}
              className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-black shadow-md hover:shadow-lg transition-all flex items-center gap-2"
            >
              {showSavedToast ? (
                <>
                  <Check className="w-4 h-4 text-emerald-300" />
                  <span>Preference Saved!</span>
                </>
              ) : (
                <>
                  <ShieldCheck className="w-4 h-4" />
                  <span>Set as Active Auto-Apply Style</span>
                </>
              )}
            </WaterButton>
          </div>
        </div>

      </div>

      {/* Full Preview Modal */}
      {previewTemplate && (
        <div className="fixed inset-0 z-60 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] flex flex-col overflow-hidden shadow-2xl">
            <div className="p-4 border-b border-slate-200 flex items-center justify-between bg-slate-50">
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-bold text-slate-900">Preview: {previewTemplate.name}</h3>
                <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                  100% ATS Certified
                </span>
              </div>
              <WaterButton onClick={() => setPreviewTemplate(null)} className="p-1.5 hover:bg-slate-200 rounded-full">
                <X className="w-4 h-4 text-slate-500" />
              </WaterButton>
            </div>
            <div className="flex-1 overflow-auto p-6 bg-slate-100 flex justify-center">
              <div className="transform scale-90 origin-top">
                <GoResumeTemplateRenderer
                  template={previewTemplate}
                  data={{
                    personal: {
                      name: candidateResumeData?.personal?.name || 'Your Name',
                      title: candidateResumeData?.personal?.title || 'Target Job Title',
                      email: candidateResumeData?.personal?.email || '',
                      phone: candidateResumeData?.personal?.phone || '',
                      location: candidateResumeData?.personal?.location || '',
                      linkedin: candidateResumeData?.personal?.linkedin || '',
                      github: candidateResumeData?.personal?.github || ''
                    },
                    summary: candidateResumeData?.summary || 'Demonstrated expertise in engineering high-reliability systems, driving key deliverables, and collaborating across cross-functional teams.',
                    experience: (candidateResumeData?.experience && candidateResumeData.experience.length > 0) ? candidateResumeData.experience : [
                      {
                        role: 'Senior Professional / Role Lead',
                        company: 'Premier Enterprise or Technology Co.',
                        dates: '2023 - Present',
                        location: 'Location / Remote',
                        description: 'Spearheaded key initiatives driving 35%+ improvement in operational performance.\nArchitected and executed end-to-end deliverables adhering to top standards.'
                      }
                    ],
                    education: (candidateResumeData?.education && candidateResumeData.education.length > 0) ? candidateResumeData.education : [
                      {
                        degree: 'Bachelor of Technology / Science',
                        school: 'University / Premier Institute',
                        year: 'Graduation Year'
                      }
                    ],
                    skills: (candidateResumeData?.skills && (Array.isArray(candidateResumeData.skills) ? candidateResumeData.skills.length > 0 : Object.keys(candidateResumeData.skills).length > 0))
                      ? candidateResumeData.skills
                      : ['System Architecture', 'Core Domain', 'Delivery Pipeline', 'Agile & DevOps', 'Problem Solving'],
                    projects: (candidateResumeData?.projects && candidateResumeData.projects.length > 0) ? candidateResumeData.projects : [
                      {
                        title: 'Scalable Enterprise Initiative',
                        description: 'Engineered an end-to-end solution serving thousands of active users with robust fault-tolerance.'
                      }
                    ]
                  }}
                  color={selectedColor}
                  fontFamily={selectedFont}
                />
              </div>
            </div>
            <div className="p-4 border-t border-slate-200 flex justify-end bg-white">
              <WaterButton
                onClick={() => {
                  setSelectedTemplateId(previewTemplate.id);
                  setPreviewTemplate(null);
                }}
                className="px-4 py-2 bg-[#4f46e5] hover:bg-[#4338ca] text-white text-xs font-bold rounded-xl transition-all"
              >
                Select {previewTemplate.name}
              </WaterButton>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
