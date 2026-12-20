// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders nftrarityanalyzer title', () => {
    render(<App />);
    const titleElement = screen.getByText(/nftrarityanalyzer/i);
    expect(titleElement).toBeInTheDocument();
});
