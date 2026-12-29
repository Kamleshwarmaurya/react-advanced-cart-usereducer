import { useReducer } from 'react';
import { cartReducer, initialCartState, selectItemCount, selectTotal } from './cart';
import { PRODUCTS, formatINR } from './products';

const btnPrimary =
  'rounded-lg bg-indigo-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-300';
const btnSecondary =
  'rounded-lg bg-slate-100 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-200 focus:outline-none focus:ring-2 focus:ring-slate-300';
const btnDanger =
  'rounded-lg bg-red-50 px-3 py-1.5 text-sm font-medium text-red-600 hover:bg-red-100 focus:outline-none focus:ring-2 focus:ring-red-200';

export default function ShoppingCart() {
  const [state, dispatch] = useReducer(cartReducer, initialCartState);
  void dispatch; // TODO: use dispatch in the button handlers below
  const itemCount = selectItemCount(state);
  const total = selectTotal(state);

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <section aria-labelledby="products-heading">
        <h2 id="products-heading" className="mb-3 text-lg font-semibold text-slate-900">Products</h2>
        <ul className="space-y-2">
          {PRODUCTS.map((product) => (
            <li key={product.id} className="flex items-center justify-between rounded-lg border border-slate-200 px-4 py-3">
              <div>
                <p className="font-medium text-slate-900">{product.name}</p>
                <p className="text-sm text-slate-500">{formatINR(product.price)}</p>
              </div>
              <button
                type="button"
                aria-label={`Add ${product.name} to cart`}
                className={btnPrimary}
                onClick={() => {
                  /* TODO: dispatch the right action */
                }}
              >
                Add
              </button>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="cart-heading">
        <div className="mb-3 flex items-center justify-between">
          <h2 id="cart-heading" className="text-lg font-semibold text-slate-900">Your cart</h2>
          <button
            type="button"
            className={btnSecondary}
            onClick={() => {
              /* TODO: dispatch the right action */
            }}
            disabled={itemCount === 0}
          >
            Clear cart
          </button>
        </div>

        {state.lines.length === 0 ? (
          <p className="rounded-lg border border-dashed border-slate-300 p-6 text-center text-sm text-slate-500">
            Your cart is empty.
          </p>
        ) : (
          <ul aria-label="Cart lines" className="divide-y divide-slate-200 rounded-lg border border-slate-200">
            {state.lines.map(({ product, qty }) => (
              <li key={product.id} className="flex items-center justify-between gap-2 px-4 py-3">
                <div>
                  <p className="font-medium text-slate-900">{product.name}</p>
                  <p className="text-sm text-slate-500">{formatINR(product.price * qty)}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label={`Decrease ${product.name}`}
                    className={btnSecondary}
                    onClick={() => {
                      /* TODO: dispatch the right action */
                    }}
                  >
                    −
                  </button>
                  <span aria-label={`Quantity of ${product.name}`} className="w-6 text-center font-medium">
                    {qty}
                  </span>
                  <button
                    type="button"
                    aria-label={`Increase ${product.name}`}
                    className={btnSecondary}
                    onClick={() => {
                      /* TODO: dispatch the right action */
                    }}
                  >
                    +
                  </button>
                  <button
                    type="button"
                    aria-label={`Remove ${product.name}`}
                    className={btnDanger}
                    onClick={() => {
                      /* TODO: dispatch the right action */
                    }}
                  >
                    Remove
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}

        <dl className="mt-4 space-y-1 rounded-lg bg-slate-50 p-4 text-sm">
          <div className="flex justify-between">
            <dt className="text-slate-600">Items</dt>
            <dd data-testid="item-count" className="font-medium text-slate-900">{itemCount}</dd>
          </div>
          <div className="flex justify-between text-base">
            <dt className="font-semibold text-slate-900">Total</dt>
            <dd data-testid="cart-total" className="font-semibold text-slate-900">{formatINR(total)}</dd>
          </div>
        </dl>
      </section>
    </div>
  );
}
