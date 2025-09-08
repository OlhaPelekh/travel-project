export class PriceCalculator {
  static getDiscount(quantity: number): number {
    const finishDiscount = ((1 - Math.pow(0.95, quantity - 1)) * 100).toFixed(2);
    return Number(finishDiscount);
  }
  static getTotalPrice(quantity: number, price: number): number {
    return Number((price * quantity * Math.pow(0.95, quantity - 1)).toFixed(2));
  }
}