'use client'
import Image from 'next/image'
import img from './hero.png'
import { motion } from 'framer-motion'
import { ArrowRight, Star, ShieldCheck, Clock } from 'lucide-react'

export default function Hero() {
    return (
        <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-slate-50/50">
            {/* Background Decorative Elements */}
            <div className="absolute top-0 left-0 w-full h-full -z-10">
                <div className="absolute top-[10%] left-[-5%] w-[400px] h-[400px] bg-primary/10 rounded-full blur-[120px]"></div>
                <div className="absolute bottom-[10%] right-[-5%] w-[500px] h-[500px] bg-secondary/10 rounded-full blur-[120px]"></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full opacity-[0.03] pointer-events-none">
                    <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                                <circle cx="2" cy="2" r="1" fill="currentColor" />
                            </pattern>
                        </defs>
                        <rect width="100%" height="100%" fill="url(#grid)" />
                    </svg>
                </div>
            </div>

            <div className="container grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                <motion.div
                    initial={{ opacity: 0, x: -60 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="relative z-10"
                >
                    <div className="inline-flex items-center gap-2 bg-white px-5 py-2.5 rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-100 mb-8">
                        <div className="flex -space-x-2">
                            {[1, 2, 3].map(i => (
                                <div key={i} className="w-6 h-6 rounded-full border-2 border-white bg-slate-200" />
                            ))}
                        </div>
                        <span className="text-xs font-bold text-slate-600">Trusted by 5000+ happy patients</span>
                        <div className="h-4 w-px bg-slate-200 mx-1" />
                        <div className="flex items-center gap-1 text-yellow-500">
                            <Star size={14} fill="currentColor" />
                            <span className="text-xs font-black">4.9</span>
                        </div>
                    </div>

                    <h1 className="text-6xl lg:text-[5.5rem] font-black text-slate-900 leading-[0.95] tracking-tighter mb-8">
                        Superior Care <br />
                        <span className="text-primary relative inline-block">
                            For Your Health
                            <svg className="absolute -bottom-2 left-0 w-full" height="12" viewBox="0 0 100 12" preserveAspectRatio="none">
                                <path d="M0,10 Q50,0 100,10" stroke="#3b82f6" strokeWidth="4" fill="transparent" strokeLinecap="round" />
                            </svg>
                        </span>
                    </h1>

                    <p className="text-xl text-slate-500 mb-10 max-w-lg leading-relaxed font-medium">
                        Experience world-class healthcare with a personal touch. Manglam Health Care Clinic offers comprehensive medical services for you and your family.
                    </p>

                    <div className="flex flex-wrap gap-5 mb-12">
                        <a href="#appointment" className="btn btn-primary py-5 px-10 text-lg group">
                            Book Appointment
                            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </a>
                        <a href="#services" className="btn bg-white border border-slate-200 text-slate-900 hover:bg-slate-50 px-10 shadow-sm">
                            Discover Services
                        </a>
                    </div>

                    <div className="grid grid-cols-2 gap-8 py-8 border-t border-slate-200">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-2xl bg-primary/5 flex items-center justify-center text-primary">
                                <ShieldCheck size={28} />
                            </div>
                            <div>
                                <div className="font-black text-slate-900">Certified</div>
                                <div className="text-sm font-bold text-slate-500">Top Specialists</div>
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-2xl bg-secondary/5 flex items-center justify-center text-secondary">
                                <Clock size={28} />
                            </div>
                            <div>
                                <div className="font-black text-slate-900">Available</div>
                                <div className="text-sm font-bold text-slate-500">24/7 Support</div>
                            </div>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9, rotate: 2 }}
                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="relative lg:ml-auto"
                >
                    <div className="relative z-10 p-4 bg-white rounded-[3rem] shadow-[0_40px_100px_rgba(0,0,0,0.08)] border border-slate-100">
                        <div className="relative h-[600px] w-full lg:w-[480px] rounded-[2.5rem] overflow-hidden">
                            <Image
                                src={img}
                                alt="Manglam Health Care Clinic"
                                fill
                                className="object-cover"
                                priority
                            />
                        </div>
                    </div>

                    {/* Floating Cards */}
                    <motion.div
                        animate={{ y: [0, -10, 0] }}
                        transition={{ duration: 4, repeat: Infinity }}
                        className="absolute top-20 -left-16 z-20 bg-white p-6 rounded-3xl shadow-2xl border border-slate-50 max-w-[200px]"
                    >
                        <div className="flex items-center gap-3 mb-3">
                            <div className="w-10 h-10 rounded-full bg-green-500/10 flex items-center justify-center text-green-600">
                                <Star size={20} fill="currentColor" />
                            </div>
                            <div className="text-sm font-black text-slate-900">Excellent</div>
                        </div>
                        <div className="text-xs font-bold text-slate-500">Highest patient satisfaction rate in the region.</div>
                    </motion.div>

                    <motion.div
                        animate={{ y: [0, 10, 0] }}
                        transition={{ duration: 5, repeat: Infinity }}
                        className="absolute bottom-20 -right-4 lg:-right-12 z-20 bg-white p-6 rounded-3xl shadow-2xl border border-slate-50"
                    >
                        <div className="flex items-center gap-4">
                            <div className="text-3xl font-black text-primary">15+</div>
                            <div className="text-sm font-bold text-slate-900 leading-none">Years of <br /> Experience</div>
                        </div>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    )
}
