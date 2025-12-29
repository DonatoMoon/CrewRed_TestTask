import React, { useState, useEffect } from 'react';
import { FiCheckCircle, FiXCircle, FiAlertTriangle, FiInfo, FiX } from 'react-icons/fi';
import './Toast.css';

export type ToastType = 'success' | 'error' | 'warning' | 'info';

export interface ToastProps {
  id?: string;
  message: string;
  type?: ToastType;
  duration?: number;
  showCloseButton?: boolean;
  onClose?: () => void;
  isVisible?: boolean;
}

const icons: Record<ToastType, React.ReactNode> = {
  success: <FiCheckCircle size={20} />,
  error: <FiXCircle size={20} />,
  warning: <FiAlertTriangle size={20} />,
  info: <FiInfo size={20} />,
};

export const Toast: React.FC<ToastProps> = ({
  message,
  type = 'info',
  duration = 3000,
  showCloseButton = true,
  onClose,
  isVisible = true,
}) => {
  const [visible, setVisible] = useState(isVisible);
  const [leaving, setLeaving] = useState(false);

  const handleClose = () => {
    setLeaving(true);
    setTimeout(() => {
      setVisible(false);
      if (onClose) onClose();
    }, 300);
  };

  useEffect(() => {
    setVisible(isVisible);
    setLeaving(false);
  }, [isVisible]);

  useEffect(() => {
    if (duration > 0 && visible && !leaving) {
      const timer = setTimeout(() => handleClose(), duration);
      return () => clearTimeout(timer);
    }
  }, [duration, visible, leaving]);

  if (!visible) return null;

  return (
    <div className={`toast toast--${type} ${leaving ? 'toast--leaving' : 'toast--entering'}`}>
      <div className="toast__icon">{icons[type]}</div>
      <span className="toast__message">{message}</span>
      {showCloseButton && (
        <button
          type="button"
          className="toast__close"
          onClick={handleClose}
          aria-label="Close"
        >
          <FiX size={16} />
        </button>
      )}
    </div>
  );
};

export interface ToastItem extends ToastProps {
  id: string;
}

export default Toast;

