import React, { useState, forwardRef, InputHTMLAttributes } from 'react';
import { FiX, FiEye, FiEyeOff } from 'react-icons/fi';
import './Input.css';

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  type?: 'text' | 'password' | 'number' | 'email';
  label?: string;
  error?: string;
  clearable?: boolean;
  onClear?: () => void;
  fullWidth?: boolean;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      type = 'text',
      label,
      error,
      clearable = false,
      onClear,
      fullWidth = false,
      value,
      onChange,
      disabled,
      className = '',
      ...props
    },
    ref
  ) => {
    const [showPassword, setShowPassword] = useState(false);
    const [internalValue, setInternalValue] = useState('');

    const currentValue = value !== undefined ? value : internalValue;
    const isPassword = type === 'password';
    const inputType = isPassword && showPassword ? 'text' : type;

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      if (value === undefined) {
        setInternalValue(e.target.value);
      }
      onChange?.(e);
    };

    const handleClear = () => {
      if (value === undefined) {
        setInternalValue('');
      }
      onClear?.();
    };

    const hasValue = String(currentValue).length > 0;

    return (
      <div className={`input ${fullWidth ? 'input--full' : ''} ${className}`}>
        {label && <label className="input__label">{label}</label>}
        <div className={`input__field ${error ? 'input__field--error' : ''} ${disabled ? 'input__field--disabled' : ''}`}>
          <input
            ref={ref}
            type={inputType}
            value={currentValue}
            onChange={handleChange}
            disabled={disabled}
            className="input__control"
            {...props}
          />
          <div className="input__actions">
            {clearable && hasValue && !disabled && (
              <button
                type="button"
                className="input__button"
                onClick={handleClear}
                aria-label="Clear"
                tabIndex={-1}
              >
                <FiX size={16} />
              </button>
            )}
            {isPassword && !disabled && (
              <button
                type="button"
                className="input__button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                tabIndex={-1}
              >
                {showPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
              </button>
            )}
          </div>
        </div>
        {error && <span className="input__error">{error}</span>}
      </div>
    );
  }
);

Input.displayName = 'Input';

export default Input;

