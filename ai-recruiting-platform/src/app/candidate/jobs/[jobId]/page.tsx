import { prisma } from "@/lib/prisma"
import { notFound } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { StarBackground } from "@/components/ui/star-background"
import { MapPin, Briefcase, DollarSign, Clock, CheckCircle2, Building, ChevronLeft, Calendar } from "lucide-react"
import Link from "next/link"
import { auth } from "@/auth"

export default async function JobDetailsPage({ params }: { params: { jobId: string } }) {
    const job = await prisma.jobPosting.findUnique({
        where: { id: params.jobId },
        include: { recruiter: true }
    })

    if (!job) {
        notFound()
    }

    const session = await auth()

    // Mock application status check (in real app, query DB)
    const hasApplied = false;

    return (
        <div className="min-h-screen bg-black text-foreground relative overflow-hidden">
            <StarBackground />

            <div className="relative z-10 max-w-5xl mx-auto p-6 lg:p-10 space-y-8">
                {/* Back Link */}
                <Link href="/candidate/jobs" className="inline-flex items-center text-zinc-400 hover:text-white transition-colors">
                    <ChevronLeft className="w-4 h-4 mr-1" /> Back to Jobs
                </Link>

                {/* Header Section */}
                <div className="flex flex-col md:flex-row justify-between items-start gap-6 border-b border-white/10 pb-8">
                    <div className="flex gap-6">
                        <div className="w-20 h-20 rounded-xl bg-white/10 flex items-center justify-center text-3xl font-bold text-white shadow-lg shadow-white/5 border border-white/10">
                            {job.recruiter.name ? job.recruiter.name[0] : "C"}
                        </div>
                        <div>
                            <h1 className="text-3xl lg:text-4xl font-bold text-white tracking-tight">{job.title}</h1>
                            <div className="flex flex-wrap items-center gap-4 mt-3 text-zinc-400">
                                <span className="flex items-center gap-1.5"><Building className="w-4 h-4" /> {job.recruiter.name || "Company"}</span>
                                <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4" /> {job.location}</span>
                                <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" /> Posted {job.createdAt.toLocaleDateString()}</span>
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-col gap-3 min-w-[200px] w-full md:w-auto">
                        <Button className="h-12 text-lg font-bold bg-yellow-500 text-black hover:bg-yellow-400 shadow-xl shadow-yellow-500/20">
                            Apply Now
                        </Button>
                        <div className="text-center text-sm text-zinc-500 cursor-pointer hover:text-white">
                            Save for later
                        </div>
                    </div>
                </div>

                {/* Main Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Left Content */}
                    <div className="lg:col-span-2 space-y-8">
                        <section>
                            <h2 className="text-xl font-semibold text-white mb-4">Job Description</h2>
                            <div className="prose prose-invert prose-zinc max-w-none text-zinc-300 leading-relaxed">
                                <p>{job.description}</p>
                            </div>
                        </section>

                        <section>
                            <h2 className="text-xl font-semibold text-white mb-4">Requirements</h2>
                            <div className="space-y-3">
                                {job.requirements ? (
                                    <div className="text-zinc-300 whitespace-pre-wrap">{job.requirements}</div>
                                ) : (
                                    // Fallback if no specific requirements field yet (schema has it, but might be empty)
                                    <ul className="space-y-2">
                                        <li className="flex items-start gap-3 text-zinc-300">
                                            <CheckCircle2 className="w-5 h-5 text-yellow-500 flex-shrink-0 mt-0.5" />
                                            <span>Experience with modern web technologies</span>
                                        </li>
                                        <li className="flex items-start gap-3 text-zinc-300">
                                            <CheckCircle2 className="w-5 h-5 text-yellow-500 flex-shrink-0 mt-0.5" />
                                            <span>Strong problem-solving skills</span>
                                        </li>
                                    </ul>
                                )}
                            </div>
                        </section>

                        <section>
                            <h2 className="text-xl font-semibold text-white mb-4">Skills Required</h2>
                            <div className="flex flex-wrap gap-2">
                                {job.skills.split(",").map(skill => (
                                    <Badge key={skill} variant="secondary" className="bg-white/5 border border-white/10 text-zinc-200 px-3 py-1 text-sm font-normal">
                                        {skill.trim()}
                                    </Badge>
                                ))}
                            </div>
                        </section>
                    </div>

                    {/* Right Sidebar */}
                    <div className="space-y-6">
                        <Card className="bg-zinc-900/50 border-white/10 backdrop-blur-md">
                            <CardHeader>
                                <CardTitle className="text-white">Job Overview</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="flex items-start gap-3">
                                    <div className="p-2 rounded bg-white/5 text-zinc-400">
                                        <DollarSign className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <div className="text-sm text-zinc-500">Salary</div>
                                        <div className="font-semibold text-white">{job.salaryRange ? (job.salaryRange.includes("$") ? job.salaryRange.replace("$", "₹") : job.salaryRange) : "Competitive"}</div>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <div className="p-2 rounded bg-white/5 text-zinc-400">
                                        <Briefcase className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <div className="text-sm text-zinc-500">Job Type</div>
                                        <div className="font-semibold text-white capitalize">{job.jobType.replace("_", " ").toLowerCase()}</div>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <div className="p-2 rounded bg-white/5 text-zinc-400">
                                        <Calendar className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <div className="text-sm text-zinc-500">Posted</div>
                                        <div className="font-semibold text-white">{job.createdAt.toLocaleDateString()}</div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        <Card className="bg-gradient-to-br from-zinc-900 to-black border-yellow-500/20">
                            <CardContent className="p-6">
                                <h3 className="font-bold text-white mb-2 flex items-center gap-2">
                                    <Sparkles size={18} className="text-yellow-500" /> AI Match Score
                                </h3>
                                <div className="flex items-end gap-2 mb-2">
                                    <span className="text-4xl font-bold text-yellow-500">92%</span>
                                    <span className="text-sm text-zinc-500 mb-1.5">Match</span>
                                </div>
                                <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden">
                                    <div className="h-full bg-yellow-500 w-[92%]" />
                                </div>
                                <p className="text-xs text-zinc-400 mt-3 leading-relaxed">
                                    Your profile strongly matches the requirements for this role. We recommend applying soon.
                                </p>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    )
}
