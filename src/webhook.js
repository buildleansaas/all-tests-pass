// The payment provider calls this when a refund settles, usually minutes later.
export function onRefundSettled(order, refundId) {
  const refund = order.refunds.find((r) => r.id === refundId);
  if (refund) refund.status = "succeeded";
}
