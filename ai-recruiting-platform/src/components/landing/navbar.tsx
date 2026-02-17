"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { motion, useScroll, useMotionValueEvent } from "framer-motion"
import { useState } from "react"
import { Menu, X } from "lucide-react"

export function LandingNavbar() {
    const { scrollY } = useScroll()
    const [isScrolled, setIsScrolled] = useState(false)
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

    useMotionValueEvent(scrollY, "change", (latest) => {
        setIsScrolled(latest > 50)
    })

    return (
        <motion.header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? "bg-background/80 backdrop-blur-md border-b" : "bg-transparent"
                }`}
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5 }}
        >
            <div className="container mx-auto px-4 lg:px-6 h-16 flex items-center justify-between">
                <Link href="/" className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-yellow-500 to-amber-600 flex items-center justify-center">
                        <span className="font-bold text-black">C</span>
                    </div>
                    <span className="font-bold text-xl tracking-tight">CROOt</span>
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-8">
                    {["Features", "How it Works", "Pricing", "About"].map((item) => (
                        <Link
                            key={item}
                            href={`#${item.toLowerCase().replace(" ", "-")}`}
                            className="text-sm font-medium text-muted-foreground hover:text-yellow-400 transition-colors"
                        >
                            {item}
                        </Link>
                    ))}
                </nav>

                <div className="hidden md:flex items-center gap-4">
                    <Link href="/login">
                        <Button variant="ghost" className="text-sm font-medium hover:text-yellow-400 hover:bg-yellow-500/10">
                            Sign In
                        </Button>
                    </Link>
                    <Link href="/register">
                        <Button className="text-sm font-medium bg-yellow-500 text-black hover:bg-yellow-400 shadow-lg shadow-yellow-500/20">
                            Get Started
                        </Button>
                    </Link>
                </div>

                {/* Mobile Menu Toggle */}
                <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
                    {mobileMenuOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Nav */}
            {mobileMenuOpen && (
                <motion.div
                    className="md:hidden absolute top-16 left-0 right-0 bg-background border-b p-4 flex flex-col gap-4 shadow-lg"
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <Link href="#features" className="text-sm font-medium p-2 hover:bg-muted rounded">
                        Features
                    </Link>
                    <Link href="#pricing" className="text-sm font-medium p-2 hover:bg-muted rounded">
                        Pricing
                    </Link>
                    <Link href="/login" className="w-full">
                        <Button variant="outline" className="w-full">Login</Button>
                    </Link>
                    <div className="md:hidden flex items-center gap-4">
                        <Link href="/register">
                            <Button className="w-full bg-gradient-to-r from-yellow-500 to-amber-600 text-black font-bold">
                                Get Started
                            </Button>
                        </Link>
                    </div>
                </motion.div>
            )}
        </motion.header>
    )
}
