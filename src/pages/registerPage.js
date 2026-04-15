export class RegisterPage {
  constructor(page) {
    this.page = page;
    this.myAccountMenu = "//span[normalize-space(text())='My Account']";
    this.registerButton = "//a[text()='Register']";
    // locators for personal details
    this.firstNameInput = "#input-firstname";
    this.lastNameInput = "#input-lastname";
    this.emailInput = "#input-email";
    this.telephoneInput = "#input-telephone";
    this.passwordInput = "#input-password";
    this.confirmPasswordInput = "#input-confirm";
  }
  async gotoMyAccount() {
    // await this.page.goto(`https://naveenautomationlabs.com/opencart/`);
    await this.page.getByTitle("My Account").click();
    await this.page.locator(this.registerButton).click();
  }
  async personaldetails(firstName, lastName, email, telephone, password) {
    // fill first and last name using stored locators
    await this.page.fill(this.firstNameInput, firstName);
    await this.page.fill(this.lastNameInput, lastName);
    await this.page.fill(this.emailInput, email);
    await this.page.fill(this.telephoneInput, telephone);
    await this.page.fill(this.passwordInput, password);
    await this.page.fill(this.confirmPasswordInput, password);

    await this.page.getByRole("checkbox").check();
    await this.page.getByRole("button", { name: "Continue" }).click();
    // await this.page.waitForLoadState("networkidle");
    await this.page.getByRole("link", { name: "Continue" }).click();
    // await this.page.pause();
    // await this.page.getByRole("button", { name: "Continue" }).click();
  }
  async login(email, password) {
    await this.page.fill(this.emailInput, email);
    await this.page.fill(this.passwordInput, password);
  }
}
