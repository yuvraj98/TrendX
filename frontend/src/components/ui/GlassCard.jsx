import React from 'react';
import { cn } from '@/lib/utils';

const GlassCard = ({ children, className, ...props }) => {
    return (
        <div
            className={cn(
                "bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-6 shadow-xl hover:bg-white/10 transition-all duration-300",
                className
            )}
            {...props}
        >
            {children}
        </div>
    );
};

export default GlassCard;
