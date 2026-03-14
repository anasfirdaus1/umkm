"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navLinks = [
        { name: "Beranda", href: "#home" },
        { name: "Katalog Menu", href: "#katalog" },
        { name: "Tentang Kami", href: "#tentang" },
        { name: "Testimoni", href: "#testimoni" },
    ];

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
                ? "bg-brand-cream/80 backdrop-blur-md shadow-sm py-3"
                : "bg-transparent py-5"
                }`}
        >
            <div className="container mx-auto px-4 md:px-8 flex justify-between items-center">
                {/* Brand */}
                <a
                    href="#"
                    className={`text-2xl font-bold font-serif tracking-wide transition-colors ${isScrolled ? "text-brand-terracotta" : "text-white drop-shadow-md"
                        }`}
                >
                    Kedai Kalief
                </a>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center space-x-8">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className={`font-medium transition-colors ${isScrolled ? "text-brand-dark/80 hover:text-brand-terracotta" : "text-white/90 hover:text-white drop-shadow-md"
                                }`}
                        >
                            {link.name}
                        </a>
                    ))}
                    <a
                        href="https://wa.me/6281234567890?text=Halo%20Kedai%20Kalief,%20saya%20mau%20pesan..."
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn bg-brand-yellow hover:bg-brand-terracotta hover:text-white border-none text-brand-dark font-semibold px-6 rounded-full shadow-sm"
                    >
                        Pesan Sekarang
                    </a>
                </div>

                {/* Mobile Menu Toggle */}
                <button
                    className={`md:hidden focus:outline-none transition-colors ${isScrolled ? "text-brand-dark" : "text-white drop-shadow-md"}`}
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            {/* Mobile Nav */}
            {isMobileMenuOpen && (
                <div className="md:hidden absolute top-full left-0 right-0 bg-brand-cream border-t border-brand-sage/20 shadow-lg py-4 px-4 flex flex-col space-y-4">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="block text-brand-dark hover:text-brand-terracotta font-medium"
                            onClick={() => setIsMobileMenuOpen(false)}
                        >
                            {link.name}
                        </a>
                    ))}
                    <a
                        href="https://wa.me/6281234567890?text=Halo%20Kedai%20Kalief,%20saya%20mau%20pesan..."
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn bg-brand-yellow border-none text-brand-dark font-semibold w-full rounded-full"
                    >
                        Pesan Sekarang
                    </a>
                </div>
            )}
        </nav>
    );
}
