import { record } from "./history.js";

export function addCredit(order, amountCents, staffId) {
  if (!Number.isInteger(amountCents) || amountCents <= 0) {
    throw new Error("Credit must be a positive number of cents");
  }
  order.creditCents += amountCents;
  record(order, "credit", amountCents, staffId);
}
