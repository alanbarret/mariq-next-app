"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const REVIEWS = [
    {
        text: "Mariq transformed our online presence. Their team is incredibly talented and easy to work with.",
        author: "Sarah Jenkins",
        role: "CEO, TechFlow",
        avatar: "/assets/vuN3jzjvnteKGa9OoSdsJPUj68.avif"
    },
    {
        text: "The best agency we've worked with. The results speak for themselves. Highly recommended!",
        author: "Mike Ross",
        role: "Marketing Director, Aura",
        avatar: "/assets/4VC4fOGoXRgaec3gLzQdT0BG98.avif"
    }
];

export default function Testimonials() {
    return (
        <section className="bg-[var(--color-off-white)] py-24 overflow-hidden">
            <div className="max-w-7xl mx-auto px-6">
                <div className="flex flex-col items-center text-center mb-16">
                    <motion.span
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="text-[var(--color-orange)] font-bold uppercase tracking-wider mb-4 block text-sm"
                    >
                        Testimonials
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                        className="font-anton text-[40px] md:text-[64px] leading-[0.9] uppercase text-[var(--color-main-dark)]"
                    >
                        What Our Clients Say
                    </motion.h2>
                </div>

                <motion.div
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={{
                        hidden: {},
                        show: {
                            transition: {
                                staggerChildren: 0.2
                            }
                        }
                    }}
                    className="grid grid-cols-1 md:grid-cols-2 gap-8"
                >
                    {REVIEWS.map((review, index) => (
                        <motion.div
                            key={index}
                            variants={{
                                hidden: { opacity: 0, y: 40 },
                                show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 50, damping: 20 } }
                            }}
                            className="bg-white p-12 rounded-[40px] border border-black/5 hover:shadow-xl transition-shadow duration-500"
                        >
                            <div className="flex gap-1 mb-8 text-[var(--color-orange)]">
                                {[1, 2, 3, 4, 5].map((s) => (
                                    <svg key={s} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>
                                ))}
                            </div>

                            <p className="font-urbanist text-xl md:text-2xl leading-relaxed mb-10 text-[var(--color-main-dark)] font-medium">
                                "{review.text}"
                            </p>

                            <div className="flex items-center gap-5">
                                <div className="w-14 h-14 rounded-full overflow-hidden relative border-2 border-white shadow-md">
                                    <Image src={review.avatar} alt={review.author} fill className="object-cover" />
                                </div>
                                <div>
                                    <h4 className="font-anton text-xl tracking-wide">{review.author}</h4>
                                    <p className="text-gray-500 font-urbanist text-sm font-semibold uppercase tracking-wide">{review.role}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
