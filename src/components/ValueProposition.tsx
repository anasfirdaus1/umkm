"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Canvas } from "@react-three/fiber";
import { Float, OrbitControls, Text } from "@react-three/drei";
import { DibuatPagiIcon, BahanPremiumIcon, RasaKonsistenIcon, CustomAcaraIcon } from "./ThreeDIcons";

const values = [
    {
        icon: <DibuatPagiIcon />,
        title: "Dibuat Pagi Hari",
        desc: "Produksi 100% fresh setiap subuh untuk pagi harimu yang sempurna."
    },
    {
        icon: <BahanPremiumIcon />,
        title: "Bahan Premium",
        desc: "Hanya menggunakan bahan baku pilihan terbaik dan gula asli Nusantara."
    },
    {
        icon: <RasaKonsistenIcon />,
        title: "Rasa Konsisten",
        desc: "Resep warisan keluarga dengan takaran pasti, tak berubah rasa."
    },
    {
        icon: <CustomAcaraIcon />,
        title: "Bisa Custom Acara",
        desc: "Dari pengajian hingga pernikahan, sesuaikan isian hampersmu."
    }
];

export default function ValueProposition() {
    return (
        <section id="tentang" className="py-20 md:py-28 bg-brand-cream/80 relative overflow-hidden">
            {/* 3D Realtime Background Elements */}
            <div className="absolute inset-0 z-0 pointer-events-none opacity-40">
                <Canvas camera={{ position: [0, 0, 10], fov: 50 }}>
                    <ambientLight intensity={1.5} />
                    <directionalLight position={[10, 10, 5]} intensity={2} color="#E07A5F" />
                    <directionalLight position={[-10, -10, -5]} intensity={1} color="#81B29A" />

                    <Float speed={2} rotationIntensity={2} floatIntensity={3} position={[-5, 2, -4]}>
                        <Text fontSize={2.5}>🍰</Text>
                    </Float>

                    <Float speed={1.5} rotationIntensity={3} floatIntensity={2} position={[5, -1, -2]}>
                        <Text fontSize={3}>🥐</Text>
                    </Float>

                    <Float speed={3} rotationIntensity={1.5} floatIntensity={2} position={[0, -4, -6]}>
                        <Text fontSize={2}>☕</Text>
                    </Float>

                    <Float speed={2.5} rotationIntensity={2} floatIntensity={3} position={[-2, -3, -3]}>
                        <Text fontSize={2.2}>🥨</Text>
                    </Float>

                    <Float speed={1.8} rotationIntensity={1.5} floatIntensity={1.5} position={[4, 3, -5]}>
                        <Text fontSize={1.8}>🌿</Text>
                    </Float>

                    {/* Biarkan berputar secara mandiri di belakang layar */}
                    <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
                </Canvas>
            </div>

            {/* Decorative Blur Elements & SVG */}
            <div className="absolute top-10 left-10 w-32 h-32 bg-brand-yellow/20 rounded-full blur-[40px] -z-10"></div>
            <div className="absolute bottom-10 right-10 w-40 h-40 bg-brand-sage/20 rounded-full blur-[50px] -z-10"></div>
            <svg className="absolute top-20 right-[10%] text-brand-terracotta/10 w-24 h-24 rotate-12 -z-10 animate-bounce" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-2-5.5l7-7-1.41-1.41L10 11.67l-3.59-3.59L5 9.5l5 5z" />
            </svg>
            <svg className="absolute bottom-20 left-[10%] text-brand-sage/10 w-32 h-32 -rotate-12 -z-10" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>

            <div className="container mx-auto px-4 md:px-8 relative z-10">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-5xl font-serif font-bold text-brand-dark mb-4">
                        Kenapa Harus Kedai Kalief?
                    </h2>
                    <p className="text-brand-dark/70 text-lg">
                        Bukan sekadar kedai biasa, kami membawa kehangatan rumah ke dalam setiap kemasan untuk menemani momen spesialmu.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {values.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="bg-white/80 backdrop-blur-sm border border-brand-sage/10 p-8 rounded-4xl hover:bg-white hover:border-brand-sage/30 hover:shadow-xl hover:shadow-brand-sage/5 transition-all duration-300 text-center md:text-left group relative"
                        >
                            <div className="w-16 h-16 rounded-2xl bg-white shadow-sm flex items-center justify-center mb-6 mx-auto md:mx-0 group-hover:scale-110 group-hover:-rotate-3 transition-transform relative cursor-grab active:cursor-grabbing">
                                {item.icon}
                            </div>
                            <h3 className="text-xl font-bold font-serif text-brand-dark mb-3 relative z-10">
                                {item.title}
                            </h3>
                            <p className="text-brand-dark/70 leading-relaxed">
                                {item.desc}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
