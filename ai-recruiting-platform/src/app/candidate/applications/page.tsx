import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { prisma } from "@/lib/prisma"
import { auth } from "@/auth"

export default async function ApplicationsPage() {
    const session = await auth()
    const user = session?.user

    if (!user?.email) return null

    const dbUser = await prisma.user.findUnique({ where: { email: user.email } })
    if (!dbUser) return null // Handle nicely

    const applications = await prisma.application.findMany({
        where: { candidate: { userId: dbUser.id } }, // Only if candidate profile exists
        include: { job: { include: { recruiter: true } } }
    })

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold tracking-tight">My Applications</h1>

            <div className="grid gap-4">
                {applications.length === 0 ? (
                    <Card>
                        <CardContent className="pt-6 text-center text-muted-foreground">
                            You haven't applied to any jobs yet.
                        </CardContent>
                    </Card>
                ) : applications.map((app) => (
                    <Card key={app.id}>
                        <CardHeader>
                            <div className="flex justify-between items-start">
                                <div>
                                    <CardTitle>{app.job.title}</CardTitle>
                                    <CardDescription>{app.job.recruiter.name} • {app.job.location}</CardDescription>
                                </div>
                                <Badge>{app.status}</Badge>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm text-muted-foreground">Applied on {new Date(app.createdAt).toLocaleDateString()}</p>
                            {app.matchScore && (
                                <div className="mt-2 text-sm font-medium text-green-600">
                                    AI Match Score: {app.matchScore}%
                                </div>
                            )}
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    )
}
