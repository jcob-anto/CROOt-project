"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import Link from "next/link"
import { toast } from "sonner"
import { motion } from "framer-motion"
import { Star } from "lucide-react"
import { signIn } from "next-auth/react"

export default function LoginPage() {
    const router = useRouter()
    const [isLoading, setIsLoading] = useState(false)

    async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault()
        setIsLoading(true)

        const formData = new FormData(event.currentTarget)
        const email = formData.get("email") as string
        const password = formData.get("password") as string

        try {
            const result = await signIn("credentials", {
                email,
                password,
                redirect: false,
            })

            if (result?.error) {
                throw new Error("Invalid email or password")
            }

            toast.success("Logged in successfully")
            router.push("/") // Redirect to home or dashboard
            router.refresh()
        } catch (error) {
            toast.error(error instanceof Error ? error.message : "Something went wrong")
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <div className="min-h-screen grid lg:grid-cols-2">
            {/* Left Side - Form */}
            <div className="flex items-center justify-center p-8 bg-black relative overflow-hidden">
                {/* Background Decor */}
                <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] rounded-full bg-amber-900/10 blur-[100px] pointer-events-none" />

                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5 }}
                    className="w-full max-w-md space-y-8 relative z-10"
                >
                    <div className="text-center">
                        <Link href="/" className="inline-block mb-8 hover:scale-105 transition-transform">
                            <div className="flex items-center gap-2 justify-center">
                                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-yellow-500 to-amber-600 flex items-center justify-center shadow-lg shadow-yellow-500/20">
                                    <span className="font-bold text-black text-xl">C</span>
                                </div>
                                <span className="font-bold text-2xl tracking-tight text-white">CROOt</span>
                            </div>
                        </Link>
                        <h1 className="text-3xl font-bold tracking-tight text-white">Welcome back</h1>
                        <p className="text-zinc-400 mt-2">
                            Enter your credentials to access your workspace.
                        </p>
                    </div>

                    <form onSubmit={onSubmit} className="space-y-5">
                        <div className="space-y-2">
                            <Label htmlFor="email" className="text-zinc-300">Email</Label>
                            <Input
                                id="email"
                                name="email"
                                type="email"
                                placeholder="name@example.com"
                                required
                                className="bg-white/5 border-white/10 focus:border-yellow-500/50 focus:ring-yellow-500/20 h-12 text-white placeholder:text-white/20"
                            />
                        </div>
                        <div className="space-y-2">
                            <div className="flex items-center justify-between">
                                <Label htmlFor="password" className="text-zinc-300">Password</Label>
                                <Link href="#" className="text-sm font-medium text-yellow-500 hover:text-yellow-400 hover:underline">
                                    Forgot password?
                                </Link>
                            </div>
                            <Input
                                id="password"
                                name="password"
                                type="password"
                                required
                                className="bg-white/5 border-white/10 focus:border-yellow-500/50 focus:ring-yellow-500/20 h-12 text-white placeholder:text-white/20"
                            />
                        </div>

                        <Button
                            type="submit"
                            disabled={isLoading}
                            className="w-full h-12 bg-yellow-500 hover:bg-yellow-400 text-black font-bold text-lg shadow-lg shadow-yellow-500/20 transition-all hover:scale-[1.02]"
                        >
                            {isLoading ? "Signing in..." : "Sign In"}
                        </Button>
                    </form>

                    <div className="relative">
                        <div className="absolute inset-0 flex items-center">
                            <span className="w-full border-t border-white/10" />
                        </div>
                        <div className="relative flex justify-center text-xs uppercase">
                            <span className="bg-black px-2 text-zinc-500">Or continue with</span>
                        </div>
                    </div>

                    <p className="text-center text-sm text-zinc-400">
                        Don&apos;t have an account?{" "}
                        <Link href="/register" className="font-semibold text-yellow-500 hover:text-yellow-400 hover:underline">
                            Create an account
                        </Link>
                    </p>
                </motion.div>
            </div>

            {/* Right Side - Branding/Testimonial */}
            <div className="hidden lg:flex flex-col justify-between bg-zinc-950 relative overflow-hidden p-12 lg:p-16">
                <div className="absolute inset-0">
                    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=2032&auto=format&fit=crop')] bg-cover bg-center opacity-20 grayscale mix-blend-overlay" />
                    <div className="absolute inset-0 bg-gradient-to-bl from-amber-500/20 via-zinc-900/90 to-black" />
                    <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-black to-transparent" />
                </div>

                <div className="relative z-10">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-yellow-500/10 border border-yellow-500/20 text-yellow-500 text-sm font-medium mb-6 backdrop-blur-md">
                        <Star className="w-4 h-4 fill-current" />
                        <span>Join 10,000+ Leaders</span>
                    </div>
                </div>

                <div className="relative z-10 max-w-xl">
                    <blockquote className="space-y-8">
                        <p className="text-3xl font-medium leading-relaxed text-white">
                            &ldquo;The efficiency we&apos;ve gained with CROOt is immeasurable. It&apos;s not just a tool; it&apos;s a strategic advantage in the talent war.&rdquo;
                        </p>
                        <footer className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-yellow-500 to-amber-600 p-[1px]">
                                <div className="w-full h-full rounded-full bg-zinc-900 flex items-center justify-center text-xs font-bold text-white">
                                    MJ
                                </div>
                            </div>
                            <div>
                                <div className="font-bold text-white text-lg">Michael Jordan</div>
                                <div className="text-yellow-500/80 text-sm font-medium">CEO, TechFlow</div>
                            </div>
                        </footer>
                    </blockquote>
                </div>
            </div>
        </div>
    )
}
