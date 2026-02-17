"use server"

import * as z from "zod"
import bcrypt from "bcryptjs"
import { prisma } from "@/lib/prisma"

const RegisterSchema = z.object({
    email: z.string().email(),
    password: z.string().min(6),
    name: z.string().min(1, "Name is required"),
    role: z.enum(["RECRUITER", "CANDIDATE"]).optional(), // Simplified for now, default to CANDIDATE
})

export const register = async (values: z.infer<typeof RegisterSchema>) => {
    const validatedFields = RegisterSchema.safeParse(values)

    if (!validatedFields.success) {
        return { error: "Invalid fields!" }
    }

    const { email, password, name, role } = validatedFields.data
    const hashedPassword = await bcrypt.hash(password, 10)

    const existingUser = await prisma.user.findUnique({
        where: {
            email,
        },
    })

    if (existingUser) {
        return { error: "Email already in use!" }
    }

    await prisma.user.create({
        data: {
            name,
            email,
            password: hashedPassword,
            role: role || "CANDIDATE", // Logic to select role should be on frontend
        },
    })

    // TODO: Send verification email

    return { success: "User created!" }
}
