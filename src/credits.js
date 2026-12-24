import { record } from "./history.js";

export function addCredit(order, amountCents, staffId) {
  if (!Number.isInteger(amountCents) || amountCents <= 0) {
    throw new Error("Credit must be a positive number of cents");
  }
  order.creditCents += amountCents;
  record(order, "credit", amountCents, staffId);
}

export function useCredit(order, amountCents, staffId) {
  if (!Number.isInteger(amountCents) || amountCents <= 0) {
    throw new Error("Credit must be a positive number of cents");
  }
  if (amountCents > order.creditCents) {
    throw new Error("Not enough store credit");
  }
  order.creditCents -= amountCents;
  order.creditUsedCents += amountCents;
  record(order, "credit used", amountCents, staffId);
}
