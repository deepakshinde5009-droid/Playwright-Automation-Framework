import {expect} from "@playwright/test";
import BaseClass from "../Base/baseClass.js";
//import envConfig from "../config/envConfig.js";


export class InventoryPage extends BaseClass {
    constructor(page){
        super(page);
        this.page=page;
        this.pageTitle=page.locator(".title");
        this.addtoCartButton=page.locator("button[data-test='add-to-cart-sauce-labs-backpack']");
        this.addtoCartButton1=page.locator("button[data-test='add-to-cart-sauce-labs-bike-light']");
        this.addtoCartButton2=page.locator("button[data-test='add-to-cart-sauce-labs-bolt-t-shirt']");
        this.addtoCartButton3=page.locator("button[data-test='add-to-cart-sauce-labs-fleece-jacket']");
        this.cartCount=page.locator(".shopping_cart_badge");



    }

    async verifyInventoryPage(){
    
      await expect(this.page).toHaveURL('/inventory.html');
      await expect(this.pageTitle).toHaveText('Products');

}

async addToCart(){
    await this.clickMethod(this.addtoCartButton);
    await this.clickMethod(this.addtoCartButton1);
    await this.clickMethod(this.addtoCartButton2);
    await this.clickMethod(this.addtoCartButton3);
    const cartCount=await this.cartCount.textContent();
    await expect(this.cartCount).toHaveText('4');
    console.log("Cart Count: " + cartCount);




}

async verifyLoginUrl(){
    await this.verifyInventoryPage();
}
}
