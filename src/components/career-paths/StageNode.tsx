import React from 'react';
import { Handle, Position, NodeProps, Node } from '@xyflow/react';
import { GraphNodeData } from '../../types/careerPaths';
import { getStageIcon, getStageTheme } from './CareerIcons';
import { ChevronDown, ChevronUp, Star } from 'lucide-react';

export const StageNode: React.FC<NodeProps<Node<GraphNodeData>>> = ({ data }) => {
  const isSpecialization = data.isSpecialization || data.type === 'specialization';
  const StageIcon = getStageIcon(data.stageNumber, isSpecialization);
  const theme = getStageTheme(data.stageNumber, isSpecialization);

  return (
    <div className={`relative group w-[460px] bg-white rounded-2xl border-2 ${theme.cardBorder} shadow-sm hover:shadow-md transition-all duration-200 p-3.5 select-none`}>
      <Handle
        type="target"
        position={Position.Top}
        id="top"
        className="!w-3 !h-3 !bg-slate-400 !border-2 !border-white !rounded-full shadow-xs"
      />

      <div className="flex items-center justify-between gap-3">
        {/* Left Side: Number badge + Stage Icon + Info */}
        <div className="flex items-center gap-3 min-w-0 flex-1">
          {/* Stage Number Badge */}
          <div className={`w-7 h-7 rounded-full ${theme.badgeBg} flex items-center justify-center shrink-0 text-xs font-black shadow-xs`}>
            {isSpecialization ? (
              <Star className="w-3.5 h-3.5 fill-current" />
            ) : (
              <span>{data.stageNumber}</span>
            )}
          </div>

          {/* Stage Icon */}
          <div className={`w-8 h-8 rounded-xl ${theme.iconBg} ${theme.iconColor} flex items-center justify-center shrink-0`}>
            <StageIcon className="w-4.5 h-4.5" />
          </div>

          {/* Title & Description */}
          <div className="min-w-0 flex-1 text-left">
            <h3 className="text-sm font-black text-slate-900 leading-snug font-display truncate">
              {data.label}
            </h3>
            {data.description && (
              <p className="text-[11px] text-slate-500 truncate mt-0.5 leading-tight font-medium">
                {data.description}
              </p>
            )}
          </div>
        </div>

        {/* Right Side: Expand/Collapse Button */}
        {data.hasChildren && (
          <button
            onClick={() => data.onToggleCollapse(data.id)}
            className={`w-7 h-7 rounded-full border border-slate-200 bg-slate-50 hover:bg-slate-100 flex items-center justify-center text-slate-600 transition-all cursor-pointer shrink-0 active:scale-95`}
            title={data.isCollapsed ? 'Click to expand and see key topics' : 'Click to collapse key topics'}
            aria-label={data.isCollapsed ? `Expand ${data.label}` : `Collapse ${data.label}`}
          >
            {data.isCollapsed ? (
              <ChevronDown className="w-4 h-4 text-slate-500" />
            ) : (
              <ChevronUp className="w-4 h-4 text-indigo-600" />
            )}
          </button>
        )}
      </div>

      <Handle
        type="source"
        position={Position.Bottom}
        id="bottom"
        className={`!w-3 !h-3 !border-2 !border-white !rounded-full shadow-xs`}
        style={{ backgroundColor: theme.connectorColor }}
      />
    </div>
  );
};
