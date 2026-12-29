export interface Product {
  id: number;
  name: string;
  price: number; // in rupees
}

export const PRODUCTS: Product[] = [
  { id: 1, name: 'Wireless Mouse', price: 799 },
  { id: 2, name: 'Mechanical Keyboard', price: 3499 },
  { id: 3, name: 'USB-C Hub', price: 1299 },
  { id: 4, name: 'Laptop Stand', price: 1899 },
];

const inr = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

/** 159800 -> "₹1,59,800" */
export function formatINR(amount: number): string {
  return inr.format(amount);
}
