import { CAREER_ROADMAPS, getAllCareers, getCareerById, searchCareers } from '../src/data/careerRoadmaps';
import { RoadmapNode } from '../src/types/careerPaths';

async function testCareerRoadmaps() {
  console.log("========================================================================");
  console.log(" TESTING CAREER ROADMAPS DATA INTEGRITY ");
  console.log("========================================================================\n");

  // 1. Verify exactly 20 careers
  const careers = getAllCareers();
  console.log(`1. Total careers count: ${careers.length}`);
  if (careers.length !== 20) {
    throw new Error(`Expected exactly 20 careers, but found ${careers.length}`);
  }

  // 2. Expected 20 career titles
  const expectedTitles = [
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

  for (const expectedTitle of expectedTitles) {
    const found = careers.find(c => c.title.toLowerCase() === expectedTitle.toLowerCase());
    if (!found) {
      throw new Error(`Missing expected career: "${expectedTitle}"`);
    }
  }
  console.log("2. Verified all 20 required career titles exist accurately.");

  // 3. Verify IDs uniqueness & node tree integrity
  const careerIds = new Set<string>();
  for (const career of careers) {
    if (careerIds.has(career.id)) {
      throw new Error(`Duplicate career ID detected: "${career.id}"`);
    }
    careerIds.add(career.id);

    // Check roadmap node integrity
    const nodeIds = new Set<string>();
    function validateNode(node: RoadmapNode, path: string) {
      if (!node.id || !node.label) {
        throw new Error(`Node missing id or label in career "${career.title}" at path ${path}`);
      }
      if (nodeIds.has(node.id)) {
        throw new Error(`Duplicate node ID "${node.id}" detected in career "${career.title}"`);
      }
      nodeIds.add(node.id);

      if (node.children) {
        if (!Array.isArray(node.children) || node.children.length === 0) {
          throw new Error(`Node "${node.id}" has empty children array in career "${career.title}"`);
        }
        for (const child of node.children) {
          validateNode(child, `${path} -> ${child.id}`);
        }
      }
    }

    validateNode(career.roadmap, career.id);

    // Verify minimum stages count (all careers require 6 stages)
    const stages = career.roadmap.children || [];
    if (stages.length < 6) {
      throw new Error(`Career "${career.title}" has ${stages.length} stages, expected at least 6`);
    }
  }
  console.log("3. Verified uniqueness of all node IDs and integrity of all 20 roadmap trees.");

  // 4. Test Search Functionality
  const aiSearch = searchCareers('machine learning');
  if (aiSearch.length === 0 || !aiSearch.some(c => c.id === 'ai-ml-engineer')) {
    throw new Error('Search failed for "machine learning"');
  }

  const devSearch = searchCareers('full-stack');
  if (devSearch.length === 0 || !devSearch.some(c => c.id === 'full-stack-developer')) {
    throw new Error('Search failed for "full-stack"');
  }
  console.log("4. Verified search and lookup functions work properly.");

  console.log("\n========================================================================");
  console.log(" CAREER ROADMAPS TEST PASSED! ALL 20 CAREERS VERIFIED! 🚀");
  console.log("========================================================================");
}

testCareerRoadmaps().catch((err) => {
  console.error("Test failed with error:", err);
  process.exit(1);
});
