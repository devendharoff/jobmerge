import React, { useState, useRef } from 'react';
import { 
  UploadCloud, FileText, CheckCircle2, AlertCircle, X, 
  ExternalLink, ArrowRight, ShieldCheck, HelpCircle, Download
} from 'lucide-react';
import { WaterButton } from '../ui/WaterButton';

interface LinkedInImportModalProps {
  isOpen: boolean;
  onClose: () => void;
  onProcessFile: (file: File) => void;
  isProcessing?: boolean;
}

export default function LinkedInImportModal({
  isOpen,
  onClose,
  onProcessFile,
  isProcessing = false
}: LinkedInImportModalProps) {
  const [dragActive, setDragActive] = useState(false);
  const [selectedFileName, setSelectedFileName] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const validateAndSubmit = (file: File) => {
    setErrorMessage(null);
    if (!file.name.toLowerCase().endsWith('.pdf')) {
      setErrorMessage('Please upload a valid LinkedIn PDF export (e.g. Profile.pdf).');
      return;
    }
    setSelectedFileName(file.name);
    onProcessFile(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      validateAndSubmit(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      validateAndSubmit(e.target.files[0]);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden animate-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="px-6 sm:px-7 pt-6 pb-4 border-b border-slate-100 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#0077b5] text-white flex items-center justify-center font-black text-lg shadow-sm">
              in
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-black uppercase tracking-wider text-[#0077b5] bg-sky-50 px-2 py-0.5 rounded-full">
                  1-Click Import
                </span>
                <span className="text-[11px] font-semibold text-slate-400">Zero Auth Token Required</span>
              </div>
              <h2 className="text-base sm:text-lg font-black text-slate-900 mt-0.5 font-display">
                Import from LinkedIn Profile PDF
              </h2>
            </div>
          </div>

          <WaterButton
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </WaterButton>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-7 space-y-5">
          
          {/* 3 Step Instruction Guide */}
          <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-4 space-y-2.5">
            <span className="text-[10px] font-black uppercase text-slate-400 tracking-wider block">
              How to export your LinkedIn profile PDF in 10 seconds:
            </span>
            <div className="space-y-1.5 text-xs text-slate-700 font-medium">
              <div className="flex items-start gap-2">
                <span className="w-4 h-4 rounded-full bg-slate-200 text-slate-700 flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">1</span>
                <span>Open your LinkedIn profile page in a new browser tab.</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="w-4 h-4 rounded-full bg-slate-200 text-slate-700 flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">2</span>
                <span>Click the <strong>&ldquo;More&rdquo;</strong> button under your profile headline.</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="w-4 h-4 rounded-full bg-slate-200 text-slate-700 flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">3</span>
                <span>Click <strong>&ldquo;Save to PDF&rdquo;</strong> and drop the downloaded file below!</span>
              </div>
            </div>
          </div>

          {/* Hidden File Input */}
          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf"
            onChange={handleChange}
            className="hidden"
          />

          {/* Drag & Drop Area */}
          <div
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className={`border-2 border-dashed rounded-2xl p-6 sm:p-8 text-center transition-all cursor-pointer flex flex-col items-center justify-center gap-3 ${
              dragActive 
                ? 'border-[#0077b5] bg-sky-50/50 scale-[1.01]' 
                : 'border-slate-300 hover:border-slate-400 bg-white hover:bg-slate-50/50'
            }`}
          >
            <div className="w-12 h-12 rounded-2xl bg-sky-100 text-[#0077b5] flex items-center justify-center shadow-xs">
              <UploadCloud className="w-6 h-6" />
            </div>

            <div className="space-y-1">
              <p className="text-xs sm:text-sm font-bold text-slate-800">
                {selectedFileName ? selectedFileName : "Drop your LinkedIn Profile.pdf here"}
              </p>
              <p className="text-[11px] text-slate-400">
                or click to browse your computer
              </p>
            </div>

            <div className="flex items-center gap-2 text-[10px] font-semibold text-slate-500 bg-slate-100 px-3 py-1 rounded-full">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>Parsed 100% locally in your browser. Zero private data stored.</span>
            </div>
          </div>

          {/* Error Message */}
          {errorMessage && (
            <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl flex items-center gap-2 text-xs text-rose-700">
              <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* Processing Indicator */}
          {isProcessing && (
            <div className="p-3 bg-sky-50 border border-sky-200 rounded-xl flex items-center justify-center gap-2 text-xs font-bold text-[#0077b5] animate-pulse">
              <UploadCloud className="w-4 h-4 animate-bounce" />
              <span>Extracting LinkedIn positions, education, and skills...</span>
            </div>
          )}

        </div>

        {/* Footer */}
        <div className="px-6 sm:px-7 py-3.5 bg-slate-50 border-t border-slate-100 flex items-center justify-between shrink-0 text-xs">
          <a
            href="https://www.linkedin.com/in/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-500 hover:text-[#0077b5] flex items-center gap-1 font-semibold"
          >
            <span>Open LinkedIn in new tab</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>

          <WaterButton
            type="button"
            onClick={onClose}
            className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold rounded-xl transition-colors cursor-pointer"
          >
            Cancel
          </WaterButton>
        </div>

      </div>
    </div>
  );
}
