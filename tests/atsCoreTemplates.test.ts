import { 
  ATS_CORE_SIX_TEMPLATES, 
  DEFAULT_AUTO_APPLY_TEMPLATE_ID, 
  DEFAULT_AUTO_APPLY_COLOR,
  getStoredAutoApplyPreference,
  saveStoredAutoApplyPreference,
  AutoApplyStylePreference
} from '../src/data/atsCoreTemplates';

async function runAtsCoreTemplatesTest() {
  console.log("========================================================================");
  console.log(" TESTING JOBMERGE CORE 6 ATS TEMPLATES & AUTO-APPLY PREFERENCE");
  console.log("========================================================================\n");

  let passed = 0;
  let total = 0;

  function assert(condition: boolean, msg: string) {
    total++;
    if (condition) {
      console.log(`  [PASS] ${msg}`);
      passed++;
    } else {
      console.error(`  [FAIL] ${msg}`);
      throw new Error(`Assertion failed: ${msg}`);
    }
  }

  // 1. Exactly 6 templates
  assert(ATS_CORE_SIX_TEMPLATES.length === 6, `Core ATS catalog contains exactly 6 templates (got ${ATS_CORE_SIX_TEMPLATES.length})`);

  // 2. All 6 templates are single-column and 100% ATS certified
  ATS_CORE_SIX_TEMPLATES.forEach((tmpl) => {
    assert(tmpl.isAts === true, `${tmpl.name} has isAts: true`);
    assert(tmpl.layout === 'single-column-ats', `${tmpl.name} uses single-column-ats layout`);
    assert(tmpl.atsSafetyScore >= 99, `${tmpl.name} has 99%+ ATS safety score guarantee`);
    assert(tmpl.recommendedRoles.length > 0, `${tmpl.name} has categorized recommended roles`);
    assert(tmpl.highlightFeatures.length > 0, `${tmpl.name} includes highlight features`);
    assert(typeof tmpl.thumbnail === 'string' && tmpl.thumbnail.length > 10, `${tmpl.name} has valid preview thumbnail`);
  });

  // 3. Expected core template IDs exist
  const expectedIds = ['shark', 'eagle', 'hyena', 'anchovy', 'swan', 'wolf'];
  expectedIds.forEach(id => {
    assert(ATS_CORE_SIX_TEMPLATES.some(t => t.id === id), `Catalog includes core template '${id}'`);
  });

  // 4. Default preference fallback
  assert(DEFAULT_AUTO_APPLY_TEMPLATE_ID === 'shark', "Default auto-apply template is 'shark' (Most Popular Tech Standard)");
  assert(DEFAULT_AUTO_APPLY_COLOR === '#00416A', "Default accent color is classic navy (#00416A)");

  console.log("\n========================================================================");
  console.log(` ALL ${passed} OF ${total} CORE 6 ATS TEMPLATES TESTS PASSED! (100%)`);
  console.log("========================================================================\n");
}

runAtsCoreTemplatesTest().catch(err => {
  console.error("Test failed:", err);
  process.exit(1);
});
