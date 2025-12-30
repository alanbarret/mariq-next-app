"use client";

import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Projects from "@/components/Projects";
import Footer from "@/components/Footer";

export default function WorkPage() {
    return (
        <main className="min-h-screen bg-white">
            <Navbar />

            {/* Work Hero */}
            <section className="bg-[var(--color-main-dark)] pb-24 pt-40 relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7 }}
                    >
                        <div className="inline-block bg-[#b4dbff] text-black px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-6">
                            Our Work
                        </div>
                        <h1 className="font-anton text-[60px] md:text-[100px] leading-[0.9] text-white uppercase mb-8">
                            Showcasing <span className="text-[#ff5f2e]">Excellence</span> <br /> across industries
                        </h1>
                        <p className="text-gray-400 font-urbanist text-xl max-w-2xl mx-auto">
                            Explore a selection of our recent projects and see how we help brands thrive.
                        </p>
                    </motion.div>
                </div>
            </section>

            <div className="pt-0">
                <Projects />
            </div>

            <Footer />
        </main>
    );
}
