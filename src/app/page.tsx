import { QuoteForm } from "@/components/interactive/QuoteForm";
import { FAQAccordion } from "@/components/interactive/FAQAccordion";
import { ShieldCheck, Stethoscope, BriefcaseMedical } from "lucide-react";
import Image from "next/image";

export default function HomePage() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="w-full bg-[#1C3B42] text-white pt-20 pb-32 px-6 relative overflow-hidden flex flex-col items-center text-center">
        <div className="absolute inset-0 bg-gradient-to-b from-[#000080]/30 to-transparent pointer-events-none"></div>
        <div className="max-w-4xl relative z-10 space-y-6">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-[#E0F2F7]">
            Cotiza, Compara y Viaja Seguro.
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Encuentra la protección exacta para tu tipo de viaje. Ya sea asistencia integral o seguros corporativos de alto desempeño.
          </p>
        </div>

        {/* Search Engine (Motor de Búsqueda) */}
        <div className="w-full max-w-4xl mt-12 relative z-20 translate-y-24">
          <QuoteForm redirectPath="/pax-assistance" />
        </div>
      </section>

      {/* Spacer to compensate for the translated form */}
      <div className="h-32 bg-transparent"></div>

      {/* Education & Comparison Section */}
      <section className="w-full py-20 px-6 bg-[#f5f7fa]">
        <div className="max-w-5xl mx-auto text-center space-y-12">
          <h2 className="text-3xl font-bold text-[#1C3B42]">Conoce nuestras soluciones especializadas</h2>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Comparativa: Pax */}
            <div className="bg-white rounded-2xl p-8 shadow-sm border-t-4 border-[#62BB46] flex flex-col items-center text-center space-y-4">
              <div className="w-16 h-16 bg-[#E0F2F7] rounded-full flex items-center justify-center text-[#1C3B42] mb-4">
                <Stethoscope size={32} />
              </div>
              <h3 className="text-2xl font-bold text-[#1C3B42]">Para Nómadas y Soporte Psicológico</h3>
              <p className="text-gray-600">
                La única asistencia con Centro de Salud Emocional y una app para compensación directa en caso de inconvenientes. Ideal para el viajero moderno.
              </p>
              <a href="/pax-assistance" className="mt-4 text-[#62BB46] font-bold hover:underline">Explorar Pax Assistance &rarr;</a>
            </div>

            {/* Comparativa: TAS */}
            <div className="bg-white rounded-2xl p-8 shadow-sm border-t-4 border-[#000080] flex flex-col items-center text-center space-y-4">
              <div className="w-16 h-16 bg-[#1C3B42]/10 rounded-full flex items-center justify-center text-[#000080] mb-4">
                <BriefcaseMedical size={32} />
              </div>
              <h3 className="text-2xl font-bold text-[#1C3B42]">Para Protección Corporativa B2B</h3>
              <p className="text-gray-600">
                Altos topes en Norteamérica. Expertos en adelanto de fianzas, defensa jurídica y protección para viajes de alta capacidad o ejecutivos.
              </p>
              <a href="/tas-corporate" className="mt-4 text-[#000080] font-bold hover:underline">Explorar TAS Corporate &rarr;</a>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="w-full py-20 px-6 bg-white border-t border-gray-100">
        <div className="max-w-4xl mx-auto space-y-12">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-[#1C3B42] flex items-center justify-center gap-3">
              <ShieldCheck className="text-[#62BB46]" size={36} />
              Educación del Viajero
            </h2>
            <p className="text-gray-600 mt-4">Todo lo que necesitas saber antes de empacar.</p>
          </div>

          <FAQAccordion />
        </div>
      </section>
    </div>
  );
}
