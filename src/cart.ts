import type { Product } from './products';

export interface CartLine {
  product: Product;
  qty: number;
}

export interface CartState {
  lines: CartLine[];
}

export type CartAction =
  | { type: 'add'; product: Product }
  | { type: 'remove'; productId: number }
  | { type: 'increment'; productId: number }
  | { type: 'decrement'; productId: number }
  | { type: 'clear' };

export const initialCartState: CartState = { lines: [] };

/** Pure function: always returns a new state object, never mutates `state`. */
export function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'add': {
      const exists = state.lines.some((l) => l.product.id === action.product.id);
      return {
        lines: exists
          ? state.lines.map((l) => (l.product.id === action.product.id ? { ...l, qty: l.qty + 1 } : l))
          : [...state.lines, { product: action.product, qty: 1 }],
      };
    }
    case 'remove':
      return { lines: state.lines.filter((l) => l.product.id !== action.productId) };
    case 'increment':
      return {
        lines: state.lines.map((l) => (l.product.id === action.productId ? { ...l, qty: l.qty + 1 } : l)),
      };
    case 'decrement':
      return {
        lines: state.lines
          .map((l) => (l.product.id === action.productId ? { ...l, qty: l.qty - 1 } : l))
          .filter((l) => l.qty > 0),
      };
    case 'clear':
      return initialCartState;
    default: {
      const unknown: never = action;
      return unknown;
    }
  }
}

// Selectors: derive these from the lines instead of storing them in state.
export function selectItemCount(state: CartState): number {
  return state.lines.reduce((sum, l) => sum + l.qty, 0);
}

export function selectTotal(state: CartState): number {
  return state.lines.reduce((sum, l) => sum + l.qty * l.product.price, 0);
}
