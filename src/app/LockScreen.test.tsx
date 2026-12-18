import { render, screen } from '@testing-library/react';
import { AuthProvider } from './auth';
import { LockScreen } from './LockScreen';

describe('LockScreen', () => {
  it('shows a single passcode field and no email field', () => {
    render(
      <AuthProvider>
        <LockScreen />
      </AuthProvider>,
    );
    expect(screen.getByRole('heading', { name: 'LAMP' })).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Enter passcode')).toHaveAttribute('type', 'password');
    expect(screen.queryByLabelText(/email/i)).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Enter' })).toBeInTheDocument();
  });
});
