import React from 'react';
import { Handle, Position, NodeProps, Node } from '@xyflow/react';
import { GraphNodeData } from '../../types/careerPaths';
import { getCareerIcon } from './CareerIcons';

export const CareerRootNode: React.FC<NodeProps<Node<GraphNodeData>>> = ({ data }) => {
  const IconComponent = getCareerIcon(data.iconName);

  return (
    <div className="relative group w-[460px] bg-[#0d2149] rounded-2xl border border-indigo-950 shadow-xl shadow-indigo-950/20 p-4 transition-all duration-200 select-none">
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-xl bg-white/10 border border-white/15 text-white flex items-center justify-center shrink-0 shadow-inner">
          <IconComponent className="w-6 h-6 text-white" />
        </div>
        <div className="flex-1 min-w-0">
          <h2 className="text-base font-black text-white leading-snug font-display truncate">
            {data.label}
          </h2>
          <p className="text-xs text-blue-200/80 mt-1 leading-relaxed">
            {data.description || 'Learn the skills step by step to work towards this career.'}
          </p>
        </div>
      </div>

      <Handle
        type="source"
        position={Position.Bottom}
        id="bottom"
        className="!w-3.5 !h-3.5 !bg-blue-600 !border-2 !border-white !rounded-full shadow-md"
      />
    </div>
  );
};
