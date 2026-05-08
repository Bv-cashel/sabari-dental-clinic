import React from 'react';
import { AnimatedSection } from './ui/AnimatedSection';
import { GlassCard } from './ui/GlassCard';
import { MapPin, Phone, MessageCircle } from 'lucide-react';

export default function ContactSection() {
    return (
        <AnimatedSection id="contact">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                <div>
                    <h2 className="text-4xl md:text-5xl font-bold mb-6">Let's <span className="text-clinic-purple neon-glow">Connect</span></h2>
                    <p className="text-lg text-white/70 mb-10">
                        Reach out to schedule your visit or consult with our experts.
                    </p>

                    <div className="flex flex-col gap-6 mb-12">
                        <GlassCard className="flex items-center gap-4 !p-5">
                            <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-clinic-cyan">
                                <MapPin className="w-6 h-6" />
                            </div>
                            <div>
                                <h4 className="text-sm text-white/50 mb-1">Location</h4>
                                <p className="font-medium text-lg">Sabari Dental Clinic, Tirupur</p>
                            </div>
                        </GlassCard>

                        <GlassCard className="flex items-center gap-4 !p-5">
                            <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-clinic-cyan">
                                <Phone className="w-6 h-6" />
                            </div>
                            <div>
                                <h4 className="text-sm text-white/50 mb-1">Phone</h4>
                                <p className="font-medium text-lg">+91 98765 43210</p>
                            </div>
                        </GlassCard>
                    </div>

                    <a href="#" className="inline-flex items-center gap-3 bg-[#25D366] text-white px-8 py-4 rounded-full font-bold shadow-[0_0_20px_rgba(37,211,102,0.4)] hover:scale-105 transition-transform w-full sm:w-auto justify-center">
                        <MessageCircle className="w-6 h-6" />
                        WhatsApp Us
                    </a>
                </div>

                <div>
                    <GlassCard delay={0.3} className="p-8">
                        <h3 className="text-2xl font-bold mb-6">Send us a message</h3>
                        <form className="flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
                            <div className="flex flex-col gap-2">
                                <label className="text-sm text-white/70 ml-1">Full Name</label>
                                <input type="text" className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-clinic-cyan transition-colors" placeholder="John Doe" />
                            </div>
                            <div className="flex flex-col gap-2">
                                <label className="text-sm text-white/70 ml-1">Phone Number</label>
                                <input type="text" className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-clinic-cyan transition-colors" placeholder="+91 XXXXX XXXXX" />
                            </div>
                            <div className="flex flex-col gap-2">
                                <label className="text-sm text-white/70 ml-1">Message</label>
                                <textarea rows="4" className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-clinic-cyan transition-colors resize-none" placeholder="How can we help you?" />
                            </div>
                            <button type="submit" className="bg-gradient-to-r from-clinic-cyan to-clinic-cyan-dark text-white font-bold py-4 rounded-xl mt-2 neon-box-glow hover:opacity-90 transition-opacity">
                                Send Request
                            </button>
                        </form>
                    </GlassCard>
                </div>
            </div>
        </AnimatedSection>
    );
}
