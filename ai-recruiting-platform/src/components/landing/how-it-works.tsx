"use client"

import { motion } from "framer-motion"
import { UserPlus, FileSearch, Handshake, TrendingUp } from "lucide-react"

const steps = [
    {
        icon: <UserPlus className="w-8 h-8 text-black" />,
        title: "Create Account",
        description: "Sign up in seconds and set up your company profile with your branding and hiring preferences."
    },
    {
        icon: <FileSearch className="w-8 h-8 text-black" />,
        title: "Post a Job",
        description: "Use our AI to generate perfect job descriptions and instantly distribute them to top job boards."
    },
    {
        icon: <TrendingUp className="w-8 h-8 text-black" />,
        title: "AI Screening",
        description: "Watch as our AI automatically parses resumes, ranks candidates, and highlights top matches."
    },
    {
        icon: <Handshake className="w-8 h-8 text-black" />,
        title: "Hire the Best",
        description: "Interview your top choices and make offers with confidence, reducing time-to-hire by 50%."
    }
]

export function HowItWorks() {
    return (
        <section className="py-24 bg-zinc-950 relative overflow-hidden">
            <div className="container mx-auto px-4 lg:px-6 relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-20">
                    <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white">
                        How <span className="text-yellow-500">CROOt</span> Works
                    </h2>
                    <p className="text-lg text-zinc-400">
                        Streamline your hiring process in four simple steps modeled for efficiency and precision.
                    </p>
                </div>

                <div className="relative grid md:grid-cols-4 gap-8">
                    {/* Connecting Line (Desktop) */}
                    <div className="hidden md:block absolute top-12 left-0 w-full h-0.5 bg-gradient-to-r from-zinc-800 via-yellow-500/50 to-zinc-800" />

                    {steps.map((step, i) => (
                        <motion.div
                            key={i}
                            className="relative flex flex-col items-center text-center"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.2 }}
                        >
                            <div className="relative mb-6">
                                <div className="w-24 h-24 rounded-full bg-zinc-900 border-4 border-zinc-950 flex items-center justify-center z-10 relative shadow-xl shadow-yellow-900/10">
                                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-yellow-400 to-amber-600 flex items-center justify-center shadow-inner">
                                        {step.icon}
                                    </div>
                                </div>
                                {/* Number Badge */}
                                <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-zinc-800 border-2 border-zinc-950 flex items-center justify-center text-sm font-bold text-yellow-500">
                                    {i + 1}
                                </div>
                            </div>

                            <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                            <p className="text-zinc-400 leading-relaxed text-sm">
                                {step.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
