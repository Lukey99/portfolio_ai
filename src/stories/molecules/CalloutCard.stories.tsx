import type { Meta, StoryObj } from '@storybook/react';
import { CalloutCard } from '@/components/molecules/CalloutCard';

const meta = {
  title: 'Molecules/CalloutCard',
  component: CalloutCard,
  parameters: { backgrounds: { default: 'dark' } },
  args: {
    title: 'Mes applications',
    text: 'Le problème de départ, les choix produit et la technique.',
    href: '/apps/',
    linkLabel: 'Découvrir les applications',
  },
} satisfies Meta<typeof CalloutCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
