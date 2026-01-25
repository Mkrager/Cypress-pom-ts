abstract class Common {
  openPage(path: string) {
    cy.visit(path);
  }

  assertUrl(expectedUrl: string) {
    cy.url().should("include", expectedUrl);
  }

  shoppingCartIcon = () => cy.get(".shopping_cart_link");
  sideBarButton = () => cy.get("#react-burger-menu-btn");
  logoutButton = () => cy.get("#logout_sidebar_link");

  clickSideBar = () => this.sideBarButton().click();

  clickLogout = () => this.logoutButton().click();

  cartIconHasItems = () =>
    this.shoppingCartIcon().find(".shopping_cart_badge").should("exist");

  cartIconIsEmpty = () =>
    this.shoppingCartIcon().find(".shopping_cart_badge").should("not.exist");

  clickShoppingCartIcon = () => this.shoppingCartIcon().click();
}

export default Common;
