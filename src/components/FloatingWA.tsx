import { MessageCircle } from "lucide-react";

export default function FloatingWA() {
    return (
        <a
            href="https://wa.me/6281234567890?text=Halo%20Kedai%20Kalief,%20saya%20mau%20pesan..."
            target="_blank"
            rel="noopener noreferrer"
            className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-lg hover:scale-110 hover:shadow-xl transition-all duration-300 animate-bounce group"
            aria-label="Pesan via WhatsApp"
        >
            <MessageCircle size={32} />

            {/* Tooltip on hover */}
            <span className="absolute right-full mr-4 top-1/2 -translate-y-1/2 bg-brand-dark text-white px-3 py-1.5 rounded-lg text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none shadow-md">
                Pesan Sekarang! 🍰
                {/* Right arrow for tooltip visually attached */}
                <span className="absolute left-full top-1/2 -translate-y-1/2 border-8 border-transparent border-l-brand-dark"></span>
            </span>
        </a>
    );
}
