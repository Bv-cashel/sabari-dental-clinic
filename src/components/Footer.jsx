import React from 'react';
import { Stethoscope } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="border-t border-white/10 bg-[#060A13] pt-16 pb-8 relative z-10">
            <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                <div className="col-span-1 md:col-span-2">
                    <div className="flex items-center gap-2 text-clinic-cyan mb-6">
                        <Stethoscope size={28} />
                        <span className="text-xl font-bold text-white tracking-widest leading-tight">
                            SABARI<span className="text-xs font-light tracking-[0.2em] text-clinic-cyan block">DENTAL</span>
                        </span>
                    </div>
                    <p className="text-white/50 max-w-sm mb-6 leading-relaxed">
                        Elevating dental care to the future. Experience advanced treatments with maximum comfort in Tirupur.
                    </p>
                    <div className="flex gap-4">
                        <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-clinic-cyan hover:text-white transition-all text-white/60">
                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" /></svg>
                        </a>
                        <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-clinic-cyan hover:text-white transition-all text-white/60">
                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" /></svg>
                        </a>
                        <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-clinic-cyan hover:text-white transition-all text-white/60">
                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.004 3.98H5.078z" /></svg>
                        </a>
                    </div>
                </div>

                <div>
                    <h4 className="font-bold text-lg mb-6">Quick Links</h4>
                    <ul className="flex flex-col gap-3 text-white/50">
                        <li><a href="#home" className="hover:text-clinic-cyan transition-colors">Home</a></li>
                        <li><a href="#about" className="hover:text-clinic-cyan transition-colors">About</a></li>
                        <li><a href="#services" className="hover:text-clinic-cyan transition-colors">Services</a></li>
                        <li><a href="#doctors" className="hover:text-clinic-cyan transition-colors">Doctors</a></li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-bold text-lg mb-6">Legal</h4>
                    <ul className="flex flex-col gap-3 text-white/50">
                        <li><a href="#" className="hover:text-clinic-cyan transition-colors">Privacy Policy</a></li>
                        <li><a href="#" className="hover:text-clinic-cyan transition-colors">Terms of Service</a></li>
                        <li><a href="#" className="hover:text-clinic-cyan transition-colors">Cookie Policy</a></li>
                    </ul>
                </div>
            </div>

            <div className="container mx-auto px-6 border-t border-white/10 pt-8 text-center text-white/40 text-sm flex flex-col md:flex-row justify-between items-center gap-4">
                <p>&copy; {new Date().getFullYear()} Sabari Dental Clinic. All Rights Reserved.</p>
                <p>Built with <span className="text-clinic-cyan">Futuristic Precision</span></p>
            </div>
        </footer>
    );
}
