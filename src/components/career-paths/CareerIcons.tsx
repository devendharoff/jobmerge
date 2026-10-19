import React from 'react';
import { 
  Cpu, Layers, Shield, TrendingUp, Cloud, Terminal, Smartphone, 
  Link as LinkIcon, Radio, Palette, Compass, Gamepad2, CheckCircle, 
  Activity, Briefcase, MessageSquare, Bot, Wifi, Sparkles, Database,
  HelpCircle, LucideIcon
} from 'lucide-react';

const ICON_MAP: Record<string, LucideIcon> = {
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
  return ICON_MAP[name] || Compass;
}
