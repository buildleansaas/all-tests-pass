import { record } from "./history.js";

// A coupon looks like { code, percentOff, minimumCents, expiresOn }.
// expiresOn is the last day the coupon works, such as "2026-06-30". Days are in UTC.
export function applyCoupon(order, coupon, staffId, now = new Date()) {
  if (order.coupon) {
    throw new Error("This order already has a coupon");
  }
  if (order.totalCents < coupon.minimumCents) {
    throw new Error(`This coupon needs an order of at least ${coupon.minimumCents} cents`);
  }
  if (now > new Date(coupon.expiresOn)) {
    throw new Error("This coupon has expired");
  }
  order.coupon = coupon.code;
  order.discountCents = Math.round((order.totalCents * coupon.percentOff) / 100);
  record(order, "coupon", order.discountCents, staffId);
}

export function removeCoupon(order, staffId) {
  if (!order.coupon) {
    throw new Error("This order has no coupon");
  }
  order.coupon = null;
  record(order, "coupon removed", order.discountCents, staffId);
}
