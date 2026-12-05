import React, { useState, useEffect, useMemo } from 'react';
import { 
  Users, ShieldCheck, Zap, Crown, Search, Filter, ArrowUpRight, 
  CheckCircle2, RefreshCw, Sparkles, TrendingUp, DollarSign, Activity,
  Sliders, UserPlus, UserCheck, MoreVertical, Edit3, Ban, ShieldAlert,
  FileText, Briefcase, Download, ExternalLink, X, AlertTriangle, RotateCcw,
  Clock, MapPin, Mail, Phone, Award, Check, Eye, Trash2, MessageSquare,
  Tag, ChevronRight, Layers, Plus
} from 'lucide-react';
import { WaterButton } from './ui/WaterButton';

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  role: string;
  phone?: string;
  location?: string;
  skills?: string[];
  experienceYears?: number;
  desiredSalary?: string;
  profileCompleteness?: number;
  plan: 'Free' | 'Pro' | 'VIP';
  status: 'active' | 'suspended' | 'blocked';
  statusReason?: string | null;
  joinedDate: string;
  atsScansUsed: number;
  autoAppliesUsed: number;
  applicationsCount: number;
  resumesCount: number;
  autoApplyStatus: 'Active' | 'Idle';
  lastActive: string;
  notesCount?: number;
}

export interface PlatformMetrics {
  totalUsers: number;
  freeCount: number;
  proCount: number;
  vipCount: number;
  paidSubscribers: number;
  blockedCount: number;
  totalApplications: number;
  totalResumes: number;
  totalScans: number;
  totalAutoApplies: number;
  estimatedMRR: number;
  conversionRate: string;
}

export interface AdminNoteItem {
  id: string;
  targetUserEmail: string;
  adminEmail: string;
  category: 'General' | 'Interview' | 'Compliance' | 'Verification' | 'VIP Support';
  note: string;
  createdAt: string;
}

interface AdminPanelProps {
  currentPlan: 'Free' | 'Pro' | 'VIP';
  onPromoteUserPlan: (userId: string, newPlan: 'Free' | 'Pro' | 'VIP') => void;
  showToast?: (msg: string) => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({ currentPlan, onPromoteUserPlan, showToast }) => {
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [metrics, setMetrics] = useState<PlatformMetrics | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [planFilter, setPlanFilter] = useState<'All' | 'Free' | 'Pro' | 'VIP'>('All');
  const [statusFilter, setStatusFilter] = useState<'All' | 'active' | 'suspended' | 'blocked'>('All');
  const [updatingUserId, setUpdatingUserId] = useState<string | null>(null);
  const [isDbLoading, setIsDbLoading] = useState<boolean>(false);
  const [isCleaningDemo, setIsCleaningDemo] = useState<boolean>(false);
  const [lastSyncTime, setLastSyncTime] = useState<string>('Never');

  // Active top-level admin tab
  const [adminSection, setAdminSection] = useState<'candidates' | 'earlyAccess' | 'notesLedger'>('candidates');

  // Candidate 360 Dossier Modal State
  const [selectedUser, setSelectedUser] = useState<AdminUser | null>(null);
  const [dossierLoading, setDossierLoading] = useState<boolean>(false);
  const [dossierData, setDossierData] = useState<{
    profile: any;
    governance?: any;
    applications: any[];
    resumes: any[];
    auditLogs: any[];
    notes?: AdminNoteItem[];
  } | null>(null);
  const [dossierTab, setDossierTab] = useState<'profile' | 'notes' | 'applications' | 'resumes' | 'governance' | 'audit'>('profile');
  const [statusChangeReason, setStatusChangeReason] = useState<string>('');

  // Internal Notes State (In Dossier)
  const [newNoteCategory, setNewNoteCategory] = useState<AdminNoteItem['category']>('General');
  const [newNoteText, setNewNoteText] = useState<string>('');
  const [isSubmittingNote, setIsSubmittingNote] = useState<boolean>(false);

  // Global Notes Ledger State
  const [allNotes, setAllNotes] = useState<AdminNoteItem[]>([]);
  const [notesSearch, setNotesSearch] = useState<string>('');
  const [notesCategoryFilter, setNotesCategoryFilter] = useState<string>('All');
  const [isLoadingNotes, setIsLoadingNotes] = useState<boolean>(false);

  // Early Access Program Requests State
  const [earlyAccessRequests, setEarlyAccessRequests] = useState<any[]>([]);
  const [isLoadingRequests, setIsLoadingRequests] = useState<boolean>(false);
  const [requestFilter, setRequestFilter] = useState<'All' | 'pending' | 'approved' | 'rejected'>('All');
  const [requestSearch, setRequestSearch] = useState<string>('');

  const getAdminAuthHeaders = (): Record<string, string> => {
    try {
      const token = sessionStorage.getItem('jobmerge_admin_token');
      if (token) {
        return { 'Authorization': `Bearer ${token}` };
      }
    } catch (_) {}
    return {};
  };

  // 1. Fetch Platform Metrics
  const fetchMetrics = async () => {
    try {
      const res = await fetch('/api/admin/metrics', {
        headers: getAdminAuthHeaders()
      });
      if (res.ok) {
        const data = await res.json();
        setMetrics(data);
      }
    } catch (err) {
      console.warn("Could not fetch platform metrics:", err);
    }
  };

  // 2. Fetch Real Users from Supabase Database
  const fetchRealUsers = async (showNotification = false) => {
    setIsDbLoading(true);
    try {
      const res = await fetch('/api/admin/users', {
        headers: getAdminAuthHeaders()
      });
      if (res.ok) {
        const realUsers: AdminUser[] = await res.json();
        if (Array.isArray(realUsers)) {
          setUsers(realUsers);
          setLastSyncTime(new Date().toLocaleTimeString());
          if (showNotification) {
            showToast?.(`Live Database Synced: ${realUsers.length} verified candidate records loaded.`);
          }
        }
      }
      await fetchMetrics();
    } catch (err) {
      console.warn("Could not fetch real database users:", err);
      showToast?.('Failed to sync users from database.');
    } finally {
      setIsDbLoading(false);
    }
  };

  // 3. Fetch Early Access Requests
  const fetchEarlyAccessRequests = async (showNotification = false) => {
    setIsLoadingRequests(true);
    try {
      const res = await fetch('/api/auto-apply/early-access?all=true', {
        headers: getAdminAuthHeaders()
      });
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data.requests)) {
          // Exclude demo requests
          const cleanRequests = data.requests.filter((r: any) => 
            !r.id?.includes('demo') && 
            !r.email?.includes('example.com')
          );
          setEarlyAccessRequests(cleanRequests);
          if (showNotification) {
            showToast?.(`Loaded ${cleanRequests.length} early access requests.`);
          }
        }
      }
    } catch (err) {
      console.warn("Could not fetch early access requests:", err);
    } finally {
      setIsLoadingRequests(false);
    }
  };

  // 4. Fetch All Admin Notes for Ledger
  const fetchAllNotes = async () => {
    setIsLoadingNotes(true);
    try {
      const res = await fetch('/api/admin/notes', {
        headers: getAdminAuthHeaders()
      });
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data)) {
          setAllNotes(data);
        }
      }
    } catch (err) {
      console.warn("Could not fetch notes:", err);
    } finally {
      setIsLoadingNotes(false);
    }
  };

  // Initial load
  useEffect(() => {
    fetchRealUsers();
    fetchEarlyAccessRequests();
    fetchAllNotes();
  }, []);

  // 5. Candidate 360 Dossier Loader
  const openCandidateDossier = async (userObj: AdminUser, defaultTab: typeof dossierTab = 'profile') => {
    setSelectedUser(userObj);
    setDossierTab(defaultTab);
    setStatusChangeReason('');
    setNewNoteText('');
    setDossierLoading(true);
    try {
      const res = await fetch(`/api/admin/user/${encodeURIComponent(userObj.email)}/details`, {
        headers: getAdminAuthHeaders()
      });
      if (res.ok) {
        const details = await res.json();
        setDossierData(details);
      } else {
        setDossierData(null);
      }
    } catch (err) {
      console.error("Error loading candidate dossier:", err);
      setDossierData(null);
    } finally {
      setDossierLoading(false);
    }
  };

  // 6. Plan Tier Mutation
  const handlePlanChange = async (userObj: AdminUser, newPlan: 'Free' | 'Pro' | 'VIP') => {
    setUpdatingUserId(userObj.id);
    try {
      const res = await fetch('/api/admin/user/plan', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          ...getAdminAuthHeaders()
        },
        body: JSON.stringify({
          email: userObj.email,
          newPlan,
          reason: `Admin promoted/demoted to ${newPlan}`
        })
      });

      if (res.ok) {
        setUsers(prev => prev.map(u => u.email === userObj.email ? { ...u, plan: newPlan } : u));
        if (selectedUser?.email === userObj.email) {
          setSelectedUser(prev => prev ? { ...prev, plan: newPlan } : null);
        }
        onPromoteUserPlan(userObj.id, newPlan);
        const planLabels = { Free: 'Free Starter', Pro: 'Job Hunter Pro (₹499)', VIP: 'Career Accelerator VIP (₹1,499)' };
        showToast?.(`Plan Updated: ${userObj.name} is now on ${planLabels[newPlan]}`);
        fetchMetrics();
      } else {
        showToast?.('Failed to update user plan.');
      }
    } catch (e) {
      showToast?.('Network error updating user plan.');
    } finally {
      setUpdatingUserId(null);
    }
  };

  // 7. Status Mutation
  const handleStatusChange = async (userObj: AdminUser, newStatus: 'active' | 'suspended' | 'blocked', reason?: string) => {
    setUpdatingUserId(userObj.id);
    try {
      const res = await fetch('/api/admin/user/status', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          ...getAdminAuthHeaders()
        },
        body: JSON.stringify({
          email: userObj.email,
          status: newStatus,
          reason: reason || statusChangeReason || `Admin set status to ${newStatus}`
        })
      });

      if (res.ok) {
        setUsers(prev => prev.map(u => u.email === userObj.email ? { ...u, status: newStatus, statusReason: reason || null } : u));
        if (selectedUser?.email === userObj.email) {
          setSelectedUser(prev => prev ? { ...prev, status: newStatus, statusReason: reason || null } : null);
        }
        const statusMsgs = {
          active: `Account reinstated: ${userObj.name} is active.`,
          suspended: `Account suspended: ${userObj.name} is frozen.`,
          blocked: `Account BLOCKED: ${userObj.name} restricted from platform access.`
        };
        showToast?.(statusMsgs[newStatus]);
        fetchMetrics();
      } else {
        showToast?.('Failed to update account status.');
      }
    } catch (e) {
      showToast?.('Network error updating user status.');
    } finally {
      setUpdatingUserId(null);
    }
  };

  // 8. Quota Reset
  const handleResetUsage = async (userObj: AdminUser, usageType: 'atsScans' | 'autoApplies' | 'all') => {
    try {
      const res = await fetch('/api/admin/user/reset-usage', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          ...getAdminAuthHeaders()
        },
        body: JSON.stringify({
          email: userObj.email,
          usageType
        })
      });

      if (res.ok) {
        setUsers(prev => prev.map(u => {
          if (u.email === userObj.email) {
            return {
              ...u,
              atsScansUsed: usageType === 'autoApplies' ? u.atsScansUsed : 0,
              autoAppliesUsed: usageType === 'atsScans' ? u.autoAppliesUsed : 0
            };
          }
          return u;
        }));
        showToast?.(`Quota reset (${usageType}) for ${userObj.name}.`);
        fetchMetrics();
      }
    } catch (e) {
      showToast?.('Network error resetting quota.');
    }
  };

  // 9. Create Internal Admin Note
  const handleAddNote = async (targetEmail: string) => {
    if (!newNoteText.trim()) return;
    setIsSubmittingNote(true);
    try {
      const res = await fetch('/api/admin/notes', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...getAdminAuthHeaders()
        },
        body: JSON.stringify({
          targetUserEmail: targetEmail,
          category: newNoteCategory,
          note: newNoteText.trim()
        })
      });

      if (res.ok) {
        const data = await res.json();
        const createdNote: AdminNoteItem = data.note;
        
        // Update local dossier notes
        setDossierData(prev => prev ? {
          ...prev,
          notes: [createdNote, ...(prev.notes || [])]
        } : null);

        // Update all notes ledger
        setAllNotes(prev => [createdNote, ...prev]);

        // Increment notesCount on user row
        setUsers(prev => prev.map(u => u.email === targetEmail ? {
          ...u,
          notesCount: (u.notesCount || 0) + 1
        } : u));

        setNewNoteText('');
        showToast?.('Admin note saved to candidate record.');
      } else {
        showToast?.('Failed to save note.');
      }
    } catch (e) {
      showToast?.('Network error saving note.');
    } finally {
      setIsSubmittingNote(false);
    }
  };

  // 10. Delete Internal Admin Note
  const handleDeleteNote = async (noteId: string, targetEmail: string) => {
    try {
      const res = await fetch(`/api/admin/notes/${noteId}`, {
        method: 'DELETE',
        headers: getAdminAuthHeaders()
      });

      if (res.ok) {
        setDossierData(prev => prev ? {
          ...prev,
          notes: (prev.notes || []).filter(n => n.id !== noteId)
        } : null);
        setAllNotes(prev => prev.filter(n => n.id !== noteId));
        setUsers(prev => prev.map(u => u.email === targetEmail ? {
          ...u,
          notesCount: Math.max(0, (u.notesCount || 1) - 1)
        } : u));
        showToast?.('Note deleted.');
      }
    } catch (e) {
      showToast?.('Failed to delete note.');
    }
  };

  // 11. Clean Demo & Test Users
  const handleCleanupDemoData = async () => {
    if (!window.confirm('Purge all simulated test/demo accounts and reset to real registered candidates only?')) {
      return;
    }
    setIsCleaningDemo(true);
    try {
      const res = await fetch('/api/admin/cleanup-demo', {
        method: 'POST',
        headers: getAdminAuthHeaders()
      });
      if (res.ok) {
        const data = await res.json();
        showToast?.(data.message || 'Demo data successfully purged.');
        await fetchRealUsers(false);
        await fetchEarlyAccessRequests(false);
        await fetchAllNotes();
      } else {
        showToast?.('Failed to purge demo data.');
      }
    } catch (e) {
      showToast?.('Error during demo data cleanup.');
    } finally {
      setIsCleaningDemo(false);
    }
  };

  // 12. Early Access Status Mutation
  const handleUpdateEarlyAccessStatus = async (requestId: string, action: 'approve' | 'reject', candidateName?: string) => {
    try {
      const res = await fetch('/api/auto-apply/early-access', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...getAdminAuthHeaders() },
        body: JSON.stringify({ action, requestId })
      });
      if (res.ok) {
        setEarlyAccessRequests(prev => prev.map(r => r.id === requestId ? { ...r, status: action === 'approve' ? 'approved' : 'rejected' } : r));
        if (action === 'approve') {
          showToast?.(`Access Granted: ${candidateName || 'Candidate'} unlocked extension package.`);
        } else {
          showToast?.(`Request rejected for ${candidateName || 'Candidate'}.`);
        }
      } else {
        showToast?.('Failed to update early access status.');
      }
    } catch (_) {
      showToast?.('Network error updating early access status.');
    }
  };

  // 13. Export CSV
  const handleExportCSV = async () => {
    try {
      showToast?.('Exporting verified candidate database...');
      const res = await fetch('/api/admin/export?format=csv', {
        headers: getAdminAuthHeaders()
      });
      if (!res.ok) {
        showToast?.('Failed to export candidates.');
        return;
      }
      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `jobmerge_candidates_${new Date().toISOString().slice(0, 10)}.csv`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
    } catch (_) {
      showToast?.('Error during CSV export.');
    }
  };

  // Filtered candidate list
  const filteredUsers = useMemo(() => {
    return users.filter(user => {
      const q = searchTerm.toLowerCase().trim();
      const matchesSearch = !q || 
        user.name.toLowerCase().includes(q) || 
        user.email.toLowerCase().includes(q) ||
        user.role.toLowerCase().includes(q) ||
        (user.skills && user.skills.some(s => s.toLowerCase().includes(q)));
      
      const matchesPlan = planFilter === 'All' || user.plan === planFilter;
      const matchesStatus = statusFilter === 'All' || user.status === statusFilter;

      return matchesSearch && matchesPlan && matchesStatus;
    });
  }, [users, searchTerm, planFilter, statusFilter]);

  // Filtered Early Access Requests
  const pendingRequestsCount = useMemo(() => 
    earlyAccessRequests.filter(r => r.status === 'pending').length, 
    [earlyAccessRequests]
  );

  const filteredRequests = useMemo(() => {
    return earlyAccessRequests.filter(req => {
      const q = requestSearch.toLowerCase().trim();
      const matchesSearch = !q ||
        (req.name || '').toLowerCase().includes(q) || 
        (req.email || '').toLowerCase().includes(q) ||
        (req.targetRole || '').toLowerCase().includes(q) ||
        (req.purpose || '').toLowerCase().includes(q);
      
      const matchesFilter = requestFilter === 'All' || req.status === requestFilter;
      return matchesSearch && matchesFilter;
    });
  }, [earlyAccessRequests, requestSearch, requestFilter]);

  // Filtered All Notes
  const filteredNotes = useMemo(() => {
    return allNotes.filter(note => {
      const q = notesSearch.toLowerCase().trim();
      const matchesSearch = !q || 
        note.targetUserEmail.toLowerCase().includes(q) || 
        note.note.toLowerCase().includes(q) ||
        note.category.toLowerCase().includes(q);
      const matchesCategory = notesCategoryFilter === 'All' || note.category === notesCategoryFilter;
      return matchesSearch && matchesCategory;
    });
  }, [allNotes, notesSearch, notesCategoryFilter]);

  return (
    <div className="max-w-7xl mx-auto space-y-6 text-slate-900 animate-fade-in pb-16">
      
      {/* ========================================================================= */}
      {/* TOP COMMAND HEADER: Authentic SaaS Light Theme & Real Telemetry Controls */}
      {/* ========================================================================= */}
      <div className="bg-white border border-slate-200/80 rounded-2xl sm:rounded-3xl p-6 sm:p-7 shadow-xs relative overflow-hidden">
        {/* Subtle decorative glow accents */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-[#F9E2E1]/60 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 w-64 h-64 bg-emerald-50/50 rounded-full blur-2xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F9E2E1] border border-[#FF5400]/25 text-[#FF5400] text-xs font-bold">
              <ShieldCheck className="w-3.5 h-3.5 text-[#FF5400]" />
              <span>Super Admin Operations &amp; Candidate Governance</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight font-display">
              Administrative Command Center
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 max-w-2xl font-medium leading-relaxed">
              Real-time platform governance. Inspect Candidate 360° dossiers, log internal admin notes, manage subscription tiers, moderate account access, and audit telemetry with zero mock clutter.
            </p>
          </div>

          {/* Action Hub */}
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            {/* Sync Database */}
            <WaterButton 
              onClick={() => fetchRealUsers(true)}
              disabled={isDbLoading}
              className="px-3.5 py-2.5 bg-slate-50 hover:bg-slate-100 text-slate-700 hover:text-slate-900 font-bold text-xs rounded-xl border border-slate-200 transition-all cursor-pointer flex items-center gap-2 active:scale-95 disabled:opacity-50 shadow-2xs"
              title="Refresh database records directly from Supabase"
            >
              <RefreshCw className={`w-3.5 h-3.5 text-[#FF5400] ${isDbLoading ? 'animate-spin' : ''}`} />
              <span>{isDbLoading ? 'Syncing...' : 'Sync Data'}</span>
            </WaterButton>

            {/* Purge Demo Data */}
            <WaterButton
              onClick={handleCleanupDemoData}
              disabled={isCleaningDemo}
              className="px-3.5 py-2.5 bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold text-xs rounded-xl border border-rose-200 transition-all cursor-pointer flex items-center gap-1.5 active:scale-95 disabled:opacity-50 shadow-2xs"
              title="Remove any lingering test users or demo requests"
            >
              <Trash2 className="w-3.5 h-3.5 text-rose-500" />
              <span>{isCleaningDemo ? 'Purging...' : 'Purge Demo Data'}</span>
            </WaterButton>

            {/* Export CSV */}
            <WaterButton
              onClick={handleExportCSV}
              className="px-3.5 py-2.5 bg-slate-50 hover:bg-slate-100 text-slate-700 font-bold text-xs rounded-xl border border-slate-200 transition-all cursor-pointer flex items-center gap-2 active:scale-95 shadow-2xs"
              title="Download full candidate list as CSV"
            >
              <Download className="w-3.5 h-3.5 text-emerald-600" />
              <span>Export CSV</span>
            </WaterButton>

            {/* Super Admin Status Badge */}
            <div className="px-3.5 py-2.5 bg-amber-50 border border-amber-200/80 rounded-xl text-amber-800 text-xs font-bold flex items-center gap-2 shadow-2xs">
              <Crown className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
              <span>Master Admin Active</span>
            </div>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* TELEMETRY KPI METRICS: High-density, Clean SaaS Cards with Visual Accents */}
      {/* ========================================================================= */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Metric 1: Total Real Registered Candidates */}
        <div className="bg-white border border-slate-200/80 rounded-2xl p-5 relative overflow-hidden transition-all hover:border-slate-300 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Registered Candidates</span>
            <div className="w-8 h-8 rounded-xl bg-[#F9E2E1] text-[#FF5400] border border-[#FF5400]/25 flex items-center justify-center font-bold">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline justify-between">
            <span className="text-2xl sm:text-3xl font-black text-slate-900 font-display">
              {metrics ? metrics.totalUsers.toLocaleString() : users.length}
            </span>
            <span className="inline-flex items-center text-[10px] font-black uppercase tracking-wider text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
              <CheckCircle2 className="w-3 h-3 mr-1 text-emerald-600" /> Live Sync
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-2 font-medium">
            {metrics ? `${metrics.freeCount} Free Starter • ${metrics.paidSubscribers} Subscribed` : 'Verified database profiles'}
          </p>
        </div>

        {/* Metric 2: Paid Subscribers & Conversion */}
        <div className="bg-white border border-slate-200/80 rounded-2xl p-5 relative overflow-hidden transition-all hover:border-slate-300 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Paid Subscribers</span>
            <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-600 border border-amber-200 flex items-center justify-center font-bold">
              <Crown className="w-4 h-4 fill-amber-400" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline justify-between">
            <span className="text-2xl sm:text-3xl font-black text-slate-900 font-display">
              {metrics ? metrics.paidSubscribers : users.filter(u => u.plan !== 'Free').length}
            </span>
            <span className="inline-flex items-center text-[10px] font-black uppercase tracking-wider text-[#FF5400] bg-[#F9E2E1] border border-[#FF5400]/35 px-2 py-0.5 rounded-full">
              {metrics ? metrics.conversionRate : '0%'} Conv.
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-2 font-medium">
            {metrics ? `${metrics.proCount} Pro (₹499) • ${metrics.vipCount} VIP (₹1,499)` : 'Active paid accounts'}
          </p>
        </div>

        {/* Metric 3: Estimated Monthly Recurring Revenue */}
        <div className="bg-white border border-slate-200/80 rounded-2xl p-5 relative overflow-hidden transition-all hover:border-slate-300 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Estimated MRR</span>
            <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center justify-center font-bold">
              <DollarSign className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline justify-between">
            <span className="text-2xl sm:text-3xl font-black text-emerald-600 font-display">
              ₹{(metrics ? metrics.estimatedMRR : 0).toLocaleString()}
            </span>
            <span className="inline-flex items-center text-[10px] font-black uppercase tracking-wider text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
              <TrendingUp className="w-3 h-3 mr-1" /> Active
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-2 font-medium">Monthly billing from Pro &amp; VIP tiers</p>
        </div>

        {/* Metric 4: Platform Resumes & Submissions */}
        <div className="bg-white border border-slate-200/80 rounded-2xl p-5 relative overflow-hidden transition-all hover:border-slate-300 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Cloud Resumes &amp; Jobs</span>
            <div className="w-8 h-8 rounded-xl bg-[#F9E2E1] text-[#FF5400] border border-[#FF5400]/35 flex items-center justify-center font-bold">
              <Activity className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline justify-between">
            <span className="text-2xl sm:text-3xl font-black text-slate-900 font-display">
              {metrics ? metrics.totalResumes : 0}
            </span>
            <span className="inline-flex items-center text-[10px] font-black uppercase tracking-wider text-slate-600 bg-slate-100 border border-slate-200 px-2 py-0.5 rounded-full">
              {metrics ? `${metrics.totalApplications} applied` : '0 applied'}
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-2 font-medium">
            {metrics ? `${metrics.totalScans} ATS scans • ${metrics.totalAutoApplies} auto-applies` : 'Cloud telemetry'}
          </p>
        </div>

      </div>

      {/* ========================================================================= */}
      {/* SECTION TABS: Candidate Governance | Auto-Apply Cohort | Admin Notes      */}
      {/* ========================================================================= */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-3 overflow-x-auto scrollbar-thin">
        <WaterButton
          onClick={() => setAdminSection('candidates')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer whitespace-nowrap ${
            adminSection === 'candidates'
              ? 'bg-[#FF5400] text-white shadow-xs'
              : 'bg-white hover:bg-slate-50 text-slate-600 border border-slate-200/80 shadow-2xs'
          }`}
        >
          <Users className="w-4 h-4" />
          <span>Candidate Governance</span>
          <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${
            adminSection === 'candidates' ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-600'
          }`}>
            {metrics ? metrics.totalUsers : users.length}
          </span>
        </WaterButton>

        <WaterButton
          onClick={() => {
            setAdminSection('earlyAccess');
            fetchEarlyAccessRequests();
          }}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer whitespace-nowrap ${
            adminSection === 'earlyAccess'
              ? 'bg-[#FF5400] text-white shadow-xs'
              : 'bg-white hover:bg-slate-50 text-slate-600 border border-slate-200/80 shadow-2xs'
          }`}
        >
          <Sparkles className="w-4 h-4 text-amber-500" />
          <span>Auto-Apply Early Access</span>
          {pendingRequestsCount > 0 ? (
            <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-amber-500 text-white animate-pulse">
              {pendingRequestsCount} Pending
            </span>
          ) : (
            <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${
              adminSection === 'earlyAccess' ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-600'
            }`}>
              {earlyAccessRequests.length}
            </span>
          )}
        </WaterButton>

        <WaterButton
          onClick={() => {
            setAdminSection('notesLedger');
            fetchAllNotes();
          }}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer whitespace-nowrap ${
            adminSection === 'notesLedger'
              ? 'bg-[#FF5400] text-white shadow-xs'
              : 'bg-white hover:bg-slate-50 text-slate-600 border border-slate-200/80 shadow-2xs'
          }`}
        >
          <MessageSquare className="w-4 h-4 text-emerald-600" />
          <span>Admin Notes &amp; Audit Trail</span>
          <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${
            adminSection === 'notesLedger' ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-600'
          }`}>
            {allNotes.length}
          </span>
        </WaterButton>
      </div>

      {/* ========================================================================= */}
      {/* VIEW 1: CANDIDATE GOVERNANCE TABLE                                        */}
      {/* ========================================================================= */}
      {adminSection === 'candidates' && (
        <div className="bg-white border border-slate-200/80 rounded-2xl sm:rounded-3xl shadow-xs overflow-hidden">
          
          {/* Controls Bar */}
          <div className="p-5 border-b border-slate-200/80 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-50/50">
            <div>
              <h2 className="text-base sm:text-lg font-black text-slate-900 tracking-tight font-display">
                Registered Candidates Directory
              </h2>
              <p className="text-xs text-slate-500 font-medium mt-0.5">
                Inspect 360° candidate files, log internal team notes, adjust plan quotas, or moderate access.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {/* Search */}
              <div className="relative min-w-[220px]">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Filter name, email, role, skill..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-9 pr-8 py-2 bg-white border border-slate-200 rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#FF5400] focus:ring-2 focus:ring-[#FF5400]/10 transition-colors shadow-2xs"
                />
                {searchTerm && (
                  <WaterButton 
                    onClick={() => setSearchTerm('')} 
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </WaterButton>
                )}
              </div>

              {/* Plan Filter Pills */}
              <div className="flex bg-slate-100 border border-slate-200/80 p-1 rounded-xl gap-1">
                {(['All', 'Free', 'Pro', 'VIP'] as const).map((filter) => (
                  <WaterButton
                    key={filter}
                    onClick={() => setPlanFilter(filter)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      planFilter === filter
                        ? 'bg-white text-[#FF5400] shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {filter}
                  </WaterButton>
                ))}
              </div>

              {/* Status Filter Pills */}
              <div className="flex bg-slate-100 border border-slate-200/80 p-1 rounded-xl gap-1">
                {(['All', 'active', 'suspended', 'blocked'] as const).map((s) => (
                  <WaterButton
                    key={s}
                    onClick={() => setStatusFilter(s)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold capitalize transition-all cursor-pointer ${
                      statusFilter === s
                        ? 'bg-white text-[#FF5400] shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {s}
                  </WaterButton>
                ))}
              </div>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200/80 text-[10px] font-black uppercase text-slate-500 tracking-wider">
                  <th className="py-3 px-5">Candidate Profile</th>
                  <th className="py-3 px-4">Account Status</th>
                  <th className="py-3 px-4">Subscription Plan</th>
                  <th className="py-3 px-4 text-center">ATS &amp; Applications</th>
                  <th className="py-3 px-4 text-center">Admin Notes</th>
                  <th className="py-3 px-5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs font-medium text-slate-700">
                {filteredUsers.map((u) => (
                  <tr key={u.id} className="hover:bg-slate-50/60 transition-colors group">
                    
                    {/* Candidate Identity */}
                    <td className="py-3.5 px-5 cursor-pointer" onClick={() => openCandidateDossier(u, 'profile')}>
                      <div className="flex items-center gap-3">
                        <img 
                          src={u.avatarUrl} 
                          alt={u.name} 
                          className="w-9 h-9 rounded-full object-cover border border-slate-200 shadow-2xs shrink-0" 
                        />
                        <div className="min-w-0">
                          <div className="font-extrabold text-slate-900 flex items-center gap-1.5 group-hover:text-[#FF5400] transition-colors">
                            <span className="truncate">{u.name}</span>
                            {u.plan === 'VIP' && <Crown className="w-3.5 h-3.5 text-amber-500 fill-amber-500 shrink-0" />}
                            {u.plan === 'Pro' && <Zap className="w-3.5 h-3.5 text-[#FF5400] fill-[#FF5400] shrink-0" />}
                          </div>
                          <div className="text-[11px] text-slate-500 flex items-center gap-1.5 mt-0.5 truncate">
                            <span className="truncate">{u.email}</span>
                            <span>•</span>
                            <span className="text-slate-400 truncate">{u.role}</span>
                          </div>
                        </div>
                      </div>
                    </td>

                    {/* Status Pill */}
                    <td className="py-3.5 px-4">
                      {u.status === 'blocked' ? (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-rose-50 text-rose-700 border border-rose-200 rounded-full font-bold text-[10px] uppercase tracking-wider">
                          <Ban className="w-3 h-3 text-rose-600" /> Blocked
                        </span>
                      ) : u.status === 'suspended' ? (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-amber-50 text-amber-700 border border-amber-200 rounded-full font-bold text-[10px] uppercase tracking-wider">
                          <ShieldAlert className="w-3 h-3 text-amber-600" /> Suspended
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-full font-bold text-[10px] uppercase tracking-wider">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" /> Active
                        </span>
                      )}
                    </td>

                    {/* Subscription Plan */}
                    <td className="py-3.5 px-4">
                      {u.plan === 'VIP' && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-amber-50 text-amber-800 border border-amber-200/80 rounded-full font-bold text-[10px] uppercase tracking-wider">
                          <Crown className="w-3 h-3 fill-amber-500 text-amber-500" /> VIP Plan
                        </span>
                      )}
                      {u.plan === 'Pro' && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-[#F9E2E1] text-[#FF5400] border border-[#FF5400]/35 rounded-full font-bold text-[10px] uppercase tracking-wider">
                          <Zap className="w-3 h-3 fill-[#FF5400] text-[#FF5400]" /> Pro Plan
                        </span>
                      )}
                      {u.plan === 'Free' && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-slate-100 text-slate-600 border border-slate-200 rounded-full font-bold text-[10px] uppercase tracking-wider">
                          Free Starter
                        </span>
                      )}
                    </td>

                    {/* Applications & ATS Scans Activity */}
                    <td className="py-3.5 px-4 text-center">
                      <div className="inline-flex items-center gap-1.5">
                        <span className="px-2 py-0.5 rounded-md bg-slate-50 border border-slate-200 text-[11px] font-bold text-slate-700" title="Applications Submitted">
                          {u.applicationsCount} jobs
                        </span>
                        <span className="px-2 py-0.5 rounded-md bg-slate-50 border border-slate-200 text-[11px] font-bold text-slate-500" title="ATS Scans Used">
                          {u.atsScansUsed} scans
                        </span>
                      </div>
                    </td>

                    {/* Notes Badge */}
                    <td className="py-3.5 px-4 text-center">
                      <WaterButton
                        onClick={() => openCandidateDossier(u, 'notes')}
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                          (u.notesCount || 0) > 0
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100'
                            : 'bg-slate-50 text-slate-500 hover:text-slate-800 border border-slate-200 hover:bg-slate-100'
                        }`}
                        title="View or add internal notes for this candidate"
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                        <span>{u.notesCount || 0}</span>
                      </WaterButton>
                    </td>

                    {/* Quick Administrative Actions */}
                    <td className="py-3.5 px-5 text-right whitespace-nowrap">
                      <div className="flex items-center justify-end gap-1.5">
                        
                        {/* Inspect Dossier */}
                        <WaterButton
                          onClick={() => openCandidateDossier(u, 'profile')}
                          className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 hover:text-slate-900 font-bold rounded-lg text-xs border border-slate-200 transition-all cursor-pointer flex items-center gap-1"
                          title="Open Candidate 360° Dossier"
                        >
                          <Eye className="w-3.5 h-3.5 text-[#FF5400]" />
                          <span>Inspect</span>
                        </WaterButton>

                        {/* Promote to Pro */}
                        <WaterButton
                          disabled={updatingUserId === u.id || u.plan === 'Pro'}
                          onClick={() => handlePlanChange(u, 'Pro')}
                          className={`px-2 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                            u.plan === 'Pro' 
                              ? 'bg-[#F9E2E1] text-[#ffb399] cursor-default opacity-50 border border-transparent' 
                              : 'bg-[#F9E2E1] hover:bg-[#FF5400] text-[#FF5400] hover:text-white border border-[#FF5400]/35'
                          }`}
                          title="Promote User to Pro Plan (₹499/mo)"
                        >
                          + Pro
                        </WaterButton>

                        {/* Promote to VIP */}
                        <WaterButton
                          disabled={updatingUserId === u.id || u.plan === 'VIP'}
                          onClick={() => handlePlanChange(u, 'VIP')}
                          className={`px-2 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                            u.plan === 'VIP' 
                              ? 'bg-amber-50 text-amber-400 cursor-default opacity-50 border border-transparent' 
                              : 'bg-amber-50 hover:bg-amber-500 text-amber-800 hover:text-slate-950 border border-amber-200'
                          }`}
                          title="Promote User to VIP Plan (₹1,499/mo)"
                        >
                          + VIP
                        </WaterButton>

                        {/* Block / Unblock */}
                        {u.status === 'blocked' ? (
                          <WaterButton
                            disabled={updatingUserId === u.id}
                            onClick={() => handleStatusChange(u, 'active', 'Reinstated by admin')}
                            className="px-2.5 py-1 bg-emerald-50 hover:bg-emerald-600 text-emerald-700 hover:text-white border border-emerald-200 rounded-lg text-xs font-bold transition-all cursor-pointer"
                            title="Unblock Candidate"
                          >
                            Unblock
                          </WaterButton>
                        ) : (
                          <WaterButton
                            disabled={updatingUserId === u.id}
                            onClick={() => handleStatusChange(u, 'blocked', 'Suspended by admin')}
                            className="p-1.5 bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 rounded-lg text-xs font-bold transition-all cursor-pointer"
                            title="Block candidate account"
                          >
                            <Ban className="w-3.5 h-3.5" />
                          </WaterButton>
                        )}

                      </div>
                    </td>
                  </tr>
                ))}

                {filteredUsers.length === 0 && (
                  <tr>
                    <td colSpan={6} className="py-16 text-center text-slate-500 font-medium">
                      {isDbLoading ? (
                        <div className="flex items-center justify-center gap-2">
                          <RefreshCw className="w-4 h-4 animate-spin text-[#FF5400]" />
                          <span>Querying verified candidate records...</span>
                        </div>
                      ) : (
                        <div className="space-y-1">
                          <p className="font-bold text-slate-900">No candidates match your filter</p>
                          <p className="text-xs text-slate-500">Try adjusting your search keywords or tier filter.</p>
                        </div>
                      )}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Table Footer */}
          <div className="p-4 bg-slate-50/75 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 font-medium gap-2">
            <span>Showing <strong className="text-slate-800">{filteredUsers.length}</strong> of <strong className="text-slate-800">{users.length}</strong> authenticated records</span>
            <span>Last Database Sync: <strong className="text-slate-700">{lastSyncTime}</strong></span>
            <span className="text-emerald-700 font-bold flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Live Telemetry Stream
            </span>
          </div>

        </div>
      )}

      {/* ========================================================================= */}
      {/* VIEW 2: AUTO-APPLY EARLY ACCESS REVIEW                                    */}
      {/* ========================================================================= */}
      {adminSection === 'earlyAccess' && (
        <div className="bg-white border border-slate-200/80 rounded-2xl sm:rounded-3xl shadow-xs overflow-hidden">
          
          <div className="p-5 border-b border-slate-200/80 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-50/50">
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base sm:text-lg font-black text-slate-900 tracking-tight font-display">
                  Auto-Apply Developer Cohort Applications
                </h2>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-[#F9E2E1] text-[#FF5400] border border-[#FF5400]/25">
                  Chrome Extension Access
                </span>
              </div>
              <p className="text-xs text-slate-500 font-medium mt-0.5">
                Review candidate applications. When approved, candidate automatically unlocks the extension ZIP and developer setup instructions.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <div className="relative min-w-[220px]">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search applicants, roles, purpose..."
                  value={requestSearch}
                  onChange={(e) => setRequestSearch(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#FF5400] focus:ring-2 focus:ring-[#FF5400]/10 shadow-2xs"
                />
              </div>

              <div className="flex bg-slate-100 border border-slate-200/80 p-1 rounded-xl gap-1">
                {(['All', 'pending', 'approved', 'rejected'] as const).map((filter) => (
                  <WaterButton
                    key={filter}
                    onClick={() => setRequestFilter(filter)}
                    className={`px-3 py-1 rounded-lg text-xs font-bold capitalize transition-all cursor-pointer ${
                      requestFilter === filter
                        ? 'bg-white text-[#FF5400] shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {filter === 'pending' && pendingRequestsCount > 0
                      ? `Pending (${pendingRequestsCount})`
                      : filter}
                  </WaterButton>
                ))}
              </div>

              <a
                href="/jobmerge-extension.zip"
                download
                className="px-3 py-2 bg-[#F9E2E1] hover:bg-[#F9E2E1]/80 text-[#FF5400] border border-[#FF5400]/35 text-xs font-bold rounded-xl transition-all flex items-center gap-1.5 shadow-2xs"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Extension (.zip)</span>
              </a>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200/80 text-[10px] font-black uppercase text-slate-500 tracking-wider">
                  <th className="py-3 px-5">Applicant</th>
                  <th className="py-3 px-4">Target Role</th>
                  <th className="py-3 px-4">Use Case &amp; Purpose</th>
                  <th className="py-3 px-4 text-center">Status</th>
                  <th className="py-3 px-4 text-center">Date</th>
                  <th className="py-3 px-5 text-right">Approval Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs font-medium text-slate-700">
                {filteredRequests.map((req) => (
                  <tr key={req.id} className="hover:bg-slate-50/60 transition-colors">
                    <td className="py-3.5 px-5">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-xl bg-[#F9E2E1] border border-[#FF5400]/25 text-[#FF5400] flex items-center justify-center font-bold text-xs shrink-0">
                          {req.name ? req.name.charAt(0).toUpperCase() : 'C'}
                        </div>
                        <div className="min-w-0">
                          <p className="font-bold text-slate-900 text-xs truncate">{req.name || 'Candidate'}</p>
                          <p className="text-slate-500 text-[11px] truncate">{req.email}</p>
                        </div>
                      </div>
                    </td>

                    <td className="py-3.5 px-4 font-bold text-slate-800">
                      {req.targetRole || 'Professional'}
                    </td>

                    <td className="py-3.5 px-4 max-w-sm">
                      <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed bg-slate-50 p-2 rounded-lg border border-slate-200/70">
                        {req.purpose || 'No description provided'}
                      </p>
                    </td>

                    <td className="py-3.5 px-4 text-center">
                      {req.status === 'approved' && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-emerald-50 text-emerald-700 border border-emerald-200">
                          <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                          <span>Approved</span>
                        </span>
                      )}
                      {req.status === 'pending' && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-amber-50 text-amber-700 border border-amber-200">
                          <Clock className="w-3 h-3 text-amber-600 animate-pulse" />
                          <span>In Review</span>
                        </span>
                      )}
                      {req.status === 'rejected' && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-rose-50 text-rose-700 border border-rose-200">
                          <X className="w-3 h-3 text-rose-600" />
                          <span>Rejected</span>
                        </span>
                      )}
                    </td>

                    <td className="py-3.5 px-4 text-center text-slate-500 text-[11px] whitespace-nowrap">
                      {req.createdAt ? new Date(req.createdAt).toLocaleDateString() : 'Recent'}
                    </td>

                    <td className="py-3.5 px-5 text-right whitespace-nowrap">
                      <div className="flex items-center justify-end gap-1.5">
                        {req.status !== 'approved' && (
                          <WaterButton
                            onClick={() => handleUpdateEarlyAccessStatus(req.id, 'approve', req.name)}
                            className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center gap-1 cursor-pointer transition-all shadow-2xs active:scale-95"
                          >
                            <Check className="w-3.5 h-3.5" />
                            <span>Approve</span>
                          </WaterButton>
                        )}
                        {req.status === 'pending' && (
                          <WaterButton
                            onClick={() => handleUpdateEarlyAccessStatus(req.id, 'reject', req.name)}
                            className="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-rose-50 text-slate-600 hover:text-rose-600 border border-slate-200 font-bold text-xs transition-all cursor-pointer"
                          >
                            Reject
                          </WaterButton>
                        )}
                        {req.status === 'approved' && (
                          <WaterButton
                            onClick={() => handleUpdateEarlyAccessStatus(req.id, 'reject', req.name)}
                            className="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-bold transition-all cursor-pointer"
                            title="Revoke access"
                          >
                            Revoke
                          </WaterButton>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}

                {filteredRequests.length === 0 && (
                  <tr>
                    <td colSpan={6} className="py-16 text-center text-slate-500">
                      <div className="flex flex-col items-center justify-center gap-2">
                        <Sparkles className="w-8 h-8 text-slate-400" />
                        <p className="font-bold text-sm text-slate-800">No early access requests pending</p>
                        <p className="text-xs text-slate-500 max-w-sm">
                          {requestSearch
                            ? `No requests match "${requestSearch}".`
                            : 'When candidates submit early access applications, they will appear here for verification.'}
                        </p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="p-4 bg-slate-50/75 border-t border-slate-200 text-xs text-slate-500">
            Showing {filteredRequests.length} candidate requests. Approved candidates unlock Chrome Developer Mode package.
          </div>

        </div>
      )}

      {/* ========================================================================= */}
      {/* VIEW 3: DEDICATED ADMIN NOTES & AUDIT TRAIL LEDGER                        */}
      {/* ========================================================================= */}
      {adminSection === 'notesLedger' && (
        <div className="bg-white border border-slate-200/80 rounded-2xl sm:rounded-3xl shadow-xs overflow-hidden space-y-5 p-6">
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200/80 pb-5">
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base sm:text-lg font-black text-slate-900 tracking-tight font-display">
                  Platform Internal Notes &amp; Audit Records
                </h2>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-emerald-50 text-emerald-700 border border-emerald-200">
                  Team Governance
                </span>
              </div>
              <p className="text-xs text-slate-500 font-medium mt-0.5">
                Centralized ledger of reviewer annotations, candidate interview notes, compliance warnings, and system logs.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <div className="relative min-w-[240px]">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search notes or candidate emails..."
                  value={notesSearch}
                  onChange={(e) => setNotesSearch(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#FF5400] focus:ring-2 focus:ring-[#FF5400]/10 shadow-2xs"
                />
              </div>

              <div className="flex bg-slate-100 border border-slate-200/80 p-1 rounded-xl gap-1">
                {(['All', 'General', 'Interview', 'Compliance', 'VIP Support'] as const).map((cat) => (
                  <WaterButton
                    key={cat}
                    onClick={() => setNotesCategoryFilter(cat)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      notesCategoryFilter === cat
                        ? 'bg-white text-[#FF5400] shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {cat}
                  </WaterButton>
                ))}
              </div>
            </div>
          </div>

          {/* Notes Cards List */}
          {filteredNotes.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredNotes.map((note) => (
                <div 
                  key={note.id}
                  className="p-4 bg-white border border-slate-200/80 rounded-2xl flex flex-col justify-between space-y-3 hover:border-slate-300 transition-all shadow-xs group"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className={`px-2 py-0.5 rounded-md text-[10px] font-black uppercase tracking-wider ${
                        note.category === 'Compliance' ? 'bg-rose-50 text-rose-700 border border-rose-200' :
                        note.category === 'VIP Support' ? 'bg-amber-50 text-amber-700 border border-amber-200' :
                        note.category === 'Interview' ? 'bg-[#F9E2E1] text-[#FF5400] border border-[#FF5400]/35' :
                        'bg-slate-100 text-slate-700 border border-slate-200'
                      }`}>
                        {note.category}
                      </span>
                      <span className="text-[10px] text-slate-400 font-mono">
                        {new Date(note.createdAt).toLocaleDateString()}
                      </span>
                    </div>

                    <p className="text-xs text-slate-700 leading-relaxed whitespace-pre-wrap">
                      {note.note}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px]">
                    <span className="font-bold text-[#FF5400] truncate max-w-[180px]">
                      {note.targetUserEmail}
                    </span>
                    <WaterButton
                      onClick={() => handleDeleteNote(note.id, note.targetUserEmail)}
                      className="text-slate-400 hover:text-rose-600 p-1 rounded transition-colors cursor-pointer"
                      title="Delete note"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </WaterButton>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="py-16 text-center bg-slate-50/50 rounded-2xl border border-slate-200/60 space-y-2">
              <MessageSquare className="w-8 h-8 text-slate-400 mx-auto" />
              <p className="font-bold text-slate-800 text-sm">No internal notes logged</p>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                Open any candidate dossier from Candidate Governance to attach structured reviewer notes and tags.
              </p>
            </div>
          )}

        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL: CANDIDATE 360° DOSSIER COMMAND MODAL                                */}
      {/* ========================================================================= */}
      {selectedUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white w-full max-w-4xl rounded-2xl sm:rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[92vh]">
            
            {/* Modal Header */}
            <div className="p-5 sm:p-6 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
              <div className="flex items-center gap-3.5 min-w-0">
                <img 
                  src={selectedUser.avatarUrl} 
                  alt={selectedUser.name} 
                  className="w-12 h-12 rounded-2xl object-cover border border-slate-200 shadow-xs shrink-0"
                />
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h2 className="text-lg font-black text-slate-900 font-display truncate">{selectedUser.name}</h2>
                    {selectedUser.plan === 'VIP' && (
                      <span className="px-2 py-0.5 bg-amber-50 text-amber-800 border border-amber-200/80 rounded-full text-[10px] font-black uppercase tracking-wider">
                        VIP Tier
                      </span>
                    )}
                    {selectedUser.plan === 'Pro' && (
                      <span className="px-2 py-0.5 bg-[#F9E2E1] text-[#FF5400] border border-[#FF5400]/35 rounded-full text-[10px] font-black uppercase tracking-wider">
                        Pro Tier
                      </span>
                    )}
                    {selectedUser.status === 'blocked' && (
                      <span className="px-2 py-0.5 bg-rose-50 text-rose-700 border border-rose-200 rounded-full text-[10px] font-black uppercase tracking-wider">
                        BLOCKED
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5 flex items-center gap-2 truncate">
                    <span className="text-slate-600 font-medium">{selectedUser.email}</span>
                    <span>•</span>
                    <span className="text-[#FF5400] font-semibold">{selectedUser.role}</span>
                  </p>
                </div>
              </div>

              <WaterButton 
                onClick={() => setSelectedUser(null)}
                className="w-8 h-8 rounded-xl bg-white hover:bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-500 hover:text-slate-800 transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </WaterButton>
            </div>

            {/* Dossier Tabs Navigation */}
            <div className="flex border-b border-slate-200 bg-slate-50/70 px-5 gap-1 pt-2 overflow-x-auto scrollbar-thin">
              {[
                { id: 'profile', label: 'Overview & Bio', icon: Users },
                { id: 'notes', label: `Internal Notes (${dossierData?.notes?.length || selectedUser.notesCount || 0})`, icon: MessageSquare },
                { id: 'applications', label: `Applications (${dossierData?.applications?.length || selectedUser.applicationsCount})`, icon: Briefcase },
                { id: 'resumes', label: `Resumes (${dossierData?.resumes?.length || selectedUser.resumesCount})`, icon: FileText },
                { id: 'governance', label: 'Plan & Danger Zone', icon: ShieldCheck }
              ].map(tab => {
                const Icon = tab.icon;
                const active = dossierTab === tab.id;
                return (
                  <WaterButton
                    key={tab.id}
                    onClick={() => setDossierTab(tab.id as any)}
                    className={`flex items-center gap-1.5 px-3.5 py-2 font-bold text-xs rounded-t-xl transition-all cursor-pointer border-b-2 whitespace-nowrap ${
                      active 
                        ? 'bg-white text-[#FF5400] border-[#FF5400] shadow-2xs' 
                        : 'text-slate-500 hover:text-slate-800 border-transparent hover:bg-slate-100/60'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{tab.label}</span>
                  </WaterButton>
                );
              })}
            </div>

            {/* Dossier Content Body */}
            <div className="p-6 overflow-y-auto flex-1 space-y-6 text-slate-700">
              
              {/* Tab 1: Profile & Bio */}
              {dossierTab === 'profile' && (
                <div className="space-y-6">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
                    <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl">
                      <span className="text-[10px] font-bold uppercase text-slate-500 tracking-wider">Experience</span>
                      <p className="text-base font-black text-slate-900 mt-1">
                        {dossierData?.profile?.experience_years || selectedUser.experienceYears || 0} Years
                      </p>
                    </div>
                    <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl">
                      <span className="text-[10px] font-bold uppercase text-slate-500 tracking-wider">Target Compensation</span>
                      <p className="text-base font-black text-slate-900 mt-1 truncate">
                        {dossierData?.profile?.desired_salary || selectedUser.desiredSalary || 'Flexible'}
                      </p>
                    </div>
                    <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl">
                      <span className="text-[10px] font-bold uppercase text-slate-500 tracking-wider">ATS Scans Run</span>
                      <p className="text-base font-black text-slate-900 mt-1">
                        {selectedUser.atsScansUsed} Scans
                      </p>
                    </div>
                    <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl">
                      <span className="text-[10px] font-bold uppercase text-slate-500 tracking-wider">Auto-Applies</span>
                      <p className="text-base font-black text-slate-900 mt-1">
                        {selectedUser.autoAppliesUsed} Runs
                      </p>
                    </div>
                  </div>

                  {/* Skills tags */}
                  <div>
                    <h3 className="text-[10px] font-black uppercase text-slate-500 tracking-wider mb-2">Verified Skill Set</h3>
                    <div className="flex flex-wrap gap-1.5">
                      {(dossierData?.profile?.skills || selectedUser.skills || []).length > 0 ? (
                        (dossierData?.profile?.skills || selectedUser.skills || []).map((s: string) => (
                          <span key={s} className="px-2.5 py-1 bg-[#F9E2E1] border border-[#FF5400]/25 text-[#FF5400] text-xs font-bold rounded-lg">
                            {s}
                          </span>
                        ))
                      ) : (
                        <span className="text-xs text-slate-400 italic">No skills listed yet on profile.</span>
                      )}
                    </div>
                  </div>

                  {/* Resume Content */}
                  <div>
                    <h3 className="text-[10px] font-black uppercase text-slate-500 tracking-wider mb-2">Primary Stored Resume Content</h3>
                    <div className="p-4 bg-slate-50 text-slate-700 font-mono text-xs rounded-xl max-h-56 overflow-y-auto whitespace-pre-wrap leading-relaxed border border-slate-200">
                      {dossierData?.profile?.resume_text || 'No raw resume text stored.'}
                    </div>
                  </div>
                </div>
              )}

              {/* Tab 2: Internal Admin Notes Section */}
              {dossierTab === 'notes' && (
                <div className="space-y-5">
                  {/* Note Creator Form */}
                  <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-3">
                    <div className="flex items-center justify-between">
                      <h4 className="text-xs font-black uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                        <MessageSquare className="w-3.5 h-3.5 text-[#FF5400]" />
                        <span>Log Internal Admin Note</span>
                      </h4>
                      <div className="flex gap-1.5">
                        {(['General', 'Interview', 'Compliance', 'VIP Support'] as const).map(cat => (
                          <WaterButton
                            key={cat}
                            type="button"
                            onClick={() => setNewNoteCategory(cat)}
                            className={`px-2 py-0.5 rounded-md text-[10px] font-bold transition-all cursor-pointer ${
                              newNoteCategory === cat 
                                ? 'bg-[#FF5400] text-white' 
                                : 'bg-white border border-slate-200 text-slate-600 hover:text-slate-900'
                            }`}
                          >
                            {cat}
                          </WaterButton>
                        ))}
                      </div>
                    </div>

                    <textarea
                      rows={3}
                      value={newNoteText}
                      onChange={(e) => setNewNoteText(e.target.value)}
                      placeholder="Add interviewer notes, salary expectations, verification remarks, or moderation tags..."
                      className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#FF5400] focus:ring-2 focus:ring-[#FF5400]/10 resize-none shadow-2xs"
                    />

                    <div className="flex justify-end">
                      <WaterButton
                        onClick={() => handleAddNote(selectedUser.email)}
                        disabled={isSubmittingNote || !newNoteText.trim()}
                        className="px-4 py-2 bg-[#FF5400] hover:bg-[#e04800] disabled:opacity-50 text-white font-bold text-xs rounded-xl flex items-center gap-1.5 cursor-pointer transition-all shadow-xs"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>{isSubmittingNote ? 'Saving...' : 'Save Note'}</span>
                      </WaterButton>
                    </div>
                  </div>

                  {/* Notes List */}
                  <div className="space-y-3">
                    <h4 className="text-[10px] font-black uppercase tracking-wider text-slate-500">
                      Historical Notes &amp; Observations
                    </h4>

                    {(dossierData?.notes && dossierData.notes.length > 0) ? (
                      <div className="space-y-2.5">
                        {dossierData.notes.map((note) => (
                          <div key={note.id} className="p-3.5 bg-white border border-slate-200 rounded-xl space-y-2 shadow-2xs">
                            <div className="flex items-center justify-between">
                              <span className="px-2 py-0.5 rounded bg-[#F9E2E1] border border-[#FF5400]/25 text-[#FF5400] text-[10px] font-bold">
                                {note.category}
                              </span>
                              <div className="flex items-center gap-3">
                                <span className="text-[10px] text-slate-400 font-mono">
                                  {new Date(note.createdAt).toLocaleString()}
                                </span>
                                <WaterButton
                                  onClick={() => handleDeleteNote(note.id, selectedUser.email)}
                                  className="text-slate-400 hover:text-rose-600 transition-colors cursor-pointer"
                                  title="Delete note"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </WaterButton>
                              </div>
                            </div>
                            <p className="text-xs text-slate-700 leading-relaxed whitespace-pre-wrap">
                              {note.note}
                            </p>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-8 bg-slate-50 rounded-xl border border-slate-200/60 text-xs text-slate-400">
                        No internal notes recorded yet for this candidate.
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Tab 3: Applications Trail */}
              {dossierTab === 'applications' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-bold text-slate-900">Application Trail (Manual + Auto-Apply Extension)</h3>
                    <span className="text-xs text-slate-500">Total: {dossierData?.applications?.length || 0} jobs</span>
                  </div>

                  {dossierData?.applications && dossierData.applications.length > 0 ? (
                    <div className="border border-slate-200 rounded-xl overflow-hidden shadow-2xs">
                      <table className="w-full text-left text-xs">
                        <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase text-[10px]">
                          <tr>
                            <th className="py-2.5 px-4">Role Title</th>
                            <th className="py-2.5 px-4">Company</th>
                            <th className="py-2.5 px-4">Applied Date</th>
                            <th className="py-2.5 px-4">Status</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {dossierData.applications.map((app: any, idx: number) => (
                            <tr key={app.id || idx} className="hover:bg-slate-50/60">
                              <td className="py-2.5 px-4 font-bold text-slate-900">{app.job_title}</td>
                              <td className="py-2.5 px-4 text-slate-600">{app.company}</td>
                              <td className="py-2.5 px-4 text-slate-400">{app.applied_date}</td>
                              <td className="py-2.5 px-4">
                                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#F9E2E1] text-[#FF5400] border border-[#FF5400]/25">
                                  {app.status || 'Applied'}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : (
                    <div className="text-center py-10 bg-slate-50 rounded-xl text-slate-400 text-xs font-medium">
                      No applications recorded yet for this candidate.
                    </div>
                  )}
                </div>
              )}

              {/* Tab 4: Resumes */}
              {dossierTab === 'resumes' && (
                <div className="space-y-4">
                  <h3 className="text-xs font-bold text-slate-900">Stored Resumes in Supabase</h3>
                  {dossierData?.resumes && dossierData.resumes.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {dossierData.resumes.map((r: any) => (
                        <div key={r.id} className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between">
                          <div>
                            <p className="font-bold text-slate-900 text-xs">{r.title || r.file_name || 'Resume'}</p>
                            <p className="text-[11px] text-slate-500 mt-0.5">Template: {r.template_id || 'Modern'}</p>
                          </div>
                          <span className="text-[10px] text-slate-400 font-mono">
                            {r.created_at ? new Date(r.created_at).toLocaleDateString() : ''}
                          </span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-10 bg-slate-50 rounded-xl text-slate-400 text-xs font-medium">
                      No tailored resume documents created yet.
                    </div>
                  )}
                </div>
              )}

              {/* Tab 5: Governance & Danger Zone */}
              {dossierTab === 'governance' && (
                <div className="space-y-5">
                  {/* Plan Promotion */}
                  <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-2.5">
                    <h3 className="text-xs font-black uppercase text-[#FF5400] tracking-wider flex items-center gap-1.5">
                      <Crown className="w-4 h-4 text-amber-500" />
                      Plan Tier Assignment
                    </h3>
                    <p className="text-xs text-slate-500">
                      Promote or demote candidate tier. Updates will instantly broadcast live to the candidate's active session.
                    </p>
                    <div className="flex flex-wrap gap-2 pt-1">
                      <WaterButton
                        onClick={() => handlePlanChange(selectedUser, 'Free')}
                        disabled={selectedUser.plan === 'Free'}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                          selectedUser.plan === 'Free' ? 'bg-slate-200 text-slate-500 cursor-default' : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 shadow-2xs'
                        }`}
                      >
                        Free Starter
                      </WaterButton>
                      <WaterButton
                        onClick={() => handlePlanChange(selectedUser, 'Pro')}
                        disabled={selectedUser.plan === 'Pro'}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                          selectedUser.plan === 'Pro' ? 'bg-[#FF5400] text-white cursor-default shadow-xs' : 'bg-[#F9E2E1] hover:bg-[#FF5400] hover:text-white text-[#FF5400] border border-[#FF5400]/35'
                        }`}
                      >
                        ⚡ Job Hunter Pro (₹499)
                      </WaterButton>
                      <WaterButton
                        onClick={() => handlePlanChange(selectedUser, 'VIP')}
                        disabled={selectedUser.plan === 'VIP'}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                          selectedUser.plan === 'VIP' ? 'bg-amber-500 text-white cursor-default shadow-xs' : 'bg-amber-50 hover:bg-amber-500 hover:text-white text-amber-800 border border-amber-200'
                        }`}
                      >
                        👑 Career Accelerator VIP (₹1,499)
                      </WaterButton>
                    </div>
                  </div>

                  {/* Quota Reset */}
                  <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-2.5">
                    <h3 className="text-xs font-black uppercase text-slate-700 tracking-wider flex items-center gap-1.5">
                      <RotateCcw className="w-4 h-4 text-slate-500" />
                      Usage &amp; Quota Overrides
                    </h3>
                    <p className="text-xs text-slate-500">
                      Reset quota usage counters for ATS scans or Auto-Applies.
                    </p>
                    <div className="flex gap-2">
                      <WaterButton
                        onClick={() => handleResetUsage(selectedUser, 'atsScans')}
                        className="px-3 py-1.5 bg-white hover:bg-slate-100 text-slate-700 font-bold text-xs rounded-xl border border-slate-200 cursor-pointer shadow-2xs"
                      >
                        Reset ATS Scans to 0
                      </WaterButton>
                      <WaterButton
                        onClick={() => handleResetUsage(selectedUser, 'autoApplies')}
                        className="px-3 py-1.5 bg-white hover:bg-slate-100 text-slate-700 font-bold text-xs rounded-xl border border-slate-200 cursor-pointer shadow-2xs"
                      >
                        Reset Auto-Applies to 0
                      </WaterButton>
                    </div>
                  </div>

                  {/* Danger Zone */}
                  <div className="p-4 bg-rose-50/70 border border-rose-200 rounded-2xl space-y-2.5">
                    <h3 className="text-xs font-black uppercase text-rose-800 tracking-wider flex items-center gap-1.5">
                      <AlertTriangle className="w-4 h-4 text-rose-600" />
                      Account Access Moderation
                    </h3>
                    <p className="text-xs text-rose-700/90">
                      Blocking a user revokes their API access and prevents further automatic application submissions.
                    </p>

                    <div className="space-y-2 pt-1">
                      <input 
                        type="text" 
                        placeholder="Reason for block or suspension..."
                        value={statusChangeReason}
                        onChange={(e) => setStatusChangeReason(e.target.value)}
                        className="w-full px-3 py-2 bg-white border border-rose-300 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-rose-500 focus:ring-2 focus:ring-rose-500/10 shadow-2xs"
                      />
                      <div className="flex gap-2 pt-1">
                        {selectedUser.status === 'blocked' ? (
                          <WaterButton
                            onClick={() => handleStatusChange(selectedUser, 'active', 'Reinstated by admin')}
                            className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl cursor-pointer shadow-2xs"
                          >
                            Unblock Candidate Account
                          </WaterButton>
                        ) : (
                          <>
                            <WaterButton
                              onClick={() => handleStatusChange(selectedUser, 'suspended', statusChangeReason)}
                              className="px-3.5 py-2 bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs rounded-xl cursor-pointer shadow-2xs"
                            >
                              Suspend Account
                            </WaterButton>
                            <WaterButton
                              onClick={() => handleStatusChange(selectedUser, 'blocked', statusChangeReason)}
                              className="px-3.5 py-2 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs rounded-xl cursor-pointer shadow-2xs"
                            >
                              Block Account Completely
                            </WaterButton>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )}

            </div>

            {/* Modal Footer */}
            <div className="p-4 bg-slate-50 border-t border-slate-200 flex justify-end">
              <WaterButton 
                onClick={() => setSelectedUser(null)}
                className="px-5 py-2 bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 font-bold text-xs rounded-xl transition-all cursor-pointer shadow-2xs"
              >
                Close Dossier
              </WaterButton>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
