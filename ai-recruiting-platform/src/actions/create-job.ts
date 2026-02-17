"use server"

import * as z from "zod"
import { prisma } from "@/lib/prisma"
import { auth } from "@/auth"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"

const JobSchema = z.object({
    title: z.string().min(3),
    description: z.string().min(10),
    location: z.string().min(2),
    salaryRange: z.string().optional(),
    jobType: z.enum(["FULL_TIME", "PART_TIME", "CONTRACT", "INTERNSHIP", "FREELANCE"]),
    skills: z.string(), // Comma separated string for input, will be converted to array
    requirements: z.string().optional(),
})

export const createJob = async (values: z.infer<typeof JobSchema>) => {
    const session = await auth()
    const user = session?.user

    if (!user || user.role !== "RECRUITER" || !user.email) {
        return { error: "Unauthorized" }
    }

    const validatedFields = JobSchema.safeParse(values)

    if (!validatedFields.success) {
        return { error: "Invalid fields" }
    }

    const { title, description, location, salaryRange, jobType, skills, requirements } = validatedFields.data

    const dbUser = await prisma.user.findUnique({
        where: { email: user.email }
    })

    if (!dbUser) return { error: "User not found" }

    // Convert skills string to array
    const skillsArray = skills.split(",").map(s => s.trim()).filter(s => s.length > 0)

    try {
        await prisma.jobPosting.create({
            data: {
                title,
                description,
                location,
                salaryRange,
                jobType,
                skills: skillsArray.join(","),
                requirements,
                recruiterId: dbUser.id,
            },
        })
    } catch (error) {
        console.error(error)
        return { error: "Failed to create job" }
    }

    revalidatePath("/recruiter")
    revalidatePath("/recruiter/jobs")
    redirect("/recruiter")
}
