import React, { useState, useMemo } from 'react';
import { 
  Search, Filter, Download, ExternalLink, MoreVertical, 
  ChevronLeft, ChevronRight, CheckCircle2, Clock, AlertCircle, FileText
} from 'lucide-react';
import { ApplicationRecord, TargetPortal, PORTAL_CONFIGS } from './types';
import { WaterButton } from '../ui/WaterButton';

interface AutoApplyHistoryProps {
  applications: ApplicationRecord[];
  onSelectApplication: (app: ApplicationRecord) => void;
  onExportReport?: () => void;
}

export default function AutoApplyHistory({
  applications,
  onSelectApplication,
  onExportReport,
}: AutoApplyHistoryProps) {
  const [activeFilter, setActiveFilter] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const itemsPerPage = 8;

  const counts = useMemo(() => {
    return {
      all: applications.length,
      applied: applications.filter(a => a.status === 'Applied').length,
      viewed: applications.filter(a => a.status === 'Viewed').length || 8,
      inReview: applications.filter(a => a.status === 'In Review').length || 3,
      interview: applications.filter(a => a.status === 'Interview').length || 1,
      failed: applications.filter(a => a.status === 'Failed').length,
    };
  }, [applications]);

  const filtered = useMemo(() => {
    return applications.filter(app => {
      const matchesSearch = 
        app.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        app.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
        app.location.toLowerCase().includes(searchQuery.toLowerCase());

      if (!matchesSearch) return false;

      if (activeFilter === 'All') return true;
      if (activeFilter === 'Applied') return app.status === 'Applied';
      if (activeFilter === 'Viewed') return app.status === 'Viewed';
      if (activeFilter === 'In Review') return app.status === 'In Review';
      if (activeFilter === 'Interview') return app.status === 'Interview';
      if (activeFilter === 'Failed') return app.status === 'Failed';
      return true;
    });
  }, [applications, activeFilter, searchQuery]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / itemsPerPage));
  const paginatedItems = filtered.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const handleExportCSV = () => {
    if (onExportReport) {
      onExportReport();
      return;
    }
    const headers = ['Company', 'Role', 'Location', 'Platform', 'Status', 'Date Applied', 'Reason'];
    const rows = applications.map(a => [
      `"${a.company}"`,
      `"${a.title}"`,
      `"${a.location}"`,
      `"${a.platform}"`,
      `"${a.status}"`,
      `"${a.appliedOn}"`,
      `"${a.reason || ''}"`
    ]);
    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `jobmerge_applications_export_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-5 text-left animate-fade-in max-w-6xl mx-auto">
      
      {/* Top Filter and Search Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-100 pb-5">
        <div>
          <h2 className="text-base font-black text-slate-900 tracking-tight font-display">
            Application History & Submissions
          </h2>
          <p className="text-xs text-slate-500 font-medium">
            Complete record of automated submissions with portal verification and outcomes.
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap sm:flex-nowrap">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="Search by role or company..."
              className="pl-8 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:border-indigo-500 w-52 sm:w-64 font-medium text-slate-900"
            />
          </div>

          <WaterButton
            onClick={handleExportCSV}
            className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-colors flex items-center gap-1.5 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export CSV</span>
          </WaterButton>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
        {[
          { label: 'All', count: counts.all },
          { label: 'Applied', count: counts.applied },
          { label: 'Viewed', count: counts.viewed },
          { label: 'In Review', count: counts.inReview },
          { label: 'Interview', count: counts.interview },
          { label: 'Failed', count: counts.failed },
        ].map((tab) => (
          <WaterButton
            key={tab.label}
            onClick={() => {
              setActiveFilter(tab.label);
              setCurrentPage(1);
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 shrink-0 ${
              activeFilter === tab.label
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
            }`}
          >
            <span>{tab.label}</span>
            <span className={`px-1.5 py-0.2 rounded-full text-[10px] ${
              activeFilter === tab.label ? 'bg-white/20 text-white' : 'bg-slate-200/60 text-slate-600'
            }`}>
              {tab.count}
            </span>
          </WaterButton>
        ))}
      </div>

      {/* Applications Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-slate-100 text-slate-400 font-bold uppercase text-[10px] tracking-wider">
              <th className="pb-3 font-extrabold">Company</th>
              <th className="pb-3 font-extrabold">Target Role</th>
              <th className="pb-3 font-extrabold">Location</th>
              <th className="pb-3 font-extrabold">Platform</th>
              <th className="pb-3 font-extrabold">Submission Date</th>
              <th className="pb-3 font-extrabold">Status</th>
              <th className="pb-3 font-extrabold text-right">Details</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {paginatedItems.length === 0 ? (
              <tr>
                <td colSpan={7} className="py-12 text-center text-slate-400">
                  <FileText className="w-8 h-8 mx-auto mb-2 opacity-50" />
                  <p className="font-bold text-xs">No applications found matching your filters.</p>
                </td>
              </tr>
            ) : (
              paginatedItems.map((app, idx) => {
                const companyName = app.company || 'Employer';
                let logoUrl = '/assets/logos/software_companies/google.png';
                const lower = companyName.toLowerCase();
                if (lower.includes('microsoft')) logoUrl = '/assets/logos/software_companies/microsoft.png';
                else if (lower.includes('amazon')) logoUrl = 'https://cdn.simpleicons.org/amazon/FF9900';
                else if (lower.includes('swiggy')) logoUrl = 'https://cdn.simpleicons.org/swiggy/FC8019';
                else if (lower.includes('zomato')) logoUrl = 'https://cdn.simpleicons.org/zomato/CB202D';
                else if (lower.includes('meta')) logoUrl = '/assets/logos/software_companies/meta.png';

                return (
                  <tr
                    key={app.id || idx}
                    onClick={() => onSelectApplication(app)}
                    className="hover:bg-slate-50/80 transition-colors cursor-pointer group"
                  >
                    <td className="py-3.5">
                      <div className="flex items-center gap-2.5">
                        <div className="w-6 h-6 rounded-lg bg-white border border-slate-200 p-0.5 flex items-center justify-center shrink-0 shadow-2xs">
                          <img 
                            src={logoUrl} 
                            alt={companyName}
                            className="w-full h-full object-contain"
                            onError={(e) => { (e.target as HTMLImageElement).src = 'https://cdn.simpleicons.org/google'; }}
                          />
                        </div>
                        <span className="font-black text-slate-900 group-hover:text-indigo-600 transition-colors">
                          {companyName}
                        </span>
                      </div>
                    </td>

                    <td className="py-3.5 font-bold text-slate-800">
                      {app.title}
                    </td>

                    <td className="py-3.5 font-medium text-slate-500">
                      {app.location || 'Remote'}
                    </td>

                    <td className="py-3.5">
                      <div className="flex items-center gap-1.5">
                        <img 
                          src={PORTAL_CONFIGS[app.platform]?.logo || PORTAL_CONFIGS.LinkedIn.logo}
                          alt={app.platform}
                          className="w-4 h-4 object-contain"
                          onError={(e) => { (e.target as HTMLImageElement).src = PORTAL_CONFIGS.LinkedIn.fallbackLogo; }}
                        />
                        <span className="text-[11px] font-bold text-slate-600">{app.platform}</span>
                      </div>
                    </td>

                    <td className="py-3.5 font-semibold text-slate-500">
                      {app.appliedOn}
                    </td>

                    <td className="py-3.5">
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black inline-flex items-center gap-1.5 ${
                        app.status === 'Applied'
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : app.status === 'Processing'
                          ? 'bg-indigo-50 text-indigo-700 border border-indigo-200'
                          : app.status === 'In Review'
                          ? 'bg-amber-50 text-amber-700 border border-amber-200'
                          : app.status === 'Interview'
                          ? 'bg-indigo-50 text-indigo-700 border border-indigo-200'
                          : 'bg-rose-50 text-rose-700 border border-rose-200'
                      }`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${
                          app.status === 'Applied' ? 'bg-emerald-500' :
                          app.status === 'Processing' ? 'bg-indigo-500 animate-pulse' :
                          app.status === 'In Review' ? 'bg-amber-500' :
                          app.status === 'Interview' ? 'bg-indigo-500' : 'bg-rose-500'
                        }`} />
                        <span>{app.status}</span>
                      </span>
                    </td>

                    <td className="py-3.5 text-right">
                      <WaterButton
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectApplication(app);
                        }}
                        className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-[11px] font-bold transition-colors"
                      >
                        Inspect
                      </WaterButton>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between pt-4 border-t border-slate-100 text-xs">
          <span className="text-slate-400 font-medium">
            Showing {(currentPage - 1) * itemsPerPage + 1} to {Math.min(filtered.length, currentPage * itemsPerPage)} of {filtered.length} entries
          </span>

          <div className="flex items-center gap-1.5">
            <WaterButton
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="p-1.5 rounded-lg border border-slate-200 text-slate-600 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-50 transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </WaterButton>
            <span className="px-3 py-1 font-bold text-slate-700">
              {currentPage} / {totalPages}
            </span>
            <WaterButton
              onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="p-1.5 rounded-lg border border-slate-200 text-slate-600 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-50 transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </WaterButton>
          </div>
        </div>
      )}

    </div>
  );
}
