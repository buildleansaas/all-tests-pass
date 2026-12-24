import test from "node:test";
import assert from "node:assert/strict";
import { createOrder } from "../src/orders.js";
import { requestRefund } from "../src/refunds.js";
import { onRefundSettled } from "../src/webhook.js";

test("allows a partial refund", () => {
  const order = createOrder("o1", 5000);
  assert.equal(requestRefund(order, 2000).amountCents, 2000);
});

test("rejects a refund larger than the order", () => {
  const order = createOrder("o1", 5000);
  assert.throws(() => requestRefund(order, 5001));
});

test("counts earlier refunds", () => {
  const order = createOrder("o1", 5000);
  const first = requestRefund(order, 4000);
  onRefundSettled(order, first.id);
  assert.throws(() => requestRefund(order, 2000));
});

test("rejects zero and negative amounts", () => {
  const order = createOrder("o1", 5000);
  assert.throws(() => requestRefund(order, 0));
  assert.throws(() => requestRefund(order, -100));
});
