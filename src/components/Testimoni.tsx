"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
    {
        name: "Ratna Sari",
        role: "Pelanggan Setia",
        text: "Pesan Dadar Gulung Buatan Kedai Kalief untuk arisan, semua ibu-ibu pada nanya beli di mana! Isiannya melimpah dan kulitnya wangi pandan banget.",
        rating: 5,
    },
    {
        name: "Ahmad Fauzi",
        role: "Pecinta Kuliner",
        text: "Es Semangka Susunya seger banget buat siang-siang. Sengaja nyetok di kulkas buat weekend. Manisnya pas, gak bikin eneg.",
        rating: 5,
    },
    {
        name: "Bunda Ayu",
        role: "Ibu Rumah Tangga",
        text: "Lemper ayamnya bener-bener definisi 'Taste of Home'. Ayamnya full dan ketannya pulen. Anak-anak saya suka banget buat bekal sekolah.",
        rating: 5,
    }
];

export default function Testimoni() {
    return (
        <section id="testimoni" className="py-20 md:py-28 relative text-white overflow-hidden">
            {/* Background Image with Parallax effect */}
            <div
                className="absolute inset-0 z-0 bg-cover bg-center bg-fixed"
                style={{ backgroundImage: "url('https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=1920&auto=format&fit=crop')" }}
            >
                <div className="absolute inset-0 bg-brand-dark/85 mix-blend-multiply"></div>
                <div className="absolute inset-0 bg-brand-sage/10 mix-blend-overlay"></div>
            </div>

            <div className="container relative z-10 mx-auto px-4 md:px-8">

                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-5xl font-serif font-bold text-white mb-4 drop-shadow-md">
                        Kata Mereka Tentang Kami
                    </h2>
                    <p className="text-white/80 text-lg drop-shadow-sm">
                        Terima kasih telah mempercayakan momen manismu kepada Kedai Kalief.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {testimonials.map((review, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.5, delay: idx * 0.15 }}
                            className="bg-white/10 backdrop-blur-md p-8 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] border border-white/20 hover:bg-white/20 transition-all relative"
                        >
                            {/* Quote mark decoration */}
                            <div className="absolute top-6 right-8 text-white/10 text-6xl font-serif leading-none">
                                "
                            </div>

                            <div className="flex text-brand-yellow mb-4 drop-shadow-md">
                                {[...Array(review.rating)].map((_, i) => (
                                    <Star key={i} size={20} fill="currentColor" strokeWidth={0} />
                                ))}
                            </div>

                            <p className="text-white/90 italic mb-8 relative z-10 leading-relaxed drop-shadow-sm">
                                "{review.text}"
                            </p>

                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-full bg-brand-sage flex items-center justify-center text-white font-bold text-xl border border-white/30">
                                    {review.name.charAt(0)}
                                </div>
                                <div>
                                    <h4 className="font-bold text-white drop-shadow-sm">{review.name}</h4>
                                    <p className="text-sm text-brand-yellow font-medium">{review.role}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
