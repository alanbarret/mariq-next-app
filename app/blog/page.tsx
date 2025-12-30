"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useState } from "react";

const TOPICS = ["All", "Tech", "Insights", "Stories", "Trends"];

const POSTS = [
    {
        title: "Trends That Inspire, Not Overwhelm",
        excerpt: "A look at how we filter industry noise into meaningful, actionable inspiration.",
        date: "Feb 7, 2025",
        image: "/assets/vuN3jzjvnteKGa9OoSdsJPUj68.avif",
        category: "Insights"
    },
    {
        title: "Keeping Vision Alive in a Fast-Moving Digital World",
        excerpt: "Lessons from startups focused on long-term vision while adapting to change.",
        date: "Feb 7, 2025",
        image: "/assets/5nZxMTNAjZrrfSfc2stBaO4FUM.avif",
        category: "Tech"
    },
    {
        title: "Blog Image Balancing Virality With True Brand Storytelling",
        excerpt: "Why the smallest animations often make the biggest emotional impact.",
        date: "Feb 7, 2025",
        image: "/assets/lJle8LQchqis1y5NSx4wyGjRI.avif",
        category: "Stories"
    },
    {
        title: "Innovation That Feels Human, Not Robotic",
        excerpt: "How we explore new tools and ideas without losing the human touch.",
        date: "Jun 10, 2025",
        image: "/assets/4VC4fOGoXRgaec3gLzQdT0BG98.avif",
        category: "Tech"
    },
    {
        title: "Where Growth Meets Genuine Creativity",
        excerpt: "Fonts do more than look pretty—they communicate attitude, tone, and trust.",
        date: "Jun 10, 2025",
        image: "/assets/SnLrPzweAZ3BxdL6hvw0WEcE.svg", // Placeholder
        category: "Trends"
    },
    {
        title: "Why Your Brand Voice Starts With Typography",
        excerpt: "A deep dive into how we turn client briefs into impactful design direction.",
        date: "Jan 21, 2025",
        image: "/assets/eFcyjubhMf3b3id3QapoEZGO5j8.svg", // Placeholder
        category: "Insights"
    }
];

export default function BlogPage() {
    const [activeTopic, setActiveTopic] = useState("All");

    const filteredPosts = activeTopic === "All"
        ? POSTS
        : POSTS.filter(post => post.category === activeTopic);

    return (
        <main className="min-h-screen bg-white">
            <Navbar />

            {/* Blog Hero */}
            <section className="bg-[var(--color-main-dark)] pt-40 pb-20 relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-6 text-center relative z-10">

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7 }}
                    >
                        <div className="inline-block text-[#ff5f2e] font-bold uppercase tracking-wider mb-4 text-sm">
                            Blogs
                        </div>
                        <h1 className="font-anton text-[56px] md:text-[95px] leading-[0.9] text-white uppercase mb-8">
                            Impactful <span className="text-white">Digital</span> <br /> Realities
                        </h1>
                        <p className="text-gray-400 font-urbanist text-xl max-w-xl mx-auto mb-12">
                            Stories behind our process, thoughts on design, and the lessons we learn along the way.
                        </p>

                        {/* Filters */}
                        <div className="flex flex-wrap justify-center gap-4">
                            {TOPICS.map((topic) => (
                                <button
                                    key={topic}
                                    onClick={() => setActiveTopic(topic)}
                                    className={`px-8 py-3 rounded-full text-sm font-bold transition-all duration-300 border border-white/10 ${activeTopic === topic
                                        ? "bg-white text-black"
                                        : "bg-transparent text-white hover:bg-white/10"
                                        }`}
                                >
                                    {topic}
                                </button>
                            ))}
                        </div>
                    </motion.div>
                </div>

                {/* Decorative squiggle from screenshot placeholder */}
                <div className="absolute top-1/2 right-20 w-32 h-32 md:w-64 md:h-64 pointer-events-none opacity-50">
                    <svg viewBox="0 0 100 100" fill="none" stroke="#c6ff7c" strokeWidth="2">
                        <path d="M10 50 Q 25 25 50 50 T 90 50" />
                    </svg>
                </div>
            </section>

            {/* Blog Grid */}
            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
                        {filteredPosts.map((post, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="group cursor-pointer"
                            >
                                <div className="relative aspect-[4/3] rounded-[30px] overflow-hidden mb-6 bg-gray-100">
                                    <Image
                                        src={post.image}
                                        alt={post.title}
                                        fill
                                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                                    />
                                </div>
                                <h3 className="font-anton text-2xl uppercase mb-3 group-hover:text-[var(--color-orange)] transition-colors line-clamp-2">
                                    {post.title}
                                </h3>
                                <p className="text-gray-500 font-urbanist mb-4 line-clamp-3">
                                    {post.excerpt}
                                </p>
                                <div className="text-sm font-bold text-gray-400 font-urbanist">
                                    {post.date}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
