
import React from 'react';
import { Spinner } from './Spinner';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  isLoading?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ children, isLoading, disabled, className, ...props }) => {
  return (
    <button
      {...props}
      disabled={disabled || isLoading}
      className={`
        inline-flex items-center justify-center px-6 py-3 border border-transparent 
        text-base font-medium rounded-md shadow-sm text-white 
        bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 
        focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-indigo-500 
        transition-all duration-200 ease-in-out
        disabled:bg-slate-500 disabled:cursor-not-allowed
        ${className}
      `}
    >
      {isLoading ? <Spinner /> : children}
    </button>
  );
};
