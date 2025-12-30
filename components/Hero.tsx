"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

const BRANDS = [
    "/assets/9uWeDVACrz9oQEXS5NolorgzOU.svg",
    "/assets/DP6FL2PDO3HRKPQkhdYnUFqzw4.svg",
    "/assets/UPOZMmZcSzpkOgu051gRqyXQA.svg",
    "/assets/SnLrPzweAZ3BxdL6hvw0WEcE.svg",
    "/assets/eFcyjubhMf3b3id3QapoEZGO5j8.svg",
];

export default function Hero() {
    return (
        <section className="bg-[var(--token-dark)] min-h-[95vh] pt-40 flex flex-col justify-between overflow-hidden relative">

            {/* Background Gradients/Glows (Simulated) */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-purple-900/20 blur-[100px] rounded-full pointer-events-none" />

            {/* Main Content */}
            <div className="max-w-7xl mx-auto px-6 w-full flex-1 flex flex-col items-center text-center relative z-10">

                {/* Top Label */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="mb-10"
                >
                    <span className="text-[#ff5f2e] font-urbanist font-bold text-sm tracking-widest uppercase">
                        #1 Digital Marketing Agency
                    </span>
                </motion.div>

                {/* Main Title with Sticker Effects */}
                <div className="relative mb-8">

                    {/* Sticker 1: Top Left - "Strategy" (Yellow) */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0, rotate: -20 }}
                        animate={{
                            opacity: 1,
                            scale: 1,
                            rotate: -15,
                            y: [0, -15, 0] // Floating effect
                        }}
                        transition={{
                            opacity: { duration: 0.5, delay: 0.2 },
                            scale: { duration: 0.5, delay: 0.2, type: "spring" },
                            rotate: { duration: 0.5, delay: 0.2 },
                            y: { duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0 }
                        }}
                        className="absolute -top-6 -left-4 md:-left-24 z-20 hidden md:block"
                    >
                        <div className="bg-[#fdf070] text-black px-6 py-2 rounded-sm border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:scale-110 transition-transform cursor-pointer transform -rotate-6">
                            <span className="font-urbanist font-bold uppercase text-sm">Strategy</span>
                        </div>
                    </motion.div>

                    {/* Sticker 2: Top Right - "Proven Success" (Orange) */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0, rotate: 20 }}
                        animate={{
                            opacity: 1,
                            scale: 1,
                            rotate: 15,
                            y: [0, 15, 0]
                        }}
                        transition={{
                            opacity: { duration: 0.5, delay: 0.4 },
                            scale: { duration: 0.5, delay: 0.4, type: "spring" },
                            rotate: { duration: 0.5, delay: 0.4 },
                            y: { duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }
                        }}
                        className="absolute -top-10 -right-4 md:-right-32 z-20 hidden md:block"
                    >
                        <div className="bg-[#ff9f73] text-black px-6 py-2 rounded-full border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:scale-110 transition-transform cursor-pointer transform rotate-12">
                            <span className="font-urbanist font-bold uppercase text-sm">Proven Success</span>
                        </div>
                    </motion.div>

                    {/* Sticker 3: Bottom Left of Results - Image Sticker */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0, rotate: -10 }}
                        animate={{
                            opacity: 1,
                            scale: 1,
                            rotate: -5,
                            y: [0, -10, 0]
                        }}
                        transition={{
                            opacity: { duration: 0.5, delay: 0.5 },
                            scale: { duration: 0.5, delay: 0.5, type: "spring" },
                            rotate: { duration: 0.5, delay: 0.5 },
                            y: { duration: 6, repeat: Infinity, ease: "easeInOut", delay: 2 }
                        }}
                        className="absolute bottom-4 left-10 md:left-[22%] z-20 hidden md:block"
                    >
                        <div className="w-20 h-24 bg-white p-1 pb-4 border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transform -rotate-12">
                            <div className="w-full h-full bg-gray-200 overflow-hidden">
                                <Image src="/assets/vuN3jzjvnteKGa9OoSdsJPUj68.avif" alt="Sticker" width={80} height={100} className="object-cover w-full h-full" />
                            </div>
                        </div>
                    </motion.div>

                    {/* Sticker 4: Bottom Right of Results - "Marketing" (Purple) */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0, rotate: 10 }}
                        animate={{
                            opacity: 1,
                            scale: 1,
                            rotate: 5,
                            y: [0, 10, 0]
                        }}
                        transition={{
                            opacity: { duration: 0.5, delay: 0.6 },
                            scale: { duration: 0.5, delay: 0.6, type: "spring" },
                            rotate: { duration: 0.5, delay: 0.6 },
                            y: { duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }
                        }}
                        className="absolute bottom-8 right-10 md:right-[20%] z-20 hidden md:block"
                    >
                        <div className="bg-[#c7caff] text-black px-5 py-2 rounded-sm border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:scale-110 transition-transform cursor-pointer transform -rotate-6">
                            <span className="font-urbanist font-bold uppercase text-xs">Marketing</span>
                        </div>
                    </motion.div>


                    <h1 className="font-anton text-[60px] md:text-[90px] leading-[1.1] text-white uppercase tracking-tight flex flex-col items-center gap-4">
                        <div className="overflow-hidden">
                            <motion.span
                                initial={{ y: "100%" }}
                                animate={{ y: 0 }}
                                transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
                                className="block"
                            >
                                Transforming
                            </motion.span>
                        </div>
                        <div className="flex flex-wrap justify-center gap-x-4 md:gap-x-6 overflow-hidden">
                            <motion.span
                                initial={{ y: "100%" }}
                                animate={{ y: 0 }}
                                transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
                                className="text-[#b4dbff] block"
                            >
                                Ideas Into
                            </motion.span>
                            <motion.span
                                initial={{ y: "100%" }}
                                animate={{ y: 0 }}
                                transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
                                className="text-white block"
                            >
                                Real World
                            </motion.span>
                        </div>
                        <div className="overflow-hidden">
                            <motion.span
                                initial={{ y: "100%" }}
                                animate={{ y: 0 }}
                                transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
                                className="text-[#fdf070] block"
                            >
                                Results
                            </motion.span>
                        </div>
                    </h1>
                </div>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.6 }}
                    className="font-urbanist text-lg md:text-xl text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed"
                >
                    From strategy to execution — we handle everything from SEO to paid ads, social media, web design, and beyond.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.8 }}
                    className="relative"
                >
                    <div className="absolute inset-0 bg-transparent rounded-full border border-white/20 scale-110"></div>
                    <Link href="#contact" className="inline-block bg-[var(--color-lime)] text-black px-12 py-5 rounded-full text-xl font-bold hover:scale-105 transition-transform duration-300 border-[3px] border-transparent hover:border-black/10">
                        Book A Call
                    </Link>
                </motion.div>

            </div>

            {/* Bottom Cookie/Access placeholders - Hidden for now as usually not main content, 
                but adhering to visual density of pure content area first. 
            */}

        </section>
    );
}
