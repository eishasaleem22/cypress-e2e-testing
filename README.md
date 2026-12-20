# Cypress E2E Testing — SauceDemo

Website under test: https://www.saucedemo.com
Login: standard_user / secret_sauce

## Setup
npm install

## Run all tests (headless)
npx cypress run

## Run in the Cypress GUI
npx cypress open

## Structure
- cypress/e2e/login.cy.js       -> Task 1: 3 login tests
- cypress/e2e/navigation.cy.js  -> Task 1: 2 navigation tests
- cypress/e2e/form.cy.js        -> Task 1: 1 form test
- cypress/e2e/assertions.cy.js  -> Task 2: assertions, negative, alias
- cypress/e2e/custom.cy.js      -> Task 2: custom command
- cypress/support/commands.js   -> custom login() command

## Task 2 — one difficulty I faced
Cypress commands are asynchronous and queue up, so at first I tried to store a
returned element in a variable, which did not work. I learned to use aliases
(cy.get(...).as('name') and cy.get('@name')) and command chaining instead of
variables, which solved the problem and made the tests reliable.
