'use client'
import { motion } from 'framer-motion'
import { Award, GraduationCap, Github, Twitter, Linkedin } from 'lucide-react'

const doctors = [
    {
        name: "Dr. Sonu Kumar",
        specialty: "General Physician",
        education: "B.Pharma - General Medicine",
        experience: "15+ Years",
        color: "from-blue-600 to-indigo-700",
        shadow: "shadow-blue-200",
    },
    {
        name: "Dr. Anjali Sharma",
        specialty: "Pediatrician",
        education: "MBBS, DCH (Pediatrics)",
        experience: "10+ Years",
        color: "from-emerald-500 to-teal-700",
        shadow: "shadow-emerald-200"
    },
    {
        name: "Dr. Vikram Singh",
        specialty: "Cardiologist",
        education: "MD, DM (Cardiology)",
        experience: "12+ Years",
        color: "from-rose-500 to-pink-700",
        shadow: "shadow-rose-200"
    }
]

export default function Doctors() {
    return (
        <section id="doctors" className="bg-white py-32">
            <div className="container px-4">
                <div className="text-center mb-24 max-w-3xl mx-auto">
                    <p className="section-title text-center">Our Medical Team</p>
                    <h2 className="section-heading text-center">World-Class Specialists <br /> At Your Service</h2>
                    <p className="text-lg text-slate-500 font-medium">
                        Our team brings together decades of experience and specialized training from the nation's premier medical institutions.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
                    {doctors.map((doctor, index) => (
                        <motion.div
                            key={doctor.name}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="group relative"
                        >
                            {/* Card Container */}
                            <div className="bg-slate-50 rounded-[3rem] p-8 pt-0 transition-all duration-500 group-hover:bg-white group-hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.1)] border border-transparent group-hover:border-slate-100">
                                {/* Image Placeholder with Gradient */}
                                <div className={`-translate-y-12 aspect-[4/5] rounded-[2.5rem] bg-gradient-to-br ${doctor.color} ${doctor.shadow} relative overflow-hidden transition-transform duration-500 group-hover:scale-105 group-hover:-rotate-2`}>
                                    <div className="absolute inset-0 bg-black/10 mix-blend-overlay"></div>
                                    <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20">
                                        <div className="text-white text-xs font-black uppercase tracking-widest opacity-80 mb-1">Clinic Specialist</div>
                                        <div className="text-white font-black">{doctor.specialty}</div>
                                    </div>
                                    {/* Centered Initials */}
                                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                                        <span className="text-8xl font-black text-white/10">{doctor.name.split(' ').map(n => n[0]).join('')}</span>
                                    </div>
                                </div>

                                <div className="-mt-4 mb-2">
                                    <h4 className="text-2xl font-black text-slate-900 group-hover:text-primary transition-colors">{doctor.name}</h4>
                                </div>

                                <div className="space-y-4 mb-8">
                                    <div className="flex items-center gap-3 text-slate-500">
                                        <div className="w-8 h-8 rounded-lg bg-white border border-slate-100 flex items-center justify-center shrink-0">
                                            <GraduationCap size={16} />
                                        </div>
                                        <span className="text-sm font-bold">{doctor.education}</span>
                                    </div>
                                    <div className="flex items-center gap-3 text-slate-500">
                                        <div className="w-8 h-8 rounded-lg bg-white border border-slate-100 flex items-center justify-center shrink-0">
                                            <Award size={16} />
                                        </div>
                                        <span className="text-sm font-bold">{doctor.experience} Field Experience</span>
                                    </div>
                                </div>

                                <div className="flex items-center justify-between pt-6 border-t border-slate-200">
                                    <div className="flex gap-3">
                                        <button className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 hover:bg-primary hover:text-white transition-all"><Linkedin size={14} /></button>
                                        <button className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 hover:bg-primary hover:text-white transition-all"><Twitter size={14} /></button>
                                    </div>
                                    <button className="text-sm font-black text-primary hover:translate-x-1 transition-transform">Full Bio →</button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
