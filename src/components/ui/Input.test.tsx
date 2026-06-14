import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Input, Textarea, Select } from './Input';

describe('Input', () => {
  it('renders with label', () => {
    render(<Input label="Email" />);
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
  });

  it('shows error message', () => {
    render(<Input label="Email" error="Invalid email" />);
    expect(screen.getByText(/invalid email/i)).toBeInTheDocument();
  });

  it('handles user input', async () => {
    const user = userEvent.setup();
    render(<Input label="Name" />);

    const input = screen.getByLabelText(/name/i);
    await user.type(input, 'John Doe');

    expect(input).toHaveValue('John Doe');
  });
});

describe('Textarea', () => {
  it('renders with label', () => {
    render(<Textarea label="Description" />);
    expect(screen.getByLabelText(/description/i)).toBeInTheDocument();
  });

  it('shows error message', () => {
    render(<Textarea label="Description" error="Too short" />);
    expect(screen.getByText(/too short/i)).toBeInTheDocument();
  });

  it('handles user input', async () => {
    const user = userEvent.setup();
    render(<Textarea label="Notes" />);

    const textarea = screen.getByLabelText(/notes/i);
    await user.type(textarea, 'Some notes here');

    expect(textarea).toHaveValue('Some notes here');
  });
});

describe('Select', () => {
  const options = [
    { value: 'option1', label: 'Option 1' },
    { value: 'option2', label: 'Option 2' },
  ];

  it('renders with label and options', () => {
    render(<Select label="Choose" options={options} />);
    expect(screen.getByLabelText(/choose/i)).toBeInTheDocument();
    expect(screen.getByRole('option', { name: /option 1/i })).toBeInTheDocument();
    expect(screen.getByRole('option', { name: /option 2/i })).toBeInTheDocument();
  });

  it('shows error message', () => {
    render(<Select label="Choose" options={options} error="Required" />);
    expect(screen.getByText(/required/i)).toBeInTheDocument();
  });

  it('allows selection', async () => {
    const user = userEvent.setup();
    render(<Select label="Choose" options={options} />);

    const select = screen.getByLabelText(/choose/i);
    await user.selectOptions(select, 'option2');

    expect(select).toHaveValue('option2');
  });
});
