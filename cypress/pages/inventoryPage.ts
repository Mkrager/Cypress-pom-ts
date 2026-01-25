import Common from "./common";

class InventoryPage extends Common {
  backPackAddToCartButton = () => cy.get("#add-to-cart-sauce-labs-backpack");
  backPackRemoveFromCartButton = () => cy.get("#remove-sauce-labs-backpack");
  title = () => cy.get(".title");
  productSortSelect = () => cy.get(".product_sort_container");

  clickAddToCart = () => this.backPackAddToCartButton().click();

  clickRemoveFromCart = () => this.backPackRemoveFromCartButton().click();

  selectProductSort(valueOrText) {
    this.productSortSelect().select(valueOrText);
  }

  getFirstAndLastProductNames() {
    return cy.get(".inventory_item_name").then(($items) => {
      return {
        first: $items.first().text(),
        last: $items.last().text(),
      };
    });
  }

  getFirstAndLastPrices() {
    return cy.get(".inventory_item_price").then(($prices) => {
      return {
        first: parseFloat($prices.first().text().replace("$", "")),
        last: parseFloat($prices.last().text().replace("$", "")),
      };
    });
  }
}

export default new InventoryPage();
