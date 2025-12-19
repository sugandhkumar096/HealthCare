'use client'
import { motion } from 'framer-motion'
import {
    Stethoscope,
    Baby,
    Heart,
    Activity,
    ShieldCheck,
    Microscope,
    ArrowUpRight
} from 'lucide-react'

const services = [
    {
        title: 'General Medicine',
        description: 'Comprehensive healthcare for adults, from routine checkups to chronic disease management.',
        icon: Stethoscope,
        color: 'from-blue-500 to-blue-600',
        bgColor: 'bg-blue-50'
    },
    {
        title: 'Pediatrics',
        description: 'Specialized medical care for infants, children, and adolescents with a gentle touch.',
        icon: Baby,
        color: 'from-rose-500 to-rose-600',
        bgColor: 'bg-rose-50'
    },
    {
        title: 'Cardiology',
        description: 'Heart health screenings and advanced diagnostic services for cardiac wellness.',
        icon: Heart,
        color: 'from-red-500 to-red-600',
        bgColor: 'bg-red-50'
    },
    {
        title: 'Diagnostics',
        description: 'State-of-the-art laboratory and imaging services for accurate diagnosis.',
        icon: Microscope,
        color: 'from-purple-500 to-purple-600',
        bgColor: 'bg-purple-50'
    },
    {
        title: 'Health Checkups',
        description: 'Proactive wellness packages designed for early detection and prevention.',
        icon: Activity,
        color: 'from-emerald-500 to-emerald-600',
        bgColor: 'bg-emerald-50'
    },
    {
        title: 'Vaccinations',
        description: 'Essential immunization services for all ages to protect against preventable diseases.',
        icon: ShieldCheck,
        color: 'from-teal-500 to-teal-600',
        bgColor: 'bg-teal-50'
    }
]

export default function Services() {
    return (
        <section id="services" className="bg-white py-32">
            <div className="container overflow-visible">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8 px-4">
                    <div className="max-w-2xl">
                        <p className="section-title">Our Medical Services</p>
                        <h2 className="section-heading">Exceptional Care <br /> For Every Patient</h2>
                        <p className="text-lg text-slate-500 font-medium">
                            We offer a wide range of medical specialties supported by advanced technology and a compassionate team.
                        </p>
                    </div>
                    <a href="#appointment" className="btn btn-outline px-8 py-4 whitespace-nowrap">
                        View All Services
                    </a>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 px-4">
                    {services.map((service, index) => (
                        <motion.div
                            key={service.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
                            viewport={{ once: true }}
                            className="group relative p-10 rounded-[2.5rem] bg-slate-50 hover:bg-white border border-transparent hover:border-slate-100 hover:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.08)] transition-all duration-500"
                        >
                            <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-10 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3 shadow-lg shadow-black/5 ${service.bgColor}`}>
                                <service.icon className="w-8 h-8 text-slate-800" />
                            </div>

                            <h3 className="text-2xl font-black text-slate-900 mb-4">{service.title}</h3>
                            <p className="text-slate-500 font-medium leading-relaxed mb-10">
                                {service.description}
                            </p>

                            <div className="flex items-center justify-between">
                                <span className="text-sm font-bold text-slate-400 uppercase tracking-widest">Learn More</span>
                                <div className="w-10 h-10 rounded-full bg-white border border-slate-100 flex items-center justify-center text-slate-900 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                                    <ArrowUpRight size={20} />
                                </div>
                            </div>

                            {/* Decorative Gradient Bar */}
                            <div className={`absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-1.5 transition-all duration-500 group-hover:w-1/2 rounded-t-full bg-gradient-to-r ${service.color}`}></div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
