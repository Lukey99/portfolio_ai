import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { StepBar } from '@/components/molecules/StepBar';

const meta = {
  title: 'Molecules/StepBar',
  component: StepBar,
  parameters: { backgrounds: { default: 'dark' } },
  args: {
    steps: ['Aperçu', 'Problème', 'Choix produit', 'Tech', 'Mon rôle'],
    current: 0,
    onChange: () => {},
    labels: {
      previous: 'Étape précédente',
      next: 'Étape suivante',
      choose: 'Choisir une étape',
    },
  },
  render: function Render(args) {
    const [current, setCurrent] = useState(args.current);
    return (
      <div style={{ minHeight: '20rem' }}>
        <StepBar {...args} current={current} onChange={setCurrent} />
      </div>
    );
  },
} satisfies Meta<typeof StepBar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const FirstStep: Story = {};

export const MiddleStep: Story = { args: { current: 3 } };

export const LastStep: Story = { args: { current: 4 } };
