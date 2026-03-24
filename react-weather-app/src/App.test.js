import { render, screen } from '@testing-library/react';
import App from './App';

test('renders weather app heading', () => {
  render(<App />);
  const headingElement = screen.getByRole('heading', { name: /react weather app/i });
  expect(headingElement).toBeInTheDocument();
});
