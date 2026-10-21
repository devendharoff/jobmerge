import { MarkerType, Node, Edge } from '@xyflow/react';
import { Career, RoadmapNode, GraphNodeData } from '../../types/careerPaths';
import { getStageTheme } from './CareerIcons';

export const STAGE_CARD_WIDTH = 460;
export const STAGE_CARD_HEIGHT = 74;
export const TOPIC_CARD_WIDTH = 176;
export const TOPIC_CARD_HEIGHT = 58;
export const TOPIC_GAP = 14;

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

  // 1. Root Node (Centered at X = 0)
  const rootNode: Node<GraphNodeData> = {
    id: root.id,
    type: 'careerRoot',
    position: { x: -(STAGE_CARD_WIDTH / 2), y: 30 },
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

  // 2. Stages and Horizontal Topic Branches
  let currentY = 150;
  let previousStageId: string | null = null;

  const stages = root.children;

  stages.forEach((stage, stageIndex) => {
    const isStageCollapsed = collapsedNodeIds.has(stage.id);
    const isSpecialization = stage.type === 'specialization';
    const stageNumber = stage.stageNumber || (stageIndex + 1);
    const theme = getStageTheme(stageNumber, isSpecialization);
    const stageY = currentY;

    // Separate normal topics from any nested specializations
    const allTopics = stage.children || [];
    const regularTopics = allTopics.filter(t => t.type !== 'specialization');
    const specTopics = allTopics.filter(t => t.type === 'specialization');

    // Add Stage Node
    const stageNode: Node<GraphNodeData> = {
      id: stage.id,
      type: 'stageNode',
      position: { x: -(STAGE_CARD_WIDTH / 2), y: stageY },
      data: {
        id: stage.id,
        label: stage.label,
        type: stage.type,
        stageNumber,
        isSpecialization,
        description: stage.description,
        hasChildren: allTopics.length > 0,
        isCollapsed: isStageCollapsed,
        childCount: regularTopics.length,
        careerTitle: career.title,
        onToggleCollapse
      }
    };
    nodes.push(stageNode);

    // Spine Edge: from Root to Stage 1, or from previous Stage to this Stage
    if (stageIndex === 0) {
      edges.push({
        id: `edge-root-${stage.id}`,
        source: root.id,
        sourceHandle: 'bottom',
        target: stage.id,
        targetHandle: 'top',
        type: 'smoothstep',
        animated: true,
        style: { stroke: '#2563eb', strokeWidth: 2.5 },
        markerEnd: {
          type: MarkerType.ArrowClosed,
          width: 16,
          height: 16,
          color: '#2563eb'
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
        style: { stroke: '#2563eb', strokeWidth: 2.5 },
        markerEnd: {
          type: MarkerType.ArrowClosed,
          width: 16,
          height: 16,
          color: '#2563eb'
        }
      });
    }

    previousStageId = stage.id;

    let stageSpan = STAGE_CARD_HEIGHT;

    // Render topics horizontally centered underneath the stage
    if (!isStageCollapsed && regularTopics.length > 0) {
      const topicCount = regularTopics.length;
      const totalRowWidth = topicCount * TOPIC_CARD_WIDTH + (topicCount - 1) * TOPIC_GAP;
      const startX = -(totalRowWidth / 2);
      const topicY = stageY + STAGE_CARD_HEIGHT + 36;

      let maxTopicBranchHeight = TOPIC_CARD_HEIGHT;

      regularTopics.forEach((topic, topicIdx) => {
        const topicX = startX + topicIdx * (TOPIC_CARD_WIDTH + TOPIC_GAP);
        const isTopicCollapsed = collapsedNodeIds.has(topic.id);
        const hasSubtopics = Boolean(topic.children && topic.children.length > 0);

        nodes.push({
          id: topic.id,
          type: 'topicNode',
          position: { x: topicX, y: topicY },
          data: {
            id: topic.id,
            label: topic.label,
            type: topic.type,
            stageNumber,
            parentStageNumber: stageNumber,
            description: topic.description,
            hasChildren: hasSubtopics,
            isCollapsed: isTopicCollapsed,
            childCount: topic.children ? topic.children.length : 0,
            onToggleCollapse
          }
        });

        // Edge from Stage to Topic
        edges.push({
          id: `edge-${stage.id}-${topic.id}`,
          source: stage.id,
          sourceHandle: 'bottom',
          target: topic.id,
          targetHandle: 'top',
          type: 'smoothstep',
          style: { stroke: theme.connectorColor, strokeWidth: 1.8 },
          markerEnd: {
            type: MarkerType.ArrowClosed,
            width: 12,
            height: 12,
            color: theme.connectorColor
          }
        });

        // Subtopics if expanded
        if (hasSubtopics && !isTopicCollapsed && topic.children) {
          const subCount = topic.children.length;
          const subY = topicY + TOPIC_CARD_HEIGHT + 24;

          topic.children.forEach((sub, subIdx) => {
            const subNodeY = subY + subIdx * (TOPIC_CARD_HEIGHT + 10);
            nodes.push({
              id: sub.id,
              type: 'topicNode',
              position: { x: topicX, y: subNodeY },
              data: {
                id: sub.id,
                label: sub.label,
                type: sub.type,
                stageNumber,
                parentStageNumber: stageNumber,
                description: sub.description,
                hasChildren: false,
                isCollapsed: false,
                childCount: 0,
                onToggleCollapse
              }
            });

            edges.push({
              id: `edge-${topic.id}-${sub.id}`,
              source: topic.id,
              sourceHandle: 'bottom',
              target: sub.id,
              targetHandle: 'top',
              type: 'smoothstep',
              style: { stroke: '#94a3b8', strokeWidth: 1.5 }
            });
          });

          const branchHeight = TOPIC_CARD_HEIGHT + 24 + subCount * (TOPIC_CARD_HEIGHT + 10);
          maxTopicBranchHeight = Math.max(maxTopicBranchHeight, branchHeight);
        }
      });

      stageSpan = STAGE_CARD_HEIGHT + 36 + maxTopicBranchHeight;
    }

    currentY += stageSpan + 55;

    // If this stage contains optional specializations and stage is NOT collapsed,
    // render the Specializations section as an explicit dedicated branch (matching the reference image!)
    if (specTopics.length > 0 && !isStageCollapsed) {
      const specStageId = `${stage.id}-specs`;
      const isSpecCollapsed = collapsedNodeIds.has(specStageId);
      const specY = currentY;

      // Specialization Stage Node
      nodes.push({
        id: specStageId,
        type: 'stageNode',
        position: { x: -(STAGE_CARD_WIDTH / 2), y: specY },
        data: {
          id: specStageId,
          label: 'Specializations (Optional)',
          type: 'specialization',
          isSpecialization: true,
          stageNumber: stageNumber + 1,
          description: 'Explore specific areas based on your interest.',
          hasChildren: true,
          isCollapsed: isSpecCollapsed,
          childCount: specTopics.length,
          careerTitle: career.title,
          onToggleCollapse
        }
      });

      // Spine edge from stage 6 to Specializations (Optional)
      edges.push({
        id: `edge-${stage.id}-${specStageId}`,
        source: stage.id,
        sourceHandle: 'bottom',
        target: specStageId,
        targetHandle: 'top',
        type: 'smoothstep',
        animated: true,
        style: { stroke: '#10b981', strokeWidth: 2.5 },
        markerEnd: {
          type: MarkerType.ArrowClosed,
          width: 16,
          height: 16,
          color: '#10b981'
        }
      });

      previousStageId = specStageId;

      let specSpan = STAGE_CARD_HEIGHT;

      if (!isSpecCollapsed) {
        const specCount = specTopics.length;
        const totalSpecWidth = specCount * TOPIC_CARD_WIDTH + (specCount - 1) * TOPIC_GAP;
        const startX = -(totalSpecWidth / 2);
        const specTopicY = specY + STAGE_CARD_HEIGHT + 36;

        specTopics.forEach((specTopic, sIdx) => {
          const specTopicX = startX + sIdx * (TOPIC_CARD_WIDTH + TOPIC_GAP);

          nodes.push({
            id: specTopic.id,
            type: 'topicNode',
            position: { x: specTopicX, y: specTopicY },
            data: {
              id: specTopic.id,
              label: specTopic.label,
              type: 'specialization',
              isSpecialization: true,
              stageNumber: 7,
              parentStageNumber: 7,
              description: specTopic.description,
              hasChildren: false,
              isCollapsed: false,
              childCount: 0,
              onToggleCollapse
            }
          });

          // Edge from Specializations node to specialization topics
          edges.push({
            id: `edge-${specStageId}-${specTopic.id}`,
            source: specStageId,
            sourceHandle: 'bottom',
            target: specTopic.id,
            targetHandle: 'top',
            type: 'smoothstep',
            style: { stroke: '#10b981', strokeWidth: 1.8 },
            markerEnd: {
              type: MarkerType.ArrowClosed,
              width: 12,
              height: 12,
              color: '#10b981'
            }
          });
        });

        specSpan = STAGE_CARD_HEIGHT + 36 + TOPIC_CARD_HEIGHT;
      }

      currentY += specSpan + 55;
    }
  });

  return { nodes, edges };
}
