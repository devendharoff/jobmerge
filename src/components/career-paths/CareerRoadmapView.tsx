import React, { useState, useMemo, useCallback, useEffect } from 'react';
import { 
  ReactFlow, 
  ReactFlowProvider, 
  Background, 
  BackgroundVariant,
  useReactFlow,
  useViewport,
  useNodesState,
  useEdgesState,
  Node,
  Edge
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { Career, GraphNodeData } from '../../types/careerPaths';
import { CareerRootNode } from './CareerRootNode';
import { StageNode } from './StageNode';
import { TopicNode } from './TopicNode';
import { SpecializationNode } from './SpecializationNode';
import { computeCareerLayout } from './layoutEngine';
import { getCareerIcon } from './CareerIcons';
import { ArrowLeft, ZoomIn, ZoomOut, Maximize2, RotateCcw } from 'lucide-react';

interface CareerRoadmapViewProps {
  career: Career;
  onBack?: () => void;
  showBackButton?: boolean;
}

const nodeTypes = {
  careerRoot: CareerRootNode,
  stageNode: StageNode,
  topicNode: TopicNode,
  specializationNode: SpecializationNode
};

function ControlsBar({ onReset }: { onReset: () => void }) {
  const { zoomIn, zoomOut, fitView } = useReactFlow();
  const { zoom } = useViewport();
  const zoomPercent = Math.round(zoom * 100);

  return (
    <div className="flex items-center gap-2">
      {/* - 100% + Controls */}
      <div className="flex items-center bg-white border border-gray-200 rounded-xl shadow-2xs overflow-hidden">
        <button
          type="button"
          onClick={() => zoomOut({ duration: 200 })}
          className="px-2.5 py-1.5 text-slate-600 hover:text-indigo-600 hover:bg-slate-50 transition-colors font-black text-sm cursor-pointer active:scale-95 border-r border-gray-100"
          title="Zoom Out"
          aria-label="Zoom Out"
        >
          -
        </button>
        <span className="px-2.5 py-1.5 text-xs font-black text-slate-700 min-w-[52px] text-center select-none font-display">
          {zoomPercent}%
        </span>
        <button
          type="button"
          onClick={() => zoomIn({ duration: 200 })}
          className="px-2.5 py-1.5 text-slate-600 hover:text-indigo-600 hover:bg-slate-50 transition-colors font-black text-sm cursor-pointer active:scale-95 border-l border-gray-100"
          title="Zoom In"
          aria-label="Zoom In"
        >
          +
        </button>
      </div>

      {/* Fit to View Button */}
      <button
        type="button"
        onClick={() => fitView({ padding: 0.12, duration: 350 })}
        className="px-3 py-1.5 text-xs font-black text-slate-700 bg-white hover:bg-slate-50 border border-gray-200 rounded-xl shadow-2xs transition-all cursor-pointer active:scale-95 whitespace-nowrap"
        title="Fit whole roadmap to view"
      >
        Fit to View
      </button>

      {/* Reset Button */}
      <button
        type="button"
        onClick={onReset}
        className="px-3 py-1.5 text-xs font-black text-slate-700 bg-white hover:bg-slate-50 border border-gray-200 rounded-xl shadow-2xs transition-all cursor-pointer active:scale-95 whitespace-nowrap"
        title="Reset zoom to 100%"
      >
        Reset
      </button>
    </div>
  );
}

function FlowCanvas({ career, onBack, showBackButton = true }: CareerRoadmapViewProps) {
  const { fitView, setViewport } = useReactFlow();
  const [collapsedNodeIds, setCollapsedNodeIds] = useState<Set<string>>(() => new Set());

  const handleToggleCollapse = useCallback((nodeId: string) => {
    setCollapsedNodeIds(prev => {
      const next = new Set(prev);
      if (next.has(nodeId)) {
        next.delete(nodeId);
      } else {
        next.add(nodeId);
      }
      return next;
    });
  }, []);

  const handleResetView = useCallback(() => {
    setViewport({ x: 0, y: 30, zoom: 0.95 }, { duration: 350 });
  }, [setViewport]);

  const { nodes: layoutNodes, edges: layoutEdges } = useMemo(() => {
    return computeCareerLayout(career, collapsedNodeIds, handleToggleCollapse);
  }, [career, collapsedNodeIds, handleToggleCollapse]);

  const [nodes, setNodes, onNodesChange] = useNodesState(layoutNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(layoutEdges);

  // Sync state whenever layout changes
  useEffect(() => {
    setNodes(layoutNodes);
    setEdges(layoutEdges);
  }, [layoutNodes, layoutEdges, setNodes, setEdges]);

  // Initial fit view on career mount
  useEffect(() => {
    const timer = setTimeout(() => {
      fitView({ padding: 0.12, duration: 400 });
    }, 150);
    return () => clearTimeout(timer);
  }, [career.id, fitView]);

  const CareerIcon = getCareerIcon(career.icon);

  return (
    <div className="flex-1 flex flex-col h-full bg-[#f8f9fa] relative overflow-hidden select-none">
      {/* Top Header Section matching the reference image */}
      <div className="bg-white border-b border-gray-200/80 px-4 sm:px-6 py-3.5 z-20 flex flex-col md:flex-row md:items-center justify-between gap-3 shadow-2xs shrink-0">
        <div>
          {showBackButton && onBack && (
            <button
              onClick={onBack}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-indigo-600 mb-2 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to all careers</span>
            </button>
          )}

          {/* Selected career with description */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-100 text-[#4f46e5] flex items-center justify-center shrink-0 shadow-2xs">
              <CareerIcon className="w-5 h-5" />
            </div>
            <div className="min-w-0 text-left">
              <h1 className="text-base sm:text-lg font-black text-slate-900 truncate font-display">
                {career.title}
              </h1>
              <p className="text-xs text-slate-500 truncate max-w-xl font-medium">
                {career.description}
              </p>
            </div>
          </div>
        </div>

        {/* View Controls matching reference image: - 100% +, Fit to View, Reset */}
        <div className="flex items-center justify-end self-end md:self-auto shrink-0">
          <ControlsBar onReset={handleResetView} />
        </div>
      </div>

      {/* Mind Map Canvas Area */}
      <div className="flex-1 w-full h-full relative bg-[#fdfdfd]">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          nodeTypes={nodeTypes}
          fitView
          fitViewOptions={{ padding: 0.12 }}
          minZoom={0.25}
          maxZoom={1.6}
          defaultViewport={{ x: 0, y: 30, zoom: 0.95 }}
          attributionPosition="bottom-left"
          proOptions={{ hideAttribution: true }}
          panOnDrag={true}
          panOnScroll={false}
          zoomOnScroll={true}
          zoomOnPinch={true}
          preventScrolling={false}
        >
          <Background 
            variant={BackgroundVariant.Dots} 
            gap={20} 
            size={1.2} 
            color="#cbd5e1" 
          />
        </ReactFlow>
      </div>
    </div>
  );
}

export function CareerRoadmapView({ career, onBack, showBackButton = true }: CareerRoadmapViewProps) {
  return (
    <ReactFlowProvider>
      <FlowCanvas career={career} onBack={onBack} showBackButton={showBackButton} />
    </ReactFlowProvider>
  );
}

export default CareerRoadmapView;
