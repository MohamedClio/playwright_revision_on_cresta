import { Request, test, expect, request } from "@playwright/test";

const baseURL = "https://dog.ceo/api";
test.describe.configure({ mode: "parallel" });
test.describe("simple API tests", () => {
  test.only("API 1st simple test - confirm 200 status", async ({ request }) => {
    const response = await request.get(`${baseURL}/breeds/list/all`);
    expect(response.status()).toBe(200);
    const responseBody = JSON.parse(await response.text());
    console.log(responseBody.message.australian);
    expect(responseBody.message.australian).toEqual(["kelpie", "shepherd"]);
    //console.log(response);
  });
});
