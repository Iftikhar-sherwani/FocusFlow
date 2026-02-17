import React from 'react';

interface CircularButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'accent' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  icon?: React.ReactNode;
  label?: string; // If present, it becomes a pill shape, but still fully rounded
}

const CircularButton: React.FC<CircularButtonProps> = ({ 
  variant = 'primary', 
  size = 'md', 
  icon, 
  label, 
  className = '', 
  ...props 
}) => {
  
  const baseStyles = "flex items-center justify-center transition-all duration-200 active:scale-95 shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variants = {
    primary: "bg-primary text-white hover:bg-primary-hover",
    secondary: "bg-white text-secondary-dark border border-secondary-light hover:bg-stone-50",
    accent: "bg-accent-warning text-white hover:brightness-90",
    danger: "bg-accent-danger text-white hover:brightness-90",
    ghost: "bg-transparent text-secondary-dark shadow-none hover:bg-stone-200 hover:shadow-none"
  };

  const sizes = {
    sm: "h-8 w-8 text-xs",
    md: "h-12 w-12 text-sm",
    lg: "h-16 w-16 text-lg",
    xl: "h-20 w-20 text-xl"
  };

  const pillSizes = {
    sm: "h-8 px-4 text-xs",
    md: "h-12 px-6 text-sm",
    lg: "h-16 px-8 text-lg",
    xl: "h-20 px-10 text-xl"
  };

  const shape = label ? `rounded-full ${pillSizes[size]}` : `rounded-full ${sizes[size]}`;

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${shape} ${className}`}
      {...props}
    >
      {icon}
      {label && <span className={icon ? "ml-2 font-medium" : "font-medium"}>{label}</span>}
    </button>
  );
};

export default CircularButton;
