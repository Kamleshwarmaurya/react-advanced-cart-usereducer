import { cartReducer, initialCartState, selectItemCount, selectTotal, type CartState } from './cart';
import { PRODUCTS } from './products';

const [mouse, keyboard] = PRODUCTS;

function deepFreeze<T>(obj: T): T {
  Object.values(obj as object).forEach((v) => {
    if (v && typeof v === 'object') deepFreeze(v);
  });
  return Object.freeze(obj);
}

describe('cartReducer', () => {
  it('adding a new product adds a line with qty 1', () => {
    const state = cartReducer(initialCartState, { type: 'add', product: mouse });
    expect(state.lines).toEqual([{ product: mouse, qty: 1 }]);
  });

  it('adding the same product again raises qty', () => {
    let state = cartReducer(initialCartState, { type: 'add', product: mouse });
    state = cartReducer(state, { type: 'add', product: mouse });
    expect(state.lines).toHaveLength(1);
    expect(state.lines[0].qty).toBe(2);
  });

  it('remove deletes the line', () => {
    const start: CartState = { lines: [{ product: mouse, qty: 2 }, { product: keyboard, qty: 1 }] };
    const state = cartReducer(start, { type: 'remove', productId: mouse.id });
    expect(state.lines).toEqual([{ product: keyboard, qty: 1 }]);
  });

  it('decrement to zero removes the line', () => {
    const start: CartState = { lines: [{ product: mouse, qty: 2 }] };
    let state = cartReducer(start, { type: 'decrement', productId: mouse.id });
    expect(state.lines[0].qty).toBe(1);
    state = cartReducer(state, { type: 'decrement', productId: mouse.id });
    expect(state.lines).toEqual([]);
  });

  it('the reducer never mutates the previous state', () => {
    const start: CartState = deepFreeze({ lines: [{ product: mouse, qty: 1 }] });
    const snapshot = structuredClone(start);

    const actions = [
      { type: 'add', product: mouse },
      { type: 'add', product: keyboard },
      { type: 'increment', productId: mouse.id },
      { type: 'decrement', productId: mouse.id },
      { type: 'remove', productId: mouse.id },
      { type: 'clear' },
    ] as const;

    for (const action of actions) {
      const next = cartReducer(start, action);
      expect(next).not.toBe(start);
    }
    expect(start).toEqual(snapshot);
  });

  it('item count and total are derived from the lines', () => {
    const state: CartState = { lines: [{ product: mouse, qty: 2 }, { product: keyboard, qty: 1 }] };
    expect(selectItemCount(state)).toBe(3);
    expect(selectTotal(state)).toBe(2 * mouse.price + keyboard.price);
  });
});
