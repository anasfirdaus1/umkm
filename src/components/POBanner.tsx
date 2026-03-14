import { Clock, Info } from "lucide-react";

export default function POBanner() {
    return (
        <div className="bg-brand-sage/10 border-y border-brand-sage/30 py-3 mx-4 md:mx-auto md:max-w-4xl rounded-2xl md:rounded-full mt-4 mb-16 shadow-sm overflow-hidden relative">
            <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-center gap-3 text-center md:text-left">
                <div className="flex items-center gap-2 text-brand-sage font-bold">
                    <Clock size={20} className="animate-pulse" />
                    <span>Sistem Pre-Order (PO)</span>
                </div>
                <div className="hidden md:block w-1.5 h-1.5 rounded-full bg-brand-sage/50"></div>
                <p className="text-brand-dark/80 font-medium text-sm md:text-base">
                    Open PO <span className="text-brand-terracotta font-semibold">Senin - Kamis</span>, Pengiriman <span className="text-brand-terracotta font-semibold">Jumat & Sabtu</span> ✨
                </p>
                <div className="hidden md:block w-1.5 h-1.5 rounded-full bg-brand-sage/50"></div>
                <div className="flex items-center gap-1.5 text-brand-dark/70 text-sm tooltip" data-tip="Silakan pesan sebelum hari Kamis jam 15:00">
                    <Info size={16} />
                    <span className="cursor-help border-b border-dashed border-brand-dark/30">Info Lanjut</span>
                </div>
            </div>
        </div>
    );
}
