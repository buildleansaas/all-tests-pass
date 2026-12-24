export function record(order, action, amountCents, staffId) {
  order.history.push({ action, amountCents, staffId });
}
