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
    case 'add':
      // TODO: new product -> add a line with qty 1; existing product -> raise its qty by 1
      return state;
    case 'remove':
      // TODO: drop the line for action.productId
      return state;
    case 'increment':
      // TODO: raise qty of the line for action.productId by 1
      return state;
    case 'decrement':
      // TODO: lower qty by 1; if it reaches 0, remove the line
      return state;
    case 'clear':
      // TODO: empty the cart
      return state;
    default: {
      const unknown: never = action;
      return unknown;
    }
  }
}

// Selectors: derive these from the lines instead of storing them in state.
export function selectItemCount(state: CartState): number {
  // TODO: sum of all qty values
  void state;
  return 0;
}

export function selectTotal(state: CartState): number {
  // TODO: sum of qty * product.price
  void state;
  return 0;
}
