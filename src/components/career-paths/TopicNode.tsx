import React from 'react';
import { Handle, Position, NodeProps, Node } from '@xyflow/react';
import { GraphNodeData } from '../../types/careerPaths';
import { getStageTheme } from './CareerIcons';
import { 
  CheckCircle2, ChevronDown, ChevronUp, Code, Database, 
  GitBranch, Activity, BarChart2, Cpu, Sparkles, Box, 
  Layers, Terminal, Globe, Lock, Share2, Compass, LucideIcon 
} from 'lucide-react';

function getTopicIcon(label: string): LucideIcon {
  const l = label.toLowerCase();
  if (l.includes('python')) return Terminal;
  if (l.includes('data structure') || l.includes('algorithm')) return GitBranch;
  if (l.includes('linear algebra') || l.includes('matrix')) return Box;
  if (l.includes('calculus') || l.includes('math')) return Activity;
  if (l.includes('probability') || l.includes('statistics')) return BarChart2;
  if (l.includes('sql') || l.includes('database') || l.includes('pandas') || l.includes('numpy')) return Database;
  if (l.includes('machine learning') || l.includes('scikit') || l.includes('regression')) return Cpu;
  if (l.includes('neural') || l.includes('deep learning') || l.includes('backprop')) return Share2;
  if (l.includes('vision') || l.includes('nlp') || l.includes('llm') || l.includes('recommendation')) return Sparkles;
  if (l.includes('security') || l.includes('auth') || l.includes('threat')) return Lock;
  if (l.includes('web') || l.includes('http') || l.includes('api')) return Globe;
  return CheckCircle2;
}

export const TopicNode: React.FC<NodeProps<Node<GraphNodeData>>> = ({ data }) => {
  const isSpec = data.isSpecialization || data.type === 'specialization';
  const theme = getStageTheme(data.parentStageNumber || data.stageNumber, isSpec);
  const TopicIcon = getTopicIcon(data.label);

  return (
    <div className={`relative group w-[176px] min-h-[58px] bg-white rounded-xl border ${theme.topicBorder} shadow-2xs hover:shadow-md p-2.5 flex items-center gap-2.5 transition-all duration-150 select-none`}>
      <Handle
        type="target"
        position={Position.Top}
        id="top"
        className="!w-2.5 !h-2.5 !bg-slate-400 !border-2 !border-white !rounded-full shadow-2xs"
      />

      <div className={`w-7 h-7 rounded-lg ${theme.topicIconBg} ${theme.topicIconColor} flex items-center justify-center shrink-0`}>
        <TopicIcon className="w-4 h-4" />
      </div>

      <div className="flex-1 min-w-0 text-left">
        <span className="text-[11px] font-bold text-slate-800 leading-snug line-clamp-2 block" title={data.label}>
          {data.label}
        </span>
        {data.description && (
          <span className="text-[9px] text-slate-400 line-clamp-1 block mt-0.5">
            {data.description}
          </span>
        )}
      </div>

      {data.hasChildren && (
        <button
          onClick={() => data.onToggleCollapse(data.id)}
          className="w-5 h-5 rounded-md bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center shrink-0 transition-colors cursor-pointer"
          title={data.isCollapsed ? 'Expand subtopics' : 'Collapse subtopics'}
          aria-label={data.isCollapsed ? `Expand ${data.label}` : `Collapse ${data.label}`}
        >
          {data.isCollapsed ? (
            <ChevronDown className="w-3 h-3" />
          ) : (
            <ChevronUp className="w-3 h-3 text-indigo-600" />
          )}
        </button>
      )}

      {data.hasChildren && (
        <Handle
          type="source"
          position={Position.Bottom}
          id="bottom"
          className="!w-2.5 !h-2.5 !bg-slate-400 !border-2 !border-white !rounded-full shadow-2xs"
        />
      )}
    </div>
  );
};
