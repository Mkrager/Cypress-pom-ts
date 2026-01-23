import Common from "./common";

class InventoryPage extends Common {
  backPackAddToCartButton = () => cy.get("#add-to-cart-sauce-labs-backpack");
  backPackRemoveFromCartButton = () => cy.get("#remove-sauce-labs-backpack");

  productSortSelect() {
    return cy.get(".product_sort_container");
  }

  clickAddToCart = () => this.backPackAddToCartButton().click();

  clickRemoveFromCart = () => this.backPackRemoveFromCartButton().click();

  selectProductSort(valueOrText) {
    this.productSortSelect().select(valueOrText);
  }
}

export default new InventoryPage();
