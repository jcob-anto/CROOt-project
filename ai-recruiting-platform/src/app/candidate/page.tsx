import { JobCard } from "@/components/candidate/job-card"
import { prisma } from "@/lib/prisma"
import { auth } from "@/auth"
import { StarBackground } from "@/components/ui/star-background"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CheckCircle2, Trophy, Clock, Search, Target, Sparkles } from "lucide-react"

export default async function CandidateDashboard() {
    const session = await auth()
    const user = session?.user

    // Fetch recent active jobs
    const jobs = await prisma.jobPosting.findMany({
        where: { isActive: true },
        orderBy: { createdAt: "desc" },
        take: 6,
        include: { recruiter: { select: { name: true } } }
    })

    // Fetch user's applications to determine status
    let appliedJobIds: string[] = []
    let applicationCount = 0
    if (user?.email) {
        const dbUser = await prisma.user.findUnique({
            where: { email: user.email },
            include: { candidateProfile: { include: { applications: { select: { jobId: true } } } } }
        })

        if (dbUser?.candidateProfile) {
            appliedJobIds = dbUser.candidateProfile.applications.map(app => app.jobId)
            applicationCount = appliedJobIds.length
        }
    }

    return (
        <div className="min-h-screen bg-black text-foreground relative overflow-hidden">
            <StarBackground />

            <div className="relative z-10 p-8 space-y-8 max-w-7xl mx-auto">
                {/* Welcome Header */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-white/10 pb-6">
                    <div>
                        <h1 className="text-4xl font-bold tracking-tight text-white mb-2">Hello, <span className="text-yellow-500">{user?.name}</span> 👋</h1>
                        <p className="text-zinc-400">Your competitive advantage starts here. Profile Strength: <span className="text-green-500 font-bold">High</span></p>
                    </div>
                </div>

                <div className="grid gap-6 md:grid-cols-7 h-full">
                    {/* Left Sidebar - Status & Strength */}
                    <div className="col-span-1 md:col-span-2 space-y-6">
                        {/* Profile Strength Card */}
                        <Card className="bg-zinc-900/50 border-white/10 backdrop-blur-md overflow-hidden relative">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-500/10 rounded-full blur-2xl -mr-10 -mt-10" />
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2 text-white">
                                    <Trophy className="w-5 h-5 text-yellow-500" />
                                    Profile Rank
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="flex flex-col items-center justify-center py-4">
                                    <div className="w-32 h-32 rounded-full border-4 border-yellow-500/20 border-t-yellow-500 flex items-center justify-center relative shadow-[0_0_20px_rgba(234,179,8,0.1)]">
                                        <div className="text-center">
                                            <span className="text-3xl font-bold text-white">Top 5%</span>
                                            <p className="text-[10px] text-zinc-500 uppercase tracking-widest mt-1">Percentile</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="space-y-3 mt-4">
                                    <div className="flex items-center gap-2 text-sm text-zinc-300">
                                        <CheckCircle2 className="w-4 h-4 text-green-500" /> Resume Parsed
                                    </div>
                                    <div className="flex items-center gap-2 text-sm text-zinc-300">
                                        <CheckCircle2 className="w-4 h-4 text-green-500" /> Skills Verified
                                    </div>
                                    <div className="flex items-center gap-2 text-sm text-zinc-300">
                                        <div className="w-4 h-4 border border-zinc-600 rounded-full" /> 2 References Missing
                                    </div>
                                </div>
                                <Button className="w-full mt-6 bg-white/5 hover:bg-white/10 text-white border border-white/10">Improve Profile</Button>
                            </CardContent>
                        </Card>

                        {/* Application Stats */}
                        <Card className="bg-zinc-900/50 border-white/10 backdrop-blur-md">
                            <CardHeader>
                                <CardTitle className="text-white text-base">My Applications</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="flex justify-between items-center p-3 rounded-lg bg-white/5">
                                    <span className="text-zinc-400">Total Applied</span>
                                    <span className="text-xl font-bold text-white">{applicationCount}</span>
                                </div>
                                <div className="flex justify-between items-center p-3 rounded-lg bg-white/5 border border-yellow-500/20">
                                    <span className="text-yellow-500 font-medium">Interviews</span>
                                    <span className="text-xl font-bold text-yellow-500">0</span>
                                </div>
                                <div className="flex justify-between items-center p-3 rounded-lg bg-white/5">
                                    <span className="text-zinc-400">Pending Review</span>
                                    <span className="text-xl font-bold text-white">{applicationCount}</span>
                                </div>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Main Content - Job Feed */}
                    <div className="col-span-1 md:col-span-5 space-y-6">
                        {/* Featured Jobs Section */}
                        <div className="flex justify-between items-center">
                            <h2 className="text-xl font-semibold text-white flex items-center gap-2">
                                <Sparkles className="w-5 h-5 text-yellow-500" /> Recommended For You
                            </h2>
                            <Button variant="link" className="text-yellow-500 hover:text-yellow-400">View All Jobs</Button>
                        </div>

                        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                            {jobs.map((job) => (
                                <JobCard
                                    key={job.id}
                                    // @ts-ignore: Prisma type issue
                                    job={job}
                                    hasApplied={appliedJobIds.includes(job.id)}
                                />
                            ))}
                            {jobs.length === 0 && (
                                <div className="col-span-full border border-dashed border-zinc-800 rounded-xl p-12 text-center text-zinc-500">
                                    <div className="mx-auto w-16 h-16 bg-zinc-900/50 rounded-full flex items-center justify-center mb-4">
                                        <Search className="w-8 h-8 opacity-20" />
                                    </div>
                                    <p>No active jobs found matching your profile right now.</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
