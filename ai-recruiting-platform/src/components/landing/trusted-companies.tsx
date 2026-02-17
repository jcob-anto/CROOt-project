"use client"

import { motion } from "framer-motion"

const COMPANIES = [
    "TechFlow", "Nexus", "Circle", "FoxHub", "Nirastate", "Treva", "Uona"
]

export function TrustedCompanies() {
    return (
        <section className="py-10 border-b border-white/5 bg-black/50 backdrop-blur-sm overflow-hidden relative z-10">
            <div className="container mx-auto px-4">
                <p className="text-center text-xs font-bold tracking-widest text-amber-500/60 mb-8 uppercase">
                    Trusted by innovative teams worldwide
                </p>
                <div className="flex relative overflow-hidden mask-gradient-x">
                    <motion.div
                        className="flex gap-16 items-center whitespace-nowrap"
                        animate={{ x: ["0%", "-50%"] }}
                        transition={{
                            duration: 20,
                            repeat: Infinity,
                            ease: "linear",
                        }}
                    >
                        {[...COMPANIES, ...COMPANIES, ...COMPANIES, ...COMPANIES, ...COMPANIES, ...COMPANIES].map((company, i) => (
                            <div key={i} className="flex items-center gap-2 group cursor-pointer">
                                <span className="text-xl md:text-2xl font-bold text-zinc-600 group-hover:text-yellow-500 transition-colors uppercase tracking-tight">
                                    {company}
                                </span>
                            </div>
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
