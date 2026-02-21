export function calculateCeilingAndRemanent(amount: number) {
  if (typeof amount !== "number" || isNaN(amount)) {
    throw new Error("Amount must be a valid number");
  }
  if (amount < 0) {
    throw new Error("Amount cannot be negative");
  }

  const ceiling = Math.ceil(amount / 100) * 100;
  const remanent = ceiling - amount;

  return { ceiling, remanent };
}