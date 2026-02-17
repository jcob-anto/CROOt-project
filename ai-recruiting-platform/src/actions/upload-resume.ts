"use server"

import { auth } from "@/auth"
import { prisma } from "@/lib/prisma"
import { revalidatePath } from "next/cache"
// @ts-ignore
const pdf = require("pdf-parse");

const SKILL_KEYWORDS = [
    "React", "Next.js", "TypeScript", "JavaScript", "Node.js", "Python", "Java", "C++", "AWS", "Docker", "Kubernetes", "SQL", "PostgreSQL", "MongoDB", "Tailwind", "Git", "AI", "Machine Learning", "Data Analysis", "Project Management", "Communication", "Leadership"
]

export const uploadResume = async (formData: FormData) => {
    const session = await auth()
    if (!session?.user?.email) return { error: "Unauthorized" }

    const file = formData.get("resume") as File
    if (!file) return { error: "No file uploaded" }

    // Check file type
    if (file.type !== "application/pdf") {
        return { error: "Only PDF files are supported" }
    }

    let parsedText = ""
    let extractedSkills: string[] = []

    try {
        const arrayBuffer = await file.arrayBuffer()
        const buffer = Buffer.from(arrayBuffer)
        const data = await pdf(buffer)
        parsedText = data.text

        // Simple Keyword Extraction
        extractedSkills = SKILL_KEYWORDS.filter(skill =>
            parsedText.toLowerCase().includes(skill.toLowerCase())
        )
    } catch (error) {
        console.error("PDF Parse Error:", error)
        return { error: "Failed to parse PDF" }
    }

    // Mock storage URL since we don't have S3
    const mockResumeUrl = `https://local-storage/${file.name}`

    const dbUser = await prisma.user.findUnique({ where: { email: session.user.email } })
    if (!dbUser) return { error: "User not found" }

    await prisma.candidateProfile.upsert({
        where: { userId: dbUser.id },
        update: {
            resumeUrl: mockResumeUrl,
            // @ts-ignore: Prisma type mismatch
            skills: extractedSkills.join(","),
            experience: parsedText.slice(0, 5000), // Limit text length
        },
        create: {
            userId: dbUser.id,
            resumeUrl: mockResumeUrl,
            // @ts-ignore: Prisma type mismatch
            skills: extractedSkills.join(","),
            experience: parsedText.slice(0, 5000),
        },
    })

    revalidatePath("/candidate/profile")
    return { success: "Resume uploaded and parsed successfully!" }
}
