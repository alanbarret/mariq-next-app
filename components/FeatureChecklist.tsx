"use client";

import { useState, useEffect } from "react";

const SECTIONS = [
    { id: "hero", label: "Hero Section" },
    { id: "brand-ticker", label: "Brand Ticker" },
    { id: "services", label: "Services Section" },
    { id: "about", label: "About Section" },
    { id: "projects", label: "Projects Section" },
    { id: "testimonials", label: "Testimonials" },
    { id: "footer", label: "Footer" },
];

export default function FeatureChecklist() {
    const [checked, setChecked] = useState<Record<string, boolean>>({});
    const [isOpen, setIsOpen] = useState(true);

    const toggleCheck = (id: string) => {
        setChecked((prev) => ({ ...prev, [id]: !prev[id] }));
    };

    return (
        <div className={`fixed bottom-4 right-4 z-[100] transition-all duration-300 ${isOpen ? 'w-64' : 'w-12 h-12 overflow-hidden'}`}>
            <div className="bg-white shadow-2xl border border-gray-200 rounded-xl overflow-hidden">
                <div
                    className="bg-black text-white p-3 flex justify-between items-center cursor-pointer hover:bg-gray-900 transition-colors"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    <h3 className={`font-bold text-sm ${!isOpen && 'hidden'}`}>Replication Tracker</h3>
                    {isOpen ? (
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
                    ) : (
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 11l3 3L22 4" /><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" /></svg>
                    )}
                </div>

                {isOpen && (
                    <div className="p-4 max-h-[60vh] overflow-y-auto">
                        <div className="space-y-3">
                            {SECTIONS.map((section) => (
                                <div key={section.id} className="flex items-center gap-3 group">
                                    <div
                                        className={`w-5 h-5 rounded border flex items-center justify-center cursor-pointer transition-colors ${checked[section.id] ? 'bg-green-500 border-green-500 text-white' : 'border-gray-300 hover:border-gray-400'}`}
                                        onClick={() => toggleCheck(section.id)}
                                    >
                                        {checked[section.id] && <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>}
                                    </div>
                                    <span
                                        className={`text-sm ${checked[section.id] ? 'line-through text-gray-400' : 'text-gray-700 font-medium'}`}
                                    >
                                        {section.label}
                                    </span>
                                </div>
                            ))}
                        </div>
                        <div className="mt-4 pt-4 border-t border-gray-100 text-[10px] text-gray-400 text-center">
                            User Objective Checklist
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
