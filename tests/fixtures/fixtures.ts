import { test as base } from "@playwright/test";

type MyFixture = {
  helloworld: any;
};
export const test = base.extend<MyFixture>({
  helloworld: async ({}, use) => {
    console.log("This should run before the test 1!");
    await use();
  },
});
