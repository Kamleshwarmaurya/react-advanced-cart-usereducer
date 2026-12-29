import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

describe('Shopping cart UI', () => {
  it('clicking Add twice shows qty 2 and the total updates', async () => {
    const user = userEvent.setup();
    render(<App />);
    const add = screen.getByRole('button', { name: 'Add Wireless Mouse to cart' });

    await user.click(add);
    expect(screen.getByTestId('cart-total')).toHaveTextContent('₹799');

    await user.click(add);
    expect(screen.getByLabelText('Quantity of Wireless Mouse')).toHaveTextContent('2');
    expect(screen.getByTestId('item-count')).toHaveTextContent('2');
    expect(screen.getByTestId('cart-total')).toHaveTextContent('₹1,598');
  });

  it('clear empties the cart and shows the empty state', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole('button', { name: 'Add Wireless Mouse to cart' }));
    await user.click(screen.getByRole('button', { name: 'Add Laptop Stand to cart' }));
    expect(screen.queryByText('Your cart is empty.')).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Clear cart' }));
    expect(screen.getByText('Your cart is empty.')).toBeInTheDocument();
    expect(screen.queryByLabelText('Quantity of Wireless Mouse')).not.toBeInTheDocument();
    expect(screen.getByTestId('item-count')).toHaveTextContent('0');
    expect(screen.getByTestId('cart-total')).toHaveTextContent('₹0');
  });
});
