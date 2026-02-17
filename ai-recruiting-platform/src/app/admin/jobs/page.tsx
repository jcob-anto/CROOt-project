import { prisma } from "@/lib/prisma"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"

export default async function AdminJobsPage() {
    const jobs = await prisma.jobPosting.findMany({
        orderBy: { createdAt: "desc" },
        include: { recruiter: { select: { name: true, email: true } } },
        take: 50
    })

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold tracking-tight">Jobs</h1>
            </div>
            <div className="border rounded-md">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Title</TableHead>
                            <TableHead>Recruiter</TableHead>
                            <TableHead>Type</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead>Posted</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {jobs.map((job: any) => (
                            <TableRow key={job.id}>
                                <TableCell className="font-medium">{job.title}</TableCell>
                                <TableCell>{job.recruiter.name || job.recruiter.email}</TableCell>
                                <TableCell>{job.jobType.replace("_", " ")}</TableCell>
                                <TableCell>
                                    <Badge variant={job.isActive ? "default" : "secondary"}>
                                        {job.isActive ? "Active" : "Closed"}
                                    </Badge>
                                </TableCell>
                                <TableCell>{new Date(job.createdAt).toLocaleDateString()}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
        </div>
    )
}
