import React, { useState, useRef, useEffect, useMemo } from 'react';
import { 
  Search, Bell, ChevronDown, User, Sparkles, LogOut, CheckCircle2,
  FileText, Zap, Compass, Star, Code2, Check, X
} from 'lucide-react';
import { WaterButton } from './ui/WaterButton';

export type WorkspaceIdentifier = 
  | 'home' 
  | 'resume-studio' 
  | 'auto-apply' 
  | 'job-roadmaps'
  | 'portfolios'
  | 'profile'
  | 'saved'
  | 'score-checker';

export interface GlobalWorkspaceHeaderProps {
  workspaceKey: WorkspaceIdentifier | string;
  userProfile: {
    name: string;
    email?: string;
    role?: string;
    avatarUrl?: string;
    plan?: string;
  };
  headlineOverride?: string;
  descriptionOverride?: string;
  workspaceNameOverride?: string;
  contextualAction?: React.ReactNode;
  onNavigateToProfile?: () => void;
  onOpenPricing?: () => void;
  onLogout?: () => void;
  onNavigateTab?: (tab: string) => void;
  hasActiveNotifications?: boolean;
  onOpenNotifications?: () => void;
  className?: string;
}

export default function GlobalWorkspaceHeader({
  workspaceKey,
  userProfile,
  onNavigateToProfile,
  onOpenPricing,
  onLogout,
  onNavigateTab,
  hasActiveNotifications = true,
  className = ''
}: GlobalWorkspaceHeaderProps) {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [isMac, setIsMac] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);
  const notificationsRef = useRef<HTMLDivElement>(null);
  const searchContainerRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Detect platform for Cmd+K vs Ctrl+K
  useEffect(() => {
    if (typeof window !== 'undefined') {
      setIsMac(/(Mac|iPhone|iPod|iPad)/i.test(navigator.platform || ''));
    }
  }, []);

  // Keyboard shortcut listener: Cmd + K / Ctrl + K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        searchInputRef.current?.focus();
        setIsSearchFocused(true);
      } else if (e.key === 'Escape') {
        setIsSearchFocused(false);
        setIsDropdownOpen(false);
        setIsNotificationsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Close menus on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsDropdownOpen(false);
      }
      if (notificationsRef.current && !notificationsRef.current.contains(e.target as Node)) {
        setIsNotificationsOpen(false);
      }
      if (searchContainerRef.current && !searchContainerRef.current.contains(e.target as Node)) {
        setIsSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Derive user initials
  const userInitial = useMemo(() => {
    const name = (userProfile?.name || 'Devender').trim();
    return name.charAt(0).toUpperCase() || 'D';
  }, [userProfile?.name]);

  // Search items list
  const searchItems = useMemo(() => {
    const items = [
      { id: 'JobStudio', label: 'Resume Studio', desc: 'Build & tailor ATS resumes', icon: FileText },
      { id: 'AutoApply', label: 'Auto Apply', desc: 'Apply with one click', icon: Zap },
      { id: 'CareerPaths', label: 'Career Roadmaps', desc: 'Plan your growth', icon: Compass },
      { id: 'Portfolios', label: 'Portfolio Studio', desc: 'Showcase your work', icon: Star },
      { id: 'ReadmeStudio', label: 'README Studio', desc: 'GitHub profile skins', icon: Code2 },
      { id: 'Profile', label: 'Profile & Settings', desc: 'Manage your credentials', icon: User },
    ];
    if (!searchQuery.trim()) return items;
    return items.filter(i => 
      i.label.toLowerCase().includes(searchQuery.toLowerCase()) || 
      i.desc.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  return (
    <header className={`w-full bg-white border-b border-[#E8E8F3] px-4 sm:px-6 lg:px-8 py-3.5 shrink-0 transition-colors z-30 select-none ${className}`}>
      <div className="flex items-center justify-between gap-4">
        
        {/* ================================================================= */}
        {/* LEFT: SEARCH INPUT WITH ⌘K / Ctrl + K SHORTCUT */}
        {/* ================================================================= */}
        <div className="relative flex-1 max-w-xs sm:max-w-md lg:max-w-lg" ref={searchContainerRef}>
          <div className="relative flex items-center">
            <Search className="w-4 h-4 text-[#94A3B8] absolute left-3.5 pointer-events-none" />
            <input
              ref={searchInputRef}
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setIsSearchFocused(true)}
              placeholder="Search jobs, skills, or tools..."
              className="w-full bg-white border border-[#E8E8F3] focus:border-[#5538F5] focus:ring-2 focus:ring-[#5538F5]/10 rounded-full pl-9 pr-14 py-2 text-xs sm:text-sm text-[#111827] placeholder:text-[#94A3B8] outline-none transition-all shadow-2xs"
            />
            <div className="absolute right-3 flex items-center pointer-events-none">
              <kbd className="px-1.5 py-0.5 rounded text-[10px] font-semibold text-[#64748B] bg-slate-100 border border-slate-200/80">
                {isMac ? '⌘K' : 'Ctrl K'}
              </kbd>
            </div>
          </div>

          {/* Quick Search / Command Palette Popover */}
          {isSearchFocused && (
            <div className="absolute top-full left-0 mt-2 w-full bg-white border border-[#E8E8F3] rounded-2xl shadow-xl p-2 z-50 animate-in fade-in zoom-in-95 duration-100">
              <div className="px-3 py-1.5 text-[10px] font-bold text-[#94A3B8] uppercase tracking-wider">
                Quick Navigation
              </div>
              <div className="space-y-0.5 max-h-64 overflow-y-auto">
                {searchItems.map(item => {
                  const Icon = item.icon;
                  return (
                    <WaterButton
                      key={item.id}
                      onClick={() => {
                        setIsSearchFocused(false);
                        setSearchQuery('');
                        if (onNavigateTab) onNavigateTab(item.id);
                      }}
                      className="w-full px-3 py-2 text-left rounded-xl hover:bg-[#F4F0FF] hover:text-[#5538F5] flex items-center gap-3 transition-colors cursor-pointer group"
                    >
                      <div className="p-1.5 rounded-lg bg-[#F3F0FF] text-[#5538F5] group-hover:bg-[#5538F5] group-hover:text-white transition-colors">
                        <Icon className="w-3.5 h-3.5" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-[#111827] group-hover:text-[#5538F5] truncate">
                          {item.label}
                        </p>
                        <p className="text-[11px] text-[#64748B] truncate">
                          {item.desc}
                        </p>
                      </div>
                    </WaterButton>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* ================================================================= */}
        {/* RIGHT: STATUS INDICATOR + NOTIFICATION BELL + USER AVATAR */}
        {/* ================================================================= */}
        <div className="flex items-center gap-3 sm:gap-4 shrink-0">
          
          {/* Career Workspace Status Indicator */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#F0FDF4] border border-[#DCFCE7] shadow-2xs">
            <span className="w-2 h-2 rounded-full bg-[#22C55E]" />
            <span className="text-xs font-semibold text-[#1E293B] hidden sm:inline">
              Career Workspace
            </span>
          </div>

          {/* Notification Icon */}
          <div className="relative" ref={notificationsRef}>
            <WaterButton
              onClick={() => setIsNotificationsOpen(prev => !prev)}
              className="p-2 text-[#64748B] hover:text-[#111827] hover:bg-[#F8F8FC] rounded-full transition-colors relative cursor-pointer"
              title="Notifications"
              aria-label="View notifications"
            >
              <Bell className="w-4 h-4 stroke-[2.2]" />
              {hasActiveNotifications && (
                <span className="w-2 h-2 rounded-full bg-rose-500 absolute top-1.5 right-1.5 ring-2 ring-white" />
              )}
            </WaterButton>

            {/* Notifications Dropdown Drawer */}
            {isNotificationsOpen && (
              <div className="absolute right-0 mt-2 w-72 sm:w-80 bg-white border border-[#E8E8F3] rounded-2xl shadow-xl p-4 z-50 animate-in fade-in zoom-in-95 duration-100 space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-gray-100">
                  <span className="text-xs font-bold text-[#111827]">Notifications</span>
                  <span className="text-[10px] font-bold text-[#5538F5] bg-[#F4F0FF] px-2 py-0.5 rounded-full">New</span>
                </div>
                <div className="space-y-2.5">
                  <div className="p-2.5 rounded-xl bg-[#F8F7FF] border border-[#EBE6FD] flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <div className="text-xs">
                      <p className="font-bold text-[#111827]">Auto Apply Active</p>
                      <p className="text-[#64748B] text-[11px] mt-0.5">Resume ATS signatures configured and ready.</p>
                    </div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100 flex items-start gap-2.5">
                    <Sparkles className="w-4 h-4 text-[#5538F5] shrink-0 mt-0.5" />
                    <div className="text-xs">
                      <p className="font-bold text-[#111827]">99 ATS Templates Ready</p>
                      <p className="text-[#64748B] text-[11px] mt-0.5">Explore high-converting templates in Resume Studio.</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* User Avatar & Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <WaterButton
              onClick={() => setIsDropdownOpen(prev => !prev)}
              className="flex items-center gap-1.5 p-0.5 rounded-full hover:ring-2 hover:ring-[#5538F5]/20 transition-all cursor-pointer"
              title="Account Menu"
            >
              {userProfile.avatarUrl ? (
                <img
                  src={userProfile.avatarUrl}
                  alt={userProfile.name}
                  className="w-8 h-8 rounded-full object-cover border border-[#E8E8F3] shrink-0"
                />
              ) : (
                <div className="w-8 h-8 rounded-full bg-[#5538F5] text-white font-bold text-xs flex items-center justify-center shrink-0 shadow-2xs">
                  {userInitial}
                </div>
              )}
              <ChevronDown className={`w-3.5 h-3.5 text-[#64748B] transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
            </WaterButton>

            {/* Profile Dropdown Menu */}
            {isDropdownOpen && (
              <div className="absolute right-0 mt-2 w-60 bg-white border border-[#E8E8F3] rounded-2xl shadow-xl py-2 z-50 animate-in fade-in zoom-in-95 duration-100">
                <div className="px-4 py-2.5 border-b border-gray-100">
                  <p className="text-xs font-bold text-[#111827] truncate">{userProfile.name || 'Devender'}</p>
                  {userProfile.email && (
                    <p className="text-[11px] text-[#64748B] truncate mt-0.5">{userProfile.email}</p>
                  )}
                  {userProfile.role && (
                    <p className="text-[10px] font-semibold text-[#5538F5] mt-1">{userProfile.role}</p>
                  )}
                </div>

                <div className="py-1">
                  {onNavigateToProfile && (
                    <WaterButton
                      onClick={() => {
                        setIsDropdownOpen(false);
                        onNavigateToProfile();
                      }}
                      className="w-full px-4 py-2 text-left text-xs font-semibold text-[#111827] hover:bg-[#F8F7FF] hover:text-[#5538F5] flex items-center gap-2.5 transition-colors cursor-pointer"
                    >
                      <User className="w-3.5 h-3.5 text-[#64748B]" />
                      <span>Profile & Settings</span>
                    </WaterButton>
                  )}

                  {onOpenPricing && (
                    <WaterButton
                      onClick={() => {
                        setIsDropdownOpen(false);
                        onOpenPricing();
                      }}
                      className="w-full px-4 py-2 text-left text-xs font-semibold text-[#111827] hover:bg-[#F8F7FF] hover:text-[#5538F5] flex items-center gap-2.5 transition-colors cursor-pointer"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-[#5538F5]" />
                      <span>Plan & Billing</span>
                    </WaterButton>
                  )}

                  {onLogout && (
                    <WaterButton
                      onClick={() => {
                        setIsDropdownOpen(false);
                        onLogout();
                      }}
                      className="w-full px-4 py-2 text-left text-xs font-semibold text-rose-600 hover:bg-rose-50 flex items-center gap-2.5 transition-colors border-t border-gray-100 mt-1 cursor-pointer"
                    >
                      <LogOut className="w-3.5 h-3.5 text-rose-500" />
                      <span>Sign Out</span>
                    </WaterButton>
                  )}
                </div>
              </div>
            )}
          </div>

        </div>

      </div>
    </header>
  );
}
