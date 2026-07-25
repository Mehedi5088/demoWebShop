import { LoginPage } from '../page/loginPage.js';

const pages = new LoginPage();
await pages.openBrowser("https://demowebshop.tricentis.com/");
await pages.login("mhasan.egov@gmail.com", "M123456");