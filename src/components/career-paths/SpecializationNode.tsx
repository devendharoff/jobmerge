import React from 'react';
import { Handle, Position, NodeProps, Node } from '@xyflow/react';
import { GraphNodeData } from '../../types/careerPaths';
import { Compass, Sparkles } from 'lucide-react';

export const SpecializationNode: React.FC<NodeProps<Node<GraphNodeData>>> = ({ data }) => {
  return (
    <div className="relative group w-[320px] min-h-[72px] bg-purple-50/40 rounded-xl border border-dashed border-purple-300 hover:border-purple-500 p-2.5 transition-all duration-150 shadow-xs hover:shadow-md hover:shadow-purple-100">
      <Handle
        type="target"
        position={Position.Left}
        id="left"
        className="!w-2.5 !h-2.5 !bg-purple-500 !border-2 !border-white !rounded-full shadow-xs"
      />

      <div className="flex items-start gap-2.5">
        <div className="w-5 h-5 rounded-full bg-purple-100 flex items-center justify-center shrink-0 text-purple-600 mt-0.5">
          <Sparkles className="w-3.5 h-3.5" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1 mb-0.5">
            <span className="px-1.5 py-0.2 bg-purple-100/90 text-purple-700 text-[9px] font-black uppercase tracking-wider rounded">
              Specialization
            </span>
          </div>
          <h4 className="text-xs font-black text-gray-900 leading-snug font-display truncate" title={data.label}>
            {data.label}
          </h4>
          {data.description && (
            <p className="text-[10px] text-gray-500 line-clamp-2 mt-0.5 leading-tight">
              {data.description}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
