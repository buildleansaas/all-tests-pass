import test from "node:test";
import assert from "node:assert/strict";
import { createOrder } from "../src/orders.js";
import { addCredit } from "../src/credits.js";

test("adding credit records who did it", () => {
  const order = createOrder("o1", 5000);
  addCredit(order, 500, "staff-7");
  assert.equal(order.creditCents, 500);
  assert.deepEqual(order.history, [{ action: "credit", amountCents: 500, staffId: "staff-7" }]);
});
