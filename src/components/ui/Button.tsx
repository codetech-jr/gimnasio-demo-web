'use client';

import { motion } from 'framer-motion';
import { ButtonHTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'ghost' | 'outline';
    size?: 'sm' | 'md' | 'lg' | 'xl';
    glowing?: boolean;
    fullWidth?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
    (
        {
            children,
            className,
            variant = 'primary',
            size = 'md',
            glowing = false,
            fullWidth = false,
            disabled,
            ...props
        },
        ref
    ) => {
        const base =
            'relative inline-flex items-center justify-center gap-2 font-semibold rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-orange-500/50 disabled:opacity-50 disabled:cursor-not-allowed select-none overflow-hidden';

        const variants = {
            primary:
                'bg-gradient-to-r from-orange-500 to-orange-600 text-white hover:from-orange-400 hover:to-orange-500 active:scale-[0.97]',
            secondary:
                'bg-zinc-800 text-white hover:bg-zinc-700 border border-zinc-700',
            ghost: 'bg-transparent text-orange-400 hover:bg-orange-500/10',
            outline:
                'bg-transparent border-2 border-orange-500 text-orange-400 hover:bg-orange-500/10',
        };

        const sizes = {
            sm: 'px-3 py-1.5 text-sm',
            md: 'px-5 py-2.5 text-sm',
            lg: 'px-6 py-3.5 text-base',
            xl: 'px-8 py-4 text-lg',
        };

        return (
            <motion.button
                ref={ref}
                whileTap={{ scale: disabled ? 1 : 0.97 }}
                whileHover={{ scale: disabled ? 1 : 1.02 }}
                className={cn(
                    base,
                    variants[variant],
                    sizes[size],
                    glowing && 'glow-btn',
                    fullWidth && 'w-full',
                    className
                )}
                disabled={disabled}
                {...(props as React.ComponentPropsWithoutRef<typeof motion.button>)}
            >
                {/* Shimmer overlay for primary buttons */}
                {variant === 'primary' && (
                    <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full hover:translate-x-full transition-transform duration-700 pointer-events-none" />
                )}
                {children}
            </motion.button>
        );
    }
);

Button.displayName = 'Button';

export default Button;
