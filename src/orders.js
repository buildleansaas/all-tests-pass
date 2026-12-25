export function createOrder(id, totalCents) {
  return {
    id,
    totalCents,
    discountCents: 0,
    creditUsedCents: 0,
    coupon: null,
    refunds: [],
    creditCents: 0,
    history: [],
  };
}

export function amountDue(order) {
  return order.totalCents - order.discountCents - order.creditUsedCents;
}
