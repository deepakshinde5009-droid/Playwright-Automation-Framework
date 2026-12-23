
import{test,expect} from '../Fixtures/fixtures.js';
import logger from '../Utils/logger.js';

test("Verify Login Successfull Functionality",async({page,loginPage,inventoryPage,envConfig})=>{

    await page.goto('/');
    await loginPage.login(envConfig.username,envConfig.password);
    logger.info("Login Successful");
    await loginPage.verifyLoginUrl();
    logger.info("Login URL Verified");
    
})

test("Verify Login Failure Functionality",async({page,loginPage,envConfig})=>{
    await page.goto('/');
    await loginPage.login("InavalidName","InvalidPassword");
    await loginPage.verifyLoginFailure();
    logger.info("Login Failure Verified");
    await loginPage.verifyLoginFailedText();
    logger.info("Login Failure Text Verified");



})


test("Verify Add to Cart Functionality",async({loggedInPage,inventoryPage})=>{

    logger.info("Login Successful");
    await inventoryPage.verifyLoginUrl();
    logger.info("Login URL Verified");
    await inventoryPage.addToCart();
    logger.info("Add to Cart Functionality Verified");

})


test("Verify Add to Cart ",async({loggedInPage,inventoryPage})=>{

    logger.info("Login Successful");
    await inventoryPage.verifyLoginUrl();
    logger.info("Login URL Verified");
    await inventoryPage.addToCart();
    logger.info("Add to Cart Functionality Verified");

})

test("Verify Add to Cart 1",async({loggedInPage,inventoryPage})=>{

    logger.info("Login Successful");
    await inventoryPage.verifyLoginUrl();
    logger.info("Login URL Verified");
    await inventoryPage.addToCart();
    logger.info("Add to Cart Functionality Verified");

})

test("Verify Add to Cart 2",async({loggedInPage,inventoryPage})=>{

    logger.info("Login Successful");
    await inventoryPage.verifyLoginUrl();
    logger.info("Login URL Verified");
    await inventoryPage.addToCart();
    logger.info("Add to Cart Functionality Verified");

})

test("Verify Add to Cart 3",async({loggedInPage,inventoryPage})=>{

    logger.info("Login Successful");
    await inventoryPage.verifyLoginUrl();
    logger.info("Login URL Verified");
    await inventoryPage.addToCart();
    logger.info("Add to Cart Functionality Verified");

})

test("Verify Add to Cart 4",async({loggedInPage,inventoryPage})=>{

    logger.info("Login Successful");
    await inventoryPage.verifyLoginUrl();
    logger.info("Login URL Verified");
    await inventoryPage.addToCart();
    logger.info("Add to Cart Functionality Verified");

})

test("Verify Add to Cart 5",async({loggedInPage,inventoryPage})=>{

    logger.info("Login Successful");
    await inventoryPage.verifyLoginUrl();
    logger.info("Login URL Verified");
    await inventoryPage.addToCart();
    logger.info("Add to Cart Functionality Verified");

})

test("Verify Add to Cart 6",async({loggedInPage,inventoryPage})=>{

    logger.info("Login Successful");
    await inventoryPage.verifyLoginUrl();
    logger.info("Login URL Verified");
    await inventoryPage.addToCart();
    logger.info("Add to Cart Functionality Verified");

})

test("Verify Add to Cart 7",async({loggedInPage,inventoryPage})=>{

    logger.info("Login Successful");
    await inventoryPage.verifyLoginUrl();
    logger.info("Login URL Verified");
    await inventoryPage.addToCart();
    logger.info("Add to Cart Functionality Verified");

})

test("Verify Add to Cart 8",async({loggedInPage,inventoryPage})=>{

    logger.info("Login Successful");
    await inventoryPage.verifyLoginUrl();
    logger.info("Login URL Verified");
    await inventoryPage.addToCart();
    logger.info("Add to Cart Functionality Verified");

})

test("Verify Add to Cart 9",async({loggedInPage,inventoryPage})=>{

    logger.info("Login Successful");
    await inventoryPage.verifyLoginUrl();
    logger.info("Login URL Verified");
    await inventoryPage.addToCart();
    logger.info("Add to Cart Functionality Verified");

})

test("Verify Add to Cart 10",async({loggedInPage,inventoryPage})=>{

    logger.info("Login Successful");
    await inventoryPage.verifyLoginUrl();
    logger.info("Login URL Verified");
    await inventoryPage.addToCart();
    logger.info("Add to Cart Functionality Verified");

})

test("Verify Add to Cart 11",async({loggedInPage,inventoryPage})=>{

    logger.info("Login Successful");
    await inventoryPage.verifyLoginUrl();
    logger.info("Login URL Verified");
    await inventoryPage.addToCart();
    logger.info("Add to Cart Functionality Verified");

})

test("Verify Add to Cart 12",async({loggedInPage,inventoryPage})=>{

    logger.info("Login Successful");
    await inventoryPage.verifyLoginUrl();
    logger.info("Login URL Verified");
    await inventoryPage.addToCart();
    logger.info("Add to Cart Functionality Verified");

})

test("Verify Add to Cart 13",async({loggedInPage,inventoryPage})=>{

    logger.info("Login Successful");
    await inventoryPage.verifyLoginUrl();
    logger.info("Login URL Verified");
    await inventoryPage.addToCart();
    logger.info("Add to Cart Functionality Verified");

})

test("Verify Add to Cart 14",async({loggedInPage,inventoryPage})=>{

    logger.info("Login Successful");
    await inventoryPage.verifyLoginUrl();
    logger.info("Login URL Verified");
    await inventoryPage.addToCart();
    logger.info("Add to Cart Functionality Verified");

})

test("Verify Add to Cart 15",async({loggedInPage,inventoryPage})=>{

    logger.info("Login Successful");
    await inventoryPage.verifyLoginUrl();
    logger.info("Login URL Verified");
    await inventoryPage.addToCart();
    logger.info("Add to Cart Functionality Verified");

})

test("Verify Add to Cart 16",async({loggedInPage,inventoryPage})=>{

    logger.info("Login Successful");
    await inventoryPage.verifyLoginUrl();
    logger.info("Login URL Verified");
    await inventoryPage.addToCart();
    logger.info("Add to Cart Functionality Verified");

})

test("Verify Add to Cart 17",async({loggedInPage,inventoryPage})=>{

    logger.info("Login Successful");
    await inventoryPage.verifyLoginUrl();
    logger.info("Login URL Verified");
    await inventoryPage.addToCart();
    logger.info("Add to Cart Functionality Verified");

})

test("Verify Add to Cart 18",async({loggedInPage,inventoryPage})=>{

    logger.info("Login Successful");
    await inventoryPage.verifyLoginUrl();
    logger.info("Login URL Verified");
    await inventoryPage.addToCart();
    logger.info("Add to Cart Functionality Verified");

})

test("Verify Add to Cart 19",async({loggedInPage,inventoryPage})=>{

    logger.info("Login Successful");
    await inventoryPage.verifyLoginUrl();
    logger.info("Login URL Verified");
    await inventoryPage.addToCart();
    logger.info("Add to Cart Functionality Verified");

})

test("Verify Add to Cart 20",async({loggedInPage,inventoryPage})=>{

    logger.info("Login Successful");
    await inventoryPage.verifyLoginUrl();
    logger.info("Login URL Verified");
    await inventoryPage.addToCart();
    logger.info("Add to Cart Functionality Verified");

})

test("Verify Add to Cart 21",async({loggedInPage,inventoryPage})=>{

    logger.info("Login Successful");
    await inventoryPage.verifyLoginUrl();
    logger.info("Login URL Verified");
    await inventoryPage.addToCart();
    logger.info("Add to Cart Functionality Verified");

})

test("Verify Add to Cart 22",async({loggedInPage,inventoryPage})=>{

    logger.info("Login Successful");
    await inventoryPage.verifyLoginUrl();
    logger.info("Login URL Verified");
    await inventoryPage.addToCart();
    logger.info("Add to Cart Functionality Verified");

})

test("Verify Add to Cart 23",async({loggedInPage,inventoryPage})=>{

    logger.info("Login Successful");
    await inventoryPage.verifyLoginUrl();
    logger.info("Login URL Verified");
    await inventoryPage.addToCart();
    logger.info("Add to Cart Functionality Verified");

})