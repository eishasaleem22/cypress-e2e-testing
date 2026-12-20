describe("Task 2 - Assertions, Negative & Alias", () => {

  beforeEach(() => {
    cy.visit("/");   // har test se pehle login page kholo (beforeEach hook)
  });

  // Assertion Practice Test 1: be.visible
  it("asserts the username field is visible", () => {
    cy.get("#user-name").should("be.visible");
  });

  // Assertion Practice Test 2: have.text
  it("asserts the logo has the correct text", () => {
    cy.get(".login_logo").should("have.text", "Swag Labs");
  });

  // Assertion Practice Test 3: have.attr
  it("asserts the login button has a type attribute", () => {
    cy.get("#login-button").should("have.attr", "type", "submit");
  });

  // Negative Assertion: cheez mojood NAHI
  it("asserts an element does not exist before login", () => {
    cy.get(".shopping_cart_link").should("not.exist");  // cart login se pehle nahi hota
  });

  // Alias Practice: element ko alias banao, baad mein use karo
  it("uses an alias for the username field", () => {
    cy.get("#user-name").as("usernameField");
    cy.get("@usernameField").type("standard_user");
    cy.get("@usernameField").should("have.value", "standard_user");
  });

});
