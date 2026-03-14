import { render, screen } from '@testing-library/react';
import App from './App';

test('renders discussion simulator heading and start button', () => {
  render(<App />);
  expect(screen.getByText(/AI Group Discussion Simulator/i)).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /start ai discussion/i })).toBeInTheDocument();
});
