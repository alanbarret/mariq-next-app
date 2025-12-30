"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

export default function About() {
    return (
        <section id="about" className="bg-[var(--token-off-white)] py-32 relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6">
                <div className="flex flex-col lg:flex-row gap-16 lg:gap-32">

                    {/* Left Column: Brand & Stats */}
                    <div className="lg:w-1/4 flex flex-col justify-between h-auto lg:h-[600px] lg:sticky lg:top-32">
                        {/* Logo Mark */}
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="mb-10 lg:mb-0"
                        >
                            <span className="font-anton text-2xl uppercase tracking-wide">Mariq <span className="text-[var(--token-orange)] text-sm align-top">TM</span></span>
                        </motion.div>

                        {/* Counter */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                        >
                            <div className="font-anton text-[80px] leading-none mb-2">60+</div>
                            <div className="font-urbanist text-lg text-gray-800">Successful Projects</div>
                        </motion.div>
                    </div>

                    {/* Right Column: Main Content */}
                    <div className="lg:w-3/4">
                        <div className="relative mb-16">

                            {/* Stickers */}
                            <motion.div
                                initial={{ opacity: 0, rotate: -10, scale: 0 }}
                                whileInView={{ opacity: 1, rotate: -6, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.3 }}
                                className="absolute -top-12 left-0 md:left-10 z-10"
                            >
                                <div className="bg-[var(--token-yellow)] px-4 py-1 border border-black/10 shadow-sm transform -rotate-6">
                                    <span className="font-urbanist font-bold text-xs uppercase">Strategy</span>
                                </div>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, rotate: 10, scale: 0 }}
                                whileInView={{ opacity: 1, rotate: 6, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.4 }}
                                className="absolute -top-16 right-0 md:right-20 z-10"
                            >
                                <div className="bg-[#ff9f73] px-6 py-1 rounded-sm border border-black/10 shadow-sm transform rotate-6">
                                    <span className="font-urbanist font-bold text-xs uppercase">Proven Success</span>
                                </div>
                            </motion.div>


                            {/* Headline */}
                            <h2 className="font-anton text-[56px] md:text-[88px] leading-[0.9] uppercase text-black relative z-0">
                                We Are Full Service Digital Agency <br className="hidden md:block" />
                                Helping Brands Grow Connect
                                <span className="inline-block relative w-12 h-12 Md:w-16 md:h-16 mx-2 align-middle -mt-2 rotate-12">
                                    <Image src="/assets/vuN3jzjvnteKGa9OoSdsJPUj68.avif" alt="Creative" fill className="object-cover rounded-md border-2 border-white shadow-md grayscale" />
                                </span>
                                To Help <br className="hidden md:block" />
                                Your Company To <span className="text-[var(--token-orange)]">Lead Through Tailored <br className="hidden md:block" /> Strategies</span> Blending The Creativity.
                            </h2>

                            <motion.div
                                initial={{ opacity: 0, rotate: -5, scale: 0 }}
                                whileInView={{ opacity: 1, rotate: -3, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.5 }}
                                className="absolute bottom-10 left-0 md:left-0 z-10"
                            >
                                <div className="bg-[var(--token-lavender)] px-5 py-1 rounded-sm border border-black/10 shadow-sm transform -rotate-3">
                                    <span className="font-urbanist font-bold text-xs uppercase">Marketing</span>
                                </div>
                            </motion.div>
                        </div>

                        {/* Text Columns */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-lg text-gray-800 font-urbanist leading-relaxed mb-12">
                            <motion.p
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.6 }}
                            >
                                A Yogyakarta-based creative agency pushing brands beyond boundaries — through design, storytelling, and strategy. We are a multidisciplinary design studio rooted in the cultural heart of Yogyakarta. Our passion is to craft visionary solutions for ambitious brands. Yogyakarta-based creative agency pushing brands beyond boundaries — through design.
                            </motion.p>
                            <motion.p
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.7 }}
                            >
                                We're a multidisciplinary agency rooted in Yogyakarta, creating expressive, strategy-driven work that helps brands stand out, connect deeply, and grow with purpose.
                            </motion.p>
                        </div>

                        {/* Button */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.8 }}
                        >
                            <Link href="#contact" className="inline-block bg-[var(--token-lime)] text-black px-10 py-4 rounded-full text-base font-bold hover:bg-black hover:text-white transition-all duration-300">
                                More About Us
                            </Link>
                        </motion.div>

                    </div>
                </div>
            </div>
        </section>
    );
}
