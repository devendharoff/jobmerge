import React, { useState, useEffect, useMemo } from 'react';
import { 
  Sparkles, Plus, Search, Filter, RefreshCw, ExternalLink, 
  Trash2, Edit3, Eye, Copy, Check, Video, Image as ImageIcon, 
  Code2, AlertCircle, X, CheckCircle2, ChevronRight, Layers, Tag
} from 'lucide-react';
import { 
  PortfolioTemplate, 
  PORTFOLIO_ROLE_CATEGORIES 
} from '../../data/portfoliosData';
import { 
  fetchPortfolioTemplates, 
  saveAdminPortfolioTemplate, 
  deleteAdminPortfolioTemplate 
} from '../../services/portfolioService';
import { WaterButton } from '../ui/WaterButton';

interface AdminPortfoliosManagerProps {
  showToast?: (message: string) => void;
}

const EMPTY_TEMPLATE: Partial<PortfolioTemplate> = {
  name: '',
  role: '',
  author: 'JobMerge Studio',
  roleCategory: 'Design & Creative',
  category: 'Portfolio',
  description: '',
  thumbnail: '',
  videoPreview: '',
  previewUrl: '',
  prompt: '',
  accentColor: '#FF5400',
  tags: ['Portfolio', 'AI Prompt Ready'],
  rating: '4.9',
  reviewsCount: 15,
  isNew: true,
  isPremium: false,
  priceInr: 199,
  sourceZipPath: '',
  sourceZipUrl: '',
};

export const AdminPortfoliosManager: React.FC<AdminPortfoliosManagerProps> = ({ showToast }) => {
  const [templates, setTemplates] = useState<PortfolioTemplate[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [categoryFilter, setCategoryFilter] = useState<string>('All');

  // Modal states
  const [isFormModalOpen, setIsFormModalOpen] = useState<boolean>(false);
  const [editingTemplate, setEditingTemplate] = useState<Partial<PortfolioTemplate> | null>(null);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const [isUploadingZip, setIsUploadingZip] = useState<boolean>(false);

  // View Prompt Modal state
  const [viewingPromptTemplate, setViewingPromptTemplate] = useState<PortfolioTemplate | null>(null);
  const [copiedPromptId, setCopiedPromptId] = useState<string | null>(null);

  // Delete Confirmation state
  const [deletingTemplate, setDeletingTemplate] = useState<PortfolioTemplate | null>(null);
  const [isDeleting, setIsDeleting] = useState<boolean>(false);

  // 1. Fetch templates
  const loadTemplates = async () => {
    setIsLoading(true);
    try {
      const data = await fetchPortfolioTemplates();
      setTemplates(data);
    } catch (err) {
      console.error('Failed to load portfolio templates:', err);
      if (showToast) showToast('Failed to load portfolio templates');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadTemplates();
  }, []);

  // 2. Filter templates
  const filteredTemplates = useMemo(() => {
    return templates.filter(t => {
      const matchesCategory = categoryFilter === 'All' || t.roleCategory === categoryFilter;
      const q = searchTerm.toLowerCase().trim();
      const matchesSearch = !q || 
        t.name.toLowerCase().includes(q) ||
        t.role.toLowerCase().includes(q) ||
        t.author.toLowerCase().includes(q) ||
        t.tags.some(tag => tag.toLowerCase().includes(q));
      return matchesCategory && matchesSearch;
    });
  }, [templates, categoryFilter, searchTerm]);

  // 3. Open Create Modal
  const handleOpenCreateModal = () => {
    setEditingTemplate({ ...EMPTY_TEMPLATE });
    setFormErrors({});
    setIsFormModalOpen(true);
  };

  // 4. Open Edit Modal
  const handleOpenEditModal = (template: PortfolioTemplate) => {
    setEditingTemplate({
      ...template,
      videoPreview: template.videoPreview || '',
      previewUrl: template.previewUrl || ''
    });
    setFormErrors({});
    setIsFormModalOpen(true);
  };

  // 5. Form Field Change
  const handleFieldChange = (field: keyof PortfolioTemplate, value: any) => {
    setEditingTemplate(prev => prev ? ({ ...prev, [field]: value }) : null);
    if (formErrors[field]) {
      setFormErrors(prev => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  // 6. Submit Form (Save or Update)
  const handleSaveTemplate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingTemplate) return;

    // Validate
    const errors: Record<string, string> = {};
    if (!editingTemplate.name?.trim()) errors.name = 'Template name is required';
    if (!editingTemplate.role?.trim()) errors.role = 'Role / Title is required';
    if (!editingTemplate.thumbnail?.trim()) errors.thumbnail = 'Thumbnail image URL is required';
    if (!editingTemplate.prompt?.trim()) errors.prompt = 'AI Generation prompt is required';

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setIsSaving(true);
    try {
      const res = await saveAdminPortfolioTemplate(editingTemplate);
      if (res.success && res.data) {
        if (editingTemplate.id) {
          setTemplates(prev => prev.map(t => t.id === res.data!.id ? res.data! : t));
          if (showToast) showToast(`Updated portfolio: ${res.data.name}`);
        } else {
          setTemplates(prev => [res.data!, ...prev]);
          if (showToast) showToast(`Added portfolio: ${res.data.name}`);
        }
        setIsFormModalOpen(false);
        setEditingTemplate(null);
      } else {
        if (showToast) showToast(res.error || 'Failed to save portfolio template');
      }
    } catch (err: any) {
      console.error('Error saving portfolio:', err);
      if (showToast) showToast(err.message || 'Error saving portfolio');
    } finally {
      setIsSaving(false);
    }
  };

  // 7. Delete Template
  const handleDeleteTemplate = async () => {
    if (!deletingTemplate) return;
    setIsDeleting(true);
    try {
      const res = await deleteAdminPortfolioTemplate(deletingTemplate.id);
      if (res.success) {
        setTemplates(prev => prev.filter(t => t.id !== deletingTemplate.id));
        if (showToast) showToast(`Deleted portfolio: ${deletingTemplate.name}`);
        setDeletingTemplate(null);
      } else {
        if (showToast) showToast(res.error || 'Failed to delete template');
      }
    } catch (err: any) {
      console.error('Error deleting portfolio:', err);
      if (showToast) showToast(err.message || 'Error deleting portfolio');
    } finally {
      setIsDeleting(false);
    }
  };

  // 8. Copy prompt to clipboard
  const handleCopyPrompt = (template: PortfolioTemplate) => {
    navigator.clipboard.writeText(template.prompt);
    setCopiedPromptId(template.id);
    if (showToast) showToast('Copied AI prompt to clipboard');
    setTimeout(() => {
      setCopiedPromptId(null);
    }, 2500);
  };

  return (
    <div className="space-y-6 text-slate-900">
      {/* Top Header Card */}
      <div className="bg-white border border-slate-200/80 rounded-2xl sm:rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-xs relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#F9E2E1]/60 rounded-full blur-3xl pointer-events-none" />
        
        <div className="space-y-2 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F9E2E1] border border-[#FF5400]/25 text-[#FF5400] text-xs font-bold">
            <span>Admin Portfolio CMS</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight font-display">
            Portfolio Templates &amp; Prompts
          </h1>
          <p className="text-sm text-slate-500 max-w-2xl font-medium">
            Dynamically add, edit, and curate portfolio templates. Configure live preview links, high-res thumbnails, video walkthroughs, and vibe-coding prompts without hardcoding.
          </p>
        </div>

        <div className="flex items-center gap-3 relative z-10 shrink-0">
          <WaterButton
            onClick={loadTemplates}
            disabled={isLoading}
            className="p-3 bg-slate-50 hover:bg-slate-100 text-slate-700 rounded-2xl border border-slate-200 transition-all cursor-pointer disabled:opacity-50 shadow-2xs"
            title="Refresh templates"
          >
            <RefreshCw className={`w-4 h-4 text-[#FF5400] ${isLoading ? 'animate-spin' : ''}`} />
          </WaterButton>
          <WaterButton
            onClick={handleOpenCreateModal}
            className="px-5 py-3 bg-[#FF5400] hover:bg-[#e04800] text-white rounded-2xl font-bold text-xs sm:text-sm shadow-xs flex items-center gap-2 transition-all cursor-pointer active:scale-95"
          >
            <Plus className="w-4 h-4 stroke-[3]" />
            <span>Add New Portfolio</span>
          </WaterButton>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200/80 rounded-2xl p-4 shadow-xs">
          <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Total Templates</p>
          <p className="text-2xl font-black text-slate-900 mt-1 font-display">{templates.length}</p>
        </div>
        <div className="bg-white border border-slate-200/80 rounded-2xl p-4 shadow-xs">
          <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Active Categories</p>
          <p className="text-2xl font-black text-[#FF5400] mt-1 font-display">
            {new Set(templates.map(t => t.roleCategory)).size}
          </p>
        </div>
        <div className="bg-white border border-slate-200/80 rounded-2xl p-4 shadow-xs">
          <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Live Preview Links</p>
          <p className="text-2xl font-black text-emerald-600 mt-1 font-display">
            {templates.filter(t => Boolean(t.previewUrl)).length}
          </p>
        </div>
        <div className="bg-white border border-slate-200/80 rounded-2xl p-4 shadow-xs">
          <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Video Walkthroughs</p>
          <p className="text-2xl font-black text-amber-600 mt-1 font-display">
            {templates.filter(t => Boolean(t.videoPreview)).length}
          </p>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white border border-slate-200/80 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xs">
        <div className="relative w-full sm:w-96">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search templates by title, role, author..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-[#FF5400] transition-colors shadow-2xs"
          />
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          <Filter className="w-4 h-4 text-slate-400 shrink-0" />
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="w-full sm:w-auto px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-700 focus:outline-none focus:border-[#FF5400] cursor-pointer shadow-2xs"
          >
            <option value="All">All Categories ({templates.length})</option>
            {PORTFOLIO_ROLE_CATEGORIES.filter(c => c !== 'All').map(c => (
              <option key={c} value={c}>
                {c} ({templates.filter(t => t.roleCategory === c).length})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Templates Table / Grid */}
      {isLoading ? (
        <div className="py-20 flex flex-col items-center justify-center gap-3 bg-white border border-slate-200/80 rounded-3xl shadow-xs">
          <RefreshCw className="w-8 h-8 text-[#FF5400] animate-spin" />
          <p className="text-sm font-bold text-slate-500">Loading portfolio catalog...</p>
        </div>
      ) : filteredTemplates.length === 0 ? (
        <div className="py-20 text-center bg-white border border-slate-200/80 rounded-3xl shadow-xs space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
            <Search className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-slate-900">No portfolio templates match your search</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            Try adjusting your search query or category filter, or create a new template directly.
          </p>
          <WaterButton
            onClick={handleOpenCreateModal}
            className="px-4 py-2 bg-[#FF5400] hover:bg-[#e04800] text-white rounded-xl text-xs font-bold transition-all shadow-xs cursor-pointer"
          >
            + Create New Template
          </WaterButton>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredTemplates.map((template) => (
            <div
              key={template.id}
              className="bg-white border border-slate-200/80 hover:border-slate-300 rounded-2xl sm:rounded-3xl p-5 flex flex-col justify-between transition-all duration-200 group shadow-xs hover:shadow-md"
            >
              <div className="space-y-4">
                {/* Media Preview Header */}
                <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden bg-slate-100 border border-slate-200 group-hover:border-slate-300 transition-colors">
                  {template.thumbnail ? (
                    <img
                      src={template.thumbnail}
                      alt={template.name}
                      className="w-full h-full object-cover object-top group-hover:scale-102 transition-transform duration-300"
                      onError={(e) => {
                        (e.target as HTMLElement).style.display = 'none';
                      }}
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-slate-400">
                      <ImageIcon className="w-10 h-10" />
                    </div>
                  )}

                  {/* Overlaid Badges */}
                  <div className="absolute top-3 left-3 flex items-center gap-1.5 flex-wrap">
                    <span className="px-2.5 py-0.5 rounded-full bg-white/90 backdrop-blur-md border border-slate-200 text-[10px] font-bold text-[#FF5400] shadow-2xs">
                      {template.roleCategory}
                    </span>
                    {template.isNew && (
                      <span className="px-2 py-0.5 rounded-full bg-emerald-600 text-white text-[10px] font-bold uppercase tracking-wider shadow-2xs">
                        NEW
                      </span>
                    )}
                    {template.isPremium && (
                      <span className="px-2 py-0.5 rounded-full bg-amber-500 text-white text-[10px] font-bold uppercase tracking-wider shadow-2xs">
                        VIP
                      </span>
                    )}
                  </div>

                  {/* Media Type Icons */}
                  <div className="absolute top-3 right-3 flex items-center gap-1.5">
                    {template.videoPreview && (
                      <span className="p-1.5 rounded-lg bg-white/90 backdrop-blur-md border border-slate-200 text-amber-600 shadow-2xs" title="Has Video Walkthrough">
                        <Video className="w-3.5 h-3.5" />
                      </span>
                    )}
                    {template.previewUrl && (
                      <a
                        href={template.previewUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="p-1.5 rounded-lg bg-white/90 backdrop-blur-md border border-slate-200 text-emerald-600 hover:text-emerald-700 transition-colors shadow-2xs"
                        title="Open Live Preview Link"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Info */}
                <div className="space-y-1.5 text-left">
                  <h3 className="font-extrabold text-slate-900 text-base tracking-tight line-clamp-1 group-hover:text-[#FF5400] transition-colors">
                    {template.name}
                  </h3>
                  <p className="text-xs text-[#FF5400] font-bold line-clamp-1">
                    {template.role} • {template.author}
                  </p>
                  <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                    {template.description}
                  </p>
                </div>

                {/* Preview URL Indicator */}
                <div className="text-[11px] font-mono text-slate-600 bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-xl flex items-center justify-between gap-2">
                  <span className="text-slate-500 truncate">
                    Preview: {template.previewUrl ? template.previewUrl : `/preview/template/portfolio/${template.slug}`}
                  </span>
                  {template.previewUrl ? (
                    <span className="text-[9px] bg-emerald-50 text-emerald-700 font-bold px-1.5 py-0.5 rounded border border-emerald-200 shrink-0">
                      Live URL
                    </span>
                  ) : (
                    <span className="text-[9px] bg-slate-100 text-slate-600 font-bold px-1.5 py-0.5 rounded shrink-0">
                      Internal
                    </span>
                  )}
                </div>
              </div>

              {/* Actions Footer */}
              <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                <WaterButton
                  onClick={() => setViewingPromptTemplate(template)}
                  className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-2xs"
                  title="View Prompt"
                >
                  <Code2 className="w-3.5 h-3.5 text-[#FF5400]" />
                  <span>Prompt</span>
                </WaterButton>

                <div className="flex items-center gap-2">
                  <WaterButton
                    onClick={() => handleCopyPrompt(template)}
                    className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-all cursor-pointer shadow-2xs"
                    title="Copy AI Prompt"
                  >
                    {copiedPromptId === template.id ? (
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </WaterButton>
                  <WaterButton
                    onClick={() => handleOpenEditModal(template)}
                    className="px-3 py-1.5 rounded-xl bg-[#F9E2E1] hover:bg-[#FF5400] text-[#FF5400] hover:text-white text-xs font-bold border border-[#FF5400]/35 transition-all flex items-center gap-1.5 cursor-pointer"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>Edit</span>
                  </WaterButton>
                  <WaterButton
                    onClick={() => setDeletingTemplate(template)}
                    className="p-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-200 transition-all cursor-pointer"
                    title="Delete Template"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </WaterButton>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ADD / EDIT TEMPLATE MODAL */}
      {isFormModalOpen && editingTemplate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in overflow-y-auto">
          <div className="bg-white border border-slate-200 rounded-2xl sm:rounded-3xl max-w-3xl w-full p-6 sm:p-8 space-y-6 shadow-2xl my-8 max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-slate-200 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-[#F9E2E1] text-[#FF5400] border border-[#FF5400]/25 flex items-center justify-center">
                  </div>
                <div>
                  <h2 className="text-xl font-extrabold text-slate-900">
                    {editingTemplate.id ? 'Edit Portfolio Template' : 'Add New Portfolio Template'}
                  </h2>
                  <p className="text-xs text-slate-500">
                    Configure live preview links, prompt generation instructions, and media assets.
                  </p>
                </div>
              </div>
              <WaterButton
                onClick={() => setIsFormModalOpen(false)}
                className="p-2 text-slate-400 hover:text-slate-700 rounded-xl hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </WaterButton>
            </div>

            {/* Form */}
            <form onSubmit={handleSaveTemplate} className="space-y-5 text-left">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Template Name */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">Template Name *</label>
                  <input
                    type="text"
                    value={editingTemplate.name || ''}
                    onChange={(e) => handleFieldChange('name', e.target.value)}
                    placeholder="e.g. Modern Minimalist Portfolio - Alex"
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-[#FF5400] shadow-2xs"
                  />
                  {formErrors.name && <p className="text-[10px] text-rose-500 font-bold">{formErrors.name}</p>}
                </div>

                {/* Role / Job Title */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">Target Role / Specialty *</label>
                  <input
                    type="text"
                    value={editingTemplate.role || ''}
                    onChange={(e) => handleFieldChange('role', e.target.value)}
                    placeholder="e.g. Full-Stack Developer & UI Designer"
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-[#FF5400] shadow-2xs"
                  />
                  {formErrors.role && <p className="text-[10px] text-rose-500 font-bold">{formErrors.role}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {/* Role Category */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">Category *</label>
                  <select
                    value={editingTemplate.roleCategory || 'Design & Creative'}
                    onChange={(e) => handleFieldChange('roleCategory', e.target.value)}
                    className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 font-medium focus:outline-none focus:border-[#FF5400] cursor-pointer shadow-2xs"
                  >
                    {PORTFOLIO_ROLE_CATEGORIES.filter(c => c !== 'All').map(c => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>

                {/* Author */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">Author Name</label>
                  <input
                    type="text"
                    value={editingTemplate.author || ''}
                    onChange={(e) => handleFieldChange('author', e.target.value)}
                    placeholder="e.g. JobMerge Studio"
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-[#FF5400] shadow-2xs"
                  />
                </div>

                {/* Accent Color */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">Accent Color</label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={editingTemplate.accentColor || '#FF5400'}
                      onChange={(e) => handleFieldChange('accentColor', e.target.value)}
                      className="w-9 h-9 rounded-lg border border-slate-200 bg-white cursor-pointer p-0.5"
                    />
                    <input
                      type="text"
                      value={editingTemplate.accentColor || '#FF5400'}
                      onChange={(e) => handleFieldChange('accentColor', e.target.value)}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono text-slate-900"
                    />
                  </div>
                </div>
              </div>

              {/* Preview Link (User Request Priority!) */}
              <div className="space-y-1.5 bg-[#F9E2E1]/60 border border-[#FF5400]/25 p-4 rounded-2xl">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-[#FF5400] flex items-center gap-1.5">
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Live Preview Link (URL)</span>
                  </label>
                  {editingTemplate.previewUrl && (
                    <a
                      href={editingTemplate.previewUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[11px] font-bold text-[#FF5400] hover:text-[#e04800] flex items-center gap-1"
                    >
                      <span>Test Link</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
                <input
                  type="url"
                  value={editingTemplate.previewUrl || ''}
                  onChange={(e) => handleFieldChange('previewUrl', e.target.value)}
                  placeholder="https://your-portfolio-demo.vercel.app or /preview/..."
                  className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#FF5400] shadow-2xs"
                />
                <p className="text-[11px] text-slate-500">
                  When provided, candidates will interact directly with this live deployed URL in the preview modal or open it in a new tab.
                </p>
              </div>

              {/* Media: Thumbnail & Video Preview URLs */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                    <ImageIcon className="w-3.5 h-3.5 text-[#FF5400]" />
                    <span>Thumbnail Image URL *</span>
                  </label>
                  <input
                    type="url"
                    value={editingTemplate.thumbnail || ''}
                    onChange={(e) => handleFieldChange('thumbnail', e.target.value)}
                    placeholder="https://.../thumbnail.png or /portfolios/..."
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-[#FF5400] shadow-2xs"
                  />
                  {formErrors.thumbnail && <p className="text-[10px] text-rose-500 font-bold">{formErrors.thumbnail}</p>}
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                    <Video className="w-3.5 h-3.5 text-amber-500" />
                    <span>Video Preview URL (Optional MP4/WebM)</span>
                  </label>
                  <input
                    type="url"
                    value={editingTemplate.videoPreview || ''}
                    onChange={(e) => handleFieldChange('videoPreview', e.target.value)}
                    placeholder="https://.../preview.mp4"
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-[#FF5400] shadow-2xs"
                  />
                </div>
              </div>

              {/* Source Code ZIP Upload, External ZIP URL & Price (INR) */}
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-extrabold text-slate-800">
                    Paid Source Code ZIP &amp; Pricing
                  </span>
                  <span className="text-[11px] text-slate-500">
                    Stored in private Supabase bucket (no node_modules)
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-slate-700">Price (INR ₹)</label>
                    <input
                      type="number"
                      min={0}
                      value={editingTemplate.priceInr ?? 199}
                      onChange={(e) => handleFieldChange('priceInr', Math.max(0, Number(e.target.value) || 0))}
                      className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs text-slate-900"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-slate-700">Upload Clean .zip</label>
                    <label className="flex items-center justify-center gap-1.5 px-3 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold cursor-pointer">
                      <span>{isUploadingZip ? 'Uploading...' : 'Choose .zip File'}</span>
                      <input
                        type="file"
                        accept=".zip,application/zip"
                        disabled={isUploadingZip}
                        className="hidden"
                        onChange={async (e) => {
                          const file = e.target.files?.[0];
                          if (!file) return;
                          const slugVal =
                            editingTemplate.slug ||
                            (editingTemplate.name || 'template')
                              .toLowerCase()
                              .replace(/[^a-z0-9]+/g, '-')
                              .replace(/^-|-$/g, '');
                          setIsUploadingZip(true);
                          try {
                            const adminToken = sessionStorage.getItem('jobmerge_admin_token');
                            const signRes = await fetch('/api/admin/portfolios/upload-zip', {
                              method: 'POST',
                              headers: {
                                'Content-Type': 'application/json',
                                ...(adminToken ? { Authorization: `Bearer ${adminToken}` } : {}),
                              },
                              body: JSON.stringify({ slug: slugVal, fileSize: file.size }),
                            });
                            const signJson = await signRes.json();
                            if (!signRes.ok || !signJson.success) {
                              showToast?.(signJson.error || 'Could not start ZIP upload.');
                              return;
                            }
                            const upRes = await fetch(signJson.signedUrl, {
                              method: 'PUT',
                              headers: { 'Content-Type': 'application/zip' },
                              body: file,
                            });
                            if (!upRes.ok) {
                              showToast?.('ZIP upload to Supabase Storage failed.');
                              return;
                            }
                            handleFieldChange('sourceZipPath', signJson.path);
                            showToast?.(`Uploaded ${signJson.path} to Supabase!`);
                          } finally {
                            setIsUploadingZip(false);
                          }
                        }}
                      />
                    </label>
                    {editingTemplate.sourceZipPath && (
                      <p className="text-[10px] text-emerald-600 font-bold truncate">
                        Saved: {editingTemplate.sourceZipPath}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-slate-700">Or External ZIP URL</label>
                    <input
                      type="url"
                      value={editingTemplate.sourceZipUrl || ''}
                      onChange={(e) => handleFieldChange('sourceZipUrl', e.target.value)}
                      placeholder="https://.../template.zip"
                      className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs text-slate-900"
                    />
                  </div>
                </div>
              </div>

              {/* Description */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700">Description</label>
                <textarea
                  rows={2}
                  value={editingTemplate.description || ''}
                  onChange={(e) => handleFieldChange('description', e.target.value)}
                  placeholder="Overview of the portfolio features, UI/UX aesthetics, and target audience..."
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-[#FF5400] resize-none shadow-2xs"
                />
              </div>

              {/* Tags & Badges */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">Tags (comma-separated)</label>
                  <input
                    type="text"
                    value={Array.isArray(editingTemplate.tags) ? editingTemplate.tags.join(', ') : (editingTemplate.tags || '')}
                    onChange={(e) => handleFieldChange('tags', e.target.value.split(',').map(s => s.trim()))}
                    placeholder="Portfolio, React, Responsive, AI Prompt"
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-[#FF5400] shadow-2xs"
                  />
                </div>

                <div className="flex items-center gap-6 pt-5">
                  <label className="flex items-center gap-2 cursor-pointer text-xs font-bold text-slate-700">
                    <input
                      type="checkbox"
                      checked={Boolean(editingTemplate.isNew)}
                      onChange={(e) => handleFieldChange('isNew', e.target.checked)}
                      className="w-4 h-4 rounded text-[#FF5400] bg-white border-slate-300 focus:ring-0"
                    />
                    <span>Mark as "New"</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer text-xs font-bold text-slate-700">
                    <input
                      type="checkbox"
                      checked={Boolean(editingTemplate.isPremium)}
                      onChange={(e) => handleFieldChange('isPremium', e.target.checked)}
                      className="w-4 h-4 rounded text-amber-500 bg-white border-slate-300 focus:ring-0"
                    />
                    <span>Premium Only</span>
                  </label>
                </div>
              </div>

              {/* AI VIBE-CODING PROMPT (User Request Core!) */}
              <div className="space-y-2 pt-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-black uppercase text-[#FF5400] tracking-wider flex items-center gap-1.5">
                    <Code2 className="w-4 h-4" />
                    <span>AI Generation Prompt *</span>
                  </label>
                  <span className="text-[11px] text-slate-500">
                    {editingTemplate.prompt ? `${editingTemplate.prompt.length} characters` : 'Empty'}
                  </span>
                </div>
                <textarea
                  rows={8}
                  value={editingTemplate.prompt || ''}
                  onChange={(e) => handleFieldChange('prompt', e.target.value)}
                  placeholder="## Add Template: Portfolio Title&#10;&#10;### File 1 of 1: /components/templates/my-portfolio/HeroSection.tsx&#10;...&#10;&#10;### Design System & Vibe-Coding Prompt:&#10;Create a high-converting, modern portfolio for..."
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-xs font-mono text-slate-800 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-[#FF5400] resize-y shadow-2xs"
                />
                {formErrors.prompt && <p className="text-[10px] text-rose-500 font-bold">{formErrors.prompt}</p>}
                <p className="text-[11px] text-slate-500">
                  This prompt will be copied by candidates for 1-click generation in Cursor, Claude Code, or v0.
                </p>
              </div>

              {/* Modal Actions */}
              <div className="pt-4 border-t border-slate-200 flex items-center justify-end gap-3">
                <WaterButton
                  type="button"
                  onClick={() => setIsFormModalOpen(false)}
                  className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold transition-all cursor-pointer"
                >
                  Cancel
                </WaterButton>
                <WaterButton
                  type="submit"
                  disabled={isSaving}
                  className="px-6 py-2.5 bg-[#FF5400] hover:bg-[#e04800] text-white rounded-xl text-xs font-black shadow-xs transition-all cursor-pointer flex items-center gap-2 disabled:opacity-50"
                >
                  {isSaving ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      <span>Saving...</span>
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="w-4 h-4" />
                      <span>{editingTemplate.id ? 'Update Template' : 'Publish Template'}</span>
                    </>
                  )}
                </WaterButton>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* VIEW PROMPT MODAL */}
      {viewingPromptTemplate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white border border-slate-200 rounded-2xl sm:rounded-3xl max-w-2xl w-full p-6 sm:p-8 space-y-4 shadow-2xl max-h-[85vh] flex flex-col">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <div>
                <h3 className="text-lg font-black text-slate-900">{viewingPromptTemplate.name}</h3>
                <p className="text-xs text-[#FF5400] font-bold">AI Vibe-Coding Prompt</p>
              </div>
              <WaterButton
                onClick={() => setViewingPromptTemplate(null)}
                className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </WaterButton>
            </div>

            <div className="flex-1 overflow-y-auto bg-slate-50 rounded-2xl p-4 border border-slate-200 font-mono text-xs text-slate-800 whitespace-pre-wrap">
              {viewingPromptTemplate.prompt}
            </div>

            <div className="pt-2 flex items-center justify-between">
              <span className="text-xs text-slate-500">
                {viewingPromptTemplate.prompt.length} characters
              </span>
              <WaterButton
                onClick={() => handleCopyPrompt(viewingPromptTemplate)}
                className="px-4 py-2 bg-[#FF5400] hover:bg-[#e04800] text-white rounded-xl text-xs font-bold transition-all flex items-center gap-2 shadow-xs cursor-pointer"
              >
                {copiedPromptId === viewingPromptTemplate.id ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>Copy Full Prompt</span>
                  </>
                )}
              </WaterButton>
            </div>
          </div>
        </div>
      )}

      {/* DELETE CONFIRMATION DIALOG */}
      {deletingTemplate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white border border-slate-200 rounded-2xl sm:rounded-3xl max-w-md w-full p-6 space-y-4 shadow-2xl text-center">
            <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-600 border border-rose-100 flex items-center justify-center mx-auto">
              <AlertCircle className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <h3 className="text-lg font-bold text-slate-900">Delete Portfolio Template?</h3>
              <p className="text-xs text-slate-500">
                Are you sure you want to delete <strong className="text-slate-900">"{deletingTemplate.name}"</strong>? This will remove it from candidate catalogs and search views.
              </p>
            </div>

            <div className="flex items-center justify-center gap-3 pt-2">
              <WaterButton
                onClick={() => setDeletingTemplate(null)}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold transition-all cursor-pointer"
              >
                Cancel
              </WaterButton>
              <WaterButton
                onClick={handleDeleteTemplate}
                disabled={isDeleting}
                className="px-5 py-2 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-bold shadow-xs transition-all cursor-pointer flex items-center gap-1.5"
              >
                {isDeleting ? 'Deleting...' : 'Confirm Delete'}
              </WaterButton>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
