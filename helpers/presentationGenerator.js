const pptxgen = require('pptxgenjs');

class PresentationGenerator {
    static async generatePPTX(data) {
        const pres = new pptxgen();

        // Title Slide
        let slide = pres.addSlide();
        slide.addText("AI-Powered Test Automation", {
            x: 0.5,
            y: 1,
            w: '90%',
            h: 1,
            fontSize: 44,
            color: '363636',
            bold: true,
            align: 'center'
        });
        slide.addText("Executive Summary", {
            x: 0.5,
            y: 2.5,
            w: '90%',
            h: 0.5,
            fontSize: 32,
            color: '666666',
            align: 'center'
        });

        // Test Coverage Slide
        slide = pres.addSlide();
        slide.addText("Test Coverage & Metrics", { x: 0.5, y: 0.5, fontSize: 32, bold: true });
        
        const coverageData = [
            ["Metric", "Value"],
            ["Test Automation Coverage", data.testAutomationCoverage],
            ["Manual Testing Reduction", data.manualTestingReduction],
            ["Time to Market", data.timeToMarket]
        ];
        
        slide.addTable(coverageData, {
            x: 0.5,
            y: 1.2,
            w: 9,
            h: 2,
            border: { pt: 1, color: '666666' },
            colW: [4, 4]
        });

        // Business Impact Slide
        slide = pres.addSlide();
        slide.addText("Business Impact", { x: 0.5, y: 0.5, fontSize: 32, bold: true });
        
        const businessData = [
            ["Metric", "Impact"],
            ["Cost Savings", data.costSavings],
            ["Resource Efficiency", data.resourceEfficiency],
            ["Defect Detection Rate", data.defectDetectionRate]
        ];
        
        slide.addTable(businessData, {
            x: 0.5,
            y: 1.2,
            w: 9,
            h: 2,
            border: { pt: 1, color: '666666' },
            colW: [4, 4]
        });

        // Security Metrics Slide
        slide = pres.addSlide();
        slide.addText("Security Impact", { x: 0.5, y: 0.5, fontSize: 32, bold: true });
        
        const securityData = [
            ["Metric", "Value"],
            ["Security Compliance", data.securityComplianceScore],
            ["Vulnerabilities Detected", String(data.vulnerabilitiesDetected)],
            ["Prevented Breaches", String(data.preventedBreaches)]
        ];
        
        slide.addTable(securityData, {
            x: 0.5,
            y: 1.2,
            w: 9,
            h: 2,
            border: { pt: 1, color: '666666' },
            colW: [4, 4]
        });

        // Implementation Roadmap Slide
        slide = pres.addSlide();
        slide.addText("Implementation Roadmap", { x: 0.5, y: 0.5, fontSize: 32, bold: true });
        
        const phases = [
            {
                title: "Phase 1: Initial Implementation",
                timeline: "Weeks 1-4",
                items: [
                    "Setup AI-powered test framework",
                    "Integration with existing CI/CD",
                    "Initial test suite automation"
                ]
            },
            {
                title: "Phase 2: Enhanced Analytics",
                timeline: "Weeks 5-8",
                items: [
                    "AI pattern recognition",
                    "Predictive test selection",
                    "Advanced reporting dashboard"
                ]
            },
            {
                title: "Phase 3: Full Integration",
                timeline: "Weeks 9-12",
                items: [
                    "Complete Azure DevOps integration",
                    "Automated test maintenance",
                    "Real-time quality metrics"
                ]
            }
        ];

        let yPos = 1.2;
        phases.forEach(phase => {
            slide.addText(phase.title, { x: 0.5, y: yPos, fontSize: 18, bold: true });
            slide.addText(phase.timeline, { x: 0.5, y: yPos + 0.3, fontSize: 14, color: '666666' });
            phase.items.forEach((item, idx) => {
                slide.addText("• " + item, { x: 0.7, y: yPos + 0.6 + (idx * 0.25), fontSize: 14 });
            });
            yPos += 1.8;
        });

        // Conclusion Slide
        slide = pres.addSlide();
        slide.addText("Next Steps", { x: 0.5, y: 0.5, fontSize: 32, bold: true });
        
        const nextSteps = [
            "Schedule technical deep-dive session",
            "Define pilot project scope",
            "Identify key success metrics",
            "Begin Phase 1 implementation"
        ];

        nextSteps.forEach((step, idx) => {
            slide.addText("• " + step, {
                x: 0.7,
                y: 1.2 + (idx * 0.5),
                fontSize: 18
            });
        });

        // Save the presentation
        await pres.writeFile({ fileName: "AI_Test_Automation_Demo.pptx" });
        console.log("PowerPoint presentation generated: AI_Test_Automation_Demo.pptx");
    }
}

module.exports = PresentationGenerator;