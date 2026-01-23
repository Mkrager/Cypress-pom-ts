abstract class Common {
  openPage(path: string) {
    cy.visit(path);
  }

  assertUrl(expectedUrl: string) {
    cy.url().should("include", expectedUrl);
  }
}

export default Common;
