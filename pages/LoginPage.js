class LoginPage {
    constructor(page) {
        this.page = page;
        this.usernameInput = page.locator('#username');
        this.passwordInput = page.locator('#password');
        this.submitButton = page.locator('#submit');
        this.errorMessage = page.locator('#error');
        this.logoutButton = page.locator('[href="https://practicetestautomation.com/practice-test-login/"]');
    }

    async navigate() {
        await this.page.goto('https://practicetestautomation.com/practice-test-login/');
    }

    async login(username, password) {
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.submitButton.click();
    }

    async getErrorMessage() {
        return await this.errorMessage.textContent();
    }

    async isErrorMessageDisplayed() {
        return await this.errorMessage.isVisible();
    }

    async isLogoutButtonDisplayed() {
        return await this.logoutButton.isVisible();
    }

    async getSuccessMessage() {
        return await this.page.locator('.post-content').textContent();
    }

    async getCurrentUrl() {
        return this.page.url();
    }
}

module.exports = LoginPage;