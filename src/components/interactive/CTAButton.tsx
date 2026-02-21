"use client";

import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils"; // Fallback utility, I will create it. Or just use regular classes.

interface CTAButtonProps extends HTMLMotionProps<"button"> {
    children: React.ReactNode;
    className?: string;
}

export function CTAButton({ children, className, ...props }: CTAButtonProps) {
    return (
        <motion.button
            whileTap={{ scale: 0.95 }}
            whileHover={{ scale: 1.02 }}
            className={cn(
                "bg-[#62BB46] hover:bg-[#278036] text-[#000000] font-extrabold py-3 px-6 rounded-lg shadow-lg transition-colors focus:outline-none focus:ring-4 focus:ring-[#E0F2F7]",
                className
            )}
            {...props}
        >
            {children}
        </motion.button>
    );
}
