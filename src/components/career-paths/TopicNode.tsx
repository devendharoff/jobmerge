import React from 'react';
import { Handle, Position, NodeProps, Node } from '@xyflow/react';
import { GraphNodeData } from '../../types/careerPaths';
import { ChevronRight, ChevronDown, CheckCircle2 } from 'lucide-react';

export const TopicNode: React.FC<NodeProps<Node<GraphNodeData>>> = ({ data }) => {
  return (
    <div className={`relative group w-[300px] min-h-[58px] bg-white rounded-xl border border-gray-200/90 hover:border-indigo-400 p-2.5 flex items-center justify-between gap-2.5 transition-all duration-150 shadow-xs hover:shadow-md hover:shadow-indigo-50`}>
      <Handle
        type="target"
        position={Position.Left}
        id="left"
        className="!w-2.5 !h-2.5 !bg-indigo-400 !border-2 !border-white !rounded-full shadow-xs"
      />

      <div className="flex items-center gap-2.5 min-w-0 flex-1">
        <div className="w-5 h-5 rounded-full bg-indigo-50 border border-indigo-200/60 flex items-center justify-center shrink-0 text-indigo-600">
          <CheckCircle2 className="w-3.5 h-3.5" />
        </div>
        <div className="flex-1 min-w-0">
          <span className="text-xs font-bold text-gray-800 leading-snug block truncate" title={data.label}>
            {data.label}
          </span>
          {data.description && (
            <span className="text-[10px] text-gray-400 block truncate" title={data.description}>
              {data.description}
            </span>
          )}
        </div>
      </div>

      {data.hasChildren && (
        <button
          onClick={() => data.onToggleCollapse(data.id)}
          className="w-6 h-6 rounded-md bg-gray-100 hover:bg-indigo-100 hover:text-indigo-700 text-gray-500 flex items-center justify-center shrink-0 transition-colors cursor-pointer"
          title={data.isCollapsed ? `Expand ${data.label} subtopics` : `Collapse ${data.label} subtopics`}
          aria-label={data.isCollapsed ? `Expand ${data.label} subtopics` : `Collapse ${data.label} subtopics`}
        >
          {data.isCollapsed ? (
            <ChevronRight className="w-3.5 h-3.5" />
          ) : (
            <ChevronDown className="w-3.5 h-3.5 text-indigo-600" />
          )}
        </button>
      )}

      {data.hasChildren && (
        <Handle
          type="source"
          position={Position.Right}
          id="right"
          className="!w-2.5 !h-2.5 !bg-indigo-400 !border-2 !border-white !rounded-full shadow-xs"
        />
      )}
    </div>
  );
};
