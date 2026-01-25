import Common from "./common";

class ShoppingCartPage extends Common {
  checkoutButton = () => cy.get("#checkout");
  continueButton = () => cy.get("#continue");
  finishButton = () => cy.get("#finish");
  continueShoppingButton = () => cy.get("#continue-shopping");
  firstNameField = () => cy.get("#first-name");
  lastNameField = () => cy.get("#last-name");
  postalCodeField = () => cy.get("#postal-code");
  completeMessageHeader = () => cy.get(".complete-header");
  orderErrorMessage = () => cy.get("h3");

  enterFirstName = (firstName) => this.firstNameField().clear().type(firstName);

  enterLastName = (lastName) => this.lastNameField().clear().type(lastName);

  enterPostalCode = (postalCodeField) =>
    this.postalCodeField().clear().type(postalCodeField);

  clickCheckout = () => this.checkoutButton().click();

  clickContinue = () => this.continueButton().click();

  clickFinish = () => this.finishButton().click();

  clickContinueShoppingButton = () =>
    this.continueShoppingButton().should("be.visible").click();
}

export default new ShoppingCartPage();
