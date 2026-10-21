import React from 'react';
import { Handle, Position, NodeProps, Node } from '@xyflow/react';
import { GraphNodeData } from '../../types/careerPaths';
import { Sparkles, Compass } from 'lucide-react';

export const SpecializationNode: React.FC<NodeProps<Node<GraphNodeData>>> = ({ data }) => {
  return (
    <div className="relative group w-[176px] min-h-[58px] bg-white rounded-xl border border-emerald-300 hover:border-emerald-500 shadow-2xs hover:shadow-md p-2.5 flex items-center gap-2.5 transition-all duration-150 select-none">
      <Handle
        type="target"
        position={Position.Top}
        id="top"
        className="!w-2.5 !h-2.5 !bg-emerald-500 !border-2 !border-white !rounded-full shadow-2xs"
      />

      <div className="w-7 h-7 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
        <Sparkles className="w-4 h-4" />
      </div>

      <div className="flex-1 min-w-0 text-left">
        <span className="text-[11px] font-bold text-slate-800 leading-snug line-clamp-2 block" title={data.label}>
          {data.label}
        </span>
        {data.description && (
          <span className="text-[9px] text-emerald-600 line-clamp-1 block mt-0.5 font-medium">
            {data.description}
          </span>
        )}
      </div>
    </div>
  );
};
