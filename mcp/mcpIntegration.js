const AzureDevOpsMCPServer = require('./servers/azureDevOpsMcp');
const MemoryMCPServer = require('./servers/memoryMcp');

class MCPIntegration {
    constructor(config) {
        this.azureDevOps = new AzureDevOpsMCPServer(config.azureDevOps);
        this.memory = new MemoryMCPServer();
    }

    async initialize() {
        await Promise.all([
            this.azureDevOps.initialize(),
            this.memory.initialize()
        ]);
    }

    async importUserStory(id) {
        return await this.azureDevOps.importUserStory(id);
    }

    async recordTestRun(testRun) {
        await Promise.all([
            this.azureDevOps.updateTestResults(testRun),
            this.memory.storeTestRun(testRun)
        ]);
    }

    async generateAIReport() {
        const memoryReport = await this.memory.generateReport();
        return {
            testResults: memoryReport,
            recommendations: memoryReport.recommendations,
            patterns: memoryReport.patterns
        };
    }
}

module.exports = MCPIntegration;