import React from 'react';
import { cn } from '../lib/utils';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'success' | 'warning' | 'error' | 'neutral' | 'info';
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({ children, variant = 'neutral', className }) => {
  const variants = {
    success: 'bg-[#E5F9E5] text-[#070] border-none',
    warning: 'bg-[#FFF9E5] text-[#850] border-none',
    error: 'bg-[#FFE5E5] text-[#D00] border-none',
    info: 'bg-blue-50 text-blue-700 border-none',
    neutral: 'bg-[#F0F0F0] text-[#666] border-none',
  };

  return (
    <span className={cn(
      'px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-tight',
      variants[variant],
      className
    )}>
      {children}
    </span>
  );
};

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'destructive';
  size?: 'sm' | 'md' | 'lg';
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', ...props }, ref) => {
    const variants = {
      primary: 'bg-brand-bilodeau text-white hover:bg-brand-darkred shadow-sm',
      secondary: 'bg-white text-brand-charcoal border border-gray-200 hover:bg-gray-50',
      outline: 'bg-transparent border border-brand-bilodeau text-brand-bilodeau hover:bg-brand-bilodeau/5',
      ghost: 'bg-transparent text-gray-600 hover:bg-gray-100 hover:text-gray-900',
      destructive: 'bg-red-600 text-white hover:bg-red-700',
    };

    const sizes = {
      sm: 'px-3 py-1.5 text-xs',
      md: 'px-4 py-2 text-sm',
      lg: 'px-6 py-3 text-base',
    };

    return (
      <button
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-brand-darkred disabled:pointer-events-none disabled:opacity-50 cursor-pointer',
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      />
    );
  }
);

interface CardProps {
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
  className?: string;
  footer?: React.ReactNode;
}

export const Card: React.FC<CardProps> = ({ children, title, subtitle, className, footer }) => {
  return (
    <div className={cn('bg-white rounded-lg border border-[#E5E5E5] shadow-none overflow-hidden flex flex-col', className)}>
      {(title || subtitle) && (
        <div className="px-5 py-4 border-b border-gray-50 flex justify-between items-start">
          <div>
            {title && <h3 className="text-[11px] font-bold text-brand-neutral uppercase tracking-wider">{title}</h3>}
            {subtitle && <p className="text-[10px] text-brand-neutral font-medium mt-0.5">{subtitle}</p>}
          </div>
        </div>
      )}
      <div className="px-5 py-4 flex-grow">{children}</div>
      {footer && <div className="px-5 py-3 bg-gray-50/50 border-t border-gray-100">{footer}</div>}
    </div>
  );
};

import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';

interface SlideOverProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

export const SlideOver: React.FC<SlideOverProps> = ({ isOpen, onClose, title, children }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40"
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-y-0 right-0 w-full max-w-xl bg-white shadow-2xl z-50 flex flex-col"
          >
            <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
              <h2 className="text-lg font-bold text-brand-charcoal">{title}</h2>
              <button 
                onClick={onClose}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <X className="w-5 h-5 text-brand-neutral" />
              </button>
            </div>
            <div className="flex-grow overflow-y-auto p-6">
              {children}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
