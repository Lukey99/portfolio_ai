import type { Meta, StoryObj } from '@storybook/react';
import { AppsMenu } from '@/components/organisms/AppsMenu';
import { apps } from '@/content/apps';

const meta = {
  title: 'Organisms/AppsMenu',
  component: AppsMenu,
  parameters: { backgrounds: { default: 'dark' } },
  argTypes: { activeSlug: { control: 'select', options: apps.map(app => app.slug) } },
  args: { activeSlug: 'carnet-de-seance' },
  decorators: [
    Story => (
      <div style={{ maxWidth: '16rem' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof AppsMenu>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WebApp: Story = { args: { activeSlug: 'fenrir' } };
