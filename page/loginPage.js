import { By } from "selenium-webdriver";
import { BasePage } from "./basePage.js";

class LoginPage extends BasePage {
    constructor(driver) {
        super(driver);

        //locators list
        this.loginLink = By.xpath("//a[@href='/login']");
        this.emailId = By.id("Email");
        this.password = By.id("Password");
        this.loginButton = By.xpath("//input[@value='Log in']");

    }

    // Login method
    async login(email, password) {
        await this.driver.findElement(this.loginLink).click();
        await this.driver.findElement(this.emailId).sendKeys(email);
        await this.driver.findElement(this.password).sendKeys(password);
        await this.driver.findElement(this.loginButton).click();
    }

    // Logout method
    // ojsgjsjgdj
    // data removed
}
export { LoginPage };
// const pages = new LoginPage();
// await pages.openBrowser("https://demowebshop.tricentis.com/");
// await pages.login("mhasan.egov@gmail.com", "M123456");