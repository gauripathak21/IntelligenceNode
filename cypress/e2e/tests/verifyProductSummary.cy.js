describe("Test Case 2", () => {
  before(function () {
    cy.visit("https://qa.intelligencenode.com/?app_key=9fb211ff9d4e64a7fc09fda6661d5ef7#/dashboard/new/summary"
    );
    cy.intercept("**/*").as("apiCalls");
  });

  it("Verify Product Count displayed in the Summary table", () => {
    cy.wait("@apiCalls").then(() => {
      selectCategoryFilter();
      searchAndSelectCategory();
      selectBrandFilter();
      cy.wait(1000);
      searchAndSelectBrand();
      cy.wait(1000);
      clickApplyFilter();
      verifyProductSummaryCountWithAPI();
    });
  });
});

function selectCategoryFilter() {
  cy.intercept("**/*").as("getCategoryFilterData");
  cy.wait("@getCategoryFilterData").then(() => {
    let categoryEle = cy.xpath("//div[contains(@class, 'newFeatureTooltip')]//span[text()='Category']");
    categoryEle.click();
  });
}

function searchAndSelectCategory() {
  let catrgoryList = cy.xpath("//div[contains(@class,'categoryAccordian')]//uib-accordion//span[contains(@title, 'Apparel')]//..//..//..//i[contains(@class,'pull-left   icon-cehckbox-disabled')]");
  catrgoryList.click();
  cy.wait(1000);
}

function selectBrandFilter() {
  cy.intercept("**/*").as("getBrandFilterData");
  cy.wait("@getBrandFilterData").then(() => {
    let brandEle = cy.xpath("//div[contains(@class, 'newFeatureTooltip')]//span[text()='Brands']");
    brandEle.click();
  });
}

function searchAndSelectBrand() {
 let brandElement = cy.xpath("//div[@class='panel-collapse collapse show']//ul[@class='dataSpanCategory']//li//span[contains(@title, '& other stories')]//..//..//li//span[contains(@class, 'icon-cehckbox-disabled ')]");
 brandElement.click();
}

function clickApplyFilter() {
  cy.xpath("//div[@id='applyCancelBtn']//div[@class='filter-buttons']//button[@class='btn btn-primary']").click({ force: true });
  cy.wait(10000);
  cy.xpath("//div[@id='applyCancelBtn']//div[@class='filter-buttons']//button[@class='btn btn-primary']").click({ force: true });
  cy.intercept("**/*");
}

function verifyProductSummaryCountWithAPI() {
  cy.wait(5000);
  var total = 864;
  cy.get("#hidesummerychart .values .totalItems")
  .invoke("text")
  .as("currentCount")
  cy.get("@currentCount").then((text) => {
    let totalCount = Number(text.replace(/,/g, '').trim());
    expect(totalCount).to.eq(total);
  });
  
}

