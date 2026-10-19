import { CAREER_ROADMAPS, getAllCareers, getCareerById, searchCareers } from '../src/data/careerRoadmaps';
import { computeCareerLayout } from '../src/components/career-paths/layoutEngine';

async function runCareerPathsIntegrationTests() {
  console.log("========================================================================");
  console.log(" EXECUTING CAREER PATHS & MIND MAP INTEGRATION TESTS ");
  console.log("========================================================================\n");

  const careers = getAllCareers();

  // Test 1: Verify exactly 20 careers
  console.log("1. Testing total career count...");
  if (careers.length !== 20) {
    throw new Error(`Expected 20 careers, got ${careers.length}`);
  }
  console.log("   ✓ Exactly 20 careers present.");

  // Test 2: Check each required career name
  console.log("\n2. Verifying all 20 required career identities...");
  const expectedCareerTitles = [
    'AI / Machine Learning Engineer',
    'Full-Stack Developer',
    'Cybersecurity Engineer',
    'Data Scientist',
    'Cloud Engineer',
    'DevOps Engineer',
    'Mobile App Developer',
    'Blockchain Developer',
    'Embedded Systems Engineer',
    'UI/UX Designer',
    'Software Architect',
    'Game Developer',
    'QA / Test Automation Engineer',
    'Site Reliability Engineer (SRE)',
    'Technical Product Manager',
    'NLP Engineer',
    'Robotics Engineer',
    'IoT Engineer',
    'AI Research Scientist',
    'Data Engineer'
  ];

  for (const title of expectedCareerTitles) {
    const career = careers.find(c => c.title.toLowerCase() === title.toLowerCase());
    if (!career) {
      throw new Error(`Missing career: ${title}`);
    }
    if (!career.description || career.description.length < 10) {
      throw new Error(`Career "${title}" has inadequate description.`);
    }
    if (!career.icon) {
      throw new Error(`Career "${title}" is missing an icon.`);
    }
  }
  console.log("   ✓ All 20 career titles, descriptions, and icons verified.");

  // Test 3: Layout generation for all 20 careers (Expanded & Collapsed states)
  console.log("\n3. Testing Layout Engine across all 20 careers...");
  for (const career of careers) {
    const dummyToggle = () => {};

    // 3a: Fully expanded layout
    const expanded = computeCareerLayout(career, new Set(), dummyToggle);
    if (!expanded.nodes || expanded.nodes.length === 0) {
      throw new Error(`Layout produced 0 nodes for ${career.title}`);
    }
    if (!expanded.edges || expanded.edges.length === 0) {
      throw new Error(`Layout produced 0 edges for ${career.title}`);
    }

    const nodeIds = new Set(expanded.nodes.map(n => n.id));

    // Verify all edges connect valid nodes (no dangling edges)
    for (const edge of expanded.edges) {
      if (!nodeIds.has(edge.source)) {
        throw new Error(`Edge source "${edge.source}" not found in nodes of "${career.title}"`);
      }
      if (!nodeIds.has(edge.target)) {
        throw new Error(`Edge target "${edge.target}" not found in nodes of "${career.title}"`);
      }
    }

    // Verify coordinates are valid finite numbers
    for (const node of expanded.nodes) {
      if (typeof node.position.x !== 'number' || isNaN(node.position.x) || !isFinite(node.position.x)) {
        throw new Error(`Invalid X coordinate for node "${node.id}" in "${career.title}"`);
      }
      if (typeof node.position.y !== 'number' || isNaN(node.position.y) || !isFinite(node.position.y)) {
        throw new Error(`Invalid Y coordinate for node "${node.id}" in "${career.title}"`);
      }
    }

    // 3b: Collapsed layout (collapse all stages)
    const collapsedStageIds = new Set<string>();
    career.roadmap.children?.forEach(s => collapsedStageIds.add(s.id));

    const collapsed = computeCareerLayout(career, collapsedStageIds, dummyToggle);
    // When stages are collapsed, node count should be exactly Root + number of Stages
    const expectedCollapsedCount = 1 + (career.roadmap.children?.length || 0);
    if (collapsed.nodes.length !== expectedCollapsedCount) {
      throw new Error(
        `Collapsed layout for "${career.title}" expected ${expectedCollapsedCount} nodes, got ${collapsed.nodes.length}`
      );
    }
  }
  console.log("   ✓ Layout engine successfully computed clean coordinates and edge graphs for all 20 careers in both expanded and collapsed states.");

  // Test 4: Subtopic branching (Mobile App Developer and AI Research Scientist)
  console.log("\n4. Testing nested subtopics branching...");
  const mobileDev = getCareerById('mobile-app-developer');
  if (!mobileDev) throw new Error('Mobile App Developer not found');
  const stage2 = mobileDev.roadmap.children?.find(s => s.label.includes('Choose a Development Path'));
  if (!stage2 || !stage2.children || stage2.children.length < 3) {
    throw new Error('Mobile App Developer Stage 2 does not contain expected Android/iOS/Cross-platform branches');
  }

  const aiResearch = getCareerById('ai-research-scientist');
  if (!aiResearch) throw new Error('AI Research Scientist not found');
  const stage4 = aiResearch.roadmap.children?.find(s => s.label.includes('Research Specialization'));
  if (!stage4 || !stage4.children || stage4.children.length < 5) {
    throw new Error('AI Research Scientist Stage 4 does not contain expected research specializations');
  }
  console.log("   ✓ Nested branches and specializations correctly represented.");

  // Test 5: Search & Filter functionality
  console.log("\n5. Testing search filters...");
  const cyberResults = searchCareers('cybersecurity');
  if (cyberResults.length !== 1 || cyberResults[0].id !== 'cybersecurity-engineer') {
    throw new Error('Failed search for "cybersecurity"');
  }

  const emptyResults = searchCareers('nonexistent-role-xyz');
  if (emptyResults.length !== 0) {
    throw new Error('Search for nonexistent role should return 0 results');
  }
  console.log("   ✓ Search and filtering tested and verified.");

  console.log("\n========================================================================");
  console.log(" ALL INTEGRATION TESTS PASSED SUCCESSFULLY! (100% SUCCESS) 🚀");
  console.log("========================================================================\n");
}

runCareerPathsIntegrationTests().catch(err => {
  console.error("Test failed:", err);
  process.exit(1);
});
