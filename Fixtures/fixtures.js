
import{test as base} from '@playwright/test';
import { LoginPage } from '../Pages/LoginPage.js';
import { InventoryPage } from '../Pages/inventoryPage.js';
import envConfig from '../config/envConfig.js';


export const test=base.extend({

    // Define fixtures for the environment configuration, login page, and inventory page
    envConfig:async({},use)=>{
        await use(envConfig);
    },

    // Define a fixture for the login page
loginPage: async({page},use)=>{

    const loginPage=new LoginPage(page);
    await use(loginPage);

},

// Define a fixture for the inventory page

inventoryPage:async({page},use)=>{
    const inventoryPage=new InventoryPage(page);
    await use(inventoryPage);
},

loggedInPage:async({page,loginPage,envConfig},use)=>{
    await page.goto('/');
    await loginPage.login(envConfig.username,envConfig.password);
    await use(loginPage);
    await loginPage.verifyLoginUrl();
}

})
