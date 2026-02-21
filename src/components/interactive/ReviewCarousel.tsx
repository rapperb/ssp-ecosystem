"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

interface Review {
    id: number;
    author: string;
    rating: number;
    text: string;
    verified: boolean;
    source: string;
}

interface ReviewCarouselProps {
    reviews: Review[];
}

export function ReviewCarousel({ reviews }: ReviewCarouselProps) {
    const [index, setIndex] = useState(0);

    const next = () => setIndex((prev) => (prev + 1) % reviews.length);
    const prev = () => setIndex((prev) => (prev - 1 + reviews.length) % reviews.length);

    return (
        <div className="relative w-full max-w-2xl mx-auto flex items-center justify-center min-h-[250px] bg-[#E0F2F7] rounded-2xl p-6 shadow-sm border border-blue-50">
            <button onClick={prev} className="absolute left-2 text-[#1C3B42] hover:bg-white rounded-full p-2 transition-colors z-10" aria-label="Previous Review">
                <ChevronLeft size={24} />
            </button>

            <div className="overflow-hidden w-full relative flex justify-center items-center px-12">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -50 }}
                        transition={{ duration: 0.3 }}
                        className="flex flex-col items-center text-center space-y-4"
                    >
                        <div className="flex gap-1 text-[#62BB46]">
                            {Array.from({ length: reviews[index].rating }).map((_, i) => (
                                <Star key={i} fill="currentColor" size={20} />
                            ))}
                        </div>
                        <p className="text-xl md:text-2xl text-[#1C3B42] font-medium leading-relaxed italic">
                            "{reviews[index].text}"
                        </p>
                        <div>
                            <p className="font-bold text-[#1C3B42]">{reviews[index].author}</p>
                            {reviews[index].verified && (
                                <p className="text-xs text-[#62BB46] font-semibold mt-1 bg-white inline-block px-2 py-1 rounded-full border border-[#62BB46]/20">
                                    Reseña Verificada — {reviews[index].source}
                                </p>
                            )}
                        </div>
                    </motion.div>
                </AnimatePresence>
            </div>

            <button onClick={next} className="absolute right-2 text-[#1C3B42] hover:bg-white rounded-full p-2 transition-colors z-10" aria-label="Next Review">
                <ChevronRight size={24} />
            </button>
        </div>
    );
}
