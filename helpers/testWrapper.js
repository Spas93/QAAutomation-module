const MCPCore = require('../mcp/core');

class TestWrapper {
    static async wrap(testFn, testInfo) {
        const startTime = Date.now();
        let result = {
            name: testInfo.name,
            status: 'running',
            steps: [],
            startTime
        };

        try {
            await testFn();
            result.status = 'passed';
        } catch (error) {
            result.status = 'failed';
            result.error = error.message;
            throw error;
        } finally {
            result.duration = Date.now() - startTime;
            await MCPCore.recordTestResult(result);
        }
    }

    static async recordStep(step) {
        await MCPCore.recordTestStep(step);
    }
}

module.exports = TestWrapper;