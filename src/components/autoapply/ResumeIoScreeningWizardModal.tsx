import React, { useState, useMemo } from 'react';
import { 
  X, Check, Sparkles, ChevronDown, ChevronUp, AlertCircle, 
  ShieldCheck, Globe, DollarSign, Calendar, User, Briefcase, 
  MapPin, Phone, Mail, Award, ArrowRight, CheckCircle2, Lock,
  HelpCircle, Eye
} from 'lucide-react';
import { AutoApplyPersona } from './types';
import { WaterButton } from '../ui/WaterButton';

interface ResumeIoScreeningWizardModalProps {
  isOpen: boolean;
  onClose: () => void;
  persona: AutoApplyPersona;
  onUpdatePersona: (updates: Partial<AutoApplyPersona>) => void;
  onProceedToPreflight: () => void;
}

export default function ResumeIoScreeningWizardModal({
  isOpen,
  onClose,
  persona,
  onUpdatePersona,
  onProceedToPreflight,
}: ResumeIoScreeningWizardModalProps) {
  // Accordion state for Optional Questions (demographics, current salary, etc.)
  const [isOptionalQuestionsOpen, setIsOptionalQuestionsOpen] = useState(false);
  
  // Custom language input state
  const [customLanguage, setCustomLanguage] = useState('');
  const [customCountry, setCustomCountry] = useState('');

  // Default lists
  const defaultLanguages = useMemo(() => ['English', 'Hindi', 'Spanish', 'French', 'German', 'Mandarin'], []);
  const defaultCountries = useMemo(() => ['India', 'United States', 'United Kingdom', 'Canada', 'Germany', 'Remote Worldwide'], []);

  if (!isOpen) return null;

  // Calculate completion percentage
  const requiredFields = [
    Boolean(persona.firstName),
    Boolean(persona.lastName),
    Boolean(persona.phoneNumber),
    Boolean(persona.currentCity),
    Boolean(persona.jobTitle || persona.candidateType),
    Boolean(persona.desiredSalary),
    Boolean(persona.noticePeriod),
    Boolean(persona.legallyAuthorized),
    Boolean(persona.requireVisa)
  ];
  const completedCount = requiredFields.filter(Boolean).length;
  const progressPercent = Math.round((completedCount / requiredFields.length) * 100);

  const activeLanguages = persona.fluentLanguages && persona.fluentLanguages.length > 0
    ? persona.fluentLanguages
    : ['English'];

  const activeCountries = persona.eligibleCountries && persona.eligibleCountries.length > 0
    ? persona.eligibleCountries
    : ['India', 'Remote Worldwide'];

  const handleToggleLanguage = (lang: string) => {
    let next: string[];
    if (activeLanguages.includes(lang)) {
      next = activeLanguages.filter(l => l !== lang);
      if (next.length === 0) next = ['English'];
    } else {
      next = [...activeLanguages, lang];
    }
    onUpdatePersona({ fluentLanguages: next });
  };

  const handleAddCustomLanguage = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && customLanguage.trim()) {
      e.preventDefault();
      if (!activeLanguages.includes(customLanguage.trim())) {
        onUpdatePersona({ fluentLanguages: [...activeLanguages, customLanguage.trim()] });
      }
      setCustomLanguage('');
    }
  };

  const handleToggleCountry = (country: string) => {
    let next: string[];
    if (activeCountries.includes(country)) {
      next = activeCountries.filter(c => c !== country);
      if (next.length === 0) next = ['Remote Worldwide'];
    } else {
      next = [...activeCountries, country];
    }
    onUpdatePersona({ eligibleCountries: next });
  };

  const handleAddCustomCountry = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && customCountry.trim()) {
      e.preventDefault();
      if (!activeCountries.includes(customCountry.trim())) {
        onUpdatePersona({ eligibleCountries: [...activeCountries, customCountry.trim()] });
      }
      setCustomCountry('');
    }
  };

  const handleSaveAndProceed = () => {
    onUpdatePersona({ screeningCompleted: true });
    localStorage.setItem('jobmerge_screening_completed', 'true');
    onProceedToPreflight();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4 select-none animate-in fade-in duration-150">
      
      {/* Modal Card / Bottom Sheet on mobile */}
      <div className="w-full max-w-3xl bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl border border-slate-200 flex flex-col max-h-[92vh] sm:max-h-[88vh] overflow-hidden animate-in slide-in-from-bottom duration-200">
        
        {/* =================================================================== */}
        {/* MODAL HEADER */}
        {/* =================================================================== */}
        <div className="px-4 py-3.5 sm:px-7 sm:py-5 border-b border-slate-200 bg-white flex items-center justify-between shrink-0">
          <div className="space-y-0.5 sm:space-y-1 min-w-0 pr-2">
            <div className="flex items-center gap-2">
              <span className="p-1.5 rounded-lg bg-indigo-50 text-[#4f46e5] shrink-0">
                <ShieldCheck className="w-4 h-4" />
              </span>
              <h2 className="text-base sm:text-xl font-bold text-slate-900 tracking-tight truncate">
                Screening Questions
              </h2>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-indigo-100 text-indigo-700 hidden sm:inline shrink-0">
                Resume.io Architecture
              </span>
            </div>
            <p className="text-xs text-slate-500 max-w-lg leading-relaxed line-clamp-2 sm:line-clamp-none">
              Complete your answers once. JobMerge uses this profile to answer portal questions automatically with 100% accuracy.
            </p>
          </div>

          <WaterButton
            onClick={onClose}
            className="min-w-[44px] min-h-[44px] p-2.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-xl transition-colors cursor-pointer shrink-0 flex items-center justify-center"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </WaterButton>
        </div>

        {/* Progress Tracker Bar */}
        <div className="w-full bg-slate-100 h-1.5 shrink-0">
          <div 
            className="bg-[#4f46e5] h-full transition-all duration-300" 
            style={{ width: `${Math.max(15, progressPercent)}%` }} 
          />
        </div>

        {/* =================================================================== */}
        {/* SCROLLABLE QUESTIONNAIRE CONTENT */}
        {/* =================================================================== */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-7 pb-8 sm:pb-8 space-y-4 sm:space-y-6">

          {/* SECTION 1: PROFILE & CONTACT INFORMATION */}
          <section className="bg-white rounded-xl sm:rounded-2xl border border-slate-200/90 p-4 sm:p-5 space-y-3.5 sm:space-y-4 shadow-2xs">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <User className="w-4 h-4 text-[#4f46e5]" />
                <h3 className="text-sm font-bold text-slate-900">1. Contact & Identification</h3>
              </div>
              <span className="text-[11px] font-semibold text-slate-400">Required</span>
            </div>

            <div className="space-y-4">
              {/* Full Name: First & Last Name */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    First Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={persona.firstName}
                    onChange={(e) => onUpdatePersona({ firstName: e.target.value })}
                    placeholder="e.g. Devender"
                    className="w-full h-11 px-3.5 bg-white border border-slate-200 rounded-xl text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#4f46e5] focus:ring-2 focus:ring-[#4f46e5]/10 transition-all shadow-2xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Last Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={persona.lastName}
                    onChange={(e) => onUpdatePersona({ lastName: e.target.value })}
                    placeholder="e.g. Singh"
                    className="w-full h-11 px-3.5 bg-white border border-slate-200 rounded-xl text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#4f46e5] focus:ring-2 focus:ring-[#4f46e5]/10 transition-all shadow-2xs"
                  />
                </div>
              </div>

              {/* Email & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Primary Email <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="email"
                    value={persona.email || ''}
                    onChange={(e) => onUpdatePersona({ email: e.target.value })}
                    placeholder="candidate@example.com"
                    className="w-full h-11 px-3.5 bg-white border border-slate-200 rounded-xl text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#4f46e5] focus:ring-2 focus:ring-[#4f46e5]/10 transition-all shadow-2xs"
                  />
                </div>
                <div className="min-w-0">
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Phone Number <span className="text-rose-500">*</span>
                  </label>
                  <div className="flex gap-2 min-w-0 w-full">
                    <select
                      value={persona.phoneCountryCode || '+91'}
                      onChange={(e) => onUpdatePersona({ phoneCountryCode: e.target.value })}
                      className="h-11 px-2 sm:px-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 focus:outline-none focus:border-[#4f46e5] shadow-2xs shrink-0"
                    >
                      <option value="+91">🇮🇳 +91</option>
                      <option value="+1">🇺🇸 +1</option>
                      <option value="+44">🇬🇧 +44</option>
                      <option value="+49">🇩🇪 +49</option>
                      <option value="+61">🇦🇺 +61</option>
                      <option value="+971">🇦🇪 +971</option>
                    </select>
                    <input
                      type="tel"
                      value={persona.phoneNumber}
                      onChange={(e) => onUpdatePersona({ phoneNumber: e.target.value })}
                      placeholder="e.g. 9876500000"
                      className="flex-1 min-w-0 w-full h-11 px-3.5 bg-white border border-slate-200 rounded-xl text-base sm:text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#4f46e5] focus:ring-2 focus:ring-[#4f46e5]/10 transition-all shadow-2xs"
                    />
                  </div>
                </div>
              </div>

              {/* Location: City & Street Address */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Current City & State <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={persona.currentCity}
                    onChange={(e) => onUpdatePersona({ currentCity: e.target.value })}
                    placeholder="e.g. Bengaluru, Karnataka"
                    className="w-full h-11 px-3.5 bg-white border border-slate-200 rounded-xl text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#4f46e5] focus:ring-2 focus:ring-[#4f46e5]/10 transition-all shadow-2xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Postal Code / PIN <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={persona.postalCode}
                    onChange={(e) => onUpdatePersona({ postalCode: e.target.value })}
                    placeholder="e.g. 560001"
                    className="w-full h-11 px-3.5 bg-white border border-slate-200 rounded-xl text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#4f46e5] focus:ring-2 focus:ring-[#4f46e5]/10 transition-all shadow-2xs"
                  />
                </div>
              </div>

              {/* Current Job Title & LinkedIn URL */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Current / Target Role Title <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={persona.jobTitle || 'Software Engineer'}
                    onChange={(e) => onUpdatePersona({ jobTitle: e.target.value })}
                    placeholder="e.g. Senior Frontend Engineer"
                    className="w-full h-11 px-3.5 bg-white border border-slate-200 rounded-xl text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#4f46e5] focus:ring-2 focus:ring-[#4f46e5]/10 transition-all shadow-2xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    LinkedIn Profile URL
                  </label>
                  <input
                    type="text"
                    value={persona.linkedinUrl}
                    onChange={(e) => onUpdatePersona({ linkedinUrl: e.target.value })}
                    placeholder="linkedin.com/in/username"
                    className="w-full h-11 px-3.5 bg-white border border-slate-200 rounded-xl text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#4f46e5] focus:ring-2 focus:ring-[#4f46e5]/10 transition-all shadow-2xs"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 2: PROFESSIONAL EXPERIENCE SUMMARY */}
          <section className="bg-white rounded-2xl border border-slate-200/90 p-5 space-y-4 shadow-2xs">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-[#4f46e5]" />
                <h3 className="text-sm font-bold text-slate-900">2. Professional Summary</h3>
              </div>
              <span className="text-[11px] font-semibold text-slate-500">
                Recommended ~400-500 chars
              </span>
            </div>

            <div>
              <textarea
                rows={4}
                value={persona.summary || ''}
                onChange={(e) => onUpdatePersona({ summary: e.target.value })}
                placeholder="High-impact engineer with experience delivering scalable applications, driving performance, and optimizing system architectures..."
                className="w-full p-3.5 bg-white border border-slate-200 rounded-xl text-sm font-normal text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#4f46e5] focus:ring-2 focus:ring-[#4f46e5]/10 transition-all shadow-2xs leading-relaxed"
              />
              <div className="flex items-center justify-between mt-1 text-[11px] text-slate-400">
                <span>{(persona.summary || '').length} characters</span>
                <span className="text-emerald-700 font-semibold">ATS keyword safe</span>
              </div>
            </div>
          </section>

          {/* SECTION 3: WORK AUTHORIZATION & LANGUAGES */}
          <section className="bg-white rounded-2xl border border-slate-200/90 p-5 space-y-4 shadow-2xs">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-[#4f46e5]" />
                <h3 className="text-sm font-bold text-slate-900">3. Work Authorization & Languages</h3>
              </div>
              <span className="text-[11px] font-semibold text-slate-400">Required</span>
            </div>

            <div className="space-y-4">
              {/* Fluent Languages */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-2">
                  Fluent Languages (select all that apply)
                </label>
                <div className="flex flex-wrap items-center gap-2">
                  {defaultLanguages.map((lang) => {
                    const isSelected = activeLanguages.includes(lang);
                    return (
                      <WaterButton
                        key={lang}
                        type="button"
                        onClick={() => handleToggleLanguage(lang)}
                        className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer border ${
                          isSelected
                            ? 'bg-[#4f46e5] text-white border-[#4f46e5] shadow-2xs'
                            : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        {isSelected && <Check className="w-3 h-3 inline mr-1 stroke-3" />}
                        {lang}
                      </WaterButton>
                    );
                  })}
                  <input
                    type="text"
                    value={customLanguage}
                    onChange={(e) => setCustomLanguage(e.target.value)}
                    onKeyDown={handleAddCustomLanguage}
                    placeholder="+ Add language (Enter)"
                    className="h-8 px-3 text-xs bg-slate-50 border border-slate-200 rounded-full focus:outline-none focus:border-[#4f46e5]"
                  />
                </div>
              </div>

              {/* Eligible Countries */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-2">
                  Countries Eligible to Work In
                </label>
                <div className="flex flex-wrap items-center gap-2">
                  {defaultCountries.map((c) => {
                    const isSelected = activeCountries.includes(c);
                    return (
                      <WaterButton
                        key={c}
                        type="button"
                        onClick={() => handleToggleCountry(c)}
                        className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer border ${
                          isSelected
                            ? 'bg-slate-900 text-white border-slate-900 shadow-2xs'
                            : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        {isSelected && <Check className="w-3 h-3 inline mr-1 stroke-3" />}
                        {c}
                      </WaterButton>
                    );
                  })}
                  <input
                    type="text"
                    value={customCountry}
                    onChange={(e) => setCustomCountry(e.target.value)}
                    onKeyDown={handleAddCustomCountry}
                    placeholder="+ Add country (Enter)"
                    className="h-8 px-3 text-xs bg-slate-50 border border-slate-200 rounded-full focus:outline-none focus:border-[#4f46e5]"
                  />
                </div>
              </div>

              {/* Visa Sponsorship Required */}
              <div className="pt-2 border-t border-slate-100">
                <label className="block text-xs font-semibold text-slate-700 mb-2">
                  Will you now or in the future require visa sponsorship to work? <span className="text-rose-500">*</span>
                </label>
                <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-6">
                  <label className="flex items-center gap-2 text-xs font-bold text-slate-800 cursor-pointer">
                    <input
                      type="radio"
                      name="visaRequired"
                      checked={persona.requireVisa === 'Yes' || persona.visaRequired === 'yes'}
                      onChange={() => onUpdatePersona({ requireVisa: 'Yes', visaRequired: 'yes' })}
                      className="w-4 h-4 text-[#4f46e5] focus:ring-[#4f46e5]"
                    />
                    <span>Yes, I require sponsorship</span>
                  </label>

                  <label className="flex items-center gap-2 text-xs font-bold text-slate-800 cursor-pointer">
                    <input
                      type="radio"
                      name="visaRequired"
                      checked={persona.requireVisa === 'No' || persona.visaRequired === 'no'}
                      onChange={() => onUpdatePersona({ requireVisa: 'No', visaRequired: 'no' })}
                      className="w-4 h-4 text-[#4f46e5] focus:ring-[#4f46e5]"
                    />
                    <span>No, I am authorized without sponsorship</span>
                  </label>
                </div>

                <div className="mt-2.5 p-3 rounded-xl bg-amber-50 border border-amber-200/80 flex items-start gap-2 text-[11px] text-amber-900 leading-snug">
                  <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <span>
                    Some job portals instantly disqualify applications if sponsorship answers mismatch. JobMerge will strictly apply your exact answer above.
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 4: COMPENSATION & NOTICE PERIOD */}
          <section className="bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-5 space-y-3.5 sm:space-y-4 shadow-2xs">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <DollarSign className="w-4 h-4 text-[#4f46e5]" />
                <h3 className="text-sm font-bold text-slate-900">4. Compensation & Availability</h3>
              </div>
              <span className="text-[11px] font-semibold text-slate-400">Required</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Desired Salary */}
              <div className="min-w-0">
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Desired Annual Salary <span className="text-rose-500">*</span>
                </label>
                <div className="flex gap-2 min-w-0 w-full">
                  <select
                    value={persona.desiredSalaryCurrency || 'INR'}
                    onChange={(e) => onUpdatePersona({ desiredSalaryCurrency: e.target.value })}
                    className="h-11 px-2.5 sm:px-3 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-xs font-bold text-slate-800 focus:outline-none focus:border-[#4f46e5] shadow-2xs shrink-0 w-24"
                  >
                    <option value="INR">₹ INR</option>
                    <option value="USD">$ USD</option>
                    <option value="EUR">€ EUR</option>
                    <option value="GBP">£ GBP</option>
                    <option value="CAD">C$ CAD</option>
                  </select>
                  <input
                    type="text"
                    value={persona.desiredSalary}
                    onChange={(e) => onUpdatePersona({ desiredSalary: e.target.value })}
                    placeholder="e.g. 15,00,000 or 120,000"
                    className="flex-1 min-w-0 w-full h-11 px-3.5 bg-white border border-slate-200 rounded-xl text-base sm:text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#4f46e5] focus:ring-2 focus:ring-[#4f46e5]/10 transition-all shadow-2xs"
                  />
                </div>
              </div>

              {/* Notice Period */}
              <div className="min-w-0">
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Notice Period / Availability <span className="text-rose-500">*</span>
                </label>
                <select
                  value={persona.noticePeriod || '30'}
                  onChange={(e) => onUpdatePersona({ noticePeriod: e.target.value })}
                  className="w-full h-11 px-3.5 bg-white border border-slate-200 rounded-xl text-base sm:text-sm font-medium text-slate-900 focus:outline-none focus:border-[#4f46e5] focus:ring-2 focus:ring-[#4f46e5]/10 shadow-2xs"
                >
                  <option value="0">Immediate Joiner (0 days)</option>
                  <option value="15">15 Days</option>
                  <option value="30">30 Days (1 Month)</option>
                  <option value="60">60 Days (2 Months)</option>
                  <option value="90">90 Days (3 Months)</option>
                </select>
              </div>
            </div>
          </section>

          {/* =================================================================== */}
          {/* SECTION 5: OPTIONAL DEMOGRAPHIC & COMPLIANCE QUESTIONS ACCORDION */}
          {/* (Exact 1:1 match to Resume.io optionalQuestions accordion) */}
          {/* =================================================================== */}
          <section className="bg-slate-50/70 rounded-2xl border border-slate-200 overflow-hidden transition-all shadow-2xs">
            {/* Accordion Header Toggle */}
            <WaterButton
              type="button"
              onClick={() => setIsOptionalQuestionsOpen(!isOptionalQuestionsOpen)}
              className="w-full p-3.5 sm:p-5 flex items-center justify-between text-left hover:bg-slate-100/60 transition-colors cursor-pointer"
            >
              <div className="flex items-start gap-2.5 min-w-0 pr-2">
                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-white border border-slate-200 text-slate-700 flex items-center justify-center font-bold text-xs shadow-2xs shrink-0 mt-0.5">
                  5
                </div>
                <div className="min-w-0">
                  <h3 className="text-xs sm:text-sm font-bold text-slate-900 leading-snug">
                    Optional Screening Questions (Demographics & Compliance)
                  </h3>
                  <p className="text-[11px] sm:text-xs text-slate-500 mt-0.5 leading-snug">
                    Gender, ethnicity, disability, veteran status, and driver's license.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <span className="text-xs font-semibold text-slate-400 hidden sm:inline">
                  {isOptionalQuestionsOpen ? 'Hide' : 'Expand (Optional)'}
                </span>
                {isOptionalQuestionsOpen ? (
                  <ChevronUp className="w-4 h-4 text-slate-500" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-slate-500" />
                )}
              </div>
            </WaterButton>

            {/* Accordion Body */}
            {isOptionalQuestionsOpen && (
              <div className="p-5 pt-2 border-t border-slate-200/80 bg-white space-y-4 animate-in fade-in duration-150">
                
                {/* Current Salary + Date of Birth */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Current Compensation / CTC
                    </label>
                    <input
                      type="text"
                      value={persona.currentCtc || ''}
                      onChange={(e) => onUpdatePersona({ currentCtc: e.target.value })}
                      placeholder="e.g. 10,00,000"
                      className="w-full h-11 px-3.5 bg-white border border-slate-200 rounded-xl text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#4f46e5] shadow-2xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Date of Birth
                    </label>
                    <input
                      type="date"
                      value={persona.birthday || ''}
                      onChange={(e) => onUpdatePersona({ birthday: e.target.value })}
                      className="w-full h-11 px-3.5 bg-white border border-slate-200 rounded-xl text-sm font-medium text-slate-900 focus:outline-none focus:border-[#4f46e5] shadow-2xs"
                    />
                  </div>
                </div>

                {/* Gender & Ethnicity (Resume.io parity) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Gender
                    </label>
                    <select
                      value={persona.gender || 'prefer_not_to_say'}
                      onChange={(e) => onUpdatePersona({ gender: e.target.value })}
                      className="w-full h-11 px-3.5 bg-white border border-slate-200 rounded-xl text-sm font-medium text-slate-900 focus:outline-none focus:border-[#4f46e5] shadow-2xs"
                    >
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                      <option value="non_binary">Non-Binary</option>
                      <option value="prefer_not_to_say">I prefer not to say</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Race / Ethnicity
                    </label>
                    <select
                      value={persona.ethnicity || 'prefer_not_to_say'}
                      onChange={(e) => onUpdatePersona({ ethnicity: e.target.value })}
                      className="w-full h-11 px-3.5 bg-white border border-slate-200 rounded-xl text-sm font-medium text-slate-900 focus:outline-none focus:border-[#4f46e5] shadow-2xs"
                    >
                      <option value="asian">Asian / South Asian</option>
                      <option value="black_or_african_american">Black / African American</option>
                      <option value="white">White</option>
                      <option value="hispanic_or_latino">Hispanic / Latino</option>
                      <option value="middle_eastern">Middle Eastern / North African</option>
                      <option value="other">Other / Multiracial</option>
                      <option value="prefer_not_to_say">I prefer not to say</option>
                    </select>
                  </div>
                </div>

                {/* Disability Status */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Disability Status (US Equal Opportunity / Global Diversity)
                  </label>
                  <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-800">
                    <label className="flex items-center gap-1.5 cursor-pointer">
                      <input
                        type="radio"
                        name="disability"
                        checked={persona.disability === 'yes'}
                        onChange={() => onUpdatePersona({ disability: 'yes' })}
                        className="text-[#4f46e5] focus:ring-[#4f46e5]"
                      />
                      <span>Yes, I have a disability</span>
                    </label>
                    <label className="flex items-center gap-1.5 cursor-pointer">
                      <input
                        type="radio"
                        name="disability"
                        checked={persona.disability === 'no'}
                        onChange={() => onUpdatePersona({ disability: 'no' })}
                        className="text-[#4f46e5] focus:ring-[#4f46e5]"
                      />
                      <span>No, I don't have a disability</span>
                    </label>
                    <label className="flex items-center gap-1.5 cursor-pointer">
                      <input
                        type="radio"
                        name="disability"
                        checked={persona.disability === 'no-comment' || !persona.disability}
                        onChange={() => onUpdatePersona({ disability: 'no-comment' })}
                        className="text-[#4f46e5] focus:ring-[#4f46e5]"
                      />
                      <span>Prefer not to answer</span>
                    </label>
                  </div>
                </div>

                {/* Driver's License & Veteran Status */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Driver's License Available?
                    </label>
                    <select
                      value={persona.drivingLicense || 'Yes'}
                      onChange={(e) => onUpdatePersona({ drivingLicense: e.target.value })}
                      className="w-full h-11 px-3.5 bg-white border border-slate-200 rounded-xl text-sm font-medium text-slate-900 focus:outline-none focus:border-[#4f46e5] shadow-2xs"
                    >
                      <option value="Yes">Yes, Valid License</option>
                      <option value="No">No License</option>
                      <option value="Not Required">Not Applicable</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Military / Veteran Status
                    </label>
                    <select
                      value={persona.isVeteran || 'No'}
                      onChange={(e) => onUpdatePersona({ isVeteran: e.target.value })}
                      className="w-full h-11 px-3.5 bg-white border border-slate-200 rounded-xl text-sm font-medium text-slate-900 focus:outline-none focus:border-[#4f46e5] shadow-2xs"
                    >
                      <option value="No">Not a Veteran</option>
                      <option value="Yes">Protected Veteran</option>
                      <option value="Prefer not to say">Prefer not to say</option>
                    </select>
                  </div>
                </div>

              </div>
            )}
          </section>

        </div>

        {/* =================================================================== */}
        {/* STICKY BOTTOM ACTION FOOTER */}
        {/* =================================================================== */}
        <div className="px-4 sm:px-7 py-3 sm:py-4 bg-white border-t border-slate-200 flex items-center justify-between shrink-0 shadow-lg sm:shadow-none pb-[max(0.75rem,env(safe-area-inset-bottom))]">
          <div className="text-xs text-slate-500 font-medium hidden sm:block">
            <span className="font-bold text-slate-900">{progressPercent}%</span> of required questions answered
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3 w-full sm:w-auto ml-auto">
            <WaterButton
              onClick={onClose}
              className="h-11 px-4 text-xs font-bold text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-all cursor-pointer"
            >
              Cancel
            </WaterButton>

            <WaterButton
              onClick={handleSaveAndProceed}
              className="flex-1 sm:flex-initial h-11 sm:h-12 px-5 sm:px-6 bg-[#4f46e5] hover:bg-[#4338ca] active:scale-95 text-white font-bold text-xs sm:text-sm rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Continue to Pre-Flight</span>
              <ArrowRight className="w-4 h-4 stroke-[2.5] shrink-0" />
            </WaterButton>
          </div>
        </div>

      </div>

    </div>
  );
}
