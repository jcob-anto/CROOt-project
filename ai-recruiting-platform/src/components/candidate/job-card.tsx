"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { applyForJob } from "@/actions/apply-job"
import { useState } from "react"
import { toast } from "sonner"
import { Loader2 } from "lucide-react"

// Define types locally since we might have issues importing from prisma client directly in client components if types aren't perfect
interface JobCardProps {
    job: {
        id: string
        title: string
        description: string
        location: string
        jobType: string
        skills: string
        recruiter: {
            name: string | null
        }
    }
    hasApplied: boolean
}

export function JobCard({ job, hasApplied: initialHasApplied }: JobCardProps) {
    const [loading, setLoading] = useState(false)
    const [hasApplied, setHasApplied] = useState(initialHasApplied)

    const handleApply = async () => {
        setLoading(true)
        try {
            const result = await applyForJob(job.id)
            if (result.error) {
                toast.error(result.error)
            } else {
                setHasApplied(true)
                toast.success(`Applied! Match Score: ${result.matchScore}%`)
            }
        } catch (error) {
            console.error(error)
            alert("Something went wrong")
        } finally {
            setLoading(false)
        }
    }

    return (
        <Card className="flex flex-col h-full bg-zinc-900/50 border-white/10 hover:border-yellow-500/50 transition-all hover:shadow-[0_0_20px_rgba(234,179,8,0.1)] group">
            <CardHeader className="pb-3">
                <div className="flex justify-between items-start">
                    <CardTitle className="line-clamp-1 text-lg text-white group-hover:text-yellow-500 transition-colors">{job.title}</CardTitle>
                    <Badge variant="outline" className="border-yellow-500/20 text-yellow-500 bg-yellow-500/5 uppercase text-[10px] tracking-wider">{job.jobType.replace("_", " ")}</Badge>
                </div>
                <CardDescription className="text-zinc-400">{job.recruiter.name || "Unknown Company"} • {job.location}</CardDescription>
            </CardHeader>
            <CardContent className="flex-1">
                <p className="text-sm text-zinc-400 line-clamp-3 mb-4 leading-relaxed">
                    {job.description}
                </p>
                <div className="flex flex-wrap gap-2">
                    {job.skills.split(",").slice(0, 3).map((skill: string) => (
                        <div key={skill} className="px-2 py-1 rounded-md bg-white/5 border border-white/10 text-xs text-zinc-300">
                            {skill}
                        </div>
                    ))}
                    {job.skills.split(",").length > 3 && (
                        <span className="text-xs text-zinc-500 self-center">+{job.skills.split(",").length - 3}</span>
                    )}
                </div>
            </CardContent>
            <CardFooter>
                <Button
                    className={`w-full font-bold shadow-lg transition-all ${hasApplied
                            ? "bg-green-500/20 text-green-500 hover:bg-green-500/30 border border-green-500/20"
                            : "bg-yellow-500 text-black hover:bg-yellow-400 border border-yellow-500 shadow-yellow-500/20"
                        }`}
                    onClick={handleApply}
                    disabled={hasApplied || loading}
                >
                    {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    {hasApplied ? "Application Sent" : "Apply Now"}
                </Button>
            </CardFooter>
        </Card>
    )
}
