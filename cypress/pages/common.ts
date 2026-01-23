abstract class Common {
  openPage(path: string) {
    cy.visit(path);
  }

  asserrUrl(expectedUrl) {
    cy.url().should("include", expectedUrl);
  }
}

export default Common;
