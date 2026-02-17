"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { ArrowRight, CheckCircle2, Sparkles, Search, Bell, Plus, Play } from "lucide-react"

export function LandingHero() {
    return (
        <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
                <div className="absolute inset-0 bg-grid [mask-image:linear-gradient(to_bottom,black,transparent)]" />
                <motion.div
                    className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full bg-yellow-600/10 blur-[100px]"
                    animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0], x: [0, 50, 0], y: [0, 30, 0] }}
                    transition={{ duration: 20, repeat: Infinity, repeatType: "reverse" }}
                />
                <motion.div
                    className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] rounded-full bg-amber-600/10 blur-[120px]"
                    animate={{ scale: [1, 1.5, 1], rotate: [0, -60, 0], x: [0, -30, 0], y: [0, 50, 0] }}
                    transition={{ duration: 25, repeat: Infinity, repeatType: "reverse" }}
                />
            </div>

            {/* Spotlight Effect - Gold/Copper */}
            <div className="absolute top-0 left-0 right-0 h-[500px] bg-gradient-to-b from-yellow-600/10 via-orange-600/5 to-transparent blur-3xl -z-10" />

            <div className="container mx-auto px-4 lg:px-6 relative z-10">
                <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-yellow-500/10 border border-yellow-500/20 text-yellow-200 text-sm font-medium mb-6 shadow-lg shadow-yellow-500/10 backdrop-blur-md">
                            <Sparkles className="w-4 h-4 text-yellow-400" />
                            <span className="bg-clip-text text-transparent bg-gradient-to-r from-yellow-200 to-amber-400">AI-Powered Recruiting Suite v2.0</span>
                        </div>
                    </motion.div>

                    <motion.h1
                        className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tight mb-8"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                    >
                        <span className="block text-white mb-2">Unlock Potential.</span>
                        <span className="block bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 via-amber-500 to-yellow-400 animate-gradient-x pb-2">
                            Hire the Top 1%
                        </span>
                    </motion.h1>

                    <motion.p
                        className="text-xl md:text-2xl text-amber-100/60 mb-10 max-w-2xl leading-relaxed"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                    >
                        Automate resume screening, rank candidates instantly, and find your perfect match with our advanced diverse-aware AI algorithms.
                    </motion.p>

                    <motion.div
                        className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                    >
                        <Link href="/register?role=RECRUITER">
                            <Button size="lg" className="relative group w-full sm:w-auto h-14 px-8 text-lg bg-yellow-500 text-black hover:bg-yellow-400 overflow-hidden transition-all shadow-xl shadow-yellow-500/20">
                                <span className="relative z-10 flex items-center font-bold">
                                    Start Hiring Now <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                </span>
                                <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 via-amber-400 to-yellow-400 opacity-0 group-hover:opacity-50 transition-opacity" />
                            </Button>
                        </Link>
                        <Link href="/register?role=CANDIDATE">
                            <Button size="lg" variant="outline" className="w-full sm:w-auto h-14 px-8 text-lg border-yellow-500/30 bg-yellow-950/20 hover:bg-yellow-950/40 text-yellow-100 backdrop-blur-sm">
                                Find a Job
                            </Button>
                        </Link>
                    </motion.div>

                    <motion.div
                        className="mt-12 flex items-center justify-center gap-8 text-sm text-amber-200/40"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.5, delay: 0.5 }}
                    >
                        <div className="flex items-center gap-2">
                            <CheckCircle2 className="w-5 h-5 text-yellow-500" />
                            <span>No Credit Card Req.</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <CheckCircle2 className="w-5 h-5 text-yellow-500" />
                            <span>14-Day Free Trial</span>
                        </div>
                    </motion.div>

                    {/* Dashboard Mockup with Floating Elements */}
                    <motion.div
                        className="mt-24 relative w-full max-w-6xl mx-auto perspective-1000"
                        initial={{ opacity: 0, rotateX: 20, y: 50 }}
                        animate={{ opacity: 1, rotateX: 0, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.6 }}
                    >
                        {/* Floating Badge 1 - Left */}
                        <motion.div
                            className="absolute -left-12 top-20 z-20 bg-black/80 backdrop-blur-xl border border-yellow-500/30 p-4 rounded-2xl shadow-2xl flex items-center gap-3"
                            animate={{ y: [0, -20, 0] }}
                            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                        >
                            <div className="w-10 h-10 rounded-full bg-yellow-500/20 flex items-center justify-center">
                                <CheckCircle2 className="w-6 h-6 text-yellow-400" />
                            </div>
                            <div>
                                <div className="text-sm font-bold text-yellow-100">Match Found</div>
                                <div className="text-xs text-yellow-500/80">98% Compatibility</div>
                            </div>
                        </motion.div>

                        {/* Floating Badge 2 - Right */}
                        <motion.div
                            className="absolute -right-8 top-40 z-20 bg-black/80 backdrop-blur-xl border border-yellow-500/30 p-4 rounded-2xl shadow-2xl flex items-center gap-3"
                            animate={{ y: [0, 20, 0] }}
                            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                        >
                            <div className="w-10 h-10 rounded-full bg-amber-500/20 flex items-center justify-center">
                                <Sparkles className="w-6 h-6 text-amber-400" />
                            </div>
                            <div>
                                <div className="text-sm font-bold text-amber-100">AI Analysis</div>
                                <div className="text-xs text-amber-500/80">Top 1% Candidate</div>
                            </div>
                        </motion.div>

                        <div className="relative rounded-xl border border-yellow-500/20 bg-black/40 shadow-2xl backdrop-blur-md overflow-hidden ring-1 ring-yellow-500/10 group">
                            <div className="absolute inset-0 bg-gradient-to-tr from-yellow-500/5 via-transparent to-amber-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                            {/* AI Scanning Effect */}
                            <motion.div
                                className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-yellow-400 to-transparent z-30 opacity-20"
                                animate={{ top: ["0%", "100%", "0%"] }}
                                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                            />

                            <div className="rounded-lg w-full aspect-[16/9] flex flex-col relative overflow-hidden bg-zinc-950/80">
                                {/* Mock Header */}
                                <div className="h-12 border-b border-white/5 bg-white/5 flex items-center px-4 gap-4 justify-between">
                                    <div className="flex items-center gap-2">
                                        <div className="w-3 h-3 rounded-full bg-red-500/80" />
                                        <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                                        <div className="w-3 h-3 rounded-full bg-green-500/80" />
                                    </div>
                                    <div className="flex-1 max-w-sm mx-auto h-6 bg-white/5 rounded-full flex items-center px-3 relative overflow-hidden group/search">
                                        <Search className="w-3 h-3 text-white/20 mr-2" />
                                        <div className="w-20 h-2 bg-white/10 rounded-full" />
                                    </div>
                                    <div className="flex gap-2">
                                        <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center">
                                            <Bell className="w-3 h-3 text-white/40" />
                                        </div>
                                        <div className="w-6 h-6 rounded-full bg-gradient-to-r from-yellow-500 to-amber-500" />
                                    </div>
                                </div>

                                <div className="flex-1 flex overflow-hidden">
                                    {/* Mock Sidebar */}
                                    <div className="w-48 border-r border-white/10 bg-white/5 p-4 flex flex-col gap-3 hidden sm:flex">
                                        {["Dashboard", "Jobs", "Candidates", "Interviews", "Analytics"].map((item, i) => (
                                            <div key={item} className={`h-8 rounded-md flex items-center px-2 gap-2 ${i === 2 ? "bg-yellow-500/10 text-yellow-400 border border-yellow-500/20" : "text-muted-foreground hover:bg-white/5 transition-colors"}`}>
                                                <div className={`w-4 h-4 rounded ${i === 2 ? "bg-yellow-500" : "bg-white/10"}`} />
                                                <div className={`h-2 rounded-full ${i === 2 ? "w-20 bg-yellow-500/40" : "w-16 bg-white/10"}`} />
                                            </div>
                                        ))}
                                    </div>

                                    {/* Mock Main Content - Candidate List */}
                                    <div className="flex-1 p-6 flex flex-col gap-4 relative">
                                        <div className="flex justify-between items-center mb-2">
                                            <div>
                                                <div className="h-6 w-32 bg-white/10 rounded-md mb-2" />
                                                <div className="h-3 w-48 bg-white/5 rounded-md" />
                                            </div>
                                            <div className="h-9 w-28 bg-yellow-500 rounded-md shadow-lg shadow-yellow-500/20 flex items-center justify-center text-black font-bold text-xs">
                                                <Plus className="w-3 h-3 mr-1" /> Import
                                            </div>
                                        </div>

                                        {/* Candidate Rows - Staggered Animation */}
                                        <motion.div
                                            initial="hidden"
                                            animate="visible"
                                            variants={{
                                                hidden: { opacity: 0 },
                                                visible: {
                                                    opacity: 1,
                                                    transition: { staggerChildren: 0.1 }
                                                }
                                            }}
                                            className="flex flex-col gap-3"
                                        >
                                            {[
                                                { name: "Alex Chen", role: "Senior R. Engineer", score: "98%", color: "text-yellow-400", skills: ["React", "Node", "AI"] },
                                                { name: "Sarah Jones", role: "Product Manager", score: "92%", color: "text-amber-400", skills: ["Product", "Agile"] },
                                                { name: "Michael T.", role: "UX Designer", score: "88%", color: "text-orange-400", skills: ["Figma", "UI/UX"] },
                                            ].map((candidate, i) => (
                                                <motion.div
                                                    key={i}
                                                    variants={{
                                                        hidden: { opacity: 0, x: -20 },
                                                        visible: { opacity: 1, x: 0 }
                                                    }}
                                                    className="h-16 rounded-xl border border-white/5 bg-white/5 p-4 flex items-center justify-between hover:bg-white/10 transition-all hover:scale-[1.01] hover:shadow-lg cursor-pointer group/row relative overflow-hidden"
                                                >
                                                    <div className="absolute inset-0 bg-gradient-to-r from-yellow-500/5 to-transparent opacity-0 group-hover/row:opacity-100 transition-opacity" />
                                                    <div className="flex items-center gap-4 relative z-10">
                                                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-neutral-800 to-neutral-700 ring-1 ring-white/10 flex items-center justify-center text-[10px] text-white/40 font-bold">
                                                            {candidate.name.charAt(0)}
                                                        </div>
                                                        <div>
                                                            <div className="h-3 w-24 bg-white/20 rounded-sm mb-1.5 group-hover/row:bg-white/30 transition-colors" />
                                                            <div className="h-2 w-32 bg-white/10 rounded-sm" />
                                                        </div>
                                                    </div>
                                                    <div className="flex items-center gap-6 relative z-10">
                                                        <div className="hidden sm:flex gap-2">
                                                            {candidate.skills.slice(0, 2).map(skill => (
                                                                <div key={skill} className="px-1.5 py-0.5 rounded-md bg-white/5 border border-white/5 text-[9px] text-white/40">{skill}</div>
                                                            ))}
                                                        </div>
                                                        <div className={`px-2 py-1 rounded-full bg-white/5 border border-white/10 font-mono font-bold text-xs ${candidate.color} shadow-[0_0_10px_rgba(234,179,8,0.1)] group-hover/row:shadow-[0_0_15px_rgba(234,179,8,0.3)] transition-shadow`}>
                                                            {candidate.score}
                                                        </div>
                                                    </div>
                                                </motion.div>
                                            ))}
                                        </motion.div>

                                        {/* "Live" Toast Notification */}
                                        <motion.div
                                            initial={{ opacity: 0, y: 20, scale: 0.9 }}
                                            animate={{ opacity: 1, y: 0, scale: 1 }}
                                            transition={{ delay: 2.5, duration: 0.5 }}
                                            className="absolute bottom-4 right-4 bg-zinc-900 border border-yellow-500/20 p-3 rounded-lg shadow-2xl flex items-center gap-3 z-20 max-w-[200px]"
                                        >
                                            <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center">
                                                <Play className="w-3 h-3 text-green-400 fill-current" />
                                            </div>
                                            <div>
                                                <div className="text-xs font-bold text-white">New Applic...</div>
                                                <div className="text-[10px] text-zinc-400">Just now • 95% Match</div>
                                            </div>
                                        </motion.div>

                                        {/* AI Analysis Box */}
                                        <div className="mt-auto rounded-xl bg-gradient-to-r from-yellow-900/20 to-amber-900/20 border border-yellow-500/10 p-3 flex gap-3 items-center relative overflow-hidden group/ai">
                                            <div className="absolute inset-0 bg-yellow-500/5 animate-pulse" />

                                            {/* Animated waveforms */}
                                            <div className="absolute bottom-0 left-0 right-0 h-8 flex items-end justify-center gap-0.5 opacity-20">
                                                {[...Array(20)].map((_, i) => (
                                                    <motion.div
                                                        key={i}
                                                        className="w-1 bg-yellow-500"
                                                        animate={{ height: ["20%", "60%", "30%", "80%", "20%"] }}
                                                        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut", delay: i * 0.1 }}
                                                    />
                                                ))}
                                            </div>

                                            <div className="w-8 h-8 rounded-full bg-yellow-500/10 flex items-center justify-center relative z-10 group-hover/ai:scale-110 transition-transform">
                                                <Sparkles className="w-4 h-4 text-yellow-500" />
                                            </div>
                                            <div className="flex-1 relative z-10">
                                                <div className="h-2 w-3/4 bg-yellow-200/20 rounded-full mb-1.5" />
                                                <div className="h-1.5 w-1/2 bg-yellow-200/10 rounded-full" />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        {/* Glow effect behind */}
                        <div className="absolute -inset-4 bg-gradient-to-r from-yellow-600/20 to-amber-600/20 blur-3xl -z-10 rounded-[2rem]" />
                    </motion.div>
                </div>
            </div >
        </section >
    )
}
