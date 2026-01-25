import loginPage from "../pages/loginPage";

describe("Sidebar tests", () => {
  beforeEach(() => {
    loginPage.loginWithValidData();
  });

  it("should logout user", () => {
    loginPage.clickSideBar();
    loginPage.clickLogout();

    loginPage.assertUrl("/");
  });
});
