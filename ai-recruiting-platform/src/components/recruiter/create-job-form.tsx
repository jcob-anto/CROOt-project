"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { Button } from "@/components/ui/button"
import {
    Form,
    FormControl,
    FormDescription,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { createJob } from "@/actions/create-job"
import { useState, useTransition } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const formSchema = z.object({
    title: z.string().min(3, "Title must be at least 3 characters"),
    description: z.string().min(10, "Description must be at least 10 characters"),
    location: z.string().min(2, "Location is required"),
    salaryRange: z.string().optional(),
    jobType: z.enum(["FULL_TIME", "PART_TIME", "CONTRACT", "INTERNSHIP", "FREELANCE"]),
    skills: z.string().min(1, "At least one skill is required"),
    requirements: z.string().optional(),
})

export default function CreateJobForm() {
    const [isPending, startTransition] = useTransition()
    const [error, setError] = useState<string | undefined>("")

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            title: "",
            description: "",
            location: "",
            salaryRange: "",
            jobType: "FULL_TIME",
            skills: "",
            requirements: "",
        },
    })

    function onSubmit(values: z.infer<typeof formSchema>) {
        setError("")
        startTransition(() => {
            createJob(values).then((data) => {
                // @ts-ignore
                if (data?.error) {
                    // @ts-ignore
                    setError(data.error)
                }
            })
        })
    }

    return (
        <Card className="max-w-2xl mx-auto">
            <CardHeader>
                <CardTitle>Post a New Job</CardTitle>
            </CardHeader>
            <CardContent>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                        <FormField
                            control={form.control}
                            name="title"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Job Title</FormLabel>
                                    <FormControl>
                                        <Input placeholder="Senior Software Engineer" {...field} disabled={isPending} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <div className="grid grid-cols-2 gap-4">
                            <FormField
                                control={form.control}
                                name="jobType"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Job Type</FormLabel>
                                        <Select onValueChange={field.onChange} defaultValue={field.value} disabled={isPending}>
                                            <FormControl>
                                                <SelectTrigger>
                                                    <SelectValue placeholder="Select job type" />
                                                </SelectTrigger>
                                            </FormControl>
                                            <SelectContent>
                                                <SelectItem value="FULL_TIME">Full Time</SelectItem>
                                                <SelectItem value="PART_TIME">Part Time</SelectItem>
                                                <SelectItem value="CONTRACT">Contract</SelectItem>
                                                <SelectItem value="INTERNSHIP">Internship</SelectItem>
                                                <SelectItem value="FREELANCE">Freelance</SelectItem>
                                            </SelectContent>
                                        </Select>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <FormField
                                control={form.control}
                                name="location"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Location</FormLabel>
                                        <FormControl>
                                            <Input placeholder="Remote / New York, NY" {...field} disabled={isPending} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>

                        <FormField
                            control={form.control}
                            name="skills"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Required Skills</FormLabel>
                                    <FormControl>
                                        <Input placeholder="React, Node.js, TypeScript (comma separated)" {...field} disabled={isPending} />
                                    </FormControl>
                                    <FormDescription>Comma separated list of skills.</FormDescription>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <FormField
                            control={form.control}
                            name="salaryRange"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Salary Range</FormLabel>
                                    <FormControl>
                                        <Input placeholder="$100k - $150k" {...field} disabled={isPending} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <FormField
                            control={form.control}
                            name="description"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Description</FormLabel>
                                    <FormControl>
                                        <Textarea placeholder="Job description..." className="min-h-[150px]" {...field} disabled={isPending} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <FormField
                            control={form.control}
                            name="requirements"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Requirements (Optional)</FormLabel>
                                    <FormControl>
                                        <Textarea placeholder="Additional requirements..." {...field} disabled={isPending} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        {error && <p className="text-red-500">{error}</p>}

                        <Button type="submit" className="w-full bg-gradient-to-r from-blue-600 to-purple-600" disabled={isPending}>
                            {isPending ? "Posting..." : "Post Job"}
                        </Button>
                    </form>
                </Form>
            </CardContent>
        </Card>
    )
}
