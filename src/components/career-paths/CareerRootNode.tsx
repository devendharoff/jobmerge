import React from 'react';
import { Handle, Position, NodeProps, Node } from '@xyflow/react';
import { GraphNodeData } from '../../types/careerPaths';
import { getCareerIcon } from './CareerIcons';
import { ChevronDown, ChevronUp, Sparkles } from 'lucide-react';

export const CareerRootNode: React.FC<NodeProps<Node<GraphNodeData>>> = ({ data }) => {
  const IconComponent = getCareerIcon(data.iconName);

  return (
    <div className="relative group w-[340px] bg-white rounded-2xl border-2 border-indigo-600 shadow-xl shadow-indigo-100/60 p-4 transition-all duration-200">
      <div className="flex items-start gap-3.5">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-indigo-700 text-white flex items-center justify-center shrink-0 shadow-md shadow-indigo-500/20">
          <IconComponent className="w-6 h-6" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5 mb-1">
            <span className="px-2 py-0.5 bg-indigo-50 border border-indigo-200/80 text-[#4f46e5] text-[10px] font-black uppercase tracking-wider rounded-md">
              Career Roadmap Root
            </span>
          </div>
          <h2 className="text-base font-black text-gray-900 leading-snug font-display truncate" title={data.label}>
            {data.label}
          </h2>
          {data.description && (
            <p className="text-xs text-gray-500 line-clamp-2 mt-1 leading-relaxed">
              {data.description}
            </p>
          )}
        </div>
      </div>

      <div className="mt-3 pt-3 border-t border-gray-100 flex items-center justify-between">
        <div className="flex items-center gap-1.5 text-xs font-bold text-gray-600">
          <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
          <span>{data.childCount} Learning Stages</span>
        </div>

        {data.hasChildren && (
          <button
            onClick={() => data.onToggleCollapse(data.id)}
            className="flex items-center gap-1 px-2.5 py-1 text-xs font-bold bg-indigo-50 hover:bg-indigo-100 text-indigo-700 rounded-lg transition-colors cursor-pointer"
            aria-label={data.isCollapsed ? `Expand all stages for ${data.label}` : `Collapse all stages for ${data.label}`}
          >
            {data.isCollapsed ? (
              <>
                <span>Expand</span>
                <ChevronDown className="w-3.5 h-3.5" />
              </>
            ) : (
              <>
                <span>Collapse</span>
                <ChevronUp className="w-3.5 h-3.5" />
              </>
            )}
          </button>
        )}
      </div>

      <Handle
        type="source"
        position={Position.Bottom}
        id="bottom"
        className="!w-3 !h-3 !bg-indigo-600 !border-2 !border-white !rounded-full shadow"
      />
    </div>
  );
};
