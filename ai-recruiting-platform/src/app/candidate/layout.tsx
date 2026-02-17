import { auth } from "@/auth"
import { redirect } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Home, Briefcase, User, FileText, LogOut } from "lucide-react"
import { signOut } from "@/auth"

export default async function CandidateLayout({
    children,
}: {
    children: React.ReactNode
}) {
    const session = await auth()

    if (session && session.user.role !== "CANDIDATE") {
        // redirect("/") 
    }

    return (
        <div className="flex h-screen bg-black">
            {/* Sidebar */}
            <aside className="w-64 bg-zinc-950 border-r border-yellow-500/20 hidden md:flex flex-col relative overflow-hidden">
                {/* Background Glow */}
                <div className="absolute top-0 right-0 w-full h-1/2 bg-gradient-to-b from-yellow-500/5 to-transparent pointer-events-none" />

                <div className="p-6 relative z-10">
                    <Link href="/" className="flex items-center gap-3 mb-8">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-yellow-500 to-amber-600 flex items-center justify-center shadow-lg shadow-yellow-500/20">
                            <span className="font-bold text-black text-lg">C</span>
                        </div>
                        <span className="text-xl font-bold text-white tracking-tight">CROOt</span>
                    </Link>

                    <div className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-4 px-2">
                        Candidate Portal
                    </div>
                </div>

                <nav className="flex-1 px-4 space-y-2 relative z-10">
                    <Link href="/candidate">
                        <Button variant="ghost" className="w-full justify-start text-base font-medium text-zinc-300 hover:text-yellow-500 hover:bg-yellow-500/10 transition-all">
                            <Home className="mr-3 h-5 w-5" />
                            Overview
                        </Button>
                    </Link>
                    <Link href="/candidate/profile">
                        <Button variant="ghost" className="w-full justify-start text-base font-medium text-zinc-300 hover:text-yellow-500 hover:bg-yellow-500/10 transition-all">
                            <User className="mr-3 h-5 w-5" />
                            My Profile
                        </Button>
                    </Link>
                    <div className="pt-4 mt-4 border-t border-white/10">
                        <div className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-2 px-2">
                            Jobs
                        </div>
                        <Link href="/candidate/jobs">
                            <Button variant="ghost" className="w-full justify-start text-base font-medium text-zinc-300 hover:text-yellow-500 hover:bg-yellow-500/10 transition-all">
                                <Briefcase className="mr-3 h-5 w-5" />
                                Find Jobs
                            </Button>
                        </Link>
                        <Link href="/candidate/applications">
                            <Button variant="ghost" className="w-full justify-start text-base font-medium text-zinc-300 hover:text-yellow-500 hover:bg-yellow-500/10 transition-all">
                                <FileText className="mr-3 h-5 w-5" />
                                Applications
                            </Button>
                        </Link>
                    </div>
                </nav>

                <div className="p-4 border-t border-white/10 relative z-10 bg-black/20">
                    <form action={async () => {
                        "use server"
                        await signOut()
                    }}>
                        <Button variant="outline" className="w-full border-white/10 bg-white/5 hover:bg-red-500/10 hover:text-red-500 hover:border-red-500/50 text-zinc-400 transition-all">
                            <LogOut className="mr-2 h-4 w-4" />
                            Sign Out
                        </Button>
                    </form>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-y-auto relative">
                {children}
            </main>
        </div>
    )
}
