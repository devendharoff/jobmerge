import React, { useState, useMemo, useCallback, useEffect } from 'react';
import { 
  ReactFlow, 
  ReactFlowProvider, 
  Background, 
  BackgroundVariant,
  useReactFlow,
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
import { 
  ArrowLeft, ZoomIn, ZoomOut, Maximize2, RotateCcw, 
  ChevronDown, ChevronUp, Sparkles, BookOpen, Layers
} from 'lucide-react';

interface CareerRoadmapViewProps {
  career: Career;
  onBack: () => void;
}

const nodeTypes = {
  careerRoot: CareerRootNode,
  stageNode: StageNode,
  topicNode: TopicNode,
  specializationNode: SpecializationNode
};

function FlowInner({ career, onBack }: CareerRoadmapViewProps) {
  const { fitView, zoomIn, zoomOut, setViewport } = useReactFlow();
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

  const handleExpandAll = useCallback(() => {
    setCollapsedNodeIds(new Set());
    setTimeout(() => {
      fitView({ padding: 0.15, duration: 400 });
    }, 50);
  }, [fitView]);

  const handleCollapseAll = useCallback(() => {
    const allCollapsible = new Set<string>();
    // Collect all stage IDs and topic IDs with children
    career.roadmap.children?.forEach(stage => {
      allCollapsible.add(stage.id);
      stage.children?.forEach(topic => {
        if (topic.children && topic.children.length > 0) {
          allCollapsible.add(topic.id);
        }
      });
    });
    setCollapsedNodeIds(allCollapsible);
    setTimeout(() => {
      fitView({ padding: 0.15, duration: 400 });
    }, 50);
  }, [career, fitView]);

  const handleResetView = useCallback(() => {
    setViewport({ x: 100, y: 50, zoom: 0.95 }, { duration: 400 });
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
      fitView({ padding: 0.12, duration: 300 });
    }, 100);
    return () => clearTimeout(timer);
  }, [career.id, fitView]);

  const CareerIcon = getCareerIcon(career.icon);

  // Calculate topic counts
  const totalStages = career.roadmap.children?.length || 0;
  const totalTopics = useMemo(() => {
    let count = 0;
    career.roadmap.children?.forEach(stage => {
      count += stage.children?.length || 0;
      stage.children?.forEach(t => {
        count += t.children?.length || 0;
      });
    });
    return count;
  }, [career]);

  return (
    <div className="flex-1 flex flex-col h-full bg-[#f8f9fa] relative overflow-hidden select-none">
      {/* Top Controls Header Bar */}
      <div className="bg-white/95 backdrop-blur-md border-b border-gray-200/80 px-4 sm:px-6 py-3.5 z-20 flex flex-wrap items-center justify-between gap-3 shadow-xs">
        <div className="flex items-center gap-3 min-w-0">
          <button
            onClick={onBack}
            className="flex items-center gap-1.5 px-3 py-2 text-xs font-bold text-gray-700 bg-gray-100 hover:bg-gray-200 hover:text-gray-900 rounded-xl transition-all cursor-pointer active:scale-95"
            id="btn-back-to-careers"
            aria-label="Back to Career Directory"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Careers</span>
          </button>

          <div className="h-5 w-px bg-gray-200 hidden sm:block" />

          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-lg bg-indigo-50 border border-indigo-100 text-[#4f46e5] flex items-center justify-center shrink-0">
              <CareerIcon className="w-4.5 h-4.5" />
            </div>
            <div className="min-w-0">
              <h1 className="text-sm sm:text-base font-black text-gray-900 truncate font-display">
                {career.title}
              </h1>
              <div className="flex items-center gap-2 text-[10px] text-gray-500 font-bold">
                <span className="text-indigo-600 font-black">{career.category}</span>
                <span>•</span>
                <span>{totalStages} Stages</span>
                <span>•</span>
                <span>{totalTopics} Topics</span>
              </div>
            </div>
          </div>
        </div>

        {/* Toolbar Action Buttons */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Expand / Collapse All */}
          <div className="flex items-center bg-gray-100 p-0.5 rounded-xl border border-gray-200/70">
            <button
              onClick={handleExpandAll}
              className="px-2.5 py-1.5 text-[11px] font-bold text-gray-700 hover:text-indigo-600 hover:bg-white rounded-lg transition-all cursor-pointer flex items-center gap-1"
              title="Expand All Nodes"
              aria-label="Expand all roadmap branches"
            >
              <ChevronDown className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Expand All</span>
            </button>
            <button
              onClick={handleCollapseAll}
              className="px-2.5 py-1.5 text-[11px] font-bold text-gray-700 hover:text-indigo-600 hover:bg-white rounded-lg transition-all cursor-pointer flex items-center gap-1"
              title="Collapse All Nodes"
              aria-label="Collapse all roadmap branches"
            >
              <ChevronUp className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Collapse All</span>
            </button>
          </div>

          <div className="h-5 w-px bg-gray-200 hidden sm:block" />

          {/* Zoom & Fit Controls */}
          <div className="flex items-center bg-white border border-gray-200 rounded-xl shadow-xs overflow-hidden">
            <button
              onClick={() => zoomIn({ duration: 250 })}
              className="p-2 text-gray-600 hover:text-indigo-600 hover:bg-gray-50 transition-colors cursor-pointer border-r border-gray-100"
              title="Zoom In"
              aria-label="Zoom In"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
            <button
              onClick={() => zoomOut({ duration: 250 })}
              className="p-2 text-gray-600 hover:text-indigo-600 hover:bg-gray-50 transition-colors cursor-pointer border-r border-gray-100"
              title="Zoom Out"
              aria-label="Zoom Out"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <button
              onClick={() => fitView({ padding: 0.15, duration: 350 })}
              className="p-2 text-gray-600 hover:text-indigo-600 hover:bg-gray-50 transition-colors cursor-pointer border-r border-gray-100"
              title="Fit to View"
              aria-label="Fit graph to view"
            >
              <Maximize2 className="w-4 h-4" />
            </button>
            <button
              onClick={handleResetView}
              className="p-2 text-gray-600 hover:text-indigo-600 hover:bg-gray-50 transition-colors cursor-pointer"
              title="Reset View"
              aria-label="Reset viewport view"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Mind Map Canvas Area */}
      <div className="flex-1 w-full h-full relative bg-[#fafafa]">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          nodeTypes={nodeTypes}
          fitView
          fitViewOptions={{ padding: 0.12 }}
          minZoom={0.2}
          maxZoom={1.8}
          defaultViewport={{ x: 100, y: 50, zoom: 0.9 }}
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
            color="#d4d4d8" 
          />
        </ReactFlow>

        {/* Floating Hint Overlay on Bottom Right */}
        <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-md border border-gray-200/80 px-3 py-1.5 rounded-xl shadow-sm text-[11px] font-bold text-gray-500 pointer-events-none hidden sm:flex items-center gap-2">
          <span>🖐️ Drag to pan</span>
          <span>•</span>
          <span>🔍 Scroll or pinch to zoom</span>
          <span>•</span>
          <span>👆 Click nodes to expand</span>
        </div>
      </div>
    </div>
  );
}

export function CareerRoadmapView({ career, onBack }: CareerRoadmapViewProps) {
  return (
    <ReactFlowProvider>
      <FlowInner career={career} onBack={onBack} />
    </ReactFlowProvider>
  );
}

export default CareerRoadmapView;
