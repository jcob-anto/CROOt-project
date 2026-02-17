import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Plus, Briefcase, Users, Calendar, TrendingUp, Search, Bell, Activity } from "lucide-react"
import { prisma } from "@/lib/prisma"
import { auth } from "@/auth"
import { StarBackground } from "@/components/ui/star-background"
// import { motion } from "framer-motion" // Server Component, can't use frame-motion directly on page root, using client components or class animations

export default async function RecruiterDashboard() {
    const session = await auth()
    const user = session?.user

    if (!user || !user.email) return null

    const dbUser = await prisma.user.findUnique({
        where: { email: user.email }
    })

    if (!dbUser) return null;

    const jobCount = await prisma.jobPosting.count({
        where: { recruiterId: dbUser.id }
    })

    const activeJobCount = await prisma.jobPosting.count({
        where: { recruiterId: dbUser.id, isActive: true }
    })

    return (
        <div className="min-h-screen bg-black text-foreground relative overflow-hidden">
            <StarBackground />

            <div className="relative z-10 p-8 space-y-8 max-w-7xl mx-auto">
                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-white/10 pb-6">
                    <div>
                        <h1 className="text-4xl font-bold tracking-tight text-white mb-2">Dashboard</h1>
                        <p className="text-zinc-400">Welcome back, <span className="text-yellow-500 font-semibold">{user.name}</span>. Here&apos;s your hiring overview.</p>
                    </div>
                    <div className="flex gap-3">
                        <Button variant="outline" className="border-white/10 bg-white/5 hover:bg-white/10 text-zinc-300">
                            <Bell className="w-4 h-4 mr-2" /> Notifications
                        </Button>
                        <Link href="/recruiter/jobs/create">
                            <Button className="bg-yellow-500 hover:bg-yellow-400 text-black font-bold shadow-lg shadow-yellow-500/20">
                                <Plus className="mr-2 h-4 w-4" /> Post New Job
                            </Button>
                        </Link>
                    </div>
                </div>

                {/* Stats Grid */}
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                    <StatCard
                        title="Active Jobs"
                        value={activeJobCount.toString()}
                        subtitle={`Total Posted: ${jobCount}`}
                        icon={Briefcase}
                        color="yellow"
                    />
                    <StatCard
                        title="Total Candidates"
                        value="128"
                        subtitle="+12% from last week"
                        icon={Users}
                        color="amber"
                    />
                    <StatCard
                        title="Interviews"
                        value="8"
                        subtitle="Scheduled this week"
                        icon={Calendar}
                        color="orange"
                    />
                    <StatCard
                        title="Time to Hire"
                        value="14 Days"
                        subtitle="Top 5% Industry Speed"
                        icon={TrendingUp}
                        color="green"
                    />
                </div>

                {/* Main Content Grid */}
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7 h-full">
                    {/* Recent Jobs / Chart Area */}
                    <Card className="col-span-1 lg:col-span-4 bg-zinc-900/50 border-white/10 backdrop-blur-md">
                        <CardHeader>
                            <CardTitle className="text-white">Live Job Performance</CardTitle>
                            <CardDescription className="text-zinc-400">Real-time view of your active listings</CardDescription>
                        </CardHeader>
                        <CardContent>
                            {/* Placeholder generic graph using CSS */}
                            <div className="h-[200px] w-full flex items-end justify-between gap-2 mt-4 px-2">
                                {[35, 45, 30, 60, 75, 50, 65, 80, 70, 90, 65, 55].map((height, i) => (
                                    <div key={i} className="w-full bg-gradient-to-t from-yellow-500/50 to-yellow-500/10 rounded-t-sm hover:from-yellow-400 hover:to-yellow-500/20 transition-all cursor-pointer relative group" style={{ height: `${height}%` }}>
                                        <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-zinc-800 text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity text-white border border-white/10 pointer-events-none">
                                            {height} Apps
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div className="flex justify-between text-xs text-zinc-500 mt-2 px-2">
                                <span>Jan 01</span>
                                <span>Recent 12 Weeks</span>
                                <span>Today</span>
                            </div>

                            <div className="mt-8 space-y-4">
                                <h4 className="text-sm font-semibold text-zinc-300">Quick Actions</h4>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="p-4 rounded-lg bg-white/5 border border-white/5 hover:border-yellow-500/50 hover:bg-white/10 transition-colors cursor-pointer group">
                                        <div className="flex items-center gap-3">
                                            <div className="p-2 rounded-md bg-yellow-500/10 text-yellow-500 group-hover:bg-yellow-500 group-hover:text-black transition-colors">
                                                <Search className="w-4 h-4" />
                                            </div>
                                            <div>
                                                <div className="text-sm font-medium text-white">Talent Search</div>
                                                <div className="text-xs text-zinc-500">Find new candidates</div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="p-4 rounded-lg bg-white/5 border border-white/5 hover:border-amber-500/50 hover:bg-white/10 transition-colors cursor-pointer group">
                                        <div className="flex items-center gap-3">
                                            <div className="p-2 rounded-md bg-amber-500/10 text-amber-500 group-hover:bg-amber-500 group-hover:text-black transition-colors">
                                                <Activity className="w-4 h-4" />
                                            </div>
                                            <div>
                                                <div className="text-sm font-medium text-white">Analytics</div>
                                                <div className="text-xs text-zinc-500">View performance</div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Recent Activity / Applications */}
                    <Card className="col-span-1 lg:col-span-3 bg-zinc-900/50 border-white/10 backdrop-blur-md flex flex-col">
                        <CardHeader>
                            <CardTitle className="text-white">Recent Activity</CardTitle>
                            <CardDescription className="text-zinc-400">Latest updates from your candidates</CardDescription>
                        </CardHeader>
                        <CardContent className="flex-1">
                            <div className="space-y-6">
                                {/* Mock Activity Feed */}
                                {[
                                    { user: "Alex Chen", action: "applied for", job: "Senior React Engineer", time: "2m ago", initial: "A", color: "bg-blue-500" },
                                    { user: "Sarah Jones", action: "completed interview for", job: "Product Manager", time: "1h ago", initial: "S", color: "bg-purple-500" },
                                    { user: "Michael T.", action: "messaged you about", job: "UX Designer", time: "3h ago", initial: "M", color: "bg-green-500" },
                                    { user: "System", action: "AI Ranking updated for", job: "Backend Lead", time: "5h ago", initial: "AI", color: "bg-yellow-500" },
                                ].map((item, i) => (
                                    <div key={i} className="flex gap-4 items-start relative pb-6 border-l border-white/10 last:border-0 pl-6 last:pb-0">
                                        <div className={`absolute -left-[5px] top-0 w-2.5 h-2.5 rounded-full ${i === 0 ? 'bg-yellow-500 animate-pulse' : 'bg-zinc-700'}`} />
                                        <div className="flex-1">
                                            <p className="text-sm text-zinc-300">
                                                <span className="font-semibold text-white">{item.user}</span> {item.action} <span className="text-yellow-500">{item.job}</span>
                                            </p>
                                            <p className="text-xs text-zinc-500 mt-1">{item.time}</p>
                                        </div>
                                    </div>
                                ))}

                                <Button variant="ghost" className="w-full text-zinc-400 hover:text-white hover:bg-white/5 mt-4">
                                    View All Activity
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}

function StatCard({ title, value, subtitle, icon: Icon, color }: any) {
    const colorCheck = {
        yellow: "text-yellow-500",
        amber: "text-amber-500",
        orange: "text-orange-500",
        green: "text-emerald-500"
    }[color as string] || "text-yellow-500"

    return (
        <Card className="bg-zinc-900/50 border-white/10 backdrop-blur-md hover:border-yellow-500/30 transition-colors group">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-zinc-300 group-hover:text-white transition-colors">{title}</CardTitle>
                <Icon className={`h-4 w-4 ${colorCheck}`} />
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold text-white">{value}</div>
                <p className="text-xs text-zinc-500">{subtitle}</p>
            </CardContent>
        </Card>
    )
}
