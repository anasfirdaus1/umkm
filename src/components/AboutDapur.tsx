"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";

export default function AboutDapur() {
    return (
        <section className="py-20 bg-white relative overflow-hidden">
            {/* Background Decor */}
            <div className="absolute top-1/2 left-0 w-64 h-64 bg-brand-yellow/10 rounded-full blur-[80px] -z-10 -translate-y-1/2"></div>

            <div className="container mx-auto px-4 md:px-8">
                <div className="bg-brand-dark rounded-[3rem] p-8 md:p-16 lg:p-20 relative overflow-hidden">
                    {/* Subtle texture/bg inside card */}
                    <div className="absolute top-0 right-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5 pointer-events-none"></div>

                    <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center relative z-10">
                        {/* Image Side */}
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            className="relative"
                        >
                            <div className="aspect-square md:aspect-4/5 rounded-4xl overflow-hidden border-4 border-brand-cream/20 relative">
                                <img
                                    src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=800&auto=format&fit=crop"
                                    alt="Dapur Bersih Kedai Kalief"
                                    className="w-full h-full object-cover"
                                />
                                {/* Overlay Text */}
                                <div className="absolute bottom-6 left-6 right-6 bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20">
                                    <p className="text-white font-medium text-sm md:text-base">
                                        Higienis, Rapi, & Selalu Fresh.
                                    </p>
                                </div>
                            </div>

                            {/* Badge */}
                            <div className="absolute -top-6 -right-6 md:-right-10 w-28 h-28 bg-brand-yellow rounded-full flex justify-center items-center shadow-lg transform rotate-12">
                                <p className="text-brand-dark font-bold text-center leading-tight text-sm">
                                    100%<br />Homemade
                                </p>
                            </div>
                        </motion.div>

                        {/* Text Side */}
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                        >
                            <Quote className="text-brand-terracotta/40 w-16 h-16 mb-6" />
                            <h2 className="text-3xl md:text-5xl font-serif font-bold text-white mb-6 leading-tight">
                                Transparansi
                                <span className="text-brand-yellow block mt-2">Dapur Kami</span>
                            </h2>
                            <p className="text-brand-cream/80 text-lg leading-relaxed mb-8">
                                Kami percaya rasa yang enak berawal dari dapur yang bersih dan bahan yang jujur.
                                Di Kedai Kalief, setiap pagi kami mencampur bahan premium dengan kasih sayang,
                                memastikan setiap gigitan adalah pengingat akan masakan rumah yang lezat.
                            </p>

                            <div className="grid grid-cols-2 gap-6 pt-4 border-t border-brand-cream/10">
                                <div>
                                    <h4 className="text-3xl font-bold font-serif text-brand-sage mb-1">500+</h4>
                                    <p className="text-brand-cream/60 text-sm">Pesanan Selesai</p>
                                </div>
                                <div>
                                    <h4 className="text-3xl font-bold font-serif text-brand-sage mb-1">24<span className="text-lg">/jam</span></h4>
                                    <p className="text-brand-cream/60 text-sm">Max Freshness</p>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
}
