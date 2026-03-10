import { InputHTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
    icon?: React.ReactNode;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
    ({ label, error, icon, className, id, ...props }, ref) => {
        return (
            <div className="flex flex-col gap-1.5 w-full">
                {label && (
                    <label
                        htmlFor={id}
                        className="text-sm font-medium text-zinc-300"
                    >
                        {label}
                    </label>
                )}
                <div className="relative">
                    {icon && (
                        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500 pointer-events-none">
                            {icon}
                        </div>
                    )}
                    <input
                        ref={ref}
                        id={id}
                        className={cn(
                            'w-full rounded-xl bg-zinc-800/80 border text-white placeholder-zinc-500',
                            'px-4 py-3.5 text-sm transition-all duration-200',
                            'focus:outline-none focus:ring-2 focus:ring-orange-500/60 focus:border-orange-500/60',
                            'hover:border-zinc-600',
                            icon ? 'pl-10' : '',
                            error
                                ? 'border-red-500/60 focus:ring-red-500/40 focus:border-red-500/60'
                                : 'border-zinc-700/60',
                            className
                        )}
                        {...props}
                    />
                </div>
                {error && (
                    <p className="text-xs text-red-400 flex items-center gap-1">
                        <span>⚠</span> {error}
                    </p>
                )}
            </div>
        );
    }
);

Input.displayName = 'Input';

export default Input;
