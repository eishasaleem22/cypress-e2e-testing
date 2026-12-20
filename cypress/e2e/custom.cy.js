describe("Task 2 - Custom Command", () => {

  // Custom command 'login' use kiya -- steps repeat nahi karne pade
  it("logs in using the custom login command", () => {
    cy.login("standard_user", "secret_sauce");
    cy.url().should("include", "/inventory.html");
    cy.get(".title").should("have.text", "Products");
  });

  it("shows error with custom command and wrong password", () => {
    cy.login("standard_user", "wrong");
    cy.get('[data-test="error"]').should("be.visible");
  });

});
