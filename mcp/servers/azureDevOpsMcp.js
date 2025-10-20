const { MCPServer } = require('@mcp/core');
const azureDevOps = require('azure-devops-node-api');

class AzureDevOpsMCPServer extends MCPServer {
    constructor(config) {
        super();
        this.config = config;
        this.connection = null;
    }

    async initialize() {
        // Initialize Azure DevOps connection
        const orgUrl = this.config.orgUrl;
        const token = this.config.pat;

        const authHandler = azureDevOps.getPersonalAccessTokenHandler(token);
        this.connection = new azureDevOps.WebApi(orgUrl, authHandler);

        console.log('Azure DevOps MCP Server initialized');
    }

    async importUserStory(id) {
        const workItemTrackingApi = await this.connection.getWorkItemTrackingApi();
        const workItem = await workItemTrackingApi.getWorkItem(id);
        return {
            id: workItem.id,
            title: workItem.fields['System.Title'],
            description: workItem.fields['System.Description'],
            acceptanceCriteria: workItem.fields['System.AcceptanceCriteria']
        };
    }

    async updateTestResults(testRun) {
        const testApi = await this.connection.getTestApi();
        await testApi.createTestRun(testRun);
    }
}

module.exports = AzureDevOpsMCPServer;