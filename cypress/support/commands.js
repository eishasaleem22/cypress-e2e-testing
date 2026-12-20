// Custom command: login() — username, password bhar kar login dabata hai
Cypress.Commands.add("login", (username, password) => {
  cy.visit("/");
  cy.get("#user-name").type(username);
  cy.get("#password").type(password);
  cy.get("#login-button").click();
});
