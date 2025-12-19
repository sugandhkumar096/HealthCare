'use client'
import Link from 'next/link'
import { HeartPulse, Mail, Phone, MapPin, Instagram, Twitter, Facebook, ArrowUp } from 'lucide-react'

export default function Footer() {
    return (
        <footer className="bg-slate-950 text-white pt-32 pb-12 overflow-hidden border-t border-slate-900">
            <div className="container relative">
                {/* Background Accent */}
                <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-[120px] -z-10"></div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-24">
                    <div className="lg:col-span-5">
                        <Link href="/" className="flex items-center gap-3 mb-8">
                            <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center shadow-2xl shadow-primary/40">
                                <HeartPulse className="text-white w-7 h-7" />
                            </div>
                            <div className="flex flex-col">
                                <span className="text-2xl font-black leading-none">Manglam</span>
                                <span className="text-xs font-bold text-primary uppercase tracking-[0.2em]">Health Care Clinic</span>
                            </div>
                        </Link>
                        <p className="text-lg text-slate-400 font-medium max-w-sm mb-10 leading-relaxed">
                            Dedicated to providing world-class medical services with a heart. We believe everyone deserves premium care.
                        </p>
                        <div className="flex gap-4">
                            {[Facebook, Instagram, Twitter].map((Icon, i) => (
                                <a key={i} href="#" className="w-12 h-12 rounded-2xl bg-slate-900 hover:bg-primary border border-slate-800 hover:border-primary flex items-center justify-center transition-all duration-300 group">
                                    <Icon size={20} className="text-slate-400 group-hover:text-white" />
                                </a>
                            ))}
                        </div>
                    </div>

                    <div className="lg:col-span-2">
                        <h4 className="text-lg font-black mb-8">Explore</h4>
                        <ul className="space-y-4">
                            {['Services', 'About', 'Doctors', 'Appointment'].map((link) => (
                                <li key={link}>
                                    <Link href={`#${link.toLowerCase()}`} className="text-slate-400 font-bold hover:text-white transition-colors">{link}</Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="lg:col-span-5">
                        <h4 className="text-lg font-black mb-8">Location & Contact</h4>
                        <div className="space-y-8">
                            <div className="flex items-start gap-6">
                                <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-primary shrink-0">
                                    <MapPin size={24} />
                                </div>
                                <div>
                                    <p className="text-slate-400 font-bold">Jamhore Aurangabad(Bihar),India</p>
                                </div>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-primary shrink-0">
                                        <Phone size={18} />
                                    </div>
                                    <span className="font-bold text-slate-300 underline">+91 8294905658</span>
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-primary shrink-0">
                                        <Mail size={18} />
                                    </div>
                                    <span className="font-bold text-slate-300 underline">care@manglam.com</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="pt-12 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center gap-8 text-slate-500 font-bold text-xs uppercase tracking-widest">
                    <p>© {new Date().getFullYear()} Manglam Health Group. All Rights Reserved.</p>
                    <div className="flex gap-8">
                        <a href="#" className="hover:text-white">Privacy</a>
                        <a href="#" className="hover:text-white">Terms</a>
                        <a href="#" className="hover:text-white">Cookies</a>
                    </div>
                    <button
                        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                        className="w-10 h-10 rounded-full border border-slate-800 flex items-center justify-center hover:bg-slate-900 transition-colors"
                    >
                        <ArrowUp size={16} />
                    </button>
                </div>
            </div>
        </footer>
    )
}
