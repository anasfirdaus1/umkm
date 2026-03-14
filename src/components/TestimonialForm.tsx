"use client";

import { motion } from "framer-motion";
import { Send } from "lucide-react";

export default function TestimonialForm() {
    return (
        <section className="py-20 md:py-28 bg-white relative overflow-hidden">
            <div className="container mx-auto px-4 md:px-8 max-w-5xl">
                <div className="flex flex-col md:flex-row items-center gap-12 bg-brand-cream/40 rounded-4xl p-8 md:p-12 border border-brand-sage/20 shadow-xl relative">

                    {/* Waving Animated Character */}
                    <div className="w-full md:w-1/3 flex flex-col items-center text-center">
                        <motion.div
                            animate={{ y: [0, -15, 0] }}
                            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                            className="text-8xl md:text-9xl mb-4 relative"
                        >
                            🧑‍🍳
                            <motion.span
                                className="absolute top-0 -right-6 text-5xl"
                                animate={{ rotate: [0, 20, -10, 20, 0] }}
                                transition={{ repeat: Infinity, duration: 1.5, repeatDelay: 1 }}
                                style={{ transformOrigin: "bottom left" }}
                            >
                                👋
                            </motion.span>
                        </motion.div>
                        <h3 className="text-2xl font-bold font-serif text-brand-dark mb-2">
                            Punya Cerita Manis?
                        </h3>
                        <p className="text-brand-dark/70 text-sm">
                            Bagikan pengalamanmu menikmati hidangan Kedai Kalief. Kami sangat senang mendengarnya!
                        </p>
                    </div>

                    {/* Form Section */}
                    <div className="w-full md:w-2/3 bg-white p-6 md:p-8 rounded-3xl shadow-md border border-gray-100">
                        <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); alert("Terima kasih! Testimoni Anda telah dikirim dan menunggu moderasi."); }}>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-1">
                                    <label className="text-sm font-semibold text-brand-dark">Nama Lengkap</label>
                                    <input required type="text" placeholder="Cth: Budi Santoso" className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:border-brand-sage focus:ring-1 focus:ring-brand-sage transition-all" />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-sm font-semibold text-brand-dark">Peran/Pekerjaan</label>
                                    <input required type="text" placeholder="Cth: Penikmat Kue" className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:border-brand-sage focus:ring-1 focus:ring-brand-sage transition-all" />
                                </div>
                            </div>

                            <div className="space-y-1">
                                <label className="text-sm font-semibold text-brand-dark">Pesan Testimoni</label>
                                <textarea required rows={4} placeholder="Ceritakan bagaimana rasa kue kami..." className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:border-brand-sage focus:ring-1 focus:ring-brand-sage transition-all resize-none"></textarea>
                            </div>

                            <button type="submit" className="w-full py-4 bg-brand-terracotta hover:bg-brand-dark text-white rounded-xl font-bold transition-colors flex items-center justify-center gap-2 shadow-lg shadow-brand-terracotta/30">
                                Kirim Testimoni <Send size={18} />
                            </button>
                        </form>
                    </div>

                </div>
            </div>
        </section>
    );
}
