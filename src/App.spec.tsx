import { render, screen } from '@testing-library/react';
import App from './App.tsx';

describe('App', () => {
  it('should render hello world', async () => {
    render(<App />);

    const mesasgeElement = await screen.findByText('Hello world!');
    expect(mesasgeElement).toBeInTheDocument();
  });
});
