import { MarkerType, Node, Edge, Position } from '@xyflow/react';
import { Career, RoadmapNode, GraphNodeData } from '../../types/careerPaths';

export const STAGE_WIDTH = 340;
export const STAGE_HEIGHT = 105;
export const TOPIC_WIDTH = 300;
export const TOPIC_HEIGHT = 62;
export const SPEC_WIDTH = 320;
export const SPEC_HEIGHT = 78;
export const SUBTOPIC_WIDTH = 270;
export const SUBTOPIC_HEIGHT = 56;

export interface LayoutResult {
  nodes: Node<GraphNodeData>[];
  edges: Edge[];
}

export function computeCareerLayout(
  career: Career,
  collapsedNodeIds: Set<string>,
  onToggleCollapse: (nodeId: string) => void
): LayoutResult {
  const nodes: Node<GraphNodeData>[] = [];
  const edges: Edge[] = [];

  const root = career.roadmap;
  const isRootCollapsed = collapsedNodeIds.has(root.id);

  // Root Node placement
  const rootX = 80;
  const rootY = 40;
  const rootNode: Node<GraphNodeData> = {
    id: root.id,
    type: 'careerRoot',
    position: { x: rootX, y: rootY },
    data: {
      id: root.id,
      label: root.label,
      type: 'root',
      description: root.description || career.description,
      hasChildren: Boolean(root.children && root.children.length > 0),
      isCollapsed: isRootCollapsed,
      childCount: root.children ? root.children.length : 0,
      iconName: career.icon,
      careerTitle: career.title,
      onToggleCollapse
    }
  };
  nodes.push(rootNode);

  if (isRootCollapsed || !root.children || root.children.length === 0) {
    return { nodes, edges };
  }

  const spineX = 80;
  let currentY = rootY + 160;

  let previousStageId: string | null = null;

  root.children.forEach((stage, stageIndex) => {
    const isStageCollapsed = collapsedNodeIds.has(stage.id);
    const stageY = currentY;

    // Add Stage Node
    const stageNode: Node<GraphNodeData> = {
      id: stage.id,
      type: 'stageNode',
      position: { x: spineX, y: stageY },
      data: {
        id: stage.id,
        label: stage.label,
        type: 'stage',
        stageNumber: stage.stageNumber || (stageIndex + 1),
        description: stage.description,
        hasChildren: Boolean(stage.children && stage.children.length > 0),
        isCollapsed: isStageCollapsed,
        childCount: stage.children ? stage.children.length : 0,
        careerTitle: career.title,
        onToggleCollapse
      }
    };
    nodes.push(stageNode);

    // Spine Edge: from Root to Stage 1, or previous Stage to current Stage
    if (stageIndex === 0) {
      edges.push({
        id: `edge-root-${stage.id}`,
        source: root.id,
        sourceHandle: 'bottom',
        target: stage.id,
        targetHandle: 'top',
        type: 'smoothstep',
        animated: true,
        style: { stroke: '#4f46e5', strokeWidth: 3 },
        markerEnd: {
          type: MarkerType.ArrowClosed,
          width: 18,
          height: 18,
          color: '#4f46e5'
        }
      });
    } else if (previousStageId) {
      edges.push({
        id: `edge-${previousStageId}-${stage.id}`,
        source: previousStageId,
        sourceHandle: 'bottom',
        target: stage.id,
        targetHandle: 'top',
        type: 'smoothstep',
        animated: true,
        style: { stroke: '#4f46e5', strokeWidth: 3 },
        markerEnd: {
          type: MarkerType.ArrowClosed,
          width: 18,
          height: 18,
          color: '#4f46e5'
        }
      });
    }

    previousStageId = stage.id;

    // Calculate topics layout if stage is expanded
    let stageTotalHeight = STAGE_HEIGHT;

    if (!isStageCollapsed && stage.children && stage.children.length > 0) {
      const topicsX = spineX + STAGE_WIDTH + 90;
      let topicCurrentY = stageY;

      stage.children.forEach((topic) => {
        const isTopicCollapsed = collapsedNodeIds.has(topic.id);
        const hasSubtopics = Boolean(topic.children && topic.children.length > 0);
        const isSpec = topic.type === 'specialization';

        const thisTopicY = topicCurrentY;
        const topicNode: Node<GraphNodeData> = {
          id: topic.id,
          type: isSpec ? 'specializationNode' : 'topicNode',
          position: { x: topicsX, y: thisTopicY },
          data: {
            id: topic.id,
            label: topic.label,
            type: topic.type,
            description: topic.description,
            hasChildren: hasSubtopics,
            isCollapsed: isTopicCollapsed,
            childCount: topic.children ? topic.children.length : 0,
            onToggleCollapse
          }
        };
        nodes.push(topicNode);

        // Edge from Stage to Topic
        edges.push({
          id: `edge-${stage.id}-${topic.id}`,
          source: stage.id,
          sourceHandle: 'right',
          target: topic.id,
          targetHandle: 'left',
          type: 'bezier',
          style: {
            stroke: isSpec ? '#a855f7' : '#818cf8',
            strokeWidth: isSpec ? 2.5 : 2,
            strokeDasharray: isSpec ? '5,5' : undefined
          },
          markerEnd: {
            type: MarkerType.ArrowClosed,
            width: 14,
            height: 14,
            color: isSpec ? '#a855f7' : '#818cf8'
          }
        });

        // Subtopics layout if present and expanded
        let topicBranchHeight = isSpec ? SPEC_HEIGHT : TOPIC_HEIGHT;

        if (hasSubtopics && !isTopicCollapsed && topic.children) {
          const subtopicsX = topicsX + TOPIC_WIDTH + 80;
          let subtopicY = thisTopicY;

          topic.children.forEach((subtopic) => {
            const isSubSpec = subtopic.type === 'specialization';
            nodes.push({
              id: subtopic.id,
              type: isSubSpec ? 'specializationNode' : 'topicNode',
              position: { x: subtopicsX, y: subtopicY },
              data: {
                id: subtopic.id,
                label: subtopic.label,
                type: subtopic.type,
                description: subtopic.description,
                hasChildren: false,
                isCollapsed: false,
                childCount: 0,
                onToggleCollapse
              }
            });

            edges.push({
              id: `edge-${topic.id}-${subtopic.id}`,
              source: topic.id,
              sourceHandle: 'right',
              target: subtopic.id,
              targetHandle: 'left',
              type: 'bezier',
              style: { stroke: '#a5b4fc', strokeWidth: 2 },
              markerEnd: {
                type: MarkerType.ArrowClosed,
                width: 12,
                height: 12,
                color: '#a5b4fc'
              }
            });

            subtopicY += SUBTOPIC_HEIGHT + 14;
          });

          const totalSubtopicsHeight = subtopicY - thisTopicY;
          topicBranchHeight = Math.max(topicBranchHeight, totalSubtopicsHeight);
        }

        topicCurrentY += topicBranchHeight + 14;
      });

      const totalTopicsSpan = topicCurrentY - stageY;
      stageTotalHeight = Math.max(STAGE_HEIGHT, totalTopicsSpan);
    }

    // Advance currentY for the next stage with generous padding
    currentY += stageTotalHeight + 85;
  });

  return { nodes, edges };
}
