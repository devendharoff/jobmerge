import React, { useState, useEffect } from 'react';
import { 
  Users, ShieldCheck, Zap, Crown, Search, Filter, ArrowUpRight, 
  CheckCircle2, RefreshCw, Sparkles, TrendingUp, DollarSign, Activity,
  Sliders, UserPlus, UserCheck, MoreVertical, Edit3, Ban, ShieldAlert,
  FileText, Briefcase, Download, ExternalLink, X, AlertTriangle, RotateCcw,
  Clock, MapPin, Mail, Phone, Award, Check, Eye
} from 'lucide-react';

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
  const [statusFilter, setStatusFilter] = useState<'All' | 'active' | 'blocked'>('All');
  const [updatingUserId, setUpdatingUserId] = useState<string | null>(null);
  const [isDbLoading, setIsDbLoading] = useState<boolean>(false);
  const [lastSyncTime, setLastSyncTime] = useState<string>('Never');

  // Candidate 360 Dossier Modal State
  const [selectedUser, setSelectedUser] = useState<AdminUser | null>(null);
  const [dossierLoading, setDossierLoading] = useState<boolean>(false);
  const [dossierData, setDossierData] = useState<{
    profile: any;
    applications: any[];
    resumes: any[];
    auditLogs: any[];
  } | null>(null);
  const [dossierTab, setDossierTab] = useState<'profile' | 'applications' | 'resumes' | 'governance'>('profile');
  const [statusChangeReason, setStatusChangeReason] = useState<string>('');

  // Early Access Program Requests State
  const [adminTab, setAdminTab] = useState<'candidates' | 'earlyAccess'>('candidates');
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

  // 1. Fetch Authoritative Platform Metrics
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
            showToast?.(`✅ Database Synced: ${realUsers.length} live registered candidates loaded.`);
          }
        }
      }
      await fetchMetrics();
    } catch (err) {
      console.warn("Could not fetch real database users:", err);
      showToast?.('⚠️ Failed to sync users from database.');
    } finally {
      setIsDbLoading(false);
    }
  };

  // Fetch Early Access Requests for Auto-Apply
  const fetchEarlyAccessRequests = async (showNotification = false) => {
    setIsLoadingRequests(true);
    try {
      const res = await fetch('/api/auto-apply/early-access?all=true');
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data.requests)) {
          setEarlyAccessRequests(data.requests);
          if (showNotification) {
            showToast?.(`✅ Loaded ${data.requests.length} early access requests.`);
          }
        }
      }
    } catch (err) {
      console.warn("Could not fetch early access requests:", err);
    } finally {
      setIsLoadingRequests(false);
    }
  };

  const handleUpdateEarlyAccessStatus = async (requestId: string, action: 'approve' | 'reject', candidateName?: string) => {
    try {
      const res = await fetch('/api/auto-apply/early-access', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action, requestId })
      });
      if (res.ok) {
        setEarlyAccessRequests(prev => prev.map(r => r.id === requestId ? { ...r, status: action === 'approve' ? 'approved' : 'rejected' } : r));
        if (action === 'approve') {
          showToast?.(`🎉 Access Approved: ${candidateName || 'Candidate'} can now download the extension and view developer setup instructions!`);
        } else {
          showToast?.(`ℹ️ Request rejected for ${candidateName || 'Candidate'}.`);
        }
      } else {
        showToast?.('⚠️ Failed to update early access status.');
      }
    } catch (_) {
      showToast?.('⚠️ Network error updating early access status.');
    }
  };

  useEffect(() => {
    fetchRealUsers();
    fetchEarlyAccessRequests();
  }, []);

  // 3. Load Candidate 360 Dossier
  const openCandidateDossier = async (userObj: AdminUser) => {
    setSelectedUser(userObj);
    setDossierTab('profile');
    setStatusChangeReason('');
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

  // 4. Handle Plan Mutation (Promote / Demote)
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
        showToast?.(`✨ Plan Updated: ${userObj.name} is now on ${planLabels[newPlan]}!`);
        fetchMetrics();
      } else {
        showToast?.('⚠️ Failed to update user plan on server.');
      }
    } catch (e) {
      showToast?.('⚠️ Network error updating user plan.');
    } finally {
      setUpdatingUserId(null);
    }
  };

  // 5. Handle Status Mutation (Block / Suspend / Unblock)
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
          active: `Account reinstated: ${userObj.name} is now active.`,
          suspended: `Account suspended: ${userObj.name} is temporarily frozen.`,
          blocked: `Account BLOCKED: ${userObj.name} has been restricted from platform access.`
        };
        showToast?.(statusMsgs[newStatus]);
        fetchMetrics();
      } else {
        showToast?.('⚠️ Failed to update account status.');
      }
    } catch (e) {
      showToast?.('⚠️ Network error updating user status.');
    } finally {
      setUpdatingUserId(null);
    }
  };

  // 6. Handle Reset Usage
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
        showToast?.(`🔄 Quota reset (${usageType}) for ${userObj.name}.`);
        fetchMetrics();
      }
    } catch (e) {
      showToast?.('⚠️ Network error resetting quota.');
    }
  };

  // 7. Export CSV
  const handleExportCSV = async () => {
    try {
      showToast?.('📥 Downloading candidate export CSV...');
      const res = await fetch('/api/admin/export?format=csv', {
        headers: getAdminAuthHeaders()
      });
      if (!res.ok) {
        showToast?.('⚠️ Failed to export candidates.');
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
      showToast?.('⚠️ Error during export.');
    }
  };

  // Filtered Users List
  const filteredUsers = users.filter(user => {
    const q = searchTerm.toLowerCase();
    const matchesSearch = 
      user.name.toLowerCase().includes(q) || 
      user.email.toLowerCase().includes(q) ||
      user.role.toLowerCase().includes(q) ||
      (user.skills && user.skills.some(s => s.toLowerCase().includes(q)));
    
    const matchesPlan = planFilter === 'All' || user.plan === planFilter;
    const matchesStatus = statusFilter === 'All' || 
      (statusFilter === 'active' && user.status === 'active') ||
      (statusFilter === 'blocked' && (user.status === 'blocked' || user.status === 'suspended'));

    return matchesSearch && matchesPlan && matchesStatus;
  });

  // Filtered Early Access Requests List
  const pendingRequestsCount = earlyAccessRequests.filter(r => r.status === 'pending').length;
  const filteredRequests = earlyAccessRequests.filter(req => {
    const q = requestSearch.toLowerCase();
    const matchesSearch = 
      (req.name || '').toLowerCase().includes(q) || 
      (req.email || '').toLowerCase().includes(q) ||
      (req.targetRole || '').toLowerCase().includes(q) ||
      (req.purpose || '').toLowerCase().includes(q);
    
    const matchesFilter = requestFilter === 'All' || req.status === requestFilter;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="max-w-7xl mx-auto space-y-8 animate-fade-in pb-16">
      
      {/* Top Banner Header */}
      <div className="bg-slate-900 rounded-3xl p-8 text-white relative overflow-hidden shadow-2xl border border-slate-800">
        <div className="absolute -right-12 -top-12 w-64 h-64 bg-[#4f46e5]/20 rounded-full blur-3xl" />
        <div className="absolute right-32 bottom-0 w-48 h-48 bg-purple-500/15 rounded-full blur-2xl" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-indigo-300 text-xs font-bold mb-3 border border-white/10">
              <ShieldCheck className="w-3.5 h-3.5 text-indigo-400" />
              <span>Super Admin Portal & Control Plane</span>
            </div>
            <h1 className="text-3xl font-black tracking-tight font-display text-white">
              Platform Administration & Candidate Governance
            </h1>
            <p className="text-gray-400 text-sm mt-1.5 max-w-xl">
              Inspect candidate 360° dossiers, promote subscriptions to <span className="text-indigo-400 font-bold">Pro</span> or <span className="text-amber-400 font-bold">VIP</span>, enforce account moderation, and monitor live Supabase telemetry.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button 
              onClick={() => fetchRealUsers(true)}
              disabled={isDbLoading}
              className="px-4 py-2.5 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white font-bold text-xs rounded-2xl border border-white/15 transition-all cursor-pointer flex items-center gap-2 active:scale-95 disabled:opacity-50"
            >
              <RefreshCw className={`w-4 h-4 ${isDbLoading ? 'animate-spin' : ''}`} />
              <span>{isDbLoading ? 'Syncing...' : 'Sync Database'}</span>
            </button>

            <button
              onClick={handleExportCSV}
              className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs rounded-2xl border border-slate-700 transition-all cursor-pointer flex items-center gap-2 active:scale-95 shadow-sm"
              title="Export all registered candidates as CSV"
            >
              <Download className="w-4 h-4 text-emerald-400" />
              <span>Export CSV</span>
            </button>

            <div className="px-4 py-2.5 bg-gradient-to-r from-[#4f46e5] to-indigo-600 rounded-2xl text-white text-xs font-extrabold flex items-center gap-2 shadow-lg shadow-[#4f46e5]/30">
              <Crown className="w-4 h-4 text-amber-300 fill-amber-300" />
              <span>Super Admin Active</span>
            </div>
          </div>
        </div>
      </div>

      {/* Real Metric Cards Row (Zero Mock Padding) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        
        {/* Metric 1: Total Registered Candidates */}
        <div className="bg-white rounded-3xl p-6 border border-gray-200/80 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold uppercase tracking-wider text-gray-400">Total Registered</span>
            <div className="w-10 h-10 rounded-2xl bg-indigo-50 text-[#4f46e5] flex items-center justify-center font-bold">
              <Users className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4 flex items-baseline justify-between">
            <span className="text-3xl font-black text-gray-900 font-display">
              {metrics ? metrics.totalUsers.toLocaleString() : users.length}
            </span>
            <span className="inline-flex items-center text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
              <CheckCircle2 className="w-3 h-3 mr-1" /> Live Supabase
            </span>
          </div>
          <p className="text-[11px] text-gray-400 font-medium mt-2">
            {metrics ? `${metrics.freeCount} Free • ${metrics.paidSubscribers} Paid` : 'Authenticated candidate records'}
          </p>
        </div>

        {/* Metric 2: Paid Subscribers */}
        <div className="bg-white rounded-3xl p-6 border border-gray-200/80 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold uppercase tracking-wider text-gray-400">Paid Subscribers</span>
            <div className="w-10 h-10 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center font-bold">
              <Crown className="w-5 h-5 fill-purple-600/20" />
            </div>
          </div>
          <div className="mt-4 flex items-baseline justify-between">
            <span className="text-3xl font-black text-gray-900 font-display">
              {metrics ? metrics.paidSubscribers : users.filter(u => u.plan !== 'Free').length}
            </span>
            <span className="inline-flex items-center text-xs font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full">
              {metrics ? metrics.conversionRate : '0%'} Conversion
            </span>
          </div>
          <p className="text-[11px] text-gray-400 font-medium mt-2">
            {metrics ? `${metrics.proCount} Pro • ${metrics.vipCount} VIP Plan Members` : 'Active paid subscriptions'}
          </p>
        </div>

        {/* Metric 3: Monthly Recurring Revenue */}
        <div className="bg-white rounded-3xl p-6 border border-gray-200/80 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold uppercase tracking-wider text-gray-400">Monthly Revenue</span>
            <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
              <DollarSign className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4 flex items-baseline justify-between">
            <span className="text-3xl font-black text-gray-900 font-display">
              ₹{(metrics ? metrics.estimatedMRR : 0).toLocaleString()}
            </span>
            <span className="inline-flex items-center text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
              <TrendingUp className="w-3 h-3 mr-1" /> Active MRR
            </span>
          </div>
          <p className="text-[11px] text-gray-400 font-medium mt-2">Razorpay Pro (₹499) + VIP (₹1,499)</p>
        </div>

        {/* Metric 4: Platform Applications & Resumes */}
        <div className="bg-white rounded-3xl p-6 border border-gray-200/80 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold uppercase tracking-wider text-gray-400">Tracked Applications</span>
            <div className="w-10 h-10 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
              <Activity className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4 flex items-baseline justify-between">
            <span className="text-3xl font-black text-gray-900 font-display">
              {metrics ? metrics.totalApplications : 0}
            </span>
            <span className="inline-flex items-center text-xs font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full">
              {metrics ? `${metrics.blockedCount} Blocked` : '0 Blocked'}
            </span>
          </div>
          <p className="text-[11px] text-gray-400 font-medium mt-2">
            {metrics ? `${metrics.totalResumes} Cloud Resumes Stored` : 'Real submission records'}
          </p>
        </div>

      </div>

      {/* Admin Section Tabs */}
      <div className="flex items-center gap-3 border-b border-gray-200/80 pb-2">
        <button
          onClick={() => setAdminTab('candidates')}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-extrabold transition-all cursor-pointer ${
            adminTab === 'candidates'
              ? 'bg-slate-900 text-white shadow-md'
              : 'bg-white hover:bg-gray-50 text-gray-600 border border-gray-200'
          }`}
        >
          <Users className="w-4 h-4" />
          <span>Candidate Governance</span>
          <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${adminTab === 'candidates' ? 'bg-white/20 text-white' : 'bg-gray-100 text-gray-700'}`}>
            {metrics ? metrics.totalUsers : users.length}
          </span>
        </button>

        <button
          onClick={() => {
            setAdminTab('earlyAccess');
            fetchEarlyAccessRequests();
          }}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-extrabold transition-all cursor-pointer ${
            adminTab === 'earlyAccess'
              ? 'bg-slate-900 text-white shadow-md'
              : 'bg-white hover:bg-gray-50 text-gray-600 border border-gray-200'
          }`}
        >
          <Sparkles className="w-4 h-4 text-amber-500" />
          <span>Auto-Apply Early Access</span>
          {pendingRequestsCount > 0 ? (
            <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-amber-500 text-white animate-pulse">
              {pendingRequestsCount} Pending
            </span>
          ) : (
            <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${adminTab === 'earlyAccess' ? 'bg-white/20 text-white' : 'bg-gray-100 text-gray-700'}`}>
              {earlyAccessRequests.length}
            </span>
          )}
        </button>
      </div>

      {/* Conditionally Render Section */}
      {adminTab === 'candidates' ? (
        /* User Management Section */
        <div className="bg-white rounded-3xl border border-gray-200/80 shadow-sm overflow-hidden">
        
        {/* Controls Toolbar */}
        <div className="p-6 border-b border-gray-100 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gray-50/50">
          <div>
            <h2 className="text-lg font-black text-gray-900 tracking-tight font-display">
              Registered Candidates & Access Governance
            </h2>
            <p className="text-xs text-gray-500 font-medium mt-0.5">
              Click any candidate to inspect their 360° profile, promote subscription tier, or moderate access.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Search Input */}
            <div className="relative min-w-[240px]">
              <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search by name, email, or role..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-white border border-gray-200 rounded-xl text-xs font-medium text-gray-900 focus:outline-none focus:border-[#4f46e5] focus:ring-2 focus:ring-[#4f46e5]/10 shadow-2xs"
              />
            </div>

            {/* Plan Filter Pills */}
            <div className="flex bg-gray-200/70 p-1 rounded-xl gap-1">
              {(['All', 'Free', 'Pro', 'VIP'] as const).map((filter) => (
                <button
                  key={filter}
                  onClick={() => setPlanFilter(filter)}
                  className={`px-3 py-1 rounded-lg text-xs font-extrabold transition-all cursor-pointer ${
                    planFilter === filter
                      ? 'bg-white text-gray-900 shadow-2xs'
                      : 'text-gray-500 hover:text-gray-900'
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>

            {/* Status Filter Pills */}
            <div className="flex bg-gray-200/70 p-1 rounded-xl gap-1">
              {(['All', 'active', 'blocked'] as const).map((s) => (
                <button
                  key={s}
                  onClick={() => setStatusFilter(s)}
                  className={`px-3 py-1 rounded-lg text-xs font-extrabold capitalize transition-all cursor-pointer ${
                    statusFilter === s
                      ? 'bg-white text-gray-900 shadow-2xs'
                      : 'text-gray-500 hover:text-gray-900'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Users Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200/80 text-[11px] font-black uppercase text-gray-400 tracking-wider">
                <th className="py-3.5 px-6">Candidate Profile</th>
                <th className="py-3.5 px-4">Account Status</th>
                <th className="py-3.5 px-4">Current Plan</th>
                <th className="py-3.5 px-4 text-center">Applications</th>
                <th className="py-3.5 px-4 text-center">ATS Scans</th>
                <th className="py-3.5 px-4">Auto-Apply</th>
                <th className="py-3.5 px-6 text-right">Administrative Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-xs font-medium text-gray-700">
              {filteredUsers.map((u) => (
                <tr key={u.id} className="hover:bg-indigo-50/30 transition-colors group">
                  {/* Candidate Profile */}
                  <td className="py-4 px-6 cursor-pointer" onClick={() => openCandidateDossier(u)}>
                    <div className="flex items-center gap-3">
                      <img src={u.avatarUrl} alt={u.name} className="w-9 h-9 rounded-full object-cover border border-gray-200 shadow-2xs" />
                      <div>
                        <div className="font-extrabold text-gray-900 font-display flex items-center gap-1.5 hover:text-[#4f46e5] transition-colors">
                          {u.name}
                          {u.plan === 'VIP' && <Crown className="w-3.5 h-3.5 text-amber-500 fill-amber-400" />}
                          {u.plan === 'Pro' && <Zap className="w-3.5 h-3.5 text-indigo-600 fill-indigo-500" />}
                        </div>
                        <div className="text-[11px] text-gray-400 flex items-center gap-2">
                          <span>{u.email}</span>
                          <span>•</span>
                          <span className="text-gray-500 font-medium">{u.role}</span>
                        </div>
                      </div>
                    </div>
                  </td>

                  {/* Status Badge */}
                  <td className="py-4 px-4">
                    {u.status === 'blocked' ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-red-50 text-red-700 border border-red-200 rounded-full font-black text-[10px] uppercase tracking-wider">
                        <Ban className="w-3 h-3" /> Blocked
                      </span>
                    ) : u.status === 'suspended' ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-amber-50 text-amber-700 border border-amber-200 rounded-full font-black text-[10px] uppercase tracking-wider">
                        <ShieldAlert className="w-3 h-3" /> Suspended
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-full font-black text-[10px] uppercase tracking-wider">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" /> Active
                      </span>
                    )}
                  </td>

                  {/* Current Plan Badge */}
                  <td className="py-4 px-4">
                    {u.plan === 'VIP' && (
                      <span className="inline-flex items-center gap-1 px-3 py-1 bg-amber-50 text-amber-700 border border-amber-200 rounded-full font-black text-[10px] uppercase tracking-wider shadow-2xs">
                        <Crown className="w-3 h-3 fill-amber-500" /> VIP Plan
                      </span>
                    )}
                    {u.plan === 'Pro' && (
                      <span className="inline-flex items-center gap-1 px-3 py-1 bg-indigo-50 text-indigo-700 border border-indigo-200 rounded-full font-black text-[10px] uppercase tracking-wider shadow-2xs">
                        <Zap className="w-3 h-3 fill-indigo-600" /> Pro Plan
                      </span>
                    )}
                    {u.plan === 'Free' && (
                      <span className="inline-flex items-center gap-1 px-3 py-1 bg-gray-100 text-gray-600 border border-gray-200 rounded-full font-black text-[10px] uppercase tracking-wider">
                        Free Starter
                      </span>
                    )}
                  </td>

                  {/* Applications count */}
                  <td className="py-4 px-4 text-center">
                    <span className="font-extrabold text-gray-800 bg-gray-100 px-2.5 py-1 rounded-lg">
                      {u.applicationsCount}
                    </span>
                  </td>

                  {/* ATS Scans */}
                  <td className="py-4 px-4 text-center">
                    <span className="font-extrabold text-gray-800 bg-gray-100 px-2.5 py-1 rounded-lg">
                      {u.atsScansUsed} scans
                    </span>
                  </td>

                  {/* Auto-Apply Status */}
                  <td className="py-4 px-4">
                    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold ${
                      u.autoApplyStatus === 'Active' ? 'bg-emerald-50 text-emerald-700' : 'bg-gray-100 text-gray-500'
                    }`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${u.autoApplyStatus === 'Active' ? 'bg-emerald-500 animate-pulse' : 'bg-gray-400'}`} />
                      {u.autoAppliesUsed > 0 ? `${u.autoAppliesUsed} runs` : 'Idle'}
                    </span>
                  </td>

                  {/* Administrative Actions */}
                  <td className="py-4 px-6 text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      
                      {/* Inspect Dossier Button */}
                      <button
                        onClick={() => openCandidateDossier(u)}
                        className="px-2.5 py-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-extrabold rounded-xl text-xs transition-all cursor-pointer flex items-center gap-1"
                        title="View Full 360° Candidate Dossier"
                      >
                        <Eye className="w-3.5 h-3.5 text-indigo-600" />
                        <span>Inspect</span>
                      </button>

                      {/* Promote to Pro */}
                      <button
                        disabled={updatingUserId === u.id || u.plan === 'Pro'}
                        onClick={() => handlePlanChange(u, 'Pro')}
                        className={`px-2 py-1 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${
                          u.plan === 'Pro' 
                            ? 'bg-indigo-50 text-indigo-400 cursor-default opacity-50' 
                            : 'bg-indigo-50 hover:bg-[#4f46e5] text-indigo-700 hover:text-white border border-indigo-200'
                        }`}
                        title="Promote User to Pro Plan (₹499/mo)"
                      >
                        + Pro
                      </button>

                      {/* Promote to VIP */}
                      <button
                        disabled={updatingUserId === u.id || u.plan === 'VIP'}
                        onClick={() => handlePlanChange(u, 'VIP')}
                        className={`px-2 py-1 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${
                          u.plan === 'VIP' 
                            ? 'bg-amber-50 text-amber-400 cursor-default opacity-50' 
                            : 'bg-amber-50 hover:bg-amber-500 text-amber-700 hover:text-white border border-amber-200'
                        }`}
                        title="Promote User to VIP Plan (₹1,499/mo)"
                      >
                        + VIP
                      </button>

                      {/* Reset to Free */}
                      {u.plan !== 'Free' && (
                        <button
                          disabled={updatingUserId === u.id}
                          onClick={() => handlePlanChange(u, 'Free')}
                          className="px-2 py-1 bg-gray-100 hover:bg-gray-200 text-gray-600 rounded-xl text-xs font-bold transition-all cursor-pointer"
                          title="Reset User to Free Starter Plan"
                        >
                          Demote
                        </button>
                      )}

                      {/* Block / Unblock Toggle */}
                      {u.status === 'blocked' ? (
                        <button
                          disabled={updatingUserId === u.id}
                          onClick={() => handleStatusChange(u, 'active', 'Reinstated by admin')}
                          className="px-2.5 py-1 bg-emerald-50 hover:bg-emerald-600 text-emerald-700 hover:text-white border border-emerald-200 rounded-xl text-xs font-bold transition-all cursor-pointer"
                          title="Unblock Candidate Account"
                        >
                          Unblock
                        </button>
                      ) : (
                        <button
                          disabled={updatingUserId === u.id}
                          onClick={() => handleStatusChange(u, 'blocked', 'Suspended by admin')}
                          className="px-2 py-1 bg-red-50 hover:bg-red-600 text-red-600 hover:text-white border border-red-200 rounded-xl text-xs font-bold transition-all cursor-pointer"
                          title="Block this candidate account"
                        >
                          <Ban className="w-3.5 h-3.5" />
                        </button>
                      )}

                    </div>
                  </td>
                </tr>
              ))}

              {filteredUsers.length === 0 && (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-gray-400 font-medium">
                    {isDbLoading ? (
                      <div className="flex items-center justify-center gap-2">
                        <RefreshCw className="w-4 h-4 animate-spin text-[#4f46e5]" />
                        <span>Querying Supabase database profiles...</span>
                      </div>
                    ) : (
                      `No candidates match filter "${searchTerm}"`
                    )}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Footer info bar */}
        <div className="p-4 bg-gray-50 border-t border-gray-200/80 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-400 font-medium gap-2">
          <span>Showing {filteredUsers.length} of {users.length} live database candidates</span>
          <span>Last Database Sync: <span className="text-gray-700 font-bold">{lastSyncTime}</span></span>
          <span>Supabase Profile Stream: <span className="text-emerald-600 font-bold">Synchronized</span></span>
        </div>

      </div>
      ) : (
        /* Early Access Requests View */
        <div className="bg-white rounded-3xl border border-gray-200/80 shadow-sm overflow-hidden">
          
          {/* Controls Toolbar */}
          <div className="p-6 border-b border-gray-100 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gray-50/50">
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-black text-gray-900 tracking-tight font-display">
                  Auto-Apply Early Access Requests
                </h2>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-black uppercase tracking-wider bg-indigo-50 text-indigo-700 border border-indigo-200">
                  Developer Mode Cohort
                </span>
              </div>
              <p className="text-xs text-gray-500 font-medium mt-0.5">
                Review candidate applications. When approved, candidate unlocks the extension ZIP and developer mode setup guide.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {/* Search Input */}
              <div className="relative min-w-[240px]">
                <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search applicants, roles, purpose..."
                  value={requestSearch}
                  onChange={(e) => setRequestSearch(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 bg-white border border-gray-200 rounded-xl text-xs font-medium text-gray-900 focus:outline-none focus:border-[#4f46e5] focus:ring-2 focus:ring-[#4f46e5]/10 shadow-2xs"
                />
              </div>

              {/* Status Filter Pills */}
              <div className="flex bg-gray-200/70 p-1 rounded-xl gap-1">
                {(['All', 'pending', 'approved', 'rejected'] as const).map((filter) => (
                  <button
                    key={filter}
                    onClick={() => setRequestFilter(filter)}
                    className={`px-3 py-1 rounded-lg text-xs font-extrabold capitalize transition-all cursor-pointer ${
                      requestFilter === filter
                        ? 'bg-white text-gray-900 shadow-2xs'
                        : 'text-gray-500 hover:text-gray-900'
                    }`}
                  >
                    {filter === 'pending' && pendingRequestsCount > 0
                      ? `Pending (${pendingRequestsCount})`
                      : filter}
                  </button>
                ))}
              </div>

              <button
                onClick={() => fetchEarlyAccessRequests(true)}
                disabled={isLoadingRequests}
                className="px-3.5 py-2 bg-white hover:bg-gray-50 border border-gray-200 text-gray-700 text-xs font-bold rounded-xl transition-all flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isLoadingRequests ? 'animate-spin' : ''}`} />
                <span>Refresh</span>
              </button>

              <a
                href="/jobmerge-extension.zip"
                download
                className="px-3.5 py-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 text-xs font-bold rounded-xl transition-all flex items-center gap-1.5 shadow-2xs"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Extension (.zip)</span>
              </a>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200/80 text-[11px] font-black uppercase text-gray-400 tracking-wider">
                  <th className="py-3.5 px-6">Applicant</th>
                  <th className="py-3.5 px-4">Target Role</th>
                  <th className="py-3.5 px-4">Purpose &amp; Use Case</th>
                  <th className="py-3.5 px-4 text-center">Status</th>
                  <th className="py-3.5 px-4 text-center">Requested At</th>
                  <th className="py-3.5 px-6 text-right">Approval Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-xs font-medium text-gray-700">
                {filteredRequests.map((req) => (
                  <tr key={req.id} className="hover:bg-indigo-50/20 transition-colors">
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-indigo-50 border border-indigo-100 text-indigo-700 flex items-center justify-center font-black text-sm shrink-0">
                          {req.name ? req.name.charAt(0).toUpperCase() : 'C'}
                        </div>
                        <div className="min-w-0">
                          <p className="font-bold text-gray-900 text-sm truncate">{req.name || 'Candidate'}</p>
                          <p className="text-gray-400 text-xs truncate">{req.email}</p>
                        </div>
                      </div>
                    </td>

                    <td className="py-4 px-4">
                      <span className="font-bold text-gray-800 text-xs">
                        {req.targetRole || 'Software Professional'}
                      </span>
                    </td>

                    <td className="py-4 px-4 max-w-xs md:max-w-md">
                      <p className="text-xs text-gray-600 line-clamp-2 leading-relaxed bg-slate-50 p-2 rounded-lg border border-slate-100">
                        {req.purpose || 'No purpose specified'}
                      </p>
                    </td>

                    <td className="py-4 px-4 text-center">
                      {req.status === 'approved' && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-emerald-50 text-emerald-700 border border-emerald-200">
                          <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                          <span>Approved</span>
                        </span>
                      )}
                      {req.status === 'pending' && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-amber-50 text-amber-700 border border-amber-200">
                          <Clock className="w-3 h-3 text-amber-600 animate-pulse" />
                          <span>In Review</span>
                        </span>
                      )}
                      {req.status === 'rejected' && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-rose-50 text-rose-700 border border-rose-200">
                          <X className="w-3 h-3 text-rose-600" />
                          <span>Rejected</span>
                        </span>
                      )}
                    </td>

                    <td className="py-4 px-4 text-center text-gray-400 text-[11px] whitespace-nowrap">
                      {req.createdAt ? new Date(req.createdAt).toLocaleDateString() : 'Recent'}
                    </td>

                    <td className="py-4 px-6 text-right whitespace-nowrap">
                      <div className="flex items-center justify-end gap-2">
                        {req.status !== 'approved' && (
                          <button
                            onClick={() => handleUpdateEarlyAccessStatus(req.id, 'approve', req.name)}
                            className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center gap-1 cursor-pointer transition-all shadow-xs active:scale-95"
                          >
                            <Check className="w-3.5 h-3.5" />
                            <span>Approve &amp; Grant Access</span>
                          </button>
                        )}
                        {req.status === 'pending' && (
                          <button
                            onClick={() => handleUpdateEarlyAccessStatus(req.id, 'reject', req.name)}
                            className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-rose-50 text-slate-600 hover:text-rose-700 border border-slate-200 font-bold text-xs flex items-center gap-1 cursor-pointer transition-all active:scale-95"
                          >
                            <X className="w-3.5 h-3.5" />
                            <span>Reject</span>
                          </button>
                        )}
                        {req.status === 'approved' && (
                          <button
                            onClick={() => handleUpdateEarlyAccessStatus(req.id, 'reject', req.name)}
                            className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-bold transition-all cursor-pointer"
                            title="Revoke cohort access"
                          >
                            Revoke
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}

                {filteredRequests.length === 0 && (
                  <tr>
                    <td colSpan={6} className="py-12 text-center text-gray-400">
                      <div className="flex flex-col items-center justify-center gap-2">
                        <Sparkles className="w-8 h-8 text-gray-300" />
                        <p className="font-bold text-sm text-gray-700">No early access requests found</p>
                        <p className="text-xs text-gray-400 max-w-sm">
                          {requestSearch
                            ? `No requests match "${requestSearch}".`
                            : 'When candidates submit requests from the Auto-Apply tab, they will appear here for admin review.'}
                        </p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Footer info bar */}
          <div className="p-4 bg-gray-50 border-t border-gray-200/80 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-400 font-medium gap-2">
            <span>Showing {filteredRequests.length} of {earlyAccessRequests.length} early access requests</span>
            <span>Approved candidates automatically unlock the Chrome Extension ZIP download &amp; instructions.</span>
          </div>

        </div>
      )}

      {/* Candidate 360° Dossier Inspection Modal */}
      {selectedUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/70 backdrop-blur-sm animate-fade-in">
          <div className="bg-white w-full max-w-4xl rounded-3xl shadow-2xl border border-gray-200 overflow-hidden flex flex-col max-h-[90vh]">
            
            {/* Modal Header */}
            <div className="p-6 bg-slate-900 text-white flex items-center justify-between border-b border-slate-800">
              <div className="flex items-center gap-4">
                <img 
                  src={selectedUser.avatarUrl} 
                  alt={selectedUser.name} 
                  className="w-14 h-14 rounded-2xl object-cover border-2 border-indigo-400 shadow-md"
                />
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-xl font-black font-display">{selectedUser.name}</h2>
                    {selectedUser.plan === 'VIP' && (
                      <span className="px-2.5 py-0.5 bg-amber-400 text-slate-950 rounded-full text-[10px] font-black uppercase tracking-wider">
                        VIP
                      </span>
                    )}
                    {selectedUser.plan === 'Pro' && (
                      <span className="px-2.5 py-0.5 bg-[#4f46e5] text-white rounded-full text-[10px] font-black uppercase tracking-wider">
                        PRO
                      </span>
                    )}
                    {selectedUser.status === 'blocked' && (
                      <span className="px-2.5 py-0.5 bg-red-600 text-white rounded-full text-[10px] font-black uppercase tracking-wider">
                        BLOCKED
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-gray-400 mt-0.5 flex items-center gap-2">
                    <span>{selectedUser.email}</span>
                    <span>•</span>
                    <span className="text-indigo-300 font-semibold">{selectedUser.role}</span>
                  </p>
                </div>
              </div>

              <button 
                onClick={() => setSelectedUser(null)}
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-gray-300 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Dossier Tabs */}
            <div className="flex border-b border-gray-200 bg-gray-50 px-6 gap-2 pt-2">
              {[
                { id: 'profile', label: 'Candidate Profile & Bio', icon: Users },
                { id: 'applications', label: `Applications (${dossierData?.applications.length || selectedUser.applicationsCount})`, icon: Briefcase },
                { id: 'resumes', label: `Resumes (${dossierData?.resumes.length || selectedUser.resumesCount})`, icon: FileText },
                { id: 'governance', label: 'Governance & Danger Zone', icon: ShieldCheck }
              ].map(tab => {
                const Icon = tab.icon;
                const active = dossierTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setDossierTab(tab.id as any)}
                    className={`flex items-center gap-2 px-4 py-2.5 font-extrabold text-xs rounded-t-xl transition-all cursor-pointer border-b-2 ${
                      active 
                        ? 'bg-white text-[#4f46e5] border-[#4f46e5] shadow-xs' 
                        : 'text-gray-500 hover:text-gray-900 border-transparent'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Tab Contents */}
            <div className="p-6 overflow-y-auto flex-1 space-y-6">
              
              {/* Tab 1: Profile & Bio */}
              {dossierTab === 'profile' && (
                <div className="space-y-6">
                  {/* Grid details */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="p-3.5 bg-gray-50 rounded-2xl border border-gray-200/80">
                      <span className="text-[10px] font-black uppercase text-gray-400 tracking-wider">Experience</span>
                      <p className="text-base font-bold text-gray-900 mt-1">
                        {dossierData?.profile?.experience_years || selectedUser.experienceYears || 0} Years
                      </p>
                    </div>
                    <div className="p-3.5 bg-gray-50 rounded-2xl border border-gray-200/80">
                      <span className="text-[10px] font-black uppercase text-gray-400 tracking-wider">Desired Compensation</span>
                      <p className="text-base font-bold text-gray-900 mt-1">
                        {dossierData?.profile?.desired_salary || selectedUser.desiredSalary || 'Not specified'}
                      </p>
                    </div>
                    <div className="p-3.5 bg-gray-50 rounded-2xl border border-gray-200/80">
                      <span className="text-[10px] font-black uppercase text-gray-400 tracking-wider">ATS Scans Run</span>
                      <p className="text-base font-bold text-gray-900 mt-1">
                        {selectedUser.atsScansUsed} Scans
                      </p>
                    </div>
                    <div className="p-3.5 bg-gray-50 rounded-2xl border border-gray-200/80">
                      <span className="text-[10px] font-black uppercase text-gray-400 tracking-wider">Auto-Apply Executions</span>
                      <p className="text-base font-bold text-gray-900 mt-1">
                        {selectedUser.autoAppliesUsed} Applications
                      </p>
                    </div>
                  </div>

                  {/* Skills Cloud */}
                  <div>
                    <h3 className="text-xs font-black uppercase text-gray-400 tracking-wider mb-2">Verified Skill Set</h3>
                    <div className="flex flex-wrap gap-1.5">
                      {(dossierData?.profile?.skills || selectedUser.skills || []).length > 0 ? (
                        (dossierData?.profile?.skills || selectedUser.skills || []).map((s: string) => (
                          <span key={s} className="px-3 py-1 bg-indigo-50 border border-indigo-100 text-[#4f46e5] text-xs font-bold rounded-lg">
                            {s}
                          </span>
                        ))
                      ) : (
                        <span className="text-xs text-gray-400 italic">No skills listed yet.</span>
                      )}
                    </div>
                  </div>

                  {/* Primary Resume Text Viewer */}
                  <div>
                    <h3 className="text-xs font-black uppercase text-gray-400 tracking-wider mb-2">Primary Stored Resume Content</h3>
                    <div className="p-4 bg-gray-900 text-gray-200 font-mono text-xs rounded-2xl max-h-56 overflow-y-auto whitespace-pre-wrap leading-relaxed border border-gray-800">
                      {dossierData?.profile?.resume_text || 'No resume text stored on profile.'}
                    </div>
                  </div>
                </div>
              )}

              {/* Tab 2: Applications History */}
              {dossierTab === 'applications' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-gray-900">Application Trail (Manual + Auto-Apply Extension)</h3>
                    <span className="text-xs text-gray-400">Total: {dossierData?.applications?.length || 0} jobs</span>
                  </div>

                  {dossierData?.applications && dossierData.applications.length > 0 ? (
                    <div className="border border-gray-200 rounded-2xl overflow-hidden">
                      <table className="w-full text-left text-xs">
                        <thead className="bg-gray-50 border-b border-gray-200 text-gray-400 font-bold uppercase text-[10px]">
                          <tr>
                            <th className="py-2.5 px-4">Role Title</th>
                            <th className="py-2.5 px-4">Company</th>
                            <th className="py-2.5 px-4">Applied Date</th>
                            <th className="py-2.5 px-4">Status</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                          {dossierData.applications.map((app: any, idx: number) => (
                            <tr key={app.id || idx} className="hover:bg-gray-50">
                              <td className="py-2.5 px-4 font-bold text-gray-900">{app.job_title}</td>
                              <td className="py-2.5 px-4 text-gray-600">{app.company}</td>
                              <td className="py-2.5 px-4 text-gray-400">{app.applied_date}</td>
                              <td className="py-2.5 px-4">
                                <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                                  app.status === 'Offered' ? 'bg-emerald-50 text-emerald-700' :
                                  app.status === 'Interviewing' ? 'bg-indigo-50 text-indigo-700' :
                                  app.status === 'Rejected' ? 'bg-red-50 text-red-700' :
                                  'bg-gray-100 text-gray-700'
                                }`}>
                                  {app.status || 'Applied'}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : (
                    <div className="text-center py-10 bg-gray-50 rounded-2xl text-gray-400 text-xs font-medium">
                      No applications recorded yet for this candidate.
                    </div>
                  )}
                </div>
              )}

              {/* Tab 3: Resumes */}
              {dossierTab === 'resumes' && (
                <div className="space-y-4">
                  <h3 className="text-sm font-bold text-gray-900">Cloud Resumes in Supabase</h3>
                  {dossierData?.resumes && dossierData.resumes.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {dossierData.resumes.map((r: any) => (
                        <div key={r.id} className="p-4 bg-gray-50 rounded-2xl border border-gray-200 flex items-center justify-between">
                          <div>
                            <p className="font-bold text-gray-900 text-xs">{r.title || r.file_name || 'Resume'}</p>
                            <p className="text-[11px] text-gray-400 mt-0.5">Template: {r.template_id || 'Modern'}</p>
                          </div>
                          <span className="text-[10px] text-gray-400 font-mono">
                            {r.created_at ? new Date(r.created_at).toLocaleDateString() : ''}
                          </span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-10 bg-gray-50 rounded-2xl text-gray-400 text-xs font-medium">
                      No tailored resume documents created yet.
                    </div>
                  )}
                </div>
              )}

              {/* Tab 4: Governance & Danger Zone */}
              {dossierTab === 'governance' && (
                <div className="space-y-6">
                  
                  {/* Plan Promotion Section */}
                  <div className="p-5 bg-indigo-50/60 rounded-2xl border border-indigo-100 space-y-3">
                    <h3 className="text-xs font-black uppercase text-indigo-900 tracking-wider flex items-center gap-1.5">
                      <Crown className="w-4 h-4 text-indigo-600" />
                      Plan Tier Assignment
                    </h3>
                    <p className="text-xs text-indigo-700">
                      Promote or demote candidate's subscription tier. Updates will instantly broadcast live to the candidate's active session.
                    </p>
                    <div className="flex flex-wrap gap-2 pt-1">
                      <button
                        onClick={() => handlePlanChange(selectedUser, 'Free')}
                        disabled={selectedUser.plan === 'Free'}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                          selectedUser.plan === 'Free' ? 'bg-gray-200 text-gray-400 cursor-default' : 'bg-white hover:bg-gray-100 text-gray-800 border border-gray-200 shadow-2xs'
                        }`}
                      >
                        Free Starter
                      </button>
                      <button
                        onClick={() => handlePlanChange(selectedUser, 'Pro')}
                        disabled={selectedUser.plan === 'Pro'}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                          selectedUser.plan === 'Pro' ? 'bg-indigo-600 text-white cursor-default' : 'bg-white hover:bg-[#4f46e5] hover:text-white text-indigo-700 border border-indigo-200 shadow-2xs'
                        }`}
                      >
                        ⚡ Job Hunter Pro (₹499)
                      </button>
                      <button
                        onClick={() => handlePlanChange(selectedUser, 'VIP')}
                        disabled={selectedUser.plan === 'VIP'}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                          selectedUser.plan === 'VIP' ? 'bg-amber-500 text-white cursor-default' : 'bg-white hover:bg-amber-500 hover:text-white text-amber-700 border border-amber-200 shadow-2xs'
                        }`}
                      >
                        👑 Career Accelerator VIP (₹1,499)
                      </button>
                    </div>
                  </div>

                  {/* Quota Reset Section */}
                  <div className="p-5 bg-gray-50 rounded-2xl border border-gray-200 space-y-3">
                    <h3 className="text-xs font-black uppercase text-gray-800 tracking-wider flex items-center gap-1.5">
                      <RotateCcw className="w-4 h-4 text-gray-600" />
                      Support Quota Overrides
                    </h3>
                    <p className="text-xs text-gray-500">
                      Reset quota usage if candidate faced an issue with parsing or automation.
                    </p>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleResetUsage(selectedUser, 'atsScans')}
                        className="px-3 py-1.5 bg-white hover:bg-gray-100 text-gray-700 font-bold text-xs rounded-xl border border-gray-200 cursor-pointer shadow-2xs"
                      >
                        Reset ATS Scans to 0
                      </button>
                      <button
                        onClick={() => handleResetUsage(selectedUser, 'autoApplies')}
                        className="px-3 py-1.5 bg-white hover:bg-gray-100 text-gray-700 font-bold text-xs rounded-xl border border-gray-200 cursor-pointer shadow-2xs"
                      >
                        Reset Auto-Applies to 0
                      </button>
                    </div>
                  </div>

                  {/* Danger Zone: Block / Suspend */}
                  <div className="p-5 bg-red-50/60 rounded-2xl border border-red-200 space-y-3">
                    <h3 className="text-xs font-black uppercase text-red-900 tracking-wider flex items-center gap-1.5">
                      <AlertTriangle className="w-4 h-4 text-red-600" />
                      Account Moderation & Blocking
                    </h3>
                    <p className="text-xs text-red-700">
                      Blocking a user revokes their API access and prevents further automatic application submissions.
                    </p>

                    <div className="space-y-2">
                      <input 
                        type="text" 
                        placeholder="Reason for block or suspension (optional)..."
                        value={statusChangeReason}
                        onChange={(e) => setStatusChangeReason(e.target.value)}
                        className="w-full px-3 py-2 bg-white border border-red-200 rounded-xl text-xs text-gray-900 focus:outline-none focus:ring-2 focus:ring-red-400"
                      />
                      <div className="flex gap-2 pt-1">
                        {selectedUser.status === 'blocked' ? (
                          <button
                            onClick={() => handleStatusChange(selectedUser, 'active', 'Reinstated by admin')}
                            className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl cursor-pointer shadow-sm"
                          >
                            Unblock Candidate Account
                          </button>
                        ) : (
                          <>
                            <button
                              onClick={() => handleStatusChange(selectedUser, 'suspended', statusChangeReason)}
                              className="px-3.5 py-2 bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs rounded-xl cursor-pointer shadow-sm"
                            >
                              Suspend Temporarily
                            </button>
                            <button
                              onClick={() => handleStatusChange(selectedUser, 'blocked', statusChangeReason)}
                              className="px-3.5 py-2 bg-red-600 hover:bg-red-700 text-white font-bold text-xs rounded-xl cursor-pointer shadow-sm"
                            >
                              Block Account Completely
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Audit Logs */}
                  {dossierData?.auditLogs && dossierData.auditLogs.length > 0 && (
                    <div className="space-y-2 pt-2">
                      <h4 className="text-xs font-black uppercase text-gray-400 tracking-wider">Account Audit Log Trail</h4>
                      <div className="space-y-1.5 max-h-40 overflow-y-auto">
                        {dossierData.auditLogs.map((log: any) => (
                          <div key={log.id} className="p-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs flex justify-between items-center">
                            <div>
                              <span className="font-bold text-gray-900">{log.action}: </span>
                              <span className="text-gray-600">{log.details}</span>
                              {log.reason && <span className="text-gray-400 text-[11px] block">Note: {log.reason}</span>}
                            </div>
                            <span className="text-[10px] text-gray-400">{new Date(log.timestamp).toLocaleDateString()}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                </div>
              )}

            </div>

            {/* Modal Footer */}
            <div className="p-4 bg-gray-50 border-t border-gray-200 flex justify-end">
              <button 
                onClick={() => setSelectedUser(null)}
                className="px-5 py-2 bg-gray-900 hover:bg-black text-white font-bold text-xs rounded-xl transition-all cursor-pointer shadow-sm"
              >
                Close Dossier
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
