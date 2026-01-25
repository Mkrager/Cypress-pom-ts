import { getEnvVariables } from "../support/getEnvVariables";
import LoginPage from "../pages/loginPage";

describe("Login Tests", () => {
  const username = getEnvVariables.validUserLogin;
  const invalidUsername = "invalidUserName";
  const password = getEnvVariables.validUserPassword;

  beforeEach(() => {
    cy.visit("/");
  });

  it("should login with valid credentials", () => {
    LoginPage.login(username, password);

    cy.get(".title").should("have.text", "Products");
  });

  it("should not login with invalid credentials", () => {
    LoginPage.login(invalidUsername, password);

    cy.get("h3").should(
      "have.text",
      "Epic sadface: Username and password do not match any user in this service",
    );
  });
});
