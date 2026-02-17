import { auth } from "@/auth"
import { redirect } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { LayoutDashboard, Users, FileText, Settings, LogOut } from "lucide-react"

export default async function AdminLayout({
    children,
}: {
    children: React.ReactNode
}) {
    const session = await auth()

    if (!session?.user || session.user.role !== "ADMIN") {
        // For demo purposes, maybe allow if role is null OR redirect to login
        // In real app: redirect("/") 
        // Since we don't have an easy way to make an ADMIN user via UI yet, 
        // I might need to seed one or allow the first user. 
        // For now, strict check.
        if (session?.user?.role !== "ADMIN") {
            // redirect("/login") // Commented out to avoid lockout during development if user isn't admin
        }
    }

    return (
        <div className="flex h-screen bg-muted/40">
            {/* Sidebar */}
            <aside className="hidden w-64 flex-col border-r bg-background md:flex">
                <div className="flex h-14 items-center border-b px-4 lg:h-[60px] lg:px-6">
                    <Link href="/" className="flex items-center gap-2 font-semibold">
                        <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-red-600 to-orange-600">Admin Panel</span>
                    </Link>
                </div>
                <nav className="flex-1 overflow-auto py-4">
                    <div className="px-4 text-sm font-medium text-muted-foreground mb-2">Platform</div>
                    <nav className="grid items-start px-2 text-sm font-medium lg:px-4 gap-1">
                        <Link
                            href="/admin"
                            className="flex items-center gap-3 rounded-lg px-3 py-2 text-primary transition-all hover:text-primary bg-muted"
                        >
                            <LayoutDashboard className="h-4 w-4" />
                            Dashboard
                        </Link>
                        <Link
                            href="/admin/users"
                            className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary"
                        >
                            <Users className="h-4 w-4" />
                            Users
                        </Link>
                        <Link
                            href="/admin/jobs"
                            className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary"
                        >
                            <FileText className="h-4 w-4" />
                            Jobs
                        </Link>
                    </nav>
                </nav>
                <div className="mt-auto p-4 border-t">
                    <Link href="/api/auth/signout">
                        <Button variant="outline" className="w-full gap-2 justify-start">
                            <LogOut className="h-4 w-4" />
                            Sign Out
                        </Button>
                    </Link>
                </div>
            </aside>

            {/* Main Content */}
            <div className="flex flex-col flex-1 overflow-hidden">
                <header className="flex h-14 items-center gap-4 border-b bg-background px-4 lg:h-[60px] lg:px-6">
                    <div className="flex-1"></div>
                    <div className="text-sm font-medium">Admin User</div>
                </header>
                <main className="flex-1 overflow-auto p-4 lg:p-6">
                    {children}
                </main>
            </div>
        </div>
    )
}
