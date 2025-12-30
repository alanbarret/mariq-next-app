"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";

const TRANSITION_COLORS: Record<string, string> = {
    "/": "var(--color-orange)",
    "/about": "var(--color-yellow)",
    "/blog": "var(--color-main-dark)",
    "/project": "var(--color-light-blue)",
    "/contact": "var(--color-lime)"
};

export default function Navbar() {
    const [isNavigating, setIsNavigating] = useState(false);
    const [transitionColor, setTransitionColor] = useState("var(--color-orange)");
    const [isHidden, setIsHidden] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const router = useRouter();
    const pathname = usePathname();
    const { scrollY } = useScroll();

    useMotionValueEvent(scrollY, "change", (latest) => {
        if (latest > 50 && !isMobileMenuOpen) {
            setIsHidden(true);
        } else {
            setIsHidden(false);
        }
    });

    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
        setIsHidden(false);
    };

    const handleNavigation = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
        e.preventDefault();
        if (isNavigating || pathname === href) {
            if (isMobileMenuOpen) setIsMobileMenuOpen(false);
            return;
        }

        const color = TRANSITION_COLORS[href] || "var(--color-orange)";
        setTransitionColor(color);
        setIsNavigating(true);
        setIsMobileMenuOpen(false);

        setTimeout(() => {
            router.push(href);
            setTimeout(() => {
                setIsNavigating(false);
            }, 800);
        }, 800);
    };

    const menuVariants = {
        closed: {
            opacity: 0,
            y: "-100%",
            transition: { duration: 0.5, ease: [0.76, 0, 0.24, 1] as any }
        },
        open: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.5, ease: [0.76, 0, 0.24, 1] as any }
        }
    };

    const linkVariants = {
        closed: { opacity: 0, y: 20 },
        open: (i: number) => ({
            opacity: 1,
            y: 0,
            transition: { delay: 0.1 + (i * 0.1), duration: 0.4 }
        })
    };

    return (
        <>
            <AnimatePresence>
                {isNavigating && (
                    <motion.div
                        initial={{ y: "100%" }}
                        animate={{ y: 0 }}
                        exit={{ y: "-100%" }}
                        transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
                        style={{ backgroundColor: transitionColor }}
                        className="fixed inset-0 z-[100] flex items-center justify-center text-black"
                    >
                        {/* Loading Overlay */}
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        variants={menuVariants}
                        initial="closed"
                        animate="open"
                        exit="closed"
                        className="fixed inset-0 z-[49] bg-[var(--token-dark)] text-white pt-28 px-6 flex flex-col"
                    >
                        <div className="flex flex-col gap-6 mt-10">
                            {[
                                { name: "Home", href: "/" },
                                { name: "About", href: "/about" },
                                { name: "Services", href: "/services" },
                                { name: "Work", href: "/project" },
                                { name: "Blog", href: "/blog" },
                                { name: "Contact", href: "/contact" }
                            ].map((link, i) => (
                                <motion.div key={link.name} custom={i} variants={linkVariants}>
                                    <Link
                                        href={link.href}
                                        onClick={(e) => handleNavigation(e, link.href)}
                                        className="font-anton text-5xl uppercase hover:text-[var(--color-orange)] transition-colors inline-block"
                                    >
                                        {link.name}
                                    </Link>
                                </motion.div>
                            ))}
                        </div>

                        <motion.div
                            variants={linkVariants}
                            custom={6}
                            className="mt-auto mb-10 border-t border-white/10 pt-6 flex justify-between items-center text-sm font-urbanist text-gray-400"
                        >
                            <span>Mariq Agency</span>
                            <div className="flex gap-4">
                                <a href="#" className="hover:text-white transition-colors">Instagram</a>
                                <a href="#" className="hover:text-white transition-colors">Twitter</a>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            <motion.nav
                className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 pointer-events-none"
                animate={{ y: isHidden ? "-100%" : 0 }}
                transition={{ duration: 0.3 }}
            >
                <div className={`mx-auto px-[10%] h-28 flex items-center justify-between pointer-events-auto transition-colors duration-300 ${isMobileMenuOpen ? 'bg-transparent' : 'bg-transparent'} backdrop-blur-sm`}>
                    {/* Logo */}
                    <Link
                        href="/"
                        onClick={(e) => handleNavigation(e, "/")}
                        className="flex items-center gap-2 relative z-50 group no-underline"
                    >
                        <div className="text-[var(--color-lime)]">
                            <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                                <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
                            </svg>
                        </div>
                        <div className="font-anton text-3xl text-white tracking-wide group-hover:text-[var(--color-lime)] transition-colors">
                            MARIQ
                        </div>
                    </Link>

                    {/* Desktop Links */}
                    <div className="hidden md:flex items-center gap-6">
                        {[
                            { name: "Home", href: "/" },
                            { name: "About", href: "/about" },
                            { name: "Services", href: "/services" },
                            { name: "Blog", href: "/blog" },
                            { name: "Project", href: "/project" }
                        ].map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                onClick={(e) => handleNavigation(e, link.href)}
                                className={`text-base font-medium transition-all duration-300 flex items-center gap-1 ${pathname === link.href ? 'text-[#c6ff7c]' : 'text-gray-300 hover:text-white'}`}
                            >
                                {pathname === link.href && <span className="text-[10px]">•</span>}
                                {link.name}
                            </Link>
                        ))}

                        {/* <div className="relative group px-2 cursor-pointer">
                            <button className="text-base font-medium text-gray-300 flex items-center gap-1 hover:text-white transition-colors">
                                All Pages
                                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
                            </button>
                        </div> */}
                    </div>

                    {/* Action Button */}
                    <Link
                        href="/contact"
                        onClick={(e) => handleNavigation(e, "/contact")}
                        className="hidden md:flex items-center gap-2 bg-[var(--color-lime)] text-black px-8 py-3 rounded-full text-sm font-bold hover:bg-white transition-colors duration-300"
                    >
                        Contact Us
                    </Link>

                    {/* Mobile Menu Toggle */}
                    <button onClick={toggleMobileMenu} className="md:hidden p-2 text-white z-50 relative">
                        {isMobileMenuOpen ? (
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                        ) : (
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" x2="20" y1="12" y2="12" /><line x1="4" x2="20" y1="6" y2="6" /><line x1="4" x2="20" y1="18" y2="18" /></svg>
                        )}
                    </button>
                </div>
            </motion.nav>
        </>
    );
}
