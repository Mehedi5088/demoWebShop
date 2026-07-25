import { Builder, Browser, By } from "selenium-webdriver";


class BasePage {
    constructor(driver) {
        this.driver = new Builder()
            .forBrowser(Browser.FIREFOX)
            .build();
    }

    // Browser opening method
    async openBrowser(url) {
        await this.driver.get(url);
        await this.driver.manage().window().maximize();
    }

  

    // Browser closing method
    async closeBrowser() {
        await this.driver.quit();
    }
}
export {BasePage};