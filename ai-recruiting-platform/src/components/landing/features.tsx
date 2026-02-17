"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { motion } from "framer-motion"
import { Bot, FileText, Search, ShieldCheck, Zap, BarChart, BrainCircuit, Target, Users, MessageSquare, BarChart3 } from "lucide-react"

const features = [
    {
        icon: <BrainCircuit className="w-6 h-6 text-yellow-400" />,
        title: "AI Resume Parsing",
        description: "Instantly extract skills, experience, and education from thousands of resumes with 99% accuracy.",
        gradient: "from-yellow-500/10 to-transparent"
    },
    {
        icon: <Target className="w-6 h-6 text-amber-400" />,
        title: "Smart Matching",
        description: "Our diverse-aware algorithms match candidates to jobs based on true potential, not just keywords.",
        gradient: "from-amber-500/10 to-transparent"
    },
    {
        icon: <Users className="w-6 h-6 text-yellow-400" />,
        title: "Bias Elimination",
        description: "Automatically redact personally identifiable information to ensure fair and merit-based hiring.",
        gradient: "from-yellow-500/10 to-transparent"
    },
    {
        icon: <Zap className="w-6 h-6 text-amber-400" />,
        title: "Instant Ranking",
        description: "Get a ranked list of top candidates seconds after posting a job. Save hours of screening time.",
        gradient: "from-amber-500/10 to-transparent"
    },
    {
        icon: <MessageSquare className="w-6 h-6 text-yellow-400" />,
        title: "Automated Outreach",
        description: "Engage top talent with personalized AI-generated emails and interview scheduling sequences.",
        gradient: "from-yellow-500/10 to-transparent"
    },
    {
        icon: <BarChart3 className="w-6 h-6 text-amber-400" />,
        title: "Advanced Analytics",
        description: "Track your hiring pipeline health, time-to-hire, and diversity metrics in real-time.",
        gradient: "from-amber-500/10 to-transparent"
    }
]

export function LandingFeatures() {
    return (
        <section id="features" className="py-24 bg-black relative overflow-hidden">
            <div className="absolute inset-0 bg-grid opacity-20" />

            <div className="container mx-auto px-4 lg:px-6 relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-yellow-200 via-amber-400 to-yellow-200">
                        Everything you need to hire differently
                    </h2>
                    <p className="text-lg text-amber-100/60">
                        Replace your entire recruiting stack with one intelligent platform designed for the future of work.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {features.map((feature, i) => (
                        <motion.div
                            key={i}
                            className="relative group p-8 rounded-2xl border border-white/5 bg-white/5 hover:bg-white/10 transition-colors overflow-hidden"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                        >
                            <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                            <div className="relative z-10">
                                <div className="mb-4 p-3 rounded-lg bg-black/50 w-fit border border-white/10 group-hover:border-yellow-500/30 transition-colors">
                                    {feature.icon}
                                </div>
                                <h3 className="text-xl font-bold mb-3 text-yellow-50">{feature.title}</h3>
                                <p className="text-amber-100/60 leading-relaxed">
                                    {feature.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
