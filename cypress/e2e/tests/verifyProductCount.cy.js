describe("Test Case 1", () => {
  before(function () {
    cy.visit(
      "https://qa.intelligencenode.com/?app_key=9fb211ff9d4e64a7fc09fda6661d5ef7#/compare/new/item"
    );
    cy.intercept("**/*").as("apiCalls");
  });

  it("Verify the product count", () => {
    cy.wait("@apiCalls").then(() => {
      selectBrandFilter();
      searchAndSelectBrand();
      clickApplyFilter();
      cy.wait(1000);
      verifyProductCountWithAPI();
    });
  });
});

function selectBrandFilter() {
  cy.intercept("**/*").as("getBrandFilterData");
  cy.wait("@getBrandFilterData").then(() => {
    let brandEle = cy.xpath("//div[contains(@class, 'newFeatureTooltip')]//span[text()='Brands']");
    brandEle.click();
  });
}

function searchAndSelectBrand() {
  let showSearchBrand = cy.xpath(
    "//div[contains(@class,'panel-collapse collapse show')]//div//input[contains(@placeholder,'Search')]"
  );
  showSearchBrand.type("Crocs");
  let checkSearchBrand = cy.xpath(
    "//li[contains(@ng-repeat,'option in filtered = (moreOptions | filter: search)')]//span[contains(@class,'icon-cehckbox-disabled')]"
  );
  checkSearchBrand.click();
}

function clickApplyFilter() {
  cy.get("#applyCancelBtn .btn-primary", { timeout: 10000 })
    .should("be.visible")
    .click({ force: true });
  cy.intercept("**/*").as("getFilterDataofSelectedBrand");
  cy.get("#applyCancelBtn .btn-primary", { timeout: 20000 })
    .should("have.text", "Apply")
    .click();
  cy.wait("@getFilterDataofSelectedBrand").then(() => {
    cy.get("#applyCancelBtn .btn-primary")
      .should("have.text", "Apply")
      .click({ force: true });
  });
  cy.get("#applyCancelBtn .btn-primary")
    .should("have.text", "Apply")
    .click({ force: true });
  cy.intercept("https://qa.intelligencenode.com/api/status_bar_chart");
  cy.intercept("https://qa.intelligencenode.com/api/compare_history_chart");
  cy.intercept("https://qa.intelligencenode.com/api/merchandising_data");
}

function verifyProductCountWithAPI() {
  cy.get(".item-count-wrapper .bold-text")
    .eq(0)
    .invoke("text")
    .as("currentCount");
  cy.get("@currentCount").then((text) => {
    expect(text.trim()).to.eq("2");
  });
}
