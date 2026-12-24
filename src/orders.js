export function createOrder(id, totalCents) {
  return { id, totalCents, refunds: [], creditCents: 0, history: [] };
}
