import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { ErrorState } from './StatusMessage';

describe('ErrorState', () => {
  it('llama a onRetry al presionar Reintentar', async () => {
    const onRetry = vi.fn();
    render(<ErrorState title="Algo falló" onRetry={onRetry} />);

    expect(screen.getByRole('alert')).toHaveTextContent('Algo falló');
    await userEvent.click(screen.getByRole('button', { name: /reintentar/i }));

    expect(onRetry).toHaveBeenCalledTimes(1);
  });

  it('no muestra el botón si no hay cómo reintentar', () => {
    render(<ErrorState title="Algo falló" />);

    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });
});
