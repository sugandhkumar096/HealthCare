'use client'
import { motion } from 'framer-motion'
import { CheckCircle2, Award, Users, HeartPulse } from 'lucide-react'

export default function About() {
    return (
        <section id="about" className="bg-slate-50 py-32 overflow-hidden">
            <div className="container grid grid-cols-1 lg:grid-cols-2 gap-20 items-center px-4">
                <motion.div
                    initial={{ opacity: 0, x: -60 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="relative px-8"
                >
                    <div className="relative z-10 p-6 bg-white rounded-[4rem] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.1)] border border-slate-100 overflow-hidden">
                        <div className="aspect-[4/5] bg-gradient-to-br from-primary to-primary-light rounded-[3.5rem] flex flex-col items-center justify-center p-12 text-center text-white relative">
                            {/* Decorative icons */}
                            <HeartPulse className="w-24 h-24 mb-8 opacity-20 absolute top-10 right-10" />

                            <h4 className="text-3xl font-black italic leading-tight mb-8 relative z-10">
                                "Healing is a matter of time, but it is sometimes also a matter of opportunity."
                            </h4>
                            <div className="w-12 h-1.5 bg-white/30 rounded-full mb-6" />
                            <span className="text-sm font-black uppercase tracking-[0.3em] opacity-80">— Hippocrates</span>
                        </div>
                    </div>

                    {/* Stats Overlay Cards */}
                    <motion.div
                        initial={{ y: 40, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.4 }}
                        viewport={{ once: true }}
                        className="absolute -bottom-10 -right-4 bg-white p-8 rounded-[2.5rem] shadow-2xl flex items-center gap-6 border border-slate-50"
                    >
                        <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                            <Award size={32} />
                        </div>
                        <div>
                            <div className="text-4xl font-black text-slate-900 leading-none">15+</div>
                            <div className="text-xs font-black text-slate-400 uppercase tracking-widest mt-1">Years Excellence</div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ y: -40, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.6 }}
                        viewport={{ once: true }}
                        className="absolute top-10 -left-6 bg-white p-6 rounded-[2rem] shadow-xl flex items-center gap-4 border border-slate-50"
                    >
                        <div className="w-12 h-12 rounded-xl bg-orange-100 flex items-center justify-center text-orange-600">
                            <Users size={24} />
                        </div>
                        <div className="font-black text-slate-900 text-sm">Top Rated <br /> Specialists</div>
                    </motion.div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 60 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                >
                    <p className="section-title">Why Choose Us</p>
                    <h2 className="section-heading">Setting New Standards <br /> In Modern Healthcare</h2>
                    <p className="text-xl text-slate-500 mb-10 leading-relaxed font-medium">
                        Manglam Health Care Clinic has been a beacon of hope and health for over 15 years. We combine medical expertise with a human touch to ensure your journey to wellness is comfortable and effective.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
                        {[
                            "Expert Consultants",
                            "Advanced Tech",
                            "Patient Centric",
                            "Hygienic Space",
                            "24/7 Support",
                            "Quick Process"
                        ].map((item) => (
                            <div key={item} className="flex items-center gap-4 group">
                                <div className="w-8 h-8 rounded-full bg-primary/5 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300">
                                    <CheckCircle2 size={18} strokeWidth={3} />
                                </div>
                                <span className="font-bold text-slate-700">{item}</span>
                            </div>
                        ))}
                    </div>

                    <a href="#appointment" className="btn btn-primary px-10">Read Our Full Story</a>
                </motion.div>
            </div>
        </section>
    )
}
