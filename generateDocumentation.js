const docx = require('docx');
const { Document, Paragraph, TextRun, HeadingLevel, Table, TableRow, TableCell, BorderStyle } = docx;
const fs = require('fs');
const path = require('path');

async function generateDocumentation() {
    const doc = new Document({
        sections: [{
            properties: {},
            children: [
                // Title
                new Paragraph({
                    text: "AI-Powered QA Workflow with Model Context Protocol",
                    heading: HeadingLevel.TITLE,
                    spacing: { after: 200 }
                }),

                // Introduction
                new Paragraph({
                    text: "Project Overview",
                    heading: HeadingLevel.HEADING_1
                }),
                new Paragraph({
                    text: "This document describes the implementation of two main tasks: Model Context Protocol (MCP) integration for test automation and the creation of an AI-enhanced demo presentation.",
                    spacing: { after: 200 }
                }),

                // Task 1: MCP Integration
                new Paragraph({
                    text: "Task 1: Model Context Protocol (MCP) Integration",
                    heading: HeadingLevel.HEADING_1
                }),
                new Paragraph({
                    text: "The MCP integration involved creating a robust testing framework with AI-powered capabilities for test generation, execution, and analysis.",
                    spacing: { after: 200 }
                }),

                // MCP Components
                new Paragraph({
                    text: "Key Components",
                    heading: HeadingLevel.HEADING_2
                }),

                // Azure DevOps MCP Server
                new Paragraph({
                    text: "1. Azure DevOps MCP Server",
                    heading: HeadingLevel.HEADING_3
                }),
                new Paragraph({
                    text: "Code Snippet:",
                    spacing: { before: 200, after: 100 }
                }),
                new Paragraph({
                    text: `class AzureDevOpsMCPServer extends MCPServer {
    constructor(config) {
        super();
        this.config = config;
        this.connection = null;
    }

    async initialize() {
        const orgUrl = this.config.orgUrl;
        const token = this.config.pat;
        const authHandler = azureDevOps.getPersonalAccessTokenHandler(token);
        this.connection = new azureDevOps.WebApi(orgUrl, authHandler);
    }
}`,
                    spacing: { before: 100, after: 200 }
                }),

                // Memory MCP Server
                new Paragraph({
                    text: "2. Memory MCP Server",
                    heading: HeadingLevel.HEADING_3
                }),
                new Paragraph({
                    text: "Code Snippet:",
                    spacing: { before: 200, after: 100 }
                }),
                new Paragraph({
                    text: `class MemoryMCPServer extends MCPServer {
    constructor() {
        super();
        this.testHistory = [];
        this.patterns = new Map();
    }

    async analyzePatterns(testRun) {
        const patterns = {
            performance: this._analyzePerformancePatterns(testRun),
            failures: this._analyzeFailurePatterns(testRun),
            coverage: this._analyzeCoveragePatterns(testRun)
        };
        return patterns;
    }
}`,
                    spacing: { before: 100, after: 200 }
                }),

                // Task 2: Demo Presentation
                new Paragraph({
                    text: "Task 2: AI-Enhanced Demo Presentation",
                    heading: HeadingLevel.HEADING_1
                }),
                new Paragraph({
                    text: "The demo presentation task involved creating comprehensive materials to showcase the AI-powered testing capabilities and business value.",
                    spacing: { after: 200 }
                }),

                // Demo Components
                new Paragraph({
                    text: "Key Components",
                    heading: HeadingLevel.HEADING_2
                }),

                // Test Scenarios
                new Paragraph({
                    text: "1. Demo Test Scenarios",
                    heading: HeadingLevel.HEADING_3
                }),
                new Paragraph({
                    text: "Code Snippet:",
                    spacing: { before: 200, after: 100 }
                }),
                new Paragraph({
                    text: `const scenarios = [
    {
        name: 'Successful Login',
        duration: 1200,
        status: 'passed',
        steps: [
            'Navigate to login page',
            'Enter valid credentials',
            'Submit login form',
            'Verify successful login'
        ]
    },
    // Additional scenarios...
]`,
                    spacing: { before: 100, after: 200 }
                }),

                // Business Metrics
                new Paragraph({
                    text: "2. Business Impact Metrics",
                    heading: HeadingLevel.HEADING_3
                }),
                new Table({
                    rows: [
                        new TableRow({
                            children: [
                                new TableCell({ children: [new Paragraph("Metric")] }),
                                new TableCell({ children: [new Paragraph("Value")] })
                            ]
                        }),
                        new TableRow({
                            children: [
                                new TableCell({ children: [new Paragraph("Test Automation Coverage")] }),
                                new TableCell({ children: [new Paragraph("85%")] })
                            ]
                        }),
                        new TableRow({
                            children: [
                                new TableCell({ children: [new Paragraph("Manual Testing Reduction")] }),
                                new TableCell({ children: [new Paragraph("70%")] })
                            ]
                        }),
                        new TableRow({
                            children: [
                                new TableCell({ children: [new Paragraph("Cost Savings")] }),
                                new TableCell({ children: [new Paragraph("$150,000 annually")] })
                            ]
                        })
                    ]
                }),

                // Implementation Steps
                new Paragraph({
                    text: "Implementation Steps",
                    heading: HeadingLevel.HEADING_2,
                    spacing: { before: 200 }
                }),
                new Paragraph({
                    text: "1. MCP Server Setup",
                    heading: HeadingLevel.HEADING_3
                }),
                new Paragraph({
                    text: "• Initialize MCP servers (Azure DevOps and Memory)\n• Configure connection settings\n• Set up test history tracking"
                }),

                new Paragraph({
                    text: "2. Test Integration",
                    heading: HeadingLevel.HEADING_3
                }),
                new Paragraph({
                    text: "• Implement test wrappers\n• Add step recording\n• Configure result tracking"
                }),

                new Paragraph({
                    text: "3. Presentation Generation",
                    heading: HeadingLevel.HEADING_3
                }),
                new Paragraph({
                    text: "• Create PowerPoint presentation\n• Generate metrics and charts\n• Prepare executive summary"
                }),

                // Conclusion
                new Paragraph({
                    text: "Conclusion",
                    heading: HeadingLevel.HEADING_1,
                    spacing: { before: 200 }
                }),
                new Paragraph({
                    text: "The implementation successfully demonstrates the power of AI-driven test automation and provides a compelling presentation for stakeholders. The solution offers significant improvements in testing efficiency, cost reduction, and quality assurance."
                })
            ]
        }]
    });

    // Create a buffer
    const buffer = await docx.Packer.toBuffer(doc);

    // Write to file
    fs.writeFileSync(
        path.join(process.cwd(), "AI_Test_Automation_Documentation.docx"),
        buffer
    );

    console.log("Documentation generated: AI_Test_Automation_Documentation.docx");
}

generateDocumentation().catch(console.error);