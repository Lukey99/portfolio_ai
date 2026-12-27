import type { Meta, StoryObj } from '@storybook/react';
import { AppMedia } from '@/components/molecules/AppMedia';
import { getApp } from '@/content/apps';

const meta = {
  title: 'Molecules/AppMedia',
  component: AppMedia,
  parameters: { backgrounds: { default: 'dark' } },
  decorators: [
    Story => (
      <div style={{ maxWidth: '48rem' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof AppMedia>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Image: Story = {
  args: { media: getApp('fenrir')?.steps.overview.media },
};

export const Video: Story = {
  args: { media: getApp('hoc-tieng-viet')?.steps.product.media },
};

export const WithoutMedia: Story = {};
