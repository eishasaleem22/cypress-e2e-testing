describe("Login Tests", () => {

  // Login Test 1: sahi username/password
  it("logs in with valid credentials", () => {
    cy.visit("/");
    cy.get("#user-name").type("standard_user");
    cy.get("#password").type("secret_sauce");
    cy.get("#login-button").click();
    // home/dashboard (inventory) par pahunch gaye?
    cy.url().should("include", "/inventory.html");
    cy.get(".title").should("have.text", "Products");
  });

  // Login Test 2: ghalat password
  it("shows an error for a wrong password", () => {
    cy.visit("/");
    cy.get("#user-name").type("standard_user");
    cy.get("#password").type("wrong_password");
    cy.get("#login-button").click();
    cy.get('[data-test="error"]')
      .should("be.visible")
      .and("contain", "do not match");
  });

  // Login Test 3: dono fields khaali
  it("shows a validation message when fields are empty", () => {
    cy.visit("/");
    cy.get("#login-button").click();
    cy.get('[data-test="error"]')
      .should("be.visible")
      .and("contain", "Username is required");
  });

});
