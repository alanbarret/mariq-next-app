"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const SERVICES = [
    {
        title: "SEO MARKETING",
        description: "We boost your search rankings and draw organic traffic through smart keyword research and providing quality content.",
        bg: "bg-[var(--color-cream)]",
        // Note: Check if cream matches key hex from template, looks pale yellow/cream in screenshot. 
        // Screenshot first card is very light yellow/cream.
    },
    {
        title: "PAID ADVERTISING",
        description: "Maximize ROI with targeted ads on Google, Meta, and more. We manage your budget for quick, measurable proven results.",
        bg: "bg-[var(--color-pink)]",
    },
    {
        title: "SOCIAL MANAGEMENT",
        description: "We cultivate your online community with engaging content and strategic management across all the social media platforms.",
        bg: "bg-[var(--color-yellow)]",
    },
    {
        title: "BRANDING STRATEGY",
        description: "We craft your unique brand identity, from logo to messaging, creating a story that resonates with your targeted audience.",
        bg: "bg-[var(--color-light-blue)]",
    },
    {
        title: "WEB DEVELOPMENT",
        description: "Our team creates fast, responsive websites that look great and are optimized for conversions and growth of your business.",
        bg: "bg-[var(--color-lavender)]",
    },
    {
        title: "CRM CAMPAIGNS",
        description: "Nurture leads and build lasting customer relationships with targeted email and CRM campaigns designed to convert.",
        bg: "bg-[var(--color-lime)]",
    }
];

const container = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1
        }
    }
};

const item = {
    hidden: { opacity: 0, y: 50 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 50 } }
};

export default function Services() {
    return (
        <section id="services" className="bg-white py-24 relative overflow-hidden" data-section-id="services-section">
            <div className="max-w-7xl mx-auto px-6">

                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                        className="max-w-2xl"
                    >
                        <span className="text-[var(--color-orange)] font-bold uppercase tracking-wider mb-4 block text-sm">Our Service</span>
                        <h2 className="font-anton text-[60px] md:text-[80px] leading-[0.9] uppercase text-black">
                            Everything Your <br /> Brand Needs Online
                        </h2>
                    </motion.div>
                    <motion.p
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                        className="max-w-md text-gray-800 font-urbanist text-lg text-left self-center md:self-end leading-relaxed"
                    >
                        From SEO and paid ads to social media, branding, and web design — we offer everything you need to grow and succeed online.
                    </motion.p>
                </div>

                {/* Grid */}
                <motion.div
                    variants={container}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.2 }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                    {SERVICES.map((service, index) => (
                        <motion.div
                            key={index}
                            variants={item}
                            whileHover={{ scale: 1.05, rotate: -1 }}
                            className={`${service.bg} p-10 rounded-[20px] min-h-[320px] flex flex-col justify-end gap-6 border border-black/5 cursor-pointer shadow-sm hover:shadow-xl transition-shadow duration-300`}
                        >
                            <h3 className="font-anton text-4xl uppercase text-[var(--color-main-dark)] leading-none">{service.title}</h3>
                            <p className="font-urbanist text-[var(--color-main-dark)] opacity-80 leading-relaxed text-lg">
                                {service.description}
                            </p>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
