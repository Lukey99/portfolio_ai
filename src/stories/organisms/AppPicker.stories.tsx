import type { Meta, StoryObj } from '@storybook/react';
import { AppPicker } from '@/components/organisms/AppPicker';
import { defaultApp, getApp } from '@/content/apps';

const meta = {
  title: 'Organisms/AppPicker',
  component: AppPicker,
  parameters: { backgrounds: { default: 'dark' }, viewport: { defaultViewport: 'mobile1' } },
  args: { app: defaultApp },
  decorators: [
    Story => (
      <div style={{ maxWidth: '24rem', minHeight: '38rem' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof AppPicker>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Artifact: Story = {};

export const WebApp: Story = { args: { app: getApp('fenrir')! } };
