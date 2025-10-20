const { runDemoScenarios } = require('./tests/demo.spec');
const PresentationGenerator = require('./helpers/presentationGenerator');

async function generatePresentation() {
    console.log('Running demo scenarios...');
    const demoResults = await runDemoScenarios();

    console.log('Generating PowerPoint presentation...');
    await PresentationGenerator.generatePPTX({
        // Test Coverage
        testAutomationCoverage: demoResults.roiMetrics.testAutomationCoverage,
        manualTestingReduction: demoResults.roiMetrics.manualTestingReduction,
        timeToMarket: demoResults.roiMetrics.timeToMarket,
        
        // Business Impact
        costSavings: demoResults.roiMetrics.costSavings,
        resourceEfficiency: demoResults.roiMetrics.resourceEfficiency,
        defectDetectionRate: demoResults.roiMetrics.defectDetectionRate,

        // Security Metrics
        securityComplianceScore: demoResults.securityMetrics.securityComplianceScore,
        vulnerabilitiesDetected: demoResults.securityMetrics.vulnerabilitiesDetected,
        preventedBreaches: demoResults.securityMetrics.preventedBreaches
    });
}

generatePresentation().catch(console.error);