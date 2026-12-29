import ShoppingCart from './ShoppingCart';

export default function App() {
  return (
    <main className="min-h-screen bg-slate-100 px-4 py-10">
      <div className="mx-auto max-w-4xl rounded-2xl bg-white p-6 shadow-md ring-1 ring-slate-200">
        <p className="text-xs font-semibold uppercase tracking-wide text-indigo-600">React · Advanced</p>
        <h1 className="mt-1 text-2xl font-semibold text-slate-900">Shopping cart with useReducer</h1>
        <p className="mt-1 mb-6 text-sm text-slate-600">
          Manage cart lines with a typed reducer and derive the item count and total with selectors.
        </p>
        <ShoppingCart />
      </div>
    </main>
  );
}
