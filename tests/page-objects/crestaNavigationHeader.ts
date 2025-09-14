import { expect, Locator, Page } from "@playwright/test";

export class CrestaNavigationHeader {
  //define page objects
  private readonly page: Page;
  private readonly logo: Locator;
  private readonly navLinks: Locator;
  private readonly demoButton: Locator;

  //initialize page objects:
  constructor(page: Page) {
    this.page = page;
    this.logo = page.locator("a[aria-label='Go to Home page']");
    this.navLinks = page.locator(".nav__layout");
    this.demoButton = page.locator(".header__buttons-wr");
  }

  //define methods:

  async goto(): Promise<void> {
    await this.page.goto("https://cresta.ai");
  }

  // async navLink(linkText): Promise<void> {
  //   await this.navLinks.getByRole("link", { name: linkText }).click();
  // }

  async clickDemoButton(): Promise<void> {
    await this.demoButton.click();
  }

  async isLogoVisible() {
    await this.logo.isVisible();
  }
}
