import LoginPage from "../pages/loginPage";
import InventoryPage from "../pages/inventoryPage";
import ShoppingCartPage from "../pages/shoppingCartPage";

describe("Shopping cart tests", () => {
  beforeEach(() => {
    LoginPage.loginWithValidData();
  });

  it("should return to inventory from cart", () => {
    ShoppingCartPage.clickShoppingCartIcon();
    ShoppingCartPage.clickContinueShoppingButton();

    ShoppingCartPage.assertUrl("/inventory.html");
  });

  it("should succesffuly create order", () => {
    InventoryPage.clickAddToCart();
    ShoppingCartPage.clickShoppingCartIcon();
    ShoppingCartPage.clickCheckout();

    ShoppingCartPage.enterFirstName("firstName");
    ShoppingCartPage.enterLastName("lastName");
    ShoppingCartPage.enterPostalCode("postalCode");
    ShoppingCartPage.clickContinue();
    ShoppingCartPage.clickFinish();

    cy.get(".complete-header").should("have.text", "Thank you for your order!");
  });

  it("should throw empty lastName validation error when create order", () => {
    InventoryPage.clickAddToCart();
    ShoppingCartPage.clickShoppingCartIcon();
    ShoppingCartPage.clickCheckout();

    ShoppingCartPage.enterFirstName("firstName");
    ShoppingCartPage.enterPostalCode("postalCode");
    ShoppingCartPage.clickContinue();

    cy.get("h3").should("have.text", "Error: Last Name is required");
  });
});
