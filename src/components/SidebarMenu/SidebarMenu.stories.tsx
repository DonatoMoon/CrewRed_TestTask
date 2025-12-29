import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { FiHome, FiUsers, FiSettings, FiFolder } from 'react-icons/fi';
import { SidebarMenu, type MenuItem } from './SidebarMenu';

const meta: Meta<typeof SidebarMenu> = {
  title: 'Components/SidebarMenu',
  component: SidebarMenu,
  parameters: {
    layout: 'fullscreen',
  },
};

export default meta;
type Story = StoryObj<typeof meta>;


const simpleItems: MenuItem[] = [
  { id: 'home', label: 'Home', icon: <FiHome size={18} /> },
  { id: 'users', label: 'Users', icon: <FiUsers size={18} /> },
  { id: 'files', label: 'Files', icon: <FiFolder size={18} /> },
  { id: 'settings', label: 'Settings', icon: <FiSettings size={18} /> },
];

const nestedItems: MenuItem[] = [
  { id: 'home', label: 'Home', icon: <FiHome size={18} /> },
  {
    id: 'users',
    label: 'Users',
    icon: <FiUsers size={18} />,
    children: [
      { id: 'users-list', label: 'All Users' },
      { id: 'users-add', label: 'Add User' },
    ],
  },
  {
    id: 'documents',
    label: 'Documents',
    icon: <FiFolder size={18} />,
    children: [
      { id: 'docs-recent', label: 'Recent' },
      { id: 'docs-shared', label: 'Shared' },
      { id: 'docs-trash', label: 'Trash' },
    ],
  },
  { id: 'settings', label: 'Settings', icon: <FiSettings size={18} /> },
];

const SidebarWrapper = ({
  items,
  title = 'Menu',
  startOpen = false,
}: {
  items: MenuItem[];
  title?: string;
  startOpen?: boolean;
}) => {
  const [open, setOpen] = useState(startOpen);

  return (
    <div style={{ minHeight: '100vh', background: '#f5f5f5', padding: '40px' }}>
      <button
        onClick={() => setOpen(true)}
        style={{
          padding: '10px 20px',
          background: '#3b82f6',
          color: 'white',
          border: 'none',
          borderRadius: '6px',
          cursor: 'pointer',
        }}
      >
        Open Menu
      </button>
      <SidebarMenu
        isOpen={open}
        onClose={() => setOpen(false)}
        items={items}
        title={title}
      />
    </div>
  );
};

export const Closed: Story = {
  render: () => <SidebarWrapper items={simpleItems} />,
};

export const Open: Story = {
  render: () => <SidebarWrapper items={simpleItems} startOpen={true} />,
};

export const FlatMenu: Story = {
  render: () => <SidebarWrapper items={simpleItems} title="Navigation" />,
};

export const NestedMenu: Story = {
  render: () => <SidebarWrapper items={nestedItems} title="Dashboard" startOpen={true} />,
};

