import InventortPage from "../pages/inventoryPage";
import LoginPage from "../pages/loginPage";

describe("Add and remove from shopping Cart Tests", () => {
  beforeEach(() => {
    LoginPage.loginWithValidData();
  });

  it("should add item to cart", () => {
    InventortPage.clickAddToCart();
    InventortPage.cartIconHasItems();
  });

  it("should remove item from cart", () => {
    InventortPage.clickAddToCart();
    InventortPage.clickRemoveFromCart();
    InventortPage.cartIconIsEmpty();
  });

  it("should sort products by z-a", () => {
    InventortPage.selectProductSort("za");

    InventortPage.getFirstAndLastProductNames().then(({ first, last }) => {
      expect(first.localeCompare(last)).to.be.greaterThan(0);
    });
  });

  it("should sort products by a-z", () => {
    InventortPage.selectProductSort("az");

    InventortPage.getFirstAndLastProductNames().then(({ first, last }) => {
      expect(last.localeCompare(first)).to.be.greaterThan(0);
    });
  });

  it("should sort products low-hight", () => {
    InventortPage.selectProductSort("lohi");

    InventortPage.getFirstAndLastPrices().then(({ first, last }) => {
      expect(first).to.be.lessThan(last);
    });
  });

  it("should sort products hight-low", () => {
    InventortPage.selectProductSort("hilo");

    InventortPage.getFirstAndLastPrices().then(({ first, last }) => {
      expect(last).to.be.lessThan(first);
    });
  });
});
