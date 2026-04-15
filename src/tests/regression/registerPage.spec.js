import { test, expect } from "../../fixture/fixture.js";
import { registerData } from "../../data/testData.js";

test.describe("Registration", () => {
  test("registration", async ({ registerPage }) => {
    await registerPage.gotoMyAccount();
    await registerPage.personaldetails(
      registerData[0].firstName,
      registerData[0].lastName,
      registerData[0].email,
      registerData[0].telephone,
      registerData[0].password,
    );
  });
});
