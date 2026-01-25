import inventortPage from "../pages/inventoryPage";
import loginPage from "../pages/loginPage";

describe("Add and remove from shopping Cart Tests", () => {
  beforeEach(() => {
    loginPage.loginWithValidData();
  });

  it("should add item to cart", () => {
    inventortPage.clickAddToCart();
    inventortPage.cartIconHasItems();
  });

  it("should remove item from cart", () => {
    inventortPage.clickAddToCart();
    inventortPage.clickRemoveFromCart();
    inventortPage.cartIconIsEmpty();
  });

  it("should sort products by z-a", () => {
    inventortPage.selectProductSort("za");

    inventortPage.getFirstAndLastProductNames().then(({ first, last }) => {
      expect(first.localeCompare(last)).to.be.greaterThan(0);
    });
  });

  it("should sort products by a-z", () => {
    inventortPage.selectProductSort("az");

    inventortPage.getFirstAndLastProductNames().then(({ first, last }) => {
      expect(last.localeCompare(first)).to.be.greaterThan(0);
    });
  });

  it("should sort products low-hight", () => {
    inventortPage.selectProductSort("lohi");

    inventortPage.getFirstAndLastPrices().then(({ first, last }) => {
      expect(first).to.be.lessThan(last);
    });
  });

  it("should sort products hight-low", () => {
    inventortPage.selectProductSort("hilo");

    inventortPage.getFirstAndLastPrices().then(({ first, last }) => {
      expect(last).to.be.lessThan(first);
    });
  });
});
