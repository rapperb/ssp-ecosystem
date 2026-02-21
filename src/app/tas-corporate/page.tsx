import { QuoteForm } from "@/components/interactive/QuoteForm";
import { CTAButton } from "@/components/interactive/CTAButton";
import { Shield, Building2, Gavel, Handshake, ShieldAlert, Check } from "lucide-react";
import inventory from "@/data/inventory.json";

export default function TASCorporatePage() {
    const { tiers, highlights } = inventory.tas_corporate;

    return (
        <div className="w-full">
            {/* Hero Section */}
            <section className="w-full bg-[#000080] text-white pt-24 pb-36 px-6 relative flex flex-col items-center">
                <div className="absolute inset-0 bg-[#1C3B42]/50 mix-blend-multiply pointer-events-none"></div>
                <div className="max-w-4xl text-center space-y-6 relative z-10">
                    <div className="inline-flex items-center gap-2 bg-white/10 text-[#E0F2F7] border border-white/20 px-4 py-1.5 rounded-full text-sm font-bold tracking-wider mb-4">
                        <Building2 size={18} />
                        <span>25 años de experiencia multilatina</span>
                    </div>
                    <h1 className="text-3xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-balance">
                        Protección Global de Alto Nivel. <br className="hidden md:block" />
                        <span className="text-[#62BB46]">Asistencia Jurídica y Médica Corporativa.</span>
                    </h1>
                    <p className="text-xl text-gray-300">
                        Diseñada para familias empresarias y la alta capacidad B2B que exigen topes preferenciales y estabilidad financiera.
                    </p>
                </div>

                {/* Quote Engine */}
                <div className="w-full max-w-4xl mt-12 relative z-20 translate-y-24">
                    <QuoteForm redirectPath="/tas-corporate" defaultDestination="Estados Unidos y Canadá" className="shadow-2xl shadow-black/20" />
                </div>
            </section>

            <div className="h-32 bg-[#f5f7fa]"></div>

            {/* Módulo Legal */}
            <section className="w-full py-20 px-6 bg-white border-y border-gray-100">
                <div className="max-w-5xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-[#1C3B42]">Seguridad Jurídica Internacional</h2>
                        <p className="text-gray-600 mt-4 max-w-2xl mx-auto">Nuestro respaldo institucional supera las asistencias tradicionales enfrentando contingencias legales y civiles en el exterior.</p>
                    </div>
                    <div className="grid md:grid-cols-3 gap-8">
                        <div className="flex flex-col items-center text-center space-y-4">
                            <div className="w-16 h-16 bg-[#1C3B42]/10 rounded-full flex items-center justify-center text-[#1C3B42]">
                                <ShieldAlert size={32} />
                            </div>
                            <h3 className="font-bold text-[#1C3B42] text-xl">Responsabilidad Civil</h3>
                            <p className="text-gray-600 text-sm">Cobertura inmediata ante daños a terceros sin necesidad de desembolsos imprevistos.</p>
                        </div>
                        <div className="flex flex-col items-center text-center space-y-4">
                            <div className="w-16 h-16 bg-[#1C3B42]/10 rounded-full flex items-center justify-center text-[#1C3B42]">
                                <Gavel size={32} />
                            </div>
                            <h3 className="font-bold text-[#1C3B42] text-xl">Defensa Jurídica</h3>
                            <p className="text-gray-600 text-sm">Asesoramiento legal con especialistas locales en el país de destino.</p>
                        </div>
                        <div className="flex flex-col items-center text-center space-y-4">
                            <div className="w-16 h-16 bg-[#1C3B42]/10 rounded-full flex items-center justify-center text-[#1C3B42]">
                                <Handshake size={32} />
                            </div>
                            <h3 className="font-bold text-[#1C3B42] text-xl">Adelanto de Fianzas</h3>
                            <p className="text-gray-600 text-sm">Respaldo financiero en situaciones críticas para la rápida resolución del conflicto.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Pricing Cards */}
            <section className="w-full py-20 px-6 bg-[#f5f7fa]">
                <div className="max-w-6xl mx-auto space-y-16">
                    <div className="text-center">
                        <h2 className="text-3xl font-bold text-[#1C3B42]">Tiers de Cobertura</h2>
                        <p className="text-gray-600 mt-4">Planes diseñados a la medida de los mercados más exigentes.</p>
                    </div>

                    <div className="grid lg:grid-cols-3 gap-8 items-center">
                        {tiers.map((tier) => (
                            <div
                                key={tier.id}
                                className={`bg-white rounded-2xl shadow-md p-8 flex flex-col h-full border-t-8 ${tier.recommended
                                    ? "border-[#62BB46] ring-4 ring-[#62BB46]/20 relative transform lg:-translate-y-4 scale-105 z-10"
                                    : "border-[#1C3B42]"
                                    }`}
                            >
                                {tier.recommended && (
                                    <div className="absolute top-0 right-1/2 translate-x-1/2 -translate-y-1/2 bg-[#62BB46] text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                                        Recomendado
                                    </div>
                                )}

                                <div className="mb-6 space-y-2">
                                    <h3 className="text-2xl font-bold text-[#1C3B42] capitalize">{tier.name}</h3>
                                    <div className="flex items-baseline gap-2">
                                        <span className="text-4xl font-extrabold text-[#1C3B42]">{tier.coverage}</span>
                                    </div>
                                    <p className="text-sm text-gray-500 font-medium tracking-wide">COBERTURA GLOBAL MAX</p>
                                </div>

                                <div className="h-px w-full bg-gray-200 mb-6"></div>

                                <ul className="space-y-4 mb-8 flex-1">
                                    {tier.features.map((feature, idx) => (
                                        <li key={idx} className="flex items-start gap-3">
                                            <Check className="text-[#62BB46] mt-0.5 shrink-0" size={18} />
                                            <span className="text-gray-700 font-medium">{feature}</span>
                                        </li>
                                    ))}
                                </ul>

                                <CTAButton className={tier.recommended ? "w-full" : "w-full bg-[#1C3B42] hover:bg-[#000080]"}>
                                    Seleccionar {tier.name}
                                </CTAButton>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
