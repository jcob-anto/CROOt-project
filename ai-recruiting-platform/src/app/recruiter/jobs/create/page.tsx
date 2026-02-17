import CreateJobForm from "@/components/recruiter/create-job-form"

export default function CreateJobPage() {
    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold tracking-tight">Post a New Job</h1>
            <CreateJobForm />
        </div>
    )
}
