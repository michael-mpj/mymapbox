import React from 'react';
import { render } from '@testing-library/react';
import { describe, it, expect } from '@jest/globals';
import App from '../components/App.jsx';

describe('App', () => {
  it('renders without crashing', () => {
    const { container } = render(<App />);
    // Basic test to ensure the app renders
    expect(container).toBeInTheDocument();
  });
});
