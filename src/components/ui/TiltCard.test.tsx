import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { TiltCard } from './TiltCard';

describe('TiltCard', () => {
  it('affiche ses enfants sans casser le rendu', () => {
    render(
      <TiltCard testId="carte-test">
        <p>Contenu de la carte</p>
      </TiltCard>
    );
    expect(screen.getByTestId('carte-test')).toBeInTheDocument();
    expect(screen.getByText('Contenu de la carte')).toBeInTheDocument();
  });

  it('applique la perspective 3D au conteneur', () => {
    render(
      <TiltCard testId="carte-perspective">
        <p>Test</p>
      </TiltCard>
    );
    expect(screen.getByTestId('carte-perspective')).toHaveClass('tilt-perspective');
  });
});
