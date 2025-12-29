import type { Meta, StoryObj } from '@storybook/react';
import { Toast } from './Toast';

const meta: Meta<typeof Toast> = {
  title: 'Components/Toast',
  component: Toast,
  parameters: {
    layout: 'fullscreen',
  },
  argTypes: {
    type: {
      control: 'select',
      options: ['success', 'error', 'warning', 'info'],
    },
    duration: {
      control: 'number',
    },
    showCloseButton: {
      control: 'boolean',
    },
  },
  decorators: [
    (Story) => (
      <div style={{ minHeight: '200px', position: 'relative' }}>
        <div className="toast-container">
          <Story />
        </div>
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Success: Story = {
  args: {
    message: 'Success',
    type: 'success',
    duration: 0,
    showCloseButton: true,
    isVisible: true,
  },
};

export const Error: Story = {
  args: {
    message: 'Error',
    type: 'error',
    duration: 0,
    showCloseButton: true,
    isVisible: true,
  },
};

export const Warning: Story = {
  args: {
    message: 'Warning',
    type: 'warning',
    duration: 0,
    showCloseButton: true,
    isVisible: true,
  },
};

export const Info: Story = {
  args: {
    message: 'Info',
    type: 'info',
    duration: 0,
    showCloseButton: true,
    isVisible: true,
  },
};

export const AutoDismiss: Story = {
  args: {
    message: 'Info 3 seconds',
    type: 'info',
    duration: 3000,
    showCloseButton: true,
    isVisible: true,
  },
};

export const NoCloseButton: Story = {
  args: {
    message: 'No close button on this one',
    type: 'info',
    duration: 0,
    showCloseButton: false,
    isVisible: true,
  },
};

export const AllVariants: Story = {
  render: () => (
    <div className="toast-container">
      <Toast message="Success message" type="success" duration={0} isVisible />
      <Toast message="Error message" type="error" duration={0} isVisible />
      <Toast message="Warning message" type="warning" duration={0} isVisible />
      <Toast message="Info message" type="info" duration={0} isVisible />
    </div>
  ),
  decorators: [
    (Story) => (
      <div style={{ minHeight: '350px', position: 'relative' }}>
        <Story />
      </div>
    ),
  ],
};

