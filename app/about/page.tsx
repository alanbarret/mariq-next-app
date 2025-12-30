"use client";

import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import About from "@/components/About";
import Testimonials from "@/components/Testimonials"; // About usually includes testimonials
import Footer from "@/components/Footer";

export default function AboutPage() {
    return (
        <main className="min-h-screen bg-white">
            <Navbar />

            {/* About Hero */}
            <section className="bg-[var(--color-main-dark)] pb-24 pt-40 relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7 }}
                    >
                        <div className="inline-block bg-[#fdf070] text-black px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-6">
                            Who We Are
                        </div>
                        <h1 className="font-anton text-[56px] md:text-[95px] leading-[0.9] text-white uppercase mb-8">
                            Driven by <span className="text-[#f6c2f4]">Passion</span>, <br /> Defined by results
                        </h1>
                        <p className="text-gray-400 font-urbanist text-xl max-w-2xl mx-auto">
                            We are a team of creators, strategists, and innovators dedicated to building brands that matter.
                        </p>
                    </motion.div>
                </div>
            </section>

            <div className="pt-20">
                <About />
            </div>

            <Testimonials />

            <Footer />
        </main>
    );
}
