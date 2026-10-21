import React from 'react';
import { 
  Cpu, Layers, Shield, TrendingUp, Cloud, Terminal, Smartphone, 
  Link as LinkIcon, Radio, Palette, Compass, Gamepad2, CheckCircle, 
  Activity, Briefcase, MessageSquare, Bot, Wifi, Sparkles, Database,
  Code, Settings, Network, FileText, Star, Brain, CheckCircle2,
  GitBranch, Server, Box, Globe, Lock, Share2, LucideIcon
} from 'lucide-react';

const CAREER_ICON_MAP: Record<string, LucideIcon> = {
  Cpu,
  Layers,
  Shield,
  TrendingUp,
  Cloud,
  Terminal,
  Smartphone,
  Link: LinkIcon,
  Radio,
  Palette,
  Compass,
  Gamepad2,
  CheckCircle,
  Activity,
  Briefcase,
  MessageSquare,
  Bot,
  Wifi,
  Sparkles,
  Database
};

export function getCareerIcon(name?: string): LucideIcon {
  if (!name) return Compass;
  return CAREER_ICON_MAP[name] || Compass;
}

// Stage icons by index or category
export function getStageIcon(stageNumber?: number, isSpecialization?: boolean): LucideIcon {
  if (isSpecialization) return Star;
  switch (stageNumber) {
    case 1:
      return Code;
    case 2:
      return Database;
    case 3:
      return Settings;
    case 4:
      return Network;
    case 5:
      return FileText;
    case 6:
      return Cloud;
    default:
      return Layers;
  }
}

// Color schemes matching the reference image per stage
export interface StageTheme {
  badgeBg: string;
  badgeText: string;
  cardBorder: string;
  cardBg: string;
  iconBg: string;
  iconColor: string;
  connectorColor: string;
  topicBorder: string;
  topicBg: string;
  topicIconBg: string;
  topicIconColor: string;
}

export function getStageTheme(stageNumber?: number, isSpecialization?: boolean): StageTheme {
  if (isSpecialization) {
    return {
      badgeBg: 'bg-emerald-500 text-white',
      badgeText: 'text-emerald-700',
      cardBorder: 'border-emerald-300',
      cardBg: 'bg-emerald-50/50',
      iconBg: 'bg-emerald-100',
      iconColor: 'text-emerald-600',
      connectorColor: '#10b981',
      topicBorder: 'border-emerald-300 hover:border-emerald-500',
      topicBg: 'bg-white hover:bg-emerald-50/30',
      topicIconBg: 'bg-emerald-50',
      topicIconColor: 'text-emerald-600'
    };
  }

  switch (stageNumber) {
    case 1: // Blue
      return {
        badgeBg: 'bg-blue-500 text-white',
        badgeText: 'text-blue-700',
        cardBorder: 'border-blue-200',
        cardBg: 'bg-blue-50/40',
        iconBg: 'bg-blue-100',
        iconColor: 'text-blue-600',
        connectorColor: '#3b82f6',
        topicBorder: 'border-blue-200 hover:border-blue-400',
        topicBg: 'bg-white hover:bg-blue-50/20',
        topicIconBg: 'bg-blue-50',
        topicIconColor: 'text-blue-600'
      };
    case 2: // Purple
      return {
        badgeBg: 'bg-purple-500 text-white',
        badgeText: 'text-purple-700',
        cardBorder: 'border-purple-200',
        cardBg: 'bg-purple-50/40',
        iconBg: 'bg-purple-100',
        iconColor: 'text-purple-600',
        connectorColor: '#8b5cf6',
        topicBorder: 'border-purple-200 hover:border-purple-400',
        topicBg: 'bg-white hover:bg-purple-50/20',
        topicIconBg: 'bg-purple-50',
        topicIconColor: 'text-purple-600'
      };
    case 3: // Emerald / Green
      return {
        badgeBg: 'bg-emerald-500 text-white',
        badgeText: 'text-emerald-700',
        cardBorder: 'border-emerald-200',
        cardBg: 'bg-emerald-50/40',
        iconBg: 'bg-emerald-100',
        iconColor: 'text-emerald-600',
        connectorColor: '#10b981',
        topicBorder: 'border-emerald-200 hover:border-emerald-400',
        topicBg: 'bg-white hover:bg-emerald-50/20',
        topicIconBg: 'bg-emerald-50',
        topicIconColor: 'text-emerald-600'
      };
    case 4: // Amber / Orange
      return {
        badgeBg: 'bg-amber-500 text-white',
        badgeText: 'text-amber-700',
        cardBorder: 'border-amber-200',
        cardBg: 'bg-amber-50/40',
        iconBg: 'bg-amber-100',
        iconColor: 'text-amber-600',
        connectorColor: '#f59e0b',
        topicBorder: 'border-amber-200 hover:border-amber-400',
        topicBg: 'bg-white hover:bg-amber-50/20',
        topicIconBg: 'bg-amber-50',
        topicIconColor: 'text-amber-600'
      };
    case 5: // Pink / Rose
      return {
        badgeBg: 'bg-pink-500 text-white',
        badgeText: 'text-pink-700',
        cardBorder: 'border-pink-200',
        cardBg: 'bg-pink-50/40',
        iconBg: 'bg-pink-100',
        iconColor: 'text-pink-600',
        connectorColor: '#ec4899',
        topicBorder: 'border-pink-200 hover:border-pink-400',
        topicBg: 'bg-white hover:bg-pink-50/20',
        topicIconBg: 'bg-pink-50',
        topicIconColor: 'text-pink-600'
      };
    case 6: // Sky / Cyan
      return {
        badgeBg: 'bg-sky-500 text-white',
        badgeText: 'text-sky-700',
        cardBorder: 'border-sky-200',
        cardBg: 'bg-sky-50/40',
        iconBg: 'bg-sky-100',
        iconColor: 'text-sky-600',
        connectorColor: '#0ea5e9',
        topicBorder: 'border-sky-200 hover:border-sky-400',
        topicBg: 'bg-white hover:bg-sky-50/20',
        topicIconBg: 'bg-sky-50',
        topicIconColor: 'text-sky-600'
      };
    default:
      return {
        badgeBg: 'bg-indigo-500 text-white',
        badgeText: 'text-indigo-700',
        cardBorder: 'border-indigo-200',
        cardBg: 'bg-indigo-50/40',
        iconBg: 'bg-indigo-100',
        iconColor: 'text-indigo-600',
        connectorColor: '#6366f1',
        topicBorder: 'border-indigo-200 hover:border-indigo-400',
        topicBg: 'bg-white hover:bg-indigo-50/20',
        topicIconBg: 'bg-indigo-50',
        topicIconColor: 'text-indigo-600'
      };
  }
}
