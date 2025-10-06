import { describe, test } from "vitest";
import { Samehadaku } from ".";

describe("Samehadaku", () => {
  test("Test", async () => {
    try {
      const samehadaku = new Samehadaku();
      const res = await samehadaku.search();
      console.log(res);
    } catch (error) {
      console.error(error);
    }
  }, 20000);
});
