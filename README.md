# Shopping cart with useReducer

**Level:** Advanced · **Stack:** React 19 + TypeScript + Vite + Tailwind

Practise a typed `useReducer` with a discriminated-union action type, immutable updates and derived state via selectors.

> You are on the **solution** branch. Switch to `main` for the starter.

## Open in StackBlitz

- Starter: https://stackblitz.com/github/Kamleshwarmaurya/react-advanced-cart-usereducer
- Solution: https://stackblitz.com/github/Kamleshwarmaurya/react-advanced-cart-usereducer/tree/solution

## Run locally

```bash
npm install
npm run start
npm test
```

## Your task

Finish a small shop: a list of 4 products (INR prices) and a cart. Implement `cartReducer` for the actions
`add`, `remove`, `increment`, `decrement` and `clear`, plus selectors for the item count and total.
Then wire the buttons in `ShoppingCart.tsx` to `dispatch` the right actions.

## Requirements

- [ ] `add` puts a new product in the cart with `qty: 1`, or raises `qty` if it is already there.
- [ ] `remove` deletes the line; `increment` / `decrement` change `qty`; decrementing to 0 removes the line.
- [ ] `clear` empties the cart.
- [ ] The reducer is pure: it returns new objects/arrays and never mutates the previous state.
- [ ] `selectItemCount` and `selectTotal` derive values from the lines (don't store them in state).
- [ ] Prices are shown with `Intl.NumberFormat('en-IN')` (already in `formatINR`).
- [ ] The cart shows +/− and Remove per line, the item count, the total and an empty state.

## Test cases

1. adding a new product adds a line with qty 1
2. adding the same product again raises qty
3. remove deletes the line
4. decrement to zero removes the line
5. the reducer never mutates the previous state
6. item count and total are derived from the lines
7. clicking Add twice shows qty 2 and the total updates
8. clear empties the cart and shows the empty state

## Hints

- Discriminated unions: `switch (action.type)` narrows `action` so TypeScript knows its fields.
- Immutable updates: spread (`{ ...line, qty: line.qty + 1 }`), `map`, `filter` – never `push` or `line.qty++`.
- Exhaustiveness check: `const unknown: never = action` in the `default` branch.
- Derived state: compute totals during render with `reduce`, don't keep them in the reducer.
- Angular equivalent: an NgRx reducer with `createReducer`/`on`, or a `signal` store with `computed()` for the totals.

## Files to work in

- `src/cart.ts`
- `src/ShoppingCart.tsx`

← Back to the [React practice index](https://github.com/Kamleshwarmaurya/react-practice-index)
