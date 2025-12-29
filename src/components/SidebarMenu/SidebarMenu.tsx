import React, { useState, useEffect } from 'react';
import { FiChevronRight, FiX } from 'react-icons/fi';
import './SidebarMenu.css';

export interface MenuItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
  onClick?: () => void;
  children?: MenuItem[];
  disabled?: boolean;
}

export interface SidebarMenuProps {
  isOpen: boolean;
  onClose: () => void;
  items: MenuItem[];
  title?: string;
  width?: number;
}

const Chevron = ({ expanded }: { expanded: boolean }) => (
  <FiChevronRight
    size={16}
    className={`sidebar__chevron ${expanded ? 'sidebar__chevron--open' : ''}`}
  />
);

const MenuItemComponent: React.FC<{
  item: MenuItem;
  level: number;
  expanded: Set<string>;
  onToggle: (id: string) => void;
  onItemClick: (item: MenuItem) => void;
}> = ({ item, level, expanded, onToggle, onItemClick }) => {
  const hasChildren = item.children && item.children.length > 0;
  const isOpen = expanded.has(item.id);

  const handleClick = () => {
    if (item.disabled) return;
    if (hasChildren) {
      onToggle(item.id);
    } else {
      onItemClick(item);
    }
  };

  return (
    <div className="sidebar__item-wrapper">
      <button
        type="button"
        className={`sidebar__item ${item.disabled ? 'sidebar__item--disabled' : ''}`}
        style={{ paddingLeft: `${16 + level * 16}px` }}
        onClick={handleClick}
        disabled={item.disabled}
      >
        {item.icon && <span className="sidebar__icon">{item.icon}</span>}
        <span className="sidebar__label">{item.label}</span>
        {hasChildren && <Chevron expanded={isOpen} />}
      </button>

      {hasChildren && isOpen && (
        <div className="sidebar__submenu">
          {item.children!.map((child) => (
            <MenuItemComponent
              key={child.id}
              item={child}
              level={level + 1}
              expanded={expanded}
              onToggle={onToggle}
              onItemClick={onItemClick}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export const SidebarMenu: React.FC<SidebarMenuProps> = ({
  isOpen,
  onClose,
  items,
  title = 'Menu',
  width = 300,
}) => {
  const [expanded, setExpanded] = useState<Set<string>>(new Set());
  const [visible, setVisible] = useState(false);
  const [animating, setAnimating] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setVisible(true);
      requestAnimationFrame(() => setAnimating(true));
    } else {
      setAnimating(false);
      const timer = setTimeout(() => setVisible(false), 300);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  const toggleExpand = (id: string) => {
    setExpanded(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleItemClick = (item: MenuItem) => {
    item.onClick?.();
  };

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) onClose();
  };

  if (!visible) return null;

  return (
    <div
      className={`sidebar__backdrop ${animating ? 'sidebar__backdrop--visible' : ''}`}
      onClick={handleBackdropClick}
    >
      <div
        className={`sidebar ${animating ? 'sidebar--open' : ''}`}
        style={{ width }}
      >
        <div className="sidebar__header">
          <h2 className="sidebar__title">{title}</h2>
          <button
            type="button"
            className="sidebar__close"
            onClick={onClose}
            aria-label="Close"
          >
            <FiX size={20} />
          </button>
        </div>

        <nav className="sidebar__nav">
          {items.map((item) => (
            <MenuItemComponent
              key={item.id}
              item={item}
              level={0}
              expanded={expanded}
              onToggle={toggleExpand}
              onItemClick={handleItemClick}
            />
          ))}
        </nav>
      </div>
    </div>
  );
};

export default SidebarMenu;

