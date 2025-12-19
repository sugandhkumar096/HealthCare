'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { Calendar, Clock, User, Phone, MessageSquare, Send, CheckCircle2 } from 'lucide-react'

export default function Appointment() {
    const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle')

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        setStatus('loading')
        setTimeout(() => setStatus('success'), 1500)
        setTimeout(() => setStatus('idle'), 5000)
    }

    return (
        <section id="appointment" className="bg-slate-50/50 py-32 px-4">
            <div className="container overflow-visible">
                <div className="max-w-6xl mx-auto bg-white rounded-[3.5rem] overflow-hidden shadow-[0_50px_100px_rgba(0,0,0,0.05)] flex flex-col lg:flex-row border border-slate-100">
                    {/* Info Side */}
                    <div className="lg:w-[40%] bg-[#0047ab] p-12 lg:p-16 text-white relative overflow-hidden">
                        {/* Background elements */}
                        <div className="absolute top-[-20%] right-[-20%] w-64 h-64 bg-white/5 rounded-full blur-3xl"></div>
                        <div className="absolute bottom-[-10%] left-[-10%] w-48 h-48 bg-white/5 rounded-full blur-2xl"></div>

                        <div className="relative z-10 flex flex-col h-full justify-between">
                            <div>
                                <span className="inline-block px-4 py-1.5 bg-white/10 backdrop-blur-md rounded-full text-xs font-black uppercase tracking-widest mb-6">Online Booking</span>
                                <h3 className="text-5xl font-black leading-tight mb-8">Ready to Start Your Journey?</h3>
                                <p className="text-lg text-blue-100 font-medium mb-12 leading-relaxed opacity-80">
                                    Book your session with our top specialists today and take the first step towards better health.
                                </p>

                                <div className="space-y-8">
                                    {[
                                        { icon: Phone, label: "24/7 Helpline", value: "+91 8294905658" },
                                        { icon: Calendar, label: "Working Days", value: "Monday — Saturday" }
                                    ].map((item, i) => (
                                        <div key={i} className="flex items-center gap-6">
                                            <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center">
                                                <item.icon className="w-6 h-6" />
                                            </div>
                                            <div>
                                                <div className="text-xs font-black uppercase tracking-widest text-blue-200 opacity-60">{item.label}</div>
                                                <div className="text-xl font-bold">{item.value}</div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="mt-16 p-6 bg-white/5 rounded-3xl border border-white/10 backdrop-blur-sm">
                                <div className="flex items-center gap-3 mb-3">
                                    <CheckCircle2 className="text-green-400" size={18} />
                                    <span className="text-sm font-black">Guaranteed Privacy</span>
                                </div>
                                <p className="text-xs text-blue-200 font-medium leading-relaxed">
                                    Your medical data is encrypted and secure with us. We follow strict HIPAA-compliant protocols.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Form Side */}
                    <div className="lg:w-[60%] p-12 lg:p-16">
                        {status === 'success' ? (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="h-full flex flex-col items-center justify-center text-center py-20"
                            >
                                <div className="w-24 h-24 bg-green-50 text-green-500 rounded-[2rem] flex items-center justify-center mb-10 shadow-xl shadow-green-100">
                                    <CheckCircle2 size={48} strokeWidth={2.5} />
                                </div>
                                <h4 className="text-4xl font-black text-slate-900 mb-4">Request Received!</h4>
                                <p className="text-lg text-slate-500 font-medium max-w-sm">Our medical coordinator will call you within 30 minutes to confirm.</p>
                                <button onClick={() => setStatus('idle')} className="mt-12 text-primary font-black uppercase tracking-widest text-sm hover:underline">Book Another</button>
                            </motion.div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-8">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <div className="space-y-3">
                                        <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Full Name</label>
                                        <div className="relative group">
                                            <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors" size={18} />
                                            <input
                                                type="text"
                                                required
                                                placeholder="e.g. Rahul Sharma"
                                                className="w-full pl-12 pr-6 py-4 rounded-2xl bg-slate-50 border border-transparent focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/5 outline-none transition-all font-bold text-slate-900"
                                            />
                                        </div>
                                    </div>
                                    <div className="space-y-3">
                                        <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Phone Number</label>
                                        <div className="relative group">
                                            <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors" size={18} />
                                            <input
                                                type="tel"
                                                required
                                                placeholder="+91 000-000-0000"
                                                className="w-full pl-12 pr-6 py-4 rounded-2xl bg-slate-50 border border-transparent focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/5 outline-none transition-all font-bold text-slate-900"
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <div className="space-y-3">
                                        <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Appointment Date</label>
                                        <div className="relative group">
                                            <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors" size={18} />
                                            <input
                                                type="date"
                                                required
                                                className="w-full pl-12 pr-6 py-4 rounded-2xl bg-slate-50 border border-transparent focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/5 outline-none transition-all font-bold text-slate-900"
                                            />
                                        </div>
                                    </div>
                                    <div className="space-y-3">
                                        <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Priority Service</label>
                                        <div className="relative group">
                                            <Clock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors" size={18} />
                                            <select className="appearance-none w-full pl-12 pr-6 py-4 rounded-2xl bg-slate-50 border border-transparent focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/5 outline-none transition-all font-bold text-slate-900">
                                                <option>General Medicine</option>
                                                <option>Pediatric Consultation</option>
                                                <option>Cardiology Screen</option>
                                                <option>Home Sample Collection</option>
                                            </select>
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Additional Notes</label>
                                    <div className="relative group">
                                        <MessageSquare className="absolute left-4 top-5 text-slate-400 group-focus-within:text-primary transition-colors" size={18} />
                                        <textarea
                                            rows={4}
                                            placeholder="Briefly describe your medical concern..."
                                            className="w-full pl-12 pr-6 py-4 rounded-2xl bg-slate-50 border border-transparent focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/5 outline-none transition-all font-bold text-slate-900 resize-none"
                                        ></textarea>
                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    disabled={status === 'loading'}
                                    className="w-full btn btn-primary py-5 shadow-2xl shadow-primary/40 text-lg flex items-center justify-center gap-3"
                                >
                                    {status === 'loading' ? (
                                        <div className="w-6 h-6 border-4 border-white/30 border-t-white rounded-full animate-spin" />
                                    ) : (
                                        <>Confirm Appointment <Send size={20} /></>
                                    )}
                                </button>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </section>
    )
}
