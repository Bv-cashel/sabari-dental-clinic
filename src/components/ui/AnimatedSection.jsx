import React from 'react';
import { motion } from 'framer-motion';

export function AnimatedSection({ children, id, className, delay = 0 }) {
    return (
        <section id={id} className={`py-24 relative ${className || ''}`}>
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay }}
                className="container mx-auto px-6 md:px-12 lg:px-24 relative z-10"
            >
                {children}
            </motion.div>
        </section>
    );
}
