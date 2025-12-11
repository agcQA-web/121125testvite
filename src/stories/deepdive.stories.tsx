import type { Meta, StoryObj } from '@storybook/react';
import { DeepDive } from '@/components/DeepDive';

const meta = {
  title: 'Components/DeepDive',
  component: DeepDive,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
  argTypes: {
    title: {
      control: { type: 'text' },
      description: 'Optional title displayed at the top of the component',
    },
    description: {
      control: { type: 'text' },
      description: 'Optional description text shown below the title',
    },
    variant: {
      control: { type: 'radio' },
      options: ['default', 'coral', 'sage'],
      description: 'Visual variant that changes the background color and border',
    },
    children: {
      control: { type: 'text' },
      description: 'Content to be displayed inside the component',
    },
  },
} satisfies Meta<typeof DeepDive>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: 'Understanding the Basics',
    description: 'This is a comprehensive guide to help you get started with the fundamentals.',
    variant: 'default',
    children: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.',
  },
  parameters: {
    docs: {
      description: {
        story: 'The default variant provides a clean white background with subtle shadow effects. Perfect for general content containers.',
      },
    },
  },
};

export const CoralVariant: Story = {
  args: {
    title: 'Coral Deep Dive',
    description: 'Explore advanced concepts with our coral-themed container.',
    variant: 'coral',
    children: 'This variant uses a warm coral color scheme that\'s perfect for highlighting important content or creating visual emphasis. The subtle background tint and border provide gentle visual separation.',
  },
  parameters: {
    docs: {
      description: {
        story: 'The coral variant adds a warm, coral-tinted background with matching border. Ideal for highlighting important or featured content.',
      },
    },
  },
};

export const SageVariant: Story = {
  args: {
    title: 'Sage Wisdom',
    description: 'Natural insights and calming perspectives in our sage-themed container.',
    variant: 'sage',
    children: 'The sage variant provides a calming, nature-inspired aesthetic with its soft green tones. This variant works exceptionally well for content related to wellness, sustainability, or peaceful topics.',
  },
  parameters: {
    docs: {
      description: {
        story: 'The sage variant features a calming green-tinted background. Perfect for content related to nature, wellness, or creating a peaceful reading experience.',
      },
    },
  },
};

export const ContentOnly: Story = {
  args: {
    variant: 'default',
    children: 'Sometimes you just need a beautifully styled container without any header content. This example shows how DeepDive works as a pure content wrapper with elegant styling, smooth animations, and hover effects that enhance the user experience.',
  },
  argTypes: {
    title: {
      table: {
        disable: true,
      },
    },
    description: {
      table: {
        disable: true,
      },
    },
  },
  parameters: {
    docs: {
      description: {
        story: 'Demonstrates DeepDive as a pure content container without header elements. The title and description controls are disabled to focus on the content-only use case.',
      },
    },
  },
};
