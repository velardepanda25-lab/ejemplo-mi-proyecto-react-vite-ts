import React from 'react';

interface ButtonProps {
  /** Is this the principal call to action on the page? */
  primary?: boolean;
  /** What background color to use */
  backgroundColor?: string;
  /** How large should the button be? */
  size?: 'small' | 'medium' | 'large';
  /** Button contents */
  label: string;
  /** Optional click handler */
  onClick?: () => void;
}

const sizeClasses: Record<NonNullable<ButtonProps['size']>, string> = {
  small:  'px-4 py-2.5 text-xs',
  medium: 'px-5 py-3 text-sm',
  large:  'px-6 py-3 text-base',
};

/** Primary UI component for user interaction */
export const Button = ({
  primary = false,
  backgroundColor,
  size = 'medium',
  label,
  onClick,
}: ButtonProps) => {
  const base = 'inline-block cursor-pointer border-0 rounded-full font-bold leading-none font-sans transition-all duration-150';
  const variant = primary
    ? 'bg-[#555ab9] text-white hover:bg-[#4449a8]'
    : 'shadow-[inset_0_0_0_1px_rgba(0,0,0,0.15)] bg-transparent text-[#333] hover:bg-gray-100';

  return (
    <button
      type="button"
      className={`${base} ${variant} ${sizeClasses[size]}`}
      style={backgroundColor ? { backgroundColor } : undefined}
      onClick={onClick}
    >
      {label}
    </button>
  );
};

export default Button;
