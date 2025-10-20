const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');
const TestWrapper = require('../helpers/testWrapper');
const MCPCore = require('../mcp/core');

test.describe('Login Tests', () => {
    let loginPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        await loginPage.navigate();
    });

    test('Test case 1: Positive LogIn test', async () => {
        await TestWrapper.wrap(async () => {
            // Execute login with valid credentials
            await TestWrapper.recordStep('Entering valid credentials');
            await loginPage.login('student', 'Password123');

            // Verify URL
            await TestWrapper.recordStep('Verifying redirect URL');
            const url = await loginPage.getCurrentUrl();
            expect(url).toContain('practicetestautomation.com/logged-in-successfully/');

            // Verify success message
            await TestWrapper.recordStep('Verifying success message');
            const message = await loginPage.getSuccessMessage();
            expect(message).toContain('Congratulations');
            expect(message).toContain('successfully logged in');

            // Verify logout button is displayed
            await TestWrapper.recordStep('Verifying logout button');
            const isLogoutDisplayed = await loginPage.isLogoutButtonDisplayed();
            expect(isLogoutDisplayed).toBeTruthy();
        }, { name: 'Successful Login Test' });
    });

    test('Test case 2: Negative username test', async () => {
        await TestWrapper.wrap(async () => {
            // Execute login with invalid username
            await TestWrapper.recordStep('Entering invalid username');
            await loginPage.login('incorrectUser', 'Password123');

            // Verify error message is displayed
            await TestWrapper.recordStep('Verifying error message display');
            const isErrorDisplayed = await loginPage.isErrorMessageDisplayed();
            expect(isErrorDisplayed).toBeTruthy();

            // Verify error message text
            await TestWrapper.recordStep('Verifying error message content');
            const errorMessage = await loginPage.getErrorMessage();
            expect(errorMessage).toBe('Your username is invalid!');
        }, { name: 'Invalid Username Test' });
    });

    test.afterAll(async () => {
        // Analyze test behavior using MCP
        const analysis = await MCPCore.analyzeBehavior('Login Authentication');
        console.log('Test Analysis:', analysis);

        // Generate demo presentation materials
        const PresentationHelper = require('../helpers/presentationHelper');
        const { runDemoScenarios } = require('./demo.spec');
        
        const demoResults = await runDemoScenarios();
        const executiveSummary = PresentationHelper.generateExecutiveSummary(demoResults);
        
        console.log('\n=== Demo Presentation Ready ===');
        console.log('Executive summary report has been generated');
    });
});