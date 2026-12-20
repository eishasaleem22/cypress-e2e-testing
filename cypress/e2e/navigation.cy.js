describe("Navigation Tests", () => {

  beforeEach(() => {
    // har test se pehle login (taake andar navigate kar sakein)
    cy.visit("/");
    cy.get("#user-name").type("standard_user");
    cy.get("#password").type("secret_sauce");
    cy.get("#login-button").click();
  });

  // Navigation Test 1: ek link par click -> sahi page
  it("navigates to the cart page", () => {
    cy.get(".shopping_cart_link").click();
    cy.url().should("include", "/cart.html");
    cy.get(".title").should("have.text", "Your Cart");
  });

  // Navigation Test 2: do pages ek ke baad ek
  it("visits two pages in sequence", () => {
    // page 1: inventory
    cy.get(".title").should("have.text", "Products");
    // page 2: cart
    cy.get(".shopping_cart_link").click();
    cy.get(".title").should("have.text", "Your Cart");
    // wapas page 1
    cy.get('[data-test="continue-shopping"]').click();
    cy.get(".title").should("have.text", "Products");
  });

});
