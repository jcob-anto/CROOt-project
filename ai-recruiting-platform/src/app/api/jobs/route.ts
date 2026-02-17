import { prisma } from "@/lib/prisma"
import { NextResponse } from "next/server"

// Use GET to fetch jobs
export async function GET() {
    try {
        const jobs = await prisma.jobPosting.findMany({
            where: {
                isActive: true
            },
            orderBy: {
                createdAt: 'desc'
            },
            include: {
                recruiter: {
                    select: {
                        name: true
                    }
                }
            }
        })

        return NextResponse.json(jobs)
    } catch (error) {
        console.error("Error fetching jobs:", error)
        return new NextResponse("Internal Server Error", { status: 500 })
    }
}
