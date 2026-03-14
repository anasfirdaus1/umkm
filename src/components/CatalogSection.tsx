"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag } from "lucide-react";

type Category = "Semua" | "Kue Basah" | "Minuman";

const menuItems = [
    {
        id: 1,
        name: "Dadar Gulung Unti Kelapa",
        price: "Rp 3.500",
        category: "Kue Basah",
        img: "/dadar-gulung.jpg",
        popular: true
    },
    {
        id: 2,
        name: "Es Semangka Susu",
        price: "Rp 12.000",
        category: "Minuman",
        img: "/es-semangka-susu.jpg",
        popular: true
    },
    {
        id: 3,
        name: "Kue Lumpur Surga",
        price: "Rp 4.000",
        category: "Kue Basah",
        img: "/kue-lumpur.jpg" // Dessert cup
    },
    {
        id: 4,
        name: "Es Kuwut Bali",
        price: "Rp 10.000",
        category: "Minuman",
        img: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=600&auto=format&fit=crop" // Fresh drink
    },
    {
        id: 5,
        name: "Lemper Ayam Bakar",
        price: "Rp 4.500",
        category: "Kue Basah",
        img: "/lemper-ayam.jpg", // Wrapped food/sticky rice
        popular: true
    },
    {
        id: 6,
        name: "Kopi Susu Aren Gula Asli",
        price: "Rp 15.000",
        category: "Minuman",
        img: "https://images.unsplash.com/photo-1559525839-b184a4d698c7?q=80&w=600&auto=format&fit=crop"
    },
    {
        id: 7,
        name: "Risol Mayo Premium",
        price: "Rp 5.000",
        category: "Kue Basah",
        img: "https://images.unsplash.com/photo-1626844131082-256783844137?q=80&w=600&auto=format&fit=crop", // Fried roll/rissole
        popular: true
    },
    {
        id: 8,
        name: "Es Teh Kampul Segar",
        price: "Rp 8.000",
        category: "Minuman",
        img: "https://images.unsplash.com/photo-1499638673689-79a0b5115d87?q=80&w=600&auto=format&fit=crop" // Iced tea with lemon
    }
];

export default function CatalogSection() {
    const [activeTab, setActiveTab] = useState<Category>("Semua");

    const filteredItems = menuItems.filter(
        (item) => activeTab === "Semua" || item.category === activeTab
    );

    return (
        <section id="katalog" className="py-20 md:py-28 bg-brand-cream relative">
            <div className="container mx-auto px-4 md:px-8">

                {/* Header */}
                <div className="text-center max-w-2xl mx-auto mb-12">
                    <h2 className="text-3xl md:text-5xl font-serif font-bold text-brand-dark mb-4">
                        Katalog Menu Spesial
                    </h2>
                    <p className="text-brand-dark/70 text-lg">
                        Temukan favoritmu dan rasakan sensasi bahan alami tanpa pemanis buatan dalam setiap sajian.
                    </p>
                </div>

                {/* Tabs */}
                <div className="flex justify-center gap-2 md:gap-4 mb-16 overflow-x-auto pb-4 no-scrollbar">
                    {["Semua", "Kue Basah", "Minuman"].map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab as Category)}
                            className={`px-6 py-2.5 rounded-full font-semibold whitespace-nowrap transition-all duration-300 ${activeTab === tab
                                ? "bg-brand-dark text-white shadow-md scale-105"
                                : "bg-white text-brand-dark/60 hover:bg-brand-sage/10 hover:text-brand-dark"
                                }`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>

                {/* Product Area (Horizontal Scroll for Mobile, Grid for Desktop) */}
                <div
                    className="flex md:grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 overflow-x-auto pb-12 pt-4 px-4 -mx-4 md:px-0 md:mx-0 snap-x snap-mandatory hide-scrollbar"
                    style={{ perspective: "1000px" }}
                >
                    <AnimatePresence mode="popLayout">
                        {filteredItems.map((item) => (
                            <motion.div
                                key={item.id}
                                layout
                                initial={{ opacity: 0.5, scale: 0.85 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ amount: 0.5, margin: "0px 10px" }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                whileHover={{ scale: 1.05, rotateX: 5, rotateY: -5, z: 20 }}
                                transition={{ duration: 0.4, ease: "easeOut" }}
                                style={{ transformStyle: "preserve-3d" }}
                                className="min-w-[85vw] sm:min-w-[400px] md:min-w-0 bg-white rounded-4xl p-4 pb-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgba(0,0,0,0.12)] transition-all group relative snap-center"
                            >
                                <div style={{ transform: "translateZ(30px)" }}>
                                    {/* Image */}
                                    <div className="relative w-full aspect-4/3 rounded-2xl overflow-hidden mb-6 bg-brand-sage/10">
                                        {item.popular && (
                                            <div className="absolute top-3 left-3 z-10 bg-brand-terracotta text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                                                Best Seller 🔥
                                            </div>
                                        )}
                                        <img
                                            src={item.img}
                                            alt={item.name}
                                            loading="lazy"
                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                        />
                                    </div>

                                    {/* Content */}
                                    <div className="px-2">
                                        <p className="text-sm text-brand-sage font-semibold mb-1">
                                            {item.category}
                                        </p>
                                        <h3 className="text-xl font-bold font-serif text-brand-dark mb-2">
                                            {item.name}
                                        </h3>

                                        <div className="flex items-end justify-between mt-4">
                                            <p className="text-lg font-bold text-brand-terracotta">
                                                {item.price}
                                            </p>
                                            <a
                                                href={`https://wa.me/6281234567890?text=Halo%20Kedai%20Kalief,%20saya%20mau%20pesan%20${encodeURIComponent(item.name)}...`}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="bg-brand-yellow/20 text-brand-dark hover:bg-brand-yellow p-2.5 rounded-full transition-colors flex items-center justify-center"
                                                title="Pesan via WA"
                                            >
                                                <ShoppingBag size={20} />
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>

            </div>
        </section>
    );
}
