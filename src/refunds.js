export function refundedCents(order) {
  return order.refunds
    .filter((r) => r.status === "succeeded")
    .reduce((sum, r) => sum + r.amountCents, 0);
}

export function requestRefund(order, amountCents) {
  if (!Number.isInteger(amountCents) || amountCents <= 0) {
    throw new Error("Refund must be a positive number of cents");
  }
  if (amountCents > order.totalCents - refundedCents(order)) {
    throw new Error("Refund is more than the amount left on the order");
  }
  const refund = {
    id: `${order.id}-r${order.refunds.length + 1}`,
    amountCents,
    status: "pending",
  };
  order.refunds.push(refund);
  return refund;
}
