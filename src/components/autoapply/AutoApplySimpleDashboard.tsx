import React, { useState, useMemo } from 'react';
import { 
  TargetPortal, PORTAL_CONFIGS, AutoApplyStats, 
  ActivityTimelineItem, ApplicationRecord, AutoApplyPersona,
  AutoApplyTab, StrategyPreset, STRATEGY_PRESETS
} from './types';
import AutoApplyHeader from './AutoApplyHeader';
import AutoApplyOverview from './AutoApplyOverview';
import AutoApplyConfiguration from './AutoApplyConfiguration';
import AutoApplyLiveActivity from './AutoApplyLiveActivity';
import AutoApplyHistory from './AutoApplyHistory';
import AutoApplyResumeCategoryManager from './AutoApplyResumeCategoryManager';
import { ATS_CORE_SIX_TEMPLATES, AtsCoreTemplateConfig } from '../../data/atsCoreTemplates';

interface AutoApplySimpleDashboardProps {
  isBotRunning: boolean;
  isPaused: boolean;
  engineState: string;
  targetPortal: TargetPortal;
  stats: AutoApplyStats;
  totalLimit: number;
  currentJob: { title?: string; company?: string; location?: string; id?: string; url?: string } | null;
  targetJobTitles: string[];
  targetLocations: string[];
  persona: AutoApplyPersona;
  liveFeed: ActivityTimelineItem[];
  recentApplications: ApplicationRecord[];
  isExtensionConnected: boolean;
  extensionVersion: string;
  botStartTime: string | null;
  onStart: () => void;
  onPause: () => void;
  onResume: () => void;
  onStop: () => void;
  onOpenConfigDrawer: () => void;
  onOpenScreeningModal?: () => void;
  onOpenExtensionHelp: () => void;
  onSelectApplication: (app: ApplicationRecord) => void;
  onUpdatePersona?: (updates: Partial<AutoApplyPersona>) => void;
  activeTemplate?: AtsCoreTemplateConfig;
  onOpenTemplateModal?: () => void;
  // Configuration Screen Props
  onSelectPortal?: (portal: TargetPortal) => void;
  onAddJobTitle?: (title: string) => void;
  onRemoveJobTitle?: (title: string) => void;
  onAddLocation?: (loc: string) => void;
  onRemoveLocation?: (loc: string) => void;
  datePosted?: string;
  onChangeDatePosted?: (d: string) => void;
  easyApplyOnly?: boolean;
  onToggleEasyApply?: () => void;
  onChangeTotalLimit?: (n: number) => void;
  switchLimit?: number;
  onChangeSwitchLimit?: (n: number) => void;
  selectedPresetId?: string;
  onApplyPreset?: (preset: StrategyPreset) => void;
  onSaveCustomPreset?: (name: string) => void;
  rawLogs?: string[];
  onExportReport?: () => void;
  initialTab?: AutoApplyTab;
}

export default function AutoApplySimpleDashboard({
  isBotRunning,
  isPaused,
  engineState,
  targetPortal,
  stats,
  totalLimit,
  currentJob,
  targetJobTitles,
  targetLocations,
  persona,
  liveFeed,
  recentApplications,
  isExtensionConnected,
  extensionVersion,
  botStartTime,
  onStart,
  onPause,
  onResume,
  onStop,
  onOpenConfigDrawer,
  onOpenScreeningModal = () => {},
  onOpenExtensionHelp,
  onSelectApplication,
  onUpdatePersona,
  activeTemplate = ATS_CORE_SIX_TEMPLATES[0],
  onOpenTemplateModal = () => {},
  onSelectPortal = () => {},
  onAddJobTitle = () => {},
  onRemoveJobTitle = () => {},
  onAddLocation = () => {},
  onRemoveLocation = () => {},
  datePosted = 'Past week',
  onChangeDatePosted = () => {},
  easyApplyOnly = true,
  onToggleEasyApply = () => {},
  onChangeTotalLimit = () => {},
  switchLimit = 30,
  onChangeSwitchLimit = () => {},
  selectedPresetId = 'full_stack_remote',
  onApplyPreset = () => {},
  onSaveCustomPreset = () => {},
  rawLogs = [],
  onExportReport,
  initialTab = 'overview',
}: AutoApplySimpleDashboardProps) {
  const [currentTab, setCurrentTab] = useState<AutoApplyTab>(initialTab);

  const validationErrors = useMemo(() => {
    const errs: string[] = [];
    if (targetJobTitles.length === 0) errs.push('At least one target job title is required');
    if (targetLocations.length === 0) errs.push('At least one target location is required');
    return errs;
  }, [targetJobTitles, targetLocations]);

  return (
    <div className="space-y-6 text-left animate-fade-in max-w-7xl mx-auto pb-12 font-sans">
      
      {/* ========================================================================= */}
      {/* AUTO-APPLY MASTER NAVIGATION HEADER (Workflow Stepper + Tab Navigation)   */}
      {/* ========================================================================= */}
      <AutoApplyHeader
        currentTab={currentTab}
        onSelectTab={setCurrentTab}
        isBotRunning={isBotRunning}
        isPaused={isPaused}
        engineState={engineState}
        targetPortal={targetPortal}
        isExtensionConnected={isExtensionConnected}
        extensionVersion={extensionVersion}
        onStart={onStart}
        onPause={onPause}
        onResume={onResume}
        onStop={onStop}
        onOpenExtensionHelp={onOpenExtensionHelp}
        onOpenConfiguration={() => setCurrentTab('configuration')}
        onOpenTemplateModal={onOpenTemplateModal}
        onOpenScreeningModal={onOpenScreeningModal}
      />

      {/* ========================================================================= */}
      {/* SCREEN 1: OVERVIEW DASHBOARD                                              */}
      {/* High-level status gauge, response telemetry, resume strategy & recent apps*/}
      {/* ========================================================================= */}
      {currentTab === 'overview' && (
        <div className="space-y-6 animate-fade-in">
          {/* Resume Strategy & ATS Customization Manager */}
          <AutoApplyResumeCategoryManager
            persona={persona}
            onUpdatePersona={onUpdatePersona || (() => {})}
            activeTemplate={activeTemplate}
            onOpenTemplateModal={onOpenTemplateModal}
            isBotRunning={isBotRunning}
            isPaused={isPaused}
            targetPortal={targetPortal}
            totalLimit={totalLimit}
            onStartAutomation={onStart}
            onPauseAutomation={onPause}
            onResumeAutomation={onResume}
            onStopAutomation={onStop}
            onOpenFullConfig={() => setCurrentTab('configuration')}
          />

          {/* Real Telemetry Overview Dashboard */}
          <AutoApplyOverview
            isBotRunning={isBotRunning}
            isPaused={isPaused}
            engineState={engineState}
            targetPortal={targetPortal}
            stats={stats}
            totalLimit={totalLimit}
            currentJob={currentJob}
            targetJobTitles={targetJobTitles}
            targetLocations={targetLocations}
            persona={persona}
            liveFeed={liveFeed}
            recentApplications={recentApplications}
            onPause={onPause}
            onResume={onResume}
            onStop={onStop}
            onStart={onStart}
            onNavigateToLive={() => setCurrentTab('live')}
            onNavigateToConfig={() => setCurrentTab('configuration')}
            onNavigateToHistory={() => setCurrentTab('history')}
            onSelectApplication={onSelectApplication}
          />
        </div>
      )}

      {/* ========================================================================= */}
      {/* SCREEN 2: CONFIGURATION & TARGETING                                       */}
      {/* Search parameters, target roles, locations, portals, limits & screening    */}
      {/* ========================================================================= */}
      {currentTab === 'configuration' && (
        <div className="animate-fade-in">
          <AutoApplyConfiguration
            targetPortal={targetPortal}
            onSelectPortal={onSelectPortal}
            targetJobTitles={targetJobTitles}
            onAddJobTitle={onAddJobTitle}
            onRemoveJobTitle={onRemoveJobTitle}
            targetLocations={targetLocations}
            onAddLocation={onAddLocation}
            onRemoveLocation={onRemoveLocation}
            datePosted={datePosted}
            onChangeDatePosted={onChangeDatePosted}
            easyApplyOnly={easyApplyOnly}
            onToggleEasyApply={onToggleEasyApply}
            totalLimit={totalLimit}
            onChangeTotalLimit={onChangeTotalLimit}
            switchLimit={switchLimit}
            onChangeSwitchLimit={onChangeSwitchLimit}
            persona={persona}
            onUpdatePersona={onUpdatePersona || (() => {})}
            onOpenTemplateModal={onOpenTemplateModal}
            activeTemplate={activeTemplate}
            selectedPresetId={selectedPresetId}
            onApplyPreset={onApplyPreset}
            onSaveCustomPreset={onSaveCustomPreset}
            onStartAutomation={onStart}
            validationErrors={validationErrors}
          />
        </div>
      )}

      {/* ========================================================================= */}
      {/* SCREEN 3: LIVE REAL-TIME ACTIVITY COCKPIT                                  */}
      {/* 7-stage lifecycle pipeline, currently evaluated job & live debug terminal   */}
      {/* ========================================================================= */}
      {currentTab === 'live' && (
        <div className="animate-fade-in">
          <AutoApplyLiveActivity
            isBotRunning={isBotRunning}
            isPaused={isPaused}
            engineState={engineState}
            targetPortal={targetPortal}
            stats={stats}
            totalLimit={totalLimit}
            currentJob={currentJob}
            liveFeed={liveFeed}
            rawLogs={rawLogs}
            onPause={onPause}
            onResume={onResume}
            onStop={onStop}
            onStart={onStart}
          />
        </div>
      )}

      {/* ========================================================================= */}
      {/* SCREEN 4: APPLICATION AUDIT HISTORY                                       */}
      {/* Searchable, filterable ledger of all applications with CSV export         */}
      {/* ========================================================================= */}
      {currentTab === 'history' && (
        <div className="animate-fade-in">
          <AutoApplyHistory
            applications={recentApplications}
            onSelectApplication={onSelectApplication}
            onExportReport={onExportReport}
          />
        </div>
      )}

    </div>
  );
}
