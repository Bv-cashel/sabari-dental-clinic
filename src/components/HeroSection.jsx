import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Info } from 'lucide-react';

export default function HeroSection() {
    const floatingAnimation = {
        y: [0, -15, 0],
        transition: {
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
        }
    };

    const floatingAnimationAlt = {
        y: [0, -20, 0],
        rotate: [0, 5, -5, 0],
        transition: {
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
        }
    };

    return (
        <section id="home" className="relative min-h-screen flex items-center justify-center pt-24 overflow-hidden">
            <div className="container mx-auto px-6 relative z-10 text-center flex flex-col items-center">

                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="max-w-4xl"
                >
                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tight mb-6">
                        <span className="block text-white mb-2 leading-tight drop-shadow-lg">Elevate Your Smile</span>
                        <span className="block text-transparent bg-clip-text bg-gradient-to-r from-clinic-cyan to-clinic-purple neon-glow leading-normal pb-4">
                            Beyond Gravity
                        </span>
                    </h1>

                    <p className="text-xl md:text-2xl text-white/70 font-light mb-10 max-w-2xl mx-auto">
                        Experience state-of-the-art dental care at Sabari Dental Clinic.
                        Healthy Smile Starts Here.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                        <a href="#contact" className="group relative px-8 py-4 bg-clinic-cyan rounded-full text-white font-semibold flex items-center gap-2 overflow-hidden neon-box-glow hover:scale-105 transition-all w-full sm:w-auto justify-center">
                            <Calendar className="w-5 h-5" />
                            <span>Book Appointment</span>
                            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
                        </a>

                        <a href="#services" className="px-8 py-4 glass rounded-full text-white font-semibold flex items-center gap-2 hover:bg-white/10 transition-colors w-full sm:w-auto justify-center">
                            <Info className="w-5 h-5" />
                            <span>View Services</span>
                        </a>
                    </div>
                </motion.div>

                {/* Floating background decorative elements */}
                <motion.div animate={floatingAnimation} className="absolute top-[20%] left-[10%] md:left-[20%] w-20 h-20 rounded-2xl glass border border-white/5 rotate-12 opacity-40 blur-[1px]" />
                <motion.div animate={floatingAnimationAlt} className="absolute bottom-[20%] right-[10%] md:right-[20%] w-32 h-32 rounded-full border border-clinic-cyan/30 bg-clinic-cyan/5 opacity-50 blur-[2px]" />

                {/* Anti-gravity animated object placeholder (simulating a tooth) */}
                <motion.div
                    animate={floatingAnimation}
                    className="absolute right-[5%] top-[15%] hidden lg:flex items-center justify-center w-28 h-28 glass rounded-3xl rotate-[15deg] neon-box-glow border border-clinic-cyan/20 backdrop-blur-md"
                >
                    <svg className="w-12 h-12 text-clinic-cyan drop-shadow-[0_0_8px_rgba(6,182,212,0.8)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M19 8.01a4.5 4.5 0 0 0-3.32-4.32C14.7 3.32 13.43 3 12 3s-2.7.32-3.68.69A4.5 4.5 0 0 0 5 8.01c0 3.3 1.55 5.92 3 7.82V19a2 2 0 0 0 2 2h0a2 2 0 0 0 2-2v-1h0v1a2 2 0 0 0 2 2h0a2 2 0 0 0 2-2v-3.17c1.45-1.9 3-4.52 3-7.82Z" />
                    </svg>
                </motion.div>
            </div>
        </section>
    );
}
