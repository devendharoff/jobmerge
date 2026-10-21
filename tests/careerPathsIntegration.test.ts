import { CAREER_ROADMAPS, getAllCareers, getCareerById, searchCareers } from '../src/data/careerRoadmaps';

async function runCareerPathsIntegrationTests() {
  console.log("========================================================================");
  console.log(" EXECUTING CAREER PATHS & VERTICAL TREE INTEGRATION TESTS ");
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

  // Test 3: Verify sequential learning tree structure for all 20 careers
  console.log("\n3. Testing Vertical Tree Structure across all 20 careers...");
  for (const career of careers) {
    if (!career.roadmap || career.roadmap.type !== 'root') {
      throw new Error(`Career "${career.title}" roadmap is not a valid root node`);
    }

    const stages = career.roadmap.children || [];
    if (stages.length < 4) {
      throw new Error(`Career "${career.title}" has insufficient stages (${stages.length})`);
    }

    let previousStageNumber = 0;
    for (let i = 0; i < stages.length; i++) {
      const stage = stages[i];
      if (stage.type !== 'stage') {
        throw new Error(`Expected stage node in "${career.title}", found ${stage.type}`);
      }
      if (stage.stageNumber !== undefined) {
        if (stage.stageNumber <= previousStageNumber) {
          throw new Error(`Stage numbering out of order in "${career.title}": ${stage.stageNumber} <= ${previousStageNumber}`);
        }
        previousStageNumber = stage.stageNumber;
      }

      const children = stage.children || [];
      if (children.length === 0) {
        throw new Error(`Stage "${stage.label}" in "${career.title}" has no topics`);
      }

      // Check each topic/specialization
      for (const child of children) {
        if (!['topic', 'specialization'].includes(child.type)) {
          throw new Error(`Unexpected child node type "${child.type}" in stage "${stage.label}" of "${career.title}"`);
        }
        if (!child.label || child.label.trim().length === 0) {
          throw new Error(`Empty label in stage "${stage.label}" of "${career.title}"`);
        }
      }
    }
  }
  console.log("   ✓ All 20 careers have valid, sequential, and fully populated learning stages and topics.");

  // Test 4: Subtopic branching (Mobile App Developer and AI Research Scientist)
  console.log("\n4. Testing nested subtopics and specialization branches...");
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

  const aiMl = getCareerById('ai-ml-engineer');
  if (!aiMl) throw new Error('AI / Machine Learning Engineer not found');
  const mlStage6 = aiMl.roadmap.children?.find(s => s.label.includes('Deployment and MLOps'));
  const mlSpecs = (mlStage6?.children || []).filter(c => c.type === 'specialization');
  if (mlSpecs.length < 3) {
    throw new Error('AI / Machine Learning Engineer MLOps stage does not contain expected specializations');
  }
  console.log("   ✓ Nested branches and specializations correctly represented and partitioned.");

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
