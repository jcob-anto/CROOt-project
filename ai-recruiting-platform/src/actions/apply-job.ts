"use server"

import { auth } from "@/auth"
import { prisma } from "@/lib/prisma"
import { revalidatePath } from "next/cache"

export const applyForJob = async (jobId: string) => {
    const session = await auth()
    if (!session?.user?.email) return { error: "Unauthorized" }

    const user = await prisma.user.findUnique({
        where: { email: session.user.email },
        include: { candidateProfile: true }
    })

    if (!user || !user.candidateProfile) {
        return { error: "Complete your profile first" }
    }

    const job = await prisma.jobPosting.findUnique({
        where: { id: jobId }
    })

    if (!job) return { error: "Job not found" }

    // Check if already applied
    const existingApplication = await prisma.application.findFirst({
        where: {
            jobId,
            candidateId: user.candidateProfile.id
        }
    })

    if (existingApplication) {
        return { error: "Already applied" }
    }

    // AI Matching Logic (Simple Keyword Overlap)
    // @ts-ignore
    const jobSkills = job.skills.split(",").map((s: string) => s.trim().toLowerCase())
    // @ts-ignore
    const candidateSkills = user.candidateProfile.skills.split(",").map((s: string) => s.trim().toLowerCase())

    const matchingSkills = jobSkills.filter(skill => candidateSkills.includes(skill))
    const matchScore = Math.round((matchingSkills.length / jobSkills.length) * 100) || 0

    await prisma.application.create({
        data: {
            jobId,
            candidateId: user.candidateProfile.id,
            matchScore,
            status: "PENDING"
        }
    })

    revalidatePath("/candidate")
    revalidatePath("/candidate/applications")

    return { success: "Application submitted!", matchScore }
}
