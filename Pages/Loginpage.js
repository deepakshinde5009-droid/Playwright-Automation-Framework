import BaseClass from "../Base/baseClass.js";
import { expect } from "@playwright/test";
import envConfig from "../config/envConfig.js";




export class LoginPage extends BaseClass {

    constructor(page) {
        super(page);
        this.page = page;
        this.username=page.locator("#user-name");
        this.password=page.locator("#password");
        this.loginButton=page.locator("#login-button");
    
    }

    async login(username,password){

        await this.fillMethod(this.username,username);
        await this.fillMethod(this.password,password);
        await this.clickMethod(this.loginButton);
    }

    async verifyLoginUrl(){
        await expect(this.page).toHaveURL('/inventory.html');
    }
    
    async verifyLoginFailure(){
        await expect(this.page.locator("h3[data-test='error']")).toBeVisible();
    }


    async verifyLoginFailedText(){
       const errorMessage = await this.page.locator("h3[data-test='error']").textContent();
       console.log("Error Message: " + errorMessage);

    }

}
