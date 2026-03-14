"use client";

import { MapPin } from "lucide-react";

export default function MapSection() {
    return (
        <section className="py-12 md:py-20 bg-brand-cream/30 border-t border-brand-sage/10 relative">
            <div className="container mx-auto px-4 md:px-8">
                <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">

                    <div className="w-full md:w-1/3">
                        <h2 className="text-3xl font-serif font-bold text-brand-dark mb-4 flex items-center gap-2">
                            <MapPin className="text-brand-terracotta" size={32} />
                            Kunjungi Dapur Kami
                        </h2>
                        <p className="text-brand-dark/80 mb-6 leading-relaxed">
                            Kedai Kalief berlokasi di pusat Jakarta, menyajikan berbagai aneka kue basah tradisional dan minuman segar yang bisa langsung Anda ambil atau pesan antar.
                        </p>

                        <div className="space-y-4 text-sm text-brand-dark/90 font-medium">
                            <div className="flex gap-3">
                                📍 <span>Jl. Pahlawan Komarudin Raya, Kec. Cakung, Kota Jakarta Timur, Daerah Khusus Ibukota Jakarta</span>
                            </div>
                            <div className="flex gap-3">
                                🕒 <span>Buka Setiap Hari: 06:00 - 17:00 WIB</span>
                            </div>
                            <div className="flex gap-3">
                                🛵 <span>Tersedia GrabFood / GoFood / ShopeeFood</span>
                            </div>
                        </div>
                    </div>

                    <div className="w-full md:w-2/3 h-[400px] bg-gray-200 rounded-3xl overflow-hidden shadow-xl border-4 border-white relative z-10">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15866.505671569766!2d106.92482594697368!3d-6.180738670830704!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e698b3f27de1ed5%3A0xe53cbd7c223a411!2sKec.%20Cakung%2C%20Kota%20Jakarta%20Timur%2C%20Daerah%20Khusus%20Ibukota%20Jakarta!5e0!3m2!1sid!2sid!4v1700000000000!5m2!1sid!2sid"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen={true}
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            title="Lokasi Kedai Kalief"
                        ></iframe>
                    </div>

                </div>
            </div>
        </section>
    );
}
