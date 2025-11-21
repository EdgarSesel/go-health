import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'ghost';
}

export const Button = ({ className, variant = 'primary', ...props }: ButtonProps) => {
  const baseStyles = "px-6 py-2.5 rounded-full font-semibold transition-all duration-200 flex items-center gap-2";
  const variants = {
    primary: "bg-black text-white hover:bg-orange-600",
    outline: "border border-gray-300 hover:bg-gray-50 text-black",
    ghost: "hover:text-orange-600 text-gray-900",
  };

  // Simple class merging logic
  const combinedClassName = `${baseStyles} ${variants[variant]} ${className || ''}`;

  return <button className={combinedClassName} {...props} />;
};