import React from 'react';
import { AnimatedSection } from './ui/AnimatedSection';
import { GlassCard } from './ui/GlassCard';
import { Clock } from 'lucide-react';
import { motion } from 'framer-motion';

export default function TimingSection() {
    return (
        <AnimatedSection id="timing">
            <div className="max-w-4xl mx-auto">
                <GlassCard delay={0.2} hoverGlow={false} className="flex flex-col md:flex-row items-center justify-between p-8 md:p-12 relative overflow-hidden">
                    {/* Background spinning gradient */}
                    <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                        className="absolute -inset-[100%] opacity-20"
                        style={{
                            background: 'conic-gradient(from 0deg at 50% 50%, transparent 0deg, #06b6d4 90deg, transparent 180deg)'
                        }}
                    />
                    {/* Overlay to preserve glass effect */}
                    <div className="absolute inset-[2px] bg-clinic-deep-blue/90 rounded-xl backdrop-blur-3xl z-0" />

                    <div className="flex items-center gap-6 relative z-10 mb-8 md:mb-0">
                        <div className="w-20 h-20 bg-clinic-cyan/10 rounded-full flex items-center justify-center neon-box-glow">
                            <Clock className="w-10 h-10 text-clinic-cyan" />
                        </div>
                        <div>
                            <h2 className="text-3xl font-bold mb-2">Clinic <span className="text-clinic-cyan">Timing</span></h2>
                            <p className="text-white/70">Always ready for your perfection</p>
                        </div>
                    </div>

                    <div className="text-center md:text-right relative z-10 border-t md:border-t-0 md:border-l border-white/10 pt-6 md:pt-0 md:pl-12">
                        <div className="bg-clinic-cyan/20 px-4 py-1.5 rounded-full inline-block text-clinic-cyan font-bold tracking-wider text-sm mb-4 neon-box-glow">
                            OPEN DAILY
                        </div>
                        <p className="text-5xl md:text-6xl font-light tracking-tight text-white mb-2">
                            9:00 <span className="text-2xl text-white/50">AM</span>
                        </p>
                        <div className="w-12 h-[2px] bg-white/20 mx-auto md:ml-auto md:mr-0 my-3" />
                        <p className="text-5xl md:text-6xl font-light tracking-tight text-white">
                            7:30 <span className="text-2xl text-white/50">PM</span>
                        </p>
                    </div>
                </GlassCard>
            </div>
        </AnimatedSection>
    );
}
