describe("Form Test", () => {

  // Form Test 1: checkout form bhar kar submit
  it("fills the checkout form and reaches the overview page", () => {
    // login
    cy.visit("/");
    cy.get("#user-name").type("standard_user");
    cy.get("#password").type("secret_sauce");
    cy.get("#login-button").click();

    // ek item cart mein daalo
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();

    // cart kholo aur checkout
    cy.get(".shopping_cart_link").click();
    cy.get('[data-test="checkout"]').click();

    // form bharo
    cy.get("#first-name").type("Eisha");
    cy.get("#last-name").type("Saleem");
    cy.get("#postal-code").type("54000");
    cy.get('[data-test="continue"]').click();

    // result: overview page aaya?
    cy.url().should("include", "/checkout-step-two.html");
    cy.get(".title").should("have.text", "Checkout: Overview");
  });

});
