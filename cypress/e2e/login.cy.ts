import { getEnvVariables } from "../support/getEnvVariables";
import loginPage from "../pages/loginPage";
import inventoryPage from "../pages/inventoryPage";

describe("Login Tests", () => {
  const username = getEnvVariables.validUserLogin;
  const invalidUsername = "invalidUserName";
  const password = getEnvVariables.validUserPassword;

  beforeEach(() => {
    loginPage.openPage("/");
  });

  it("should login with valid credentials", () => {
    loginPage.login(username, password);

    inventoryPage.title().should("have.text", "Products");
  });

  it("should not login with invalid credentials", () => {
    loginPage.login(invalidUsername, password);

    loginPage
      .loginErrorMessage()
      .should(
        "have.text",
        "Epic sadface: Username and password do not match any user in this service",
      );
  });
});
