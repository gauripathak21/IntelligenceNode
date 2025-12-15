const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    baseUrl:"https://qa.intelligencenode.com/?app_key=9fb211ff9d4e64a7fc09fda6661d5ef7#/compare/new/item",
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});
