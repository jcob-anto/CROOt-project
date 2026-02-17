"use client"

import { useState, useEffect } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Search, MapPin, Briefcase, DollarSign, Filter, Sparkles, X, Clock, BrainCircuit } from "lucide-react"
import { StarBackground } from "@/components/ui/star-background"
import { toast } from "sonner"
import { useRouter } from "next/navigation"

// Type for job needs to match what is returned by API
interface Job {
    id: string
    title: string
    description: string
    location: string
    jobType: string
    salaryRange: string
    skills: string
    recruiter: {
        name: string | null
    }
    createdAt: string
}

export default function FindJobsPage() {
    const [jobs, setJobs] = useState<Job[]>([])
    const [loading, setLoading] = useState(true)
    const [searchQuery, setSearchQuery] = useState("")
    const [locationFilter, setLocationFilter] = useState("all")
    const [typeFilter, setTypeFilter] = useState("all")
    const router = useRouter()

    // Simulate fetching real-time data
    useEffect(() => {
        const fetchJobs = async () => {
            setLoading(true)
            try {
                // In a real implementation this would be a server action or API route with query params
                // For now, we fetch all and filter client side for instant "real-time" feel
                const response = await fetch("/api/jobs")
                if (!response.ok) throw new Error("Failed to fetch jobs")
                const data = await response.json()
                setJobs(data)
            } catch (error) {
                console.error("Error fetching jobs:", error)
                // Fallback to empty or show error
                toast.error("Could not load latest jobs")
            } finally {
                setLoading(false)
            }
        }

        fetchJobs()
    }, [])

    const filteredJobs = jobs.filter(job => {
        const matchesSearch = job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            job.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
            job.skills.toLowerCase().includes(searchQuery.toLowerCase())
        const matchesLocation = locationFilter === "all" || job.location.toLowerCase().includes(locationFilter.toLowerCase())
        const matchesType = typeFilter === "all" || job.jobType === typeFilter

        return matchesSearch && matchesLocation && matchesType
    })

    return (
        <div className="min-h-screen bg-black text-foreground relative overflow-hidden">
            <StarBackground />

            <div className="relative z-10 p-8 space-y-8 max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-white/10 pb-6">
                    <div>
                        <h1 className="text-4xl font-bold tracking-tight text-white mb-2">Find Your <span className="text-yellow-500">Next Role</span></h1>
                        <p className="text-zinc-400">AI-matched opportunities updated in real-time.</p>
                    </div>
                    {/* Real-time indicator */}
                    <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-green-500/10 border border-green-500/20 text-green-500 text-xs font-medium animate-pulse">
                        <div className="w-2 h-2 rounded-full bg-green-500" />
                        Live Feed Active
                    </div>
                </div>

                {/* Search & Filter Bar */}
                <div className="sticky top-4 z-20 bg-black/80 backdrop-blur-xl border border-white/10 p-4 rounded-xl shadow-2xl shadow-black/50">
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                        <div className="md:col-span-5 relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500" />
                            <Input
                                placeholder="Search by job title, skill, or keyword..."
                                className="pl-10 bg-white/5 border-white/10 focus:border-yellow-500/50 text-white placeholder:text-zinc-500 h-10"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>
                        <div className="md:col-span-3">
                            <Select value={locationFilter} onValueChange={setLocationFilter}>
                                <SelectTrigger className="bg-white/5 border-white/10 text-white h-10">
                                    <div className="flex items-center gap-2 text-zinc-300">
                                        <MapPin className="w-4 h-4" />
                                        <SelectValue placeholder="Location" />
                                    </div>
                                </SelectTrigger>
                                <SelectContent className="bg-zinc-900 border-white/10 text-white">
                                    <SelectItem value="all">All Locations</SelectItem>
                                    <SelectItem value="Remote">Remote</SelectItem>
                                    <SelectItem value="Bangalore">Bangalore</SelectItem>
                                    <SelectItem value="Mumbai">Mumbai</SelectItem>
                                    <SelectItem value="Delhi">Delhi NCR</SelectItem>
                                    <SelectItem value="Hyderabad">Hyderabad</SelectItem>
                                    <SelectItem value="Chennai">Chennai</SelectItem>
                                    <SelectItem value="Pune">Pune</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="md:col-span-3">
                            <Select value={typeFilter} onValueChange={setTypeFilter}>
                                <SelectTrigger className="bg-white/5 border-white/10 text-white h-10">
                                    <div className="flex items-center gap-2 text-zinc-300">
                                        <Briefcase className="w-4 h-4" />
                                        <SelectValue placeholder="Job Type" />
                                    </div>
                                </SelectTrigger>
                                <SelectContent className="bg-zinc-900 border-white/10 text-white">
                                    <SelectItem value="all">All Types</SelectItem>
                                    <SelectItem value="FULL_TIME">Full Time</SelectItem>
                                    <SelectItem value="PART_TIME">Part Time</SelectItem>
                                    <SelectItem value="CONTRACT">Contract</SelectItem>
                                    <SelectItem value="INTERNSHIP">Internship</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="md:col-span-1">
                            <Button variant="ghost" className="w-full h-10 text-zinc-400 hover:text-white hover:bg-white/10" onClick={() => {
                                setSearchQuery("")
                                setLocationFilter("all")
                                setTypeFilter("all")
                            }}>
                                <X className="w-5 h-5" />
                            </Button>
                        </div>
                    </div>
                </div>

                {/* Content Area */}
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                    {/* Filters Sidebar (Desktop) */}
                    <div className="hidden lg:block space-y-6">
                        <Card className="bg-zinc-900/50 border-white/10 backdrop-blur-md">
                            <CardContent className="p-4 space-y-6">
                                <div>
                                    <h3 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
                                        <BrainCircuit className="w-4 h-4 text-yellow-500" /> AI Insights
                                    </h3>
                                    <p className="text-xs text-zinc-400 leading-relaxed">
                                        Based on your profile, you are a <span className="text-green-500 font-bold">Top 10% Match</span> for Senior React positions. We've prioritized these in your feed.
                                    </p>
                                </div>
                                <div className="h-px bg-white/10" />
                                <div>
                                    <h3 className="text-sm font-semibold text-white mb-3">Salary Range (INR)</h3>
                                    <div className="space-y-2">
                                        {["0-5 LPA", "5-10 LPA", "10-20 LPA", "20-30 LPA", "30+ LPA"].map((range) => (
                                            <div key={range} className="flex items-center gap-2">
                                                <div className="w-4 h-4 rounded border border-zinc-600 bg-transparent" />
                                                <span className="text-sm text-zinc-400">{range}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Job Feed */}
                    <div className="lg:col-span-3">
                        {loading ? (
                            <div className="grid gap-4">
                                {[1, 2, 3].map((i) => (
                                    <div key={i} className="h-48 rounded-xl bg-white/5 animate-pulse" />
                                ))}
                            </div>
                        ) : filteredJobs.length > 0 ? (
                            <div className="grid gap-4">
                                {filteredJobs.map((job) => (
                                    <Card key={job.id} className="group bg-zinc-900/50 border-white/10 hover:border-yellow-500/50 transition-all hover:shadow-[0_0_20px_rgba(234,179,8,0.1)] overflow-hidden">
                                        <CardContent className="p-6">
                                            <div className="flex flex-col md:flex-row gap-6 justify-between">
                                                <div className="flex gap-4">
                                                    <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-white/10 flex items-center justify-center text-xl font-bold text-white">
                                                        {job.recruiter.name ? job.recruiter.name[0] : "C"}
                                                    </div>
                                                    <div>
                                                        <h3 className="text-lg font-bold text-white group-hover:text-yellow-500 transition-colors">{job.title}</h3>
                                                        <div className="flex items-center gap-2 text-sm text-zinc-400 mt-1">
                                                            <Briefcase className="w-3 h-3" /> {job.recruiter.name}
                                                            <span className="w-1 h-1 rounded-full bg-zinc-700" />
                                                            <MapPin className="w-3 h-3" /> {job.location}
                                                            <span className="w-1 h-1 rounded-full bg-zinc-700" />
                                                            <Clock className="w-3 h-3" /> Posted {new Date(job.createdAt).toLocaleDateString()}
                                                        </div>
                                                        <div className="flex flex-wrap gap-2 mt-3">
                                                            {job.skills.split(",").slice(0, 4).map(skill => (
                                                                <Badge key={skill} variant="secondary" className="bg-white/5 hover:bg-white/10 text-zinc-300 border-white/10 font-normal">
                                                                    {skill}
                                                                </Badge>
                                                            ))}
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="flex flex-col items-end gap-3 min-w-[140px]">
                                                    <div className="text-lg font-semibold text-green-500">
                                                        {/* Simple localization check: if contains '$' remove it, otherwise just show text. Best effort. */}
                                                        {job.salaryRange ? (job.salaryRange.includes("$") ? job.salaryRange.replace("$", "₹") : job.salaryRange) : "Not disclosed"}
                                                    </div>
                                                    <Badge variant="outline" className="border-yellow-500/20 text-yellow-500 bg-yellow-500/5">
                                                        {job.jobType.replace("_", " ")}
                                                    </Badge>
                                                    <Button
                                                        className="w-full bg-white/10 hover:bg-yellow-500 hover:text-black text-white border border-white/10 hover:border-yellow-500 transition-all"
                                                        onClick={() => router.push(`/candidate/jobs/${job.id}`)}
                                                    >
                                                        View Details
                                                    </Button>
                                                </div>
                                            </div>
                                        </CardContent>
                                    </Card>
                                ))}
                            </div>
                        ) : (
                            <div className="flex flex-col items-center justify-center py-20 bg-zinc-900/30 rounded-xl border border-dashed border-zinc-800">
                                <div className="w-16 h-16 bg-zinc-800/50 rounded-full flex items-center justify-center mb-4">
                                    <Search className="w-8 h-8 text-zinc-600" />
                                </div>
                                <h3 className="text-lg font-medium text-white">No jobs found</h3>
                                <p className="text-zinc-500 text-sm mt-1">Try adjusting your search filters</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}
