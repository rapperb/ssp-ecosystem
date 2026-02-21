"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

interface FAQItem {
    id: string;
    question: string;
    answer: React.ReactNode;
}

const faqs: FAQItem[] = [
    {
        id: "diff",
        question: "¿Cuál es la diferencia entre Seguro de Viaje y Asistencia al Viajero?",
        answer: (
            <div className="space-y-4">
                <p><strong>Seguro de Viaje:</strong> Opera mediante <em>reembolso</em>. Si tienes un problema, pagas primero con tu propio dinero y luego reclamas a la aseguradora para que te devuelvan el dinero tras presentar comprobantes y cumplir con largos plazos burocráticos.</p>
                <p><strong>Asistencia al Viajero (como Pax o TAS):</strong> Ofrece servicio de <em>pago directo</em> y gestión proactiva. Coordinamos la atención médica o jurídica de antemano y pagamos directamente a los prestadores, protegiendo tu bolsillo en el momento de mayor vulnerabilidad.</p>
            </div>
        )
    },
    {
        id: "coverage",
        question: "¿Qué pasa si tengo una emergencia en Estados Unidos donde la salud es muy cara?",
        answer: (
            <p>Dependiendo de tu plan (especialmente con los <strong>Tiers de TAS</strong> como el Plan Ideal o Gold), cuentas con coberturas de hasta 100,000 USD que absorben estos altos costos hospitalarios directamente. No debes desembolsar la diferencia.</p>
        )
    }
];

export function FAQAccordion() {
    const [openId, setOpenId] = useState<string | null>(null);

    const toggle = (id: string) => {
        setOpenId(openId === id ? null : id);
    };

    return (
        <div className="w-full max-w-4xl mx-auto space-y-4">
            {faqs.map((faq) => (
                <div key={faq.id} className="border border-gray-200 rounded-xl overflow-hidden bg-white shadow-sm">
                    <button
                        onClick={() => toggle(faq.id)}
                        className="w-full text-left px-6 py-4 bg-[#E0F2F7] hover:bg-blue-100 flex justify-between items-center transition-colors"
                        aria-expanded={openId === faq.id}
                    >
                        <span className="font-bold text-[#1C3B42] text-lg">{faq.question}</span>
                        <motion.div
                            animate={{ rotate: openId === faq.id ? 180 : 0 }}
                            transition={{ duration: 0.2 }}
                        >
                            <ChevronDown className="text-[#1C3B42]" />
                        </motion.div>
                    </button>

                    <AnimatePresence>
                        {openId === faq.id && (
                            <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.3 }}
                            >
                                <div className="p-6 text-gray-700 leading-relaxed border-t border-gray-100">
                                    {faq.answer}
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            ))}
        </div>
    );
}
