import { QuoteForm } from "@/components/interactive/QuoteForm";
import { ReviewCarousel } from "@/components/interactive/ReviewCarousel";
import { HeartPulse, CheckCircle2, Smartphone, Zap, Wallet } from "lucide-react";
import inventory from "@/data/inventory.json";

export default function PaxAssistancePage() {
    const { reviews, benefits, upgrades } = inventory.pax_assistance;

    return (
        <div className="w-full">
            {/* Hero Section */}
            <section className="w-full bg-[#1C3B42] text-white pt-20 pb-32 px-6 relative flex flex-col items-center">
                {/* LCP Optimization - Priority on Background Color and Text */}
                <div className="max-w-4xl text-center space-y-6 relative z-10">
                    <div className="inline-flex items-center gap-2 bg-[#62BB46]/20 text-[#62BB46] border border-[#62BB46] px-4 py-1.5 rounded-full text-sm font-bold uppercase tracking-wider mb-4">
                        <HeartPulse size={18} />
                        <span>Únicos con Centro de Salud Emocional</span>
                    </div>
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight">
                        Disfruta en Paz, Viaja Seguro con <span className="text-[#E0F2F7]">Pax Assistance</span>.
                    </h1>
                    <p className="text-xl text-gray-300">
                        Orientada a proteger la salud mental de los viajeros. Sin letras chicas y en el bolsillo digital de tu smartphone.
                    </p>
                </div>

                {/* Quote Engine */}
                <div className="w-full max-w-4xl mt-12 relative z-20 translate-y-24">
                    <QuoteForm redirectPath="/pax-assistance" defaultDestination="Mundo" className="shadow-xl shadow-black/10" />
                </div>
            </section>

            <div className="h-32 bg-[#f5f7fa]"></div>

            {/* Pax Cash Module */}
            <section className="w-full py-20 px-6 bg-[#f5f7fa]">
                <div className="max-w-5xl mx-auto space-y-16">
                    <div className="text-center">
                        <h2 className="text-3xl font-bold text-[#1C3B42]">Innovación: App Pax Cash</h2>
                        <p className="text-gray-600 mt-4 max-w-xl mx-auto">Reembolsos obsoletos vs. Compensación instantánea. Así de simple es resolver un contratiempo con tu wallet digital.</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        <div className="bg-white p-8 rounded-2xl shadow-sm text-center flex flex-col items-center space-y-4 border border-gray-100 relative group">
                            <div className="absolute -top-4 -left-4 w-8 h-8 bg-[#E0F2F7] text-[#1C3B42] font-bold rounded-full flex items-center justify-center">1</div>
                            <div className="w-16 h-16 bg-[#1C3B42]/5 rounded-full flex items-center justify-center text-[#1C3B42]">
                                <Smartphone size={32} />
                            </div>
                            <h3 className="text-xl font-bold text-[#1C3B42]">Reportas en la App</h3>
                            <p className="text-gray-600 text-sm">Desde la pérdida de un equipaje o demoras en el vuelo.</p>
                        </div>

                        <div className="bg-white p-8 rounded-2xl shadow-sm text-center flex flex-col items-center space-y-4 border border-gray-100 relative group">
                            <div className="absolute -top-4 -left-4 w-8 h-8 bg-[#E0F2F7] text-[#1C3B42] font-bold rounded-full flex items-center justify-center">2</div>
                            <div className="w-16 h-16 bg-[#62BB46]/10 rounded-full flex items-center justify-center text-[#62BB46]">
                                <Zap size={32} />
                            </div>
                            <h3 className="text-xl font-bold text-[#1C3B42]">Aprobación Express</h3>
                            <p className="text-gray-600 text-sm">Nuestro equipo valida sin burocracia ni letra chica.</p>
                        </div>

                        <div className="bg-white p-8 rounded-2xl shadow-sm text-center flex flex-col items-center space-y-4 border border-[#62BB46]/30 relative group">
                            <div className="absolute -top-4 -left-4 w-8 h-8 bg-[#62BB46] text-white font-bold rounded-full flex items-center justify-center">3</div>
                            <div className="w-16 h-16 bg-[#62BB46] text-white rounded-full flex items-center justify-center shadow-lg shadow-[#62BB46]/40">
                                <Wallet size={32} />
                            </div>
                            <h3 className="text-xl font-bold text-[#1C3B42]">Dinero en tu Wallet</h3>
                            <p className="text-gray-600 text-sm">Recibes la compensación directamente a tu smartphone en minutos.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Beneficios Highlights */}
            <section className="w-full py-12 px-6 bg-white border-y border-gray-100">
                <div className="max-w-4xl mx-auto flex flex-wrap justify-center gap-4">
                    {benefits.map((benefit, idx) => (
                        <div key={idx} className="flex items-center gap-2 bg-[#E0F2F7] text-[#1C3B42] px-4 py-2 rounded-full text-sm font-semibold">
                            <CheckCircle2 size={16} className="text-[#62BB46]" />
                            {benefit}
                        </div>
                    ))}
                </div>
            </section>

            {/* Social Proof */}
            <section className="w-full py-20 px-6 bg-white">
                <div className="max-w-4xl mx-auto space-y-12">
                    <div className="text-center">
                        <h2 className="text-3xl font-bold text-[#1C3B42]">Lo que dicen nuestros viajeros</h2>
                        <p className="text-gray-600 mt-4">Transparencia absoluta con reseñas reales de Trustpilot.</p>
                    </div>
                    <ReviewCarousel reviews={reviews} />
                </div>
            </section>
        </div>
    );
}
