import test from "node:test";
import assert from "node:assert/strict";
import { amountDue, createOrder } from "../src/orders.js";
import { addCredit, useCredit } from "../src/credits.js";
import { applyCoupon, removeCoupon } from "../src/coupons.js";

const coupon = { code: "JUNE20", percentOff: 20, minimumCents: 2000, expiresOn: "2026-06-30" };
const midJune = new Date("2026-06-15T12:00:00Z");

test("a coupon lowers the amount due", () => {
  const order = createOrder("o1", 5000);
  applyCoupon(order, coupon, "staff-7", midJune);
  assert.equal(amountDue(order), 4000);
});

test("an expired coupon is rejected", () => {
  const order = createOrder("o1", 5000);
  assert.throws(() => applyCoupon(order, coupon, "staff-7", new Date("2026-07-02T12:00:00Z")));
});

test("an order can only have one coupon", () => {
  const order = createOrder("o1", 5000);
  applyCoupon(order, coupon, "staff-7", midJune);
  assert.throws(() => applyCoupon(order, coupon, "staff-7", midJune));
});

test("a removed coupon can be replaced", () => {
  const order = createOrder("o1", 5000);
  applyCoupon(order, coupon, "staff-7", midJune);
  removeCoupon(order, "staff-7");
  applyCoupon(order, { ...coupon, code: "JUNE10", percentOff: 10 }, "staff-7", midJune);
  assert.equal(amountDue(order), 4500);
});

test("store credit lowers the amount due", () => {
  const order = createOrder("o1", 5000);
  addCredit(order, 1000, "staff-7");
  useCredit(order, 600, "staff-7");
  assert.equal(amountDue(order), 4400);
  assert.equal(order.creditCents, 400);
});
