import React from 'react';
import { Handle, Position, NodeProps, Node } from '@xyflow/react';
import { GraphNodeData } from '../../types/careerPaths';
import { ChevronRight, ChevronDown, BookOpen, Layers } from 'lucide-react';

export const StageNode: React.FC<NodeProps<Node<GraphNodeData>>> = ({ data }) => {
  return (
    <div className={`relative group w-[340px] bg-white rounded-2xl border transition-all duration-200 shadow-md ${
      data.isCollapsed
        ? 'border-gray-200 hover:border-indigo-300'
        : 'border-indigo-500 shadow-indigo-100/50'
    } p-3.5`}>
      <Handle
        type="target"
        position={Position.Top}
        id="top"
        className="!w-3 !h-3 !bg-indigo-600 !border-2 !border-white !rounded-full shadow"
      />

      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="px-2 py-0.5 bg-indigo-100 text-indigo-800 text-[10px] font-black uppercase tracking-wider rounded-md flex items-center gap-1">
            <Layers className="w-3 h-3 text-indigo-600" />
            Stage {data.stageNumber}
          </span>
          <span className="text-[11px] font-bold text-gray-400">
            {data.childCount} topics
          </span>
        </div>

        {data.hasChildren && (
          <button
            onClick={() => data.onToggleCollapse(data.id)}
            className="w-7 h-7 rounded-lg bg-gray-100 hover:bg-indigo-50 hover:text-indigo-600 text-gray-600 flex items-center justify-center transition-all cursor-pointer active:scale-95"
            title={data.isCollapsed ? `Expand Stage ${data.stageNumber} topics` : `Collapse Stage ${data.stageNumber} topics`}
            aria-label={data.isCollapsed ? `Expand Stage ${data.stageNumber} topics` : `Collapse Stage ${data.stageNumber} topics`}
          >
            {data.isCollapsed ? (
              <ChevronRight className="w-4 h-4 text-gray-500 hover:text-indigo-600" />
            ) : (
              <ChevronDown className="w-4 h-4 text-indigo-600" />
            )}
          </button>
        )}
      </div>

      <div className="mt-2">
        <h3 className="text-sm font-black text-gray-900 leading-snug font-display">
          {data.label}
        </h3>
        {data.description && (
          <p className="text-[11px] text-gray-500 line-clamp-2 mt-1 leading-relaxed">
            {data.description}
          </p>
        )}
      </div>

      <Handle
        type="source"
        position={Position.Bottom}
        id="bottom"
        className="!w-3 !h-3 !bg-indigo-600 !border-2 !border-white !rounded-full shadow"
      />

      <Handle
        type="source"
        position={Position.Right}
        id="right"
        className="!w-3 !h-3 !bg-indigo-500 !border-2 !border-white !rounded-full shadow"
      />
    </div>
  );
};
