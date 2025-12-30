"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Services from "@/components/Services"; // Reuse grid content
import Footer from "@/components/Footer";

export default function ServicesPage() {
    return (
        <main className="min-h-screen bg-white">
            <Navbar />

            {/* Services Hero */}
            <section className="bg-[var(--color-main-dark)] pb-24 pt-40 relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7 }}
                    >
                        <div className="inline-block bg-[#c6ff7c] text-black px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-6">
                            Our Expertise
                        </div>
                        <h1 className="font-anton text-[56px] md:text-[95px] leading-[0.9] text-white uppercase mb-8">
                            Crafting <span className="text-[#b4dbff]">Bold</span> Ideas Into <br /> Impactful Digital Realities
                        </h1>
                        <p className="text-gray-400 font-urbanist text-xl max-w-2xl mx-auto">
                            We provide a full range of digital services designed to help you succeed in a connected world.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Services Content - Reusing the component but we might want to tweak it to not duplicate headers if they exist inside */}
            {/* The existing Services component has a header. I should probably just strip the header from the component and use it purely for the grid, OR just inline the grid here for full control. 
          For 1:1 fidelity, I'll assume the component is good but maybe needs to hide its internal title if the hero covers it? 
          Actually, the user said "below the hero it will show the section". 
          The previous Services component had "Everything Your Brand Needs Online". 
          Let's use the component but maybe I'll refactor the component to accept a "hideHeader" prop or just render the component as is below the hero.
      */}
            <div className="pt-20">
                <Services />
            </div>

            <Footer />
        </main>
    );
}
