import { test as base, expect as baseExpect } from "@playwright/test";

import { RegisterPage } from "../pages/registerPage.js";

export const test = base.extend({
  registerPage: async ({ page, baseURL }, use) => {
    await page.goto(baseURL);
    console.log("fixture: using baseURL = ", baseURL);
    const registerPage = new RegisterPage(page);
    await page.waitForLoadState("networkidle");
    await use(registerPage);
  },
});

export const expect = baseExpect;
