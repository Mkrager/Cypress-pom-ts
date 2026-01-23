import SideBarSection from "../pages/headerSection";
import LoginPage from "../pages/loginPage";

describe("Sidebar tests", () => {
  beforeEach(() => {
    LoginPage.loginWithValidData();
  });

  it("should logout user", () => {
    SideBarSection.clickSideBar();
    SideBarSection.clickLogout();

    SideBarSection.assertUrl("/");
  });
});
