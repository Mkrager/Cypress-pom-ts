import LoginPage from "../pages/loginPage";

describe("Sidebar tests", () => {
  beforeEach(() => {
    LoginPage.loginWithValidData();
  });

  it("should logout user", () => {
    LoginPage.clickSideBar();
    LoginPage.clickLogout();

    LoginPage.assertUrl("/");
  });
});
