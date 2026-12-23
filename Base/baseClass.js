export class BaseClass {

    constructor(page) {
        this.page = page;
    }

    async clickMethod(locator){
        await locator.click();
    }

    async fillMethod(locator,text){
        await locator.fill(text);
    }

    async wait(){
        await this.page.waitForTimeout(2000);
    }

}

export default BaseClass;