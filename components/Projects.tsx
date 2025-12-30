"use client";

import Image from "next/image";
import { motion, useScroll, useTransform, useSpring, MotionValue } from "framer-motion";
import { useRef } from "react";

const PROJECTS = [
    {
        title: "User Engagement",
        category: "Strategy",
        image: "/assets/4VC4fOGoXRgaec3gLzQdT0BG98.avif",
        color: "#f1f1f1"
    },
    {
        title: "Brand Identity",
        category: "Design",
        image: "/assets/5nZxMTNAjZrrfSfc2stBaO4FUM.avif",
        color: "#e8e8e8"
    },
    {
        title: "Social Growth",
        category: "Marketing",
        image: "/assets/lJle8LQchqis1y5NSx4wyGjRI.avif",
        color: "#dedede"
    },
    {
        title: "Digital Campaign",
        category: "Advertising",
        image: "/assets/SnLrPzweAZ3BxdL6hvw0WEcE.svg",
        // Note: Using a placeholder, ideally a real image.
        color: "#d4d4d4"
    }
];

export default function Projects() {
    const container = useRef(null);
    const { scrollYProgress } = useScroll({
        target: container,
        offset: ['start start', 'end end']
    });

    return (
        <section ref={container} id="project" className="bg-white py-32 relative">
            <div className="max-w-7xl mx-auto px-6 mb-24">
                <div className="flex flex-col items-center text-center">
                    <motion.span
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-[var(--color-orange)] font-bold uppercase tracking-wider mb-4 block text-sm"
                    >
                        Selected Work
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="font-anton text-[40px] md:text-[64px] leading-[0.9] uppercase text-black max-w-4xl"
                    >
                        Showcasing Work That Drives Results
                    </motion.h2>
                </div>
            </div>

            <div className="w-full flex flex-col items-center gap-10">
                {PROJECTS.map((project, i) => {
                    const targetScale = 1 - ((PROJECTS.length - i) * 0.05);
                    return (
                        <Card
                            key={i}
                            i={i}
                            {...project}
                            progress={scrollYProgress}
                            range={[i * 0.25, 1]}
                            targetScale={targetScale}
                        />
                    );
                })}
            </div>
        </section>
    );
}

function Card({ i, title, category, image, color, progress, range, targetScale }: any) {
    const container = useRef(null);
    const { scrollYProgress } = useScroll({
        target: container,
        offset: ['start end', 'start start']
    });

    const imageScale = useTransform(scrollYProgress, [0, 1], [2, 1]);

    // Smooth Animation Logic
    const targetScaleTransformed = useTransform(progress, range, [1, targetScale]);
    const scale = useSpring(targetScaleTransformed, { stiffness: 60, damping: 20, mass: 0.5 });

    return (
        <div ref={container} className="h-screen flex items-center justify-center sticky top-0">
            <motion.div
                style={{ scale, backgroundColor: color, top: `calc(-5vh + ${i * 25}px)` }}
                className="flex flex-col relative w-[95vw] md:w-[1250px] h-[550px] rounded-[30px] overflow-hidden shadow-2xl origin-top border border-black/5"
            >
                <div className="h-full w-full flex flex-col md:flex-row items-center justify-center">

                    {/* Text Overlay (Centered) */}
                    <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center p-8 text-white bg-black/20 hover:bg-black/30 transition-colors duration-500">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                        >
                            <span className="bg-white/90 text-black px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-6 inline-block backdrop-blur-md">
                                {category}
                            </span>
                            <h3 className="font-anton text-[50px] md:text-[80px] leading-[0.9] uppercase mb-4 drop-shadow-lg">
                                {title}
                            </h3>
                            <div className="flex items-center justify-center gap-2 font-urbanist font-bold uppercase text-sm tracking-widest mt-4">
                                <span>View Case Study</span>
                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg>
                            </div>
                        </motion.div>
                    </div>

                    {/* Image Background */}
                    <div className="w-full h-full relative overflow-hidden">
                        <motion.div style={{ scale: imageScale }} className="w-full h-full relative">
                            <Image
                                fill
                                src={image}
                                alt={title}
                                className="object-cover"
                            />
                        </motion.div>
                    </div>

                </div>
            </motion.div>
        </div>
    )
}
