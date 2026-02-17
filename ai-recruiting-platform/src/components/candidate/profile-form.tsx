"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { uploadResume } from "@/actions/upload-resume" // You'll need to adjust the import if default export or named
import { useState, useTransition } from "react"
import { Upload, FileText, CheckCircle } from "lucide-react"

export default function ProfileForm() {
    const [isPending, startTransition] = useTransition()
    const [message, setMessage] = useState("")

    async function handleUpload(formData: FormData) {
        startTransition(async () => {
            // @ts-ignore
            const result = await uploadResume(formData)
            if (result?.error) {
                setMessage(result.error)
            } else if (result?.success) {
                setMessage(result.success)
            }
        })
    }

    return (
        <div className="grid gap-6">
            <Card>
                <CardHeader>
                    <CardTitle>Resume Parsing</CardTitle>
                    <CardDescription>Upload your resume to automatically extract skills and experience.</CardDescription>
                </CardHeader>
                <CardContent>
                    <form action={handleUpload} className="space-y-4">
                        <div className="flex items-center gap-4">
                            <Input type="file" name="resume" accept=".pdf,.doc,.docx" disabled={isPending} />
                            <Button type="submit" disabled={isPending}>
                                {isPending ? "Parsing..." : <><Upload className="mr-2 h-4 w-4" /> Upload Resume</>}
                            </Button>
                        </div>
                        {message && (
                            <div className="p-3 bg-blue-50 text-blue-700 rounded-md flex items-center">
                                <CheckCircle className="mr-2 h-4 w-4" />
                                {message}
                            </div>
                        )}
                    </form>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Extracted Profile</CardTitle>
                    <CardDescription>Review and edit your details.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        <p className="text-muted-foreground italic">Upload a resume to populate this section.</p>
                        {/* Fields would be populated here from DB later */}
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}
