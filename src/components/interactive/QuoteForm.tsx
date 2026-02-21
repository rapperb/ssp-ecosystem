"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useRouter } from "next/navigation";
import { CTAButton } from "./CTAButton";
import { cn } from "@/lib/utils";

export const quoteFormSchema = z.object({
    origen: z.string().min(2, "Selecciona un país de origen"),
    destino: z.string().min(2, "Selecciona un país de destino"),
    fechaSalida: z.string().refine((date) => new Date(date) >= new Date(new Date().setHours(0, 0, 0, 0)), {
        message: "La fecha de salida no puede ser en el pasado",
    }),
    fechaRetorno: z.string(),
    edades: z.array(z.number().min(0).max(120)).min(1, "Debes agregar al menos un pasajero"),
}).refine((data) => new Date(data.fechaRetorno) >= new Date(data.fechaSalida), {
    message: "El retorno debe ser posterior a la salida",
    path: ["fechaRetorno"],
});

export type QuoteFormValues = z.infer<typeof quoteFormSchema>;

interface QuoteFormProps {
    redirectPath?: string;
    defaultDestination?: string;
    className?: string;
}

export function QuoteForm({ redirectPath = "/pax-assistance", defaultDestination = "", className }: QuoteFormProps) {
    const router = useRouter();
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<QuoteFormValues>({
        resolver: zodResolver(quoteFormSchema),
        defaultValues: {
            origen: "",
            destino: defaultDestination,
            fechaSalida: "",
            fechaRetorno: "",
            edades: [30], // Default 1 adult
        },
    });

    const onSubmit = (data: QuoteFormValues) => {
        const params = new URLSearchParams({
            o: data.origen,
            d: data.destino,
            fs: data.fechaSalida,
            fr: data.fechaRetorno,
            e: data.edades.join(","),
        });
        router.push(`${redirectPath}?${params.toString()}`);
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className={cn("bg-white p-4 md:p-6 rounded-xl shadow-2xl flex flex-col lg:flex-row gap-4 items-start w-[calc(100vw-3rem)] max-w-full lg:w-full lg:max-w-5xl mx-auto overflow-hidden", className)}>
            <div className="flex-1 w-full relative">
                <label className="block text-sm font-semibold text-[#1C3B42] mb-1">Origen</label>
                <input
                    {...register("origen")}
                    className="w-full border border-gray-300 rounded-lg p-3 text-gray-900 focus:ring-2 focus:ring-[#1C3B42] focus:outline-none"
                    placeholder="Ej: México"
                />
                {errors.origen && <p className="text-[#EFB6C8] text-xs font-bold mt-1 bg-[#1C3B42] px-2 py-1 rounded inline-block absolute -bottom-8 left-0 z-10">{errors.origen.message}</p>}
            </div>

            <div className="flex-1 w-full relative">
                <label className="block text-sm font-semibold text-[#1C3B42] mb-1">Destino</label>
                <input
                    {...register("destino")}
                    className="w-full border border-gray-300 rounded-lg p-3 text-gray-900 focus:ring-2 focus:ring-[#1C3B42] focus:outline-none"
                    placeholder="Ej: Europa"
                />
                {errors.destino && <p className="text-[#EFB6C8] text-xs font-bold mt-1 bg-[#1C3B42] px-2 py-1 rounded inline-block absolute -bottom-8 left-0 z-10">{errors.destino.message}</p>}
            </div>

            <div className="flex-1 w-full relative">
                <label className="block text-sm font-semibold text-[#1C3B42] mb-1">Salida</label>
                <input
                    type="date"
                    {...register("fechaSalida")}
                    className="w-full border border-gray-300 rounded-lg p-3 text-gray-900 focus:ring-2 focus:ring-[#1C3B42] focus:outline-none"
                />
                {errors.fechaSalida && <p className="text-[#EFB6C8] text-xs font-bold mt-1 bg-[#1C3B42] px-2 py-1 rounded inline-block absolute -bottom-8 left-0 z-10">{errors.fechaSalida.message}</p>}
            </div>

            <div className="flex-1 w-full relative">
                <label className="block text-sm font-semibold text-[#1C3B42] mb-1">Regreso</label>
                <input
                    type="date"
                    {...register("fechaRetorno")}
                    className="w-full border border-gray-300 rounded-lg p-3 text-gray-900 focus:ring-2 focus:ring-[#1C3B42] focus:outline-none"
                />
                {errors.fechaRetorno && <p className="text-[#EFB6C8] text-xs font-bold mt-1 bg-[#1C3B42] px-2 py-1 rounded inline-block absolute -bottom-8 left-0 z-10">{errors.fechaRetorno.message}</p>}
            </div>

            <div className="flex-[0.5] w-full relative">
                <label className="block text-sm font-semibold text-[#1C3B42] mb-1">Edad</label>
                <input
                    type="number"
                    {...register("edades.0", { valueAsNumber: true })}
                    className="w-full border border-gray-300 rounded-lg p-3 text-gray-900 focus:ring-2 focus:ring-[#1C3B42] focus:outline-none"
                    placeholder="Ej: 30"
                    min="0"
                    max="120"
                />
                {errors.edades && <p className="text-[#EFB6C8] text-xs font-bold mt-1 bg-[#1C3B42] px-2 py-1 rounded inline-block absolute -bottom-8 left-0 z-10">{errors.edades?.message || errors.edades[0]?.message}</p>}
            </div>

            <div className="flex-none self-start mt-6 hidden lg:block w-full lg:w-auto">
                <CTAButton type="submit" disabled={isSubmitting} className="w-full h-12 text-white">
                    {isSubmitting ? "Cargando..." : "Cotizar Ahora"}
                </CTAButton>
            </div>

            <div className="flex-none self-end lg:hidden w-full mt-6">
                <CTAButton type="submit" disabled={isSubmitting} className="w-full text-white">
                    {isSubmitting ? "Cargando..." : "Cotizar Ahora"}
                </CTAButton>
            </div>
        </form>
    );
}
