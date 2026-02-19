const { Builder } = require('selenium-webdriver');
const LoginAction = require('../actions/login.action');
const { compareScreenshot } = require('../../utilities/visual_regression.helper');

describe('Login', () => {
    let driver;
    let loginAction;

    beforeEach(async () => {
        driver = await new Builder().forBrowser(LoginAction.browserRun).build();
        loginAction = new LoginAction(driver);
        await loginAction.openLoginPage('https://www.saucedemo.com/',10000);
    });

    afterEach(async () => {
        await driver.quit();
    });

    it('should login with valid credentials', async () => {
        await loginAction.inputUsername('standard_user');
        await loginAction.inputPassword('secret_sauce');
        await loginAction.clickLogin();
        await loginAction.assertLoginSuccess();

        await compareScreenshot(driver, 'success_login');
    });

    it('should login with invalid username', async () => {
        await loginAction.inputUsername('xxx');
        await loginAction.inputPassword('secret_sauce');
        await loginAction.clickLogin();
        await loginAction.assertLoginFailed('Epic sadface: Username and password do not match any user in this service');

        await compareScreenshot(driver, 'invalid_username_login');
    });

    it('should login with lockout username', async () => {
        await loginAction.inputUsername('locked_out_user');
        await loginAction.inputPassword('secret_sauce');
        await loginAction.clickLogin();
        await loginAction.assertLoginFailed('Epic sadface: Sorry, this user has been locked out.');

        await compareScreenshot(driver, 'lockout_username_login');
    });
});
