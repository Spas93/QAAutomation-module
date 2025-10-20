const fs = require('fs');
const path = require('path');

class PresentationHelper {
    static generateExecutiveSummary(results) {
        const summary = {
            title: "AI-Powered Test Automation: Executive Summary",
            testCoverage: {
                total: results.testResults.length,
                passed: results.testResults.filter(t => t.status === 'passed').length,
                failed: results.testResults.filter(t => t.status === 'failed').length,
                automationRate: results.roiMetrics.testAutomationCoverage
            },
            businessImpact: {
                costSavings: results.roiMetrics.costSavings,
                timeToMarket: results.roiMetrics.timeToMarket,
                resourceEfficiency: results.roiMetrics.resourceEfficiency
            },
            security: {
                vulnerabilitiesPrevented: results.securityMetrics.vulnerabilitiesDetected,
                complianceScore: results.securityMetrics.securityComplianceScore
            },
            roadmap: [
                {
                    phase: "Phase 1: Initial Implementation",
                    timeline: "Weeks 1-4",
                    deliverables: [
                        "Setup AI-powered test framework",
                        "Integration with existing CI/CD",
                        "Initial test suite automation"
                    ]
                },
                {
                    phase: "Phase 2: Enhanced Analytics",
                    timeline: "Weeks 5-8",
                    deliverables: [
                        "AI pattern recognition",
                        "Predictive test selection",
                        "Advanced reporting dashboard"
                    ]
                },
                {
                    phase: "Phase 3: Full Integration",
                    timeline: "Weeks 9-12",
                    deliverables: [
                        "Complete Azure DevOps integration",
                        "Automated test maintenance",
                        "Real-time quality metrics"
                    ]
                }
            ]
        };

        // Generate HTML report
        const html = `
            <!DOCTYPE html>
            <html>
            <head>
                <title>${summary.title}</title>
                <style>
                    body { font-family: Arial, sans-serif; margin: 40px; }
                    h1 { color: #2c3e50; }
                    .section { margin: 20px 0; padding: 20px; border: 1px solid #eee; border-radius: 5px; }
                    .metric { margin: 10px 0; }
                    .phase { background: #f7f9fc; padding: 15px; margin: 10px 0; }
                </style>
            </head>
            <body>
                <h1>${summary.title}</h1>
                
                <div class="section">
                    <h2>Test Coverage</h2>
                    <div class="metric">Total Tests: ${summary.testCoverage.total}</div>
                    <div class="metric">Passed: ${summary.testCoverage.passed}</div>
                    <div class="metric">Failed: ${summary.testCoverage.failed}</div>
                    <div class="metric">Automation Rate: ${summary.testCoverage.automationRate}</div>
                </div>

                <div class="section">
                    <h2>Business Impact</h2>
                    <div class="metric">Cost Savings: ${summary.businessImpact.costSavings}</div>
                    <div class="metric">Time to Market: ${summary.businessImpact.timeToMarket}</div>
                    <div class="metric">Resource Efficiency: ${summary.businessImpact.resourceEfficiency}</div>
                </div>

                <div class="section">
                    <h2>Security Impact</h2>
                    <div class="metric">Vulnerabilities Prevented: ${summary.security.vulnerabilitiesPrevented}</div>
                    <div class="metric">Compliance Score: ${summary.security.complianceScore}</div>
                </div>

                <div class="section">
                    <h2>Implementation Roadmap</h2>
                    ${summary.roadmap.map(phase => `
                        <div class="phase">
                            <h3>${phase.phase}</h3>
                            <p>Timeline: ${phase.timeline}</p>
                            <ul>
                                ${phase.deliverables.map(d => `<li>${d}</li>`).join('')}
                            </ul>
                        </div>
                    `).join('')}
                </div>
            </body>
            </html>
        `;

        const reportPath = path.join(process.cwd(), 'demo-report.html');
        fs.writeFileSync(reportPath, html);
        console.log(`Executive summary report generated at: ${reportPath}`);

        return summary;
    }
}

module.exports = PresentationHelper;