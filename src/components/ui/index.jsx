import clsx from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs) {
    return twMerge(clsx(inputs));
}

export function Button({ className, variant = 'primary', size = 'md', ...props }) {
    const variants = {
        primary: 'bg-orange-500 text-white hover:bg-orange-600 shadow-md',
        secondary: 'bg-white text-gray-800 border border-gray-200 hover:bg-gray-50',
        ghost: 'hover:bg-orange-50 text-orange-600',
        danger: 'bg-red-500 text-white hover:bg-red-600',
    };

    const sizes = {
        sm: 'px-3 py-1.5 text-sm',
        md: 'px-4 py-2 text-base',
        lg: 'px-6 py-3 text-lg',
        icon: 'p-2',
    };

    return (
        <button
            className={cn(
                'rounded-xl font-medium transition-all duration-200 active:scale-95 flex items-center justify-center gap-2',
                variants[variant],
                sizes[size],
                className
            )}
            {...props}
        />
    );
}

export function Card({ className, children, ...props }) {
    return (
        <div className={cn('bg-white rounded-2xl shadow-sm border border-gray-100/50 p-4', className)} {...props}>
            {children}
        </div>
    );
}

export function Badge({ className, variant = 'default', children, ...props }) {
    const variants = {
        default: 'bg-gray-100 text-gray-700',
        success: 'bg-green-100 text-green-700',
        warning: 'bg-yellow-100 text-yellow-700',
        primary: 'bg-orange-100 text-orange-700',
    };

    return (
        <span className={cn('px-2.5 py-0.5 rounded-full text-xs font-semibold', variants[variant], className)} {...props}>
            {children}
        </span>
    );
}
