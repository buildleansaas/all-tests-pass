import test from "node:test";
import assert from "node:assert/strict";
import { amountDue, createOrder } from "../src/orders.js";
import { addCredit, useCredit } from "../src/credits.js";
import { applyCoupon, removeCoupon } from "../src/coupons.js";

const coupon = { code: "JUNE20", percentOff: 20, minimumCents: 2000, expiresOn: "2026-06-30" };
const midJune = new Date("2026-06-15T12:00:00Z");

test("bug 1: a coupon is refused on its last day", () => {
  const order = createOrder("o1", 5000);
  const lastDay = new Date("2026-06-30T12:00:00Z");
  assert.doesNotThrow(() => applyCoupon(order, coupon, "staff-7", lastDay));
});

test("bug 2: a coupon works on orders below its minimum", () => {
  const order = createOrder("o1", 1500);
  assert.throws(() => applyCoupon(order, coupon, "staff-7", midJune), /minimum/);
});

test("bug 3: store credit can push the amount due below zero", () => {
  const order = createOrder("o1", 5000);
  addCredit(order, 5000, "staff-7");
  applyCoupon(order, coupon, "staff-7", midJune);
  useCredit(order, 5000, "staff-7");
  assert.ok(amountDue(order) >= 0, `amount due is ${amountDue(order)}`);
});

test("bug 4: removing a coupon keeps its discount", () => {
  const order = createOrder("o1", 5000);
  applyCoupon(order, coupon, "staff-7");
  removeCoupon(order, "staff-7");
  assert.equal(amountDue(order), 5000);
});

test("bug 5: using a coupon doesn't save the staff id", () => {
  const order = createOrder("o1", 5000);
  applyCoupon(order, coupon, midJune, "staff-7");
  assert.equal(order.history[0].staffId, "staff-7");
});
