import { MapPin, Phone, Clock, Instagram } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-brand-dark text-brand-cream py-12 md:py-16">
            <div className="container mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-3 gap-10">

                {/* Brand & Intro */}
                <div>
                    <h3 className="text-2xl font-serif text-brand-terracotta font-bold mb-4">
                        Kedai Kalief
                    </h3>
                    <p className="text-brand-cream/80 leading-relaxed mb-6">
                        Menyajikan kehangatan melalui kue basah permium dan minuman segar
                        yang dibuat setiap hari dengan bahan-bahan pilihan bernutrisi.
                    </p>
                    <div className="flex space-x-4">
                        <a href="#" className="w-10 h-10 rounded-full bg-brand-cream/10 flex items-center justify-center hover:bg-brand-terracotta transition-colors">
                            <Instagram size={20} />
                        </a>
                        {/* Add more social icons if needed */}
                    </div>
                </div>

                {/* Quick Links */}
                <div>
                    <h4 className="text-lg font-bold mb-4">Tautan Cepat</h4>
                    <ul className="space-y-3">
                        <li><a href="#home" className="text-brand-cream/70 hover:text-brand-yellow transition-colors">Beranda</a></li>
                        <li><a href="#katalog" className="text-brand-cream/70 hover:text-brand-yellow transition-colors">Semua Menu</a></li>
                        <li><a href="#tentang" className="text-brand-cream/70 hover:text-brand-yellow transition-colors">Kenapa Kami?</a></li>
                        <li><a href="#testimoni" className="text-brand-cream/70 hover:text-brand-yellow transition-colors">Review Pelanggan</a></li>
                    </ul>
                </div>

                {/* Contact info */}
                <div>
                    <h4 className="text-lg font-bold mb-4">Hubungi Kami</h4>
                    <ul className="space-y-4">
                        <li className="flex items-start">
                            <MapPin className="text-brand-sage mr-3 mt-1 shrink-0" size={20} />
                            <span className="text-brand-cream/80">
                                Jl. Contoh No. 123, Kecamatan Rasa, Kota Kuliner, Indonesia 12345
                            </span>
                        </li>
                        <li className="flex items-center">
                            <Phone className="text-brand-sage mr-3 shrink-0" size={20} />
                            <span className="text-brand-cream/80">+62 812 3456 7890</span>
                        </li>
                        <li className="flex items-center">
                            <Clock className="text-brand-sage mr-3 shrink-0" size={20} />
                            <span className="text-brand-cream/80">Senin - Sabtu: 08.00 - 20.00</span>
                        </li>
                    </ul>
                </div>
            </div>

            <div className="container mx-auto px-4 md:px-8 mt-12 pt-8 border-t border-brand-cream/10 text-center text-brand-cream/50 text-sm">
                <p>&copy; {new Date().getFullYear()} Kedai Kalief. All rights reserved.</p>
            </div>
        </footer>
    );
}
