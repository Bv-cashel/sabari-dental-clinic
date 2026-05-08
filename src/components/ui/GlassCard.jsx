import React from 'react';
import { cn } from '../../lib/utils';
import { motion } from 'framer-motion';

export function GlassCard({ children, className, delay = 0, hoverGlow = true, ...props }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.7, delay, ease: "easeOut" }}
            className={cn(
                "glass rounded-2xl p-6 relative overflow-hidden group transition-all duration-500",
                hoverGlow && "hover:border-clinic-cyan/50 hover:shadow-[0_0_30px_rgba(6,182,212,0.15)] hover:-translate-y-1",
                className
            )}
            {...props}
        >
            {hoverGlow && (
                <div className="absolute inset-0 bg-gradient-to-br from-clinic-cyan/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            )}
            <div className="relative z-10">
                {children}
            </div>
        </motion.div>
    );
}
