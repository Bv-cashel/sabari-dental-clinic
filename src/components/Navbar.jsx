import React, { useState, useEffect } from 'react';
import { Stethoscope, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const links = ['Home', 'About', 'Services', 'Doctors', 'Testimonials', 'Contact'];

    return (
        <motion.header
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'glass py-3' : 'bg-transparent py-5'}`}
        >
            <div className="container mx-auto px-6 flex items-center justify-between">
                <div className="flex items-center gap-2 cursor-pointer text-clinic-cyan group">
                    <motion.div animate={{ rotate: [0, 10, -10, 0] }} transition={{ repeat: Infinity, duration: 5 }}>
                        <Stethoscope size={32} className="drop-shadow-[0_0_8px_rgba(6,182,212,0.8)]" />
                    </motion.div>
                    <span className="text-xl font-bold text-white tracking-widest leading-tight">
                        SABARI<br />
                        <span className="text-xs font-light tracking-[0.2em] text-clinic-cyan neon-glow">DENTAL</span>
                    </span>
                </div>

                <nav className="hidden md:flex gap-8 items-center bg-white/5 px-8 py-2.5 rounded-full border border-white/10 backdrop-blur-md">
                    {links.map(link => (
                        <a
                            key={link}
                            href={`#${link.toLowerCase()}`}
                            className="text-sm font-medium text-white/80 hover:text-white transition-colors relative group"
                        >
                            {link}
                            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-clinic-cyan transition-all duration-300 group-hover:w-full box-shadow" />
                        </a>
                    ))}
                </nav>

                <div className="hidden md:flex">
                    <a href="#contact" className="bg-clinic-cyan hover:bg-clinic-cyan-dark text-white px-6 py-2.5 rounded-full font-medium transition-all neon-box-glow hover:scale-105 inline-block text-sm">
                        Book Appointment
                    </a>
                </div>

                <button className="md:hidden text-white hover:text-clinic-cyan transition-colors" onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="absolute top-full left-0 w-full glass border-t border-white/10 py-6 flex flex-col items-center gap-6 md:hidden shadow-2xl"
                    >
                        {links.map(link => (
                            <a
                                key={link}
                                href={`#${link.toLowerCase()}`}
                                onClick={() => setIsOpen(false)}
                                className="text-lg font-medium text-white/90 hover:text-clinic-cyan transition-colors"
                            >
                                {link}
                            </a>
                        ))}
                        <a
                            href="#contact"
                            onClick={() => setIsOpen(false)}
                            className="bg-clinic-cyan text-white px-8 py-3 rounded-full font-medium neon-box-glow mt-4 w-[80%] text-center"
                        >
                            Book Now
                        </a>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.header>
    );
}
