export type NodeType = 'root' | 'stage' | 'topic' | 'specialization';

export interface RoadmapNode {
  id: string;
  label: string;
  type: NodeType;
  description?: string;
  stageNumber?: number;
  isPrerequisite?: boolean;
  children?: RoadmapNode[];
}

export interface Career {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: 'AI & Data' | 'Development' | 'Security & Systems' | 'Cloud & DevOps' | 'Hardware & Embedded' | 'Design & Product';
  roadmap: RoadmapNode;
}

export interface GraphNodeData {
  id: string;
  label: string;
  type: NodeType;
  description?: string;
  stageNumber?: number;
  parentStageNumber?: number;
  isSpecialization?: boolean;
  hasChildren: boolean;
  isCollapsed: boolean;
  childCount: number;
  iconName?: string;
  careerTitle?: string;
  onToggleCollapse: (nodeId: string) => void;
}
