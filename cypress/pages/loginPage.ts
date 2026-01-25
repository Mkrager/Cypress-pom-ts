import { getEnvVariables } from "../support/getEnvVariables";
import Common from "./common";

class LoginPage extends Common {
  usernameField = () => cy.get("#user-name");
  passwordField = () => cy.get("#password");
  loginButton = () => cy.get("#login-button");
  loginErrorMessage = () => cy.get("h3");

  enterUsername = (username) => this.usernameField().clear().type(username);

  enterPassword = (password) => this.passwordField().clear().type(password);

  clickLogin = () => this.loginButton().click();

  login = (username, password) => {
    this.enterUsername(username);
    this.enterPassword(password);
    this.clickLogin();
  };

  loginWithValidData = () => {
    super.openPage("/");
    this.enterUsername(getEnvVariables.validUserLogin);
    this.enterPassword(getEnvVariables.validUserPassword);
    this.clickLogin();
  };
}

export default new LoginPage();
