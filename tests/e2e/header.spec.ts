import { test, expect } from "@playwright/test";
import { CrestaNavigationHeader } from "../page-objects/crestaNavigationHeader";

test.describe.configure({ mode: "parallel" });
//("Header test cases", () => {
let cHeader: CrestaNavigationHeader;
test.beforeEach(async ({ page }) => {
  cHeader = new CrestaNavigationHeader(page);
  await cHeader.goto();
  await page.getByTestId("uc-accept-all-button").click();
});

test("Logo is visible", async () => {
  expect(await cHeader.isLogoVisible());
});

test.skip("navigation links", async () => {
  //await cHeader.navLink("AI Agent");
  //await expect(cHeader.navLink("AI Agent")).toContain("AI Agent");
});
//});
