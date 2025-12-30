"use client";

import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function ContactPage() {
    return (
        <main className="min-h-screen bg-white">
            <Navbar />

            {/* Contact Hero - Matching image 1 "It all begins with a simple conversation" */}
            <section className="bg-[var(--color-main-dark)] min-h-[90vh] flex flex-col justify-center items-center relative overflow-hidden">

                {/* Decorative sparks/elements from image */}
                <div className="absolute top-1/4 left-1/4 w-4 h-4 bg-orange-500 rounded-full blur-[2px]" />

                <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.7 }}
                    >
                        <div className="flex justify-center mb-6">
                            <div className="relative">
                                <span className="text-[#ff5f2e] text-4xl animate-bounce absolute -top-8 -left-8">✦</span>
                                <span className="text-[#b4dbff] text-4xl animate-pulse absolute -top-4 -right-8">✦</span>
                            </div>
                        </div>

                        <h1 className="font-anton text-[76px] md:text-[133px] leading-[0.85] text-white uppercase mb-12 tracking-tight">
                            It All Begins With A <br />
                            <span className="text-[#b4dbff]">Simple</span> Conversation.
                        </h1>

                        <p className="text-gray-400 font-urbanist text-xl max-w-xl mx-auto mb-12">
                            Ready to start your next project? Let's talk about how we can help you achieve your goals.
                        </p>

                        <a href="mailto:hello@mariq.com" className="inline-block bg-[var(--color-lime)] text-black px-12 py-5 rounded-full text-xl font-bold hover:scale-105 transition-transform duration-300">
                            Book A Call
                        </a>
                    </motion.div>

                    {/* Stats from image */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-32 border-t border-white/10 pt-16">
                        {[
                            { val: "60+", label: "Clients Served" },
                            { val: "25+", label: "Team Members" },
                            { val: "150+", label: "Projects Done" },
                            { val: "10+ Years", label: "In Business" }
                        ].map((stat, i) => (
                            <div key={i} className="text-left">
                                <div className="font-anton text-3xl text-white mb-2">{stat.val}</div>
                                <div className="font-urbanist text-gray-500 text-sm font-bold uppercase tracking-wider">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
