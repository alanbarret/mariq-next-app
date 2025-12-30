"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function Footer() {
    return (
        <footer id="footer" className="bg-[var(--color-light-blue)] pt-32 pb-12 relative overflow-hidden">
            {/* Decorative elements */}
            <motion.div
                animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-[var(--color-yellow)] rounded-full blur-[100px] pointer-events-none opacity-50"
            />

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="flex flex-col items-center text-center mb-24">
                    <motion.h2
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                        className="font-anton text-[48px] md:text-[90px] leading-[0.9] uppercase text-[var(--color-main-dark)] mb-12"
                    >
                        Let's Build Something <br /> Great <span className="text-transparent text-stroke-white md:text-stroke-black">Together</span>
                    </motion.h2>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2, type: "spring" }}
                    >
                        <Link href="/contact" className="inline-block bg-[var(--color-orange)] text-white px-12 py-5 rounded-full text-xl font-bold hover:bg-black transition-colors duration-300 shadow-xl hover:scale-105 active:scale-95 transform">
                            Get Started Now
                        </Link>
                    </motion.div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 border-t border-black/10 pt-16">
                    <div className="col-span-1 md:col-span-2">
                        <Link href="/" className="font-anton text-4xl mb-6 block hover:opacity-70 transition-opacity">Mariq.</Link>
                        <p className="font-urbanist text-lg text-gray-700 max-w-sm">
                            A digital agency focused on creating meaningful experiences that drive results for forward-thinking brands.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-bold font-urbanist text-lg mb-6 uppercase tracking-wider">Pages</h4>
                        <ul className="space-y-3 font-urbanist text-gray-700 font-medium">
                            <li><Link href="/" className="hover:text-[var(--color-orange)] transition-colors">Home</Link></li>
                            <li><Link href="/about" className="hover:text-[var(--color-orange)] transition-colors">About</Link></li>
                            <li><Link href="/services" className="hover:text-[var(--color-orange)] transition-colors">Services</Link></li>
                            <li><Link href="/work" className="hover:text-[var(--color-orange)] transition-colors">Work</Link></li>
                            <li><Link href="/blog" className="hover:text-[var(--color-orange)] transition-colors">Blog</Link></li>
                            <li><Link href="/contact" className="hover:text-[var(--color-orange)] transition-colors">Contact</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold font-urbanist text-lg mb-6 uppercase tracking-wider">Social</h4>
                        <ul className="space-y-3 font-urbanist text-gray-700 font-medium">
                            <li><Link href="#" className="hover:text-[var(--color-orange)] transition-colors">Instagram</Link></li>
                            <li><Link href="#" className="hover:text-[var(--color-orange)] transition-colors">Twitter</Link></li>
                            <li><Link href="#" className="hover:text-[var(--color-orange)] transition-colors">LinkedIn</Link></li>
                            <li><Link href="#" className="hover:text-[var(--color-orange)] transition-colors">Dribbble</Link></li>
                        </ul>
                    </div>
                </div>

                <div className="mt-20 pt-8 border-t border-black/5 flex flex-col md:flex-row justify-between items-center text-sm font-urbanist text-gray-600 gap-4">
                    <p>&copy; 2024 Mariq Template. All rights reserved.</p>
                    <p className="flex items-center gap-2">
                        Made in Framer
                    </p>
                </div>
            </div>
        </footer>
    );
}
