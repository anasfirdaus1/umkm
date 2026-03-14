"use client";

import { motion } from "framer-motion";
import { ArrowRight, Star } from "lucide-react";

export default function HeroSection() {
    return (
        <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
            {/* Background Image with Parallax effect */}
            <div
                className="absolute inset-0 z-0 bg-cover bg-center bg-fixed scale-105"
                style={{ backgroundImage: "url('https://images.unsplash.com/photo-1559523161-0bfc0d6c3827?q=80&w=1920&auto=format&fit=crop')" }}
            >
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-linear-to-r from-brand-dark/95 via-brand-dark/70 to-brand-dark/40 mix-blend-multiply"></div>
                <div className="absolute inset-0 bg-brand-terracotta/20 mix-blend-overlay"></div>
            </div>

            {/* Floating Animated Elements */}
            <motion.div
                className="absolute top-[20%] right-[15%] w-16 h-16 md:w-24 md:h-24 bg-brand-yellow/30 rounded-full blur-xl z-0"
                animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0.7, 0.3] }}
                transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
            />
            <motion.div
                className="absolute bottom-[30%] left-[10%] w-20 h-20 md:w-32 md:h-32 bg-brand-sage/30 rounded-full blur-2xl z-0"
                animate={{ y: [0, -30, 0], scale: [1, 1.2, 1], opacity: [0.2, 0.6, 0.2] }}
                transition={{ repeat: Infinity, duration: 7, ease: "easeInOut", delay: 1 }}
            />
            <motion.div
                className="absolute top-[40%] right-[30%] text-brand-yellow/40 z-0"
                animate={{ rotate: [0, 180, 360], y: [0, -20, 0] }}
                transition={{ repeat: Infinity, duration: 10, ease: "linear" }}
            >
                <Star size={40} fill="currentColor" />
            </motion.div>

            <div className="container relative z-10 mx-auto px-4 md:px-8 flex flex-col items-center md:items-start pt-20">
                {/* Text Area */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="max-w-3xl text-center md:text-left"
                >
                    <div className="inline-block px-5 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white font-medium text-sm mb-6 shadow-xl">
                        🎉 Dibuat Fresh Setiap Subuh
                    </div>

                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-white leading-[1.1] mb-6 drop-shadow-xl">
                        Kehangatan <span className="text-brand-yellow">Kue Basah</span> &amp; <br className="hidden md:block" />
                        Kesegaran Alami.
                    </h1>

                    <p className="text-lg md:text-xl text-white/90 mb-10 max-w-2xl leading-relaxed font-light drop-shadow-md">
                        Menghadirkan perpaduan rasa autentik rumahan dalam setiap gigitan dan tegukan.
                        Resep warisan keluarga tanpa pengawet, dibuat sepenuh hati untuk momen spesialmu.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center gap-5 justify-center md:justify-start">
                        <a
                            href="#katalog"
                            className="btn btn-lg bg-brand-yellow hover:bg-brand-terracotta hover:text-white border-none text-brand-dark font-bold rounded-full shadow-[0_0_20px_rgba(242,204,143,0.4)] hover:shadow-[0_0_30px_rgba(224,122,95,0.6)] px-8 transition-all duration-300 transform hover:-translate-y-1"
                        >
                            Lihat Menu Spesial
                        </a>
                        <a
                            href="#tentang"
                            className="btn btn-lg bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 text-white font-semibold rounded-full shadow-lg flex items-center gap-2 px-8 transition-all"
                        >
                            Kenali Dapur Kami <ArrowRight size={18} />
                        </a>
                    </div>

                    {/* Trust indicators */}
                    <div className="mt-12 flex flex-wrap gap-6 items-center justify-center md:justify-start text-sm font-medium text-white/80">
                        <div className="flex items-center gap-2 bg-black/20 px-4 py-2 rounded-full backdrop-blur-sm border border-white/10">
                            <Star className="text-brand-yellow fill-brand-yellow w-4 h-4" />
                            <span>Rating 4.9/5 dari 500+ Pelanggan</span>
                        </div>
                        <div className="flex items-center gap-2 bg-black/20 px-4 py-2 rounded-full backdrop-blur-sm border border-white/10">
                            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
                            <span>Buka untuk PO Hari Ini</span>
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Aesthetic Wave divider at bottom */}
            <div className="absolute bottom-[-2px] left-0 w-full overflow-hidden leading-none z-10">
                <svg className="relative block w-full h-[50px] md:h-[100px]" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
                    <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.06,155.08,124.3,224.27,109.11,258.91,101.53,291.68,81.33,321.39,56.44Z" className="fill-brand-cream"></path>
                </svg>
            </div>
        </section>
    );
}
