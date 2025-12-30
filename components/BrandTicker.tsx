"use client";

import Image from "next/image";

const BRANDS = [
    "/assets/9uWeDVACrz9oQEXS5NolorgzOU.svg",
    "/assets/DP6FL2PDO3HRKPQkhdYnUFqzw4.svg",
    "/assets/UPOZMmZcSzpkOgu051gRqyXQA.svg",
    "/assets/SnLrPzweAZ3BxdL6hvw0WEcE.svg",
    "/assets/eFcyjubhMf3b3id3QapoEZGO5j8.svg",
];

export default function BrandTicker() {
    return (
        <section className="bg-white py-12 border-b border-gray-100">
            <div className="max-w-7xl mx-auto px-6 overflow-hidden">

                <p className="text-center text-sm font-medium text-black mb-8 font-urbanist">
                    Collaborating with global industry leaders
                </p>

                <div
                    className="relative w-full"
                    style={{
                        maskImage: 'linear-gradient(to right, transparent 0%, black 15%, black 85%, transparent 100%)',
                        WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 15%, black 85%, transparent 100%)'
                    }}
                >
                    <div className="flex w-max animate-marquee pb-4">
                        {/* Triple duplication for smooth infinite loop */}
                        {[...BRANDS, ...BRANDS, ...BRANDS, ...BRANDS].map((src, i) => (
                            <div key={i} className="mx-12 opacity-50 hover:opacity-100 transition-opacity duration-300 grayscale hover:grayscale-0 flex items-center justify-center">
                                <Image
                                    src={src}
                                    alt="Brand Logo"
                                    width={140}
                                    height={40}
                                    className="h-8 w-auto object-contain"
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
