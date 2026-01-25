import loginPage from "../pages/loginPage";
import inventoryPage from "../pages/inventoryPage";
import shoppingCartPage from "../pages/shoppingCartPage";

describe("Shopping cart tests", () => {
  beforeEach(() => {
    loginPage.loginWithValidData();
  });

  it("should return to inventory from cart", () => {
    shoppingCartPage.clickShoppingCartIcon();
    shoppingCartPage.clickContinueShoppingButton();

    shoppingCartPage.assertUrl("/inventory.html");
  });

  it("should succesffuly create order", () => {
    inventoryPage.clickAddToCart();
    shoppingCartPage.clickShoppingCartIcon();
    shoppingCartPage.clickCheckout();

    shoppingCartPage.enterFirstName("firstName");
    shoppingCartPage.enterLastName("lastName");
    shoppingCartPage.enterPostalCode("postalCode");
    shoppingCartPage.clickContinue();
    shoppingCartPage.clickFinish();

    shoppingCartPage
      .completeMessageHeader()
      .should("have.text", "Thank you for your order!");
  });

  it("should throw empty lastName validation error when create order", () => {
    inventoryPage.clickAddToCart();
    shoppingCartPage.clickShoppingCartIcon();
    shoppingCartPage.clickCheckout();

    shoppingCartPage.enterFirstName("firstName");
    shoppingCartPage.enterPostalCode("postalCode");
    shoppingCartPage.clickContinue();

    shoppingCartPage
      .completeMessageHeader()
      .should("have.text", "Error: Last Name is required");
  });
});
