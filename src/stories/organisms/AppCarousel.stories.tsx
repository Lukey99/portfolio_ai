import type { Meta, StoryObj } from '@storybook/react';
import { AppCarousel } from '@/components/organisms/AppCarousel';
import { getApp } from '@/content/apps';

const meta = {
  title: 'Organisms/AppCarousel',
  component: AppCarousel,
  parameters: { backgrounds: { default: 'dark' } },
  args: { app: getApp('fenrir')! },
} satisfies Meta<typeof AppCarousel>;

export default meta;
type Story = StoryObj<typeof meta>;

export const WithLinks: Story = {};

export const WithoutLinks: Story = { args: { app: getApp('nuoc-mam-show')! } };
