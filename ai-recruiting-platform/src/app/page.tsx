import { auth } from "@/auth"
import { redirect } from "next/navigation"
import { LandingNavbar } from "@/components/landing/navbar"
import { LandingHero } from "@/components/landing/hero"
import { LandingFeatures } from "@/components/landing/features"
import { TrustedCompanies } from "@/components/landing/trusted-companies"
import { HowItWorks } from "@/components/landing/how-it-works"
import { StarBackground } from "@/components/ui/star-background"
import Link from "next/link"

export default async function Home() {
  const session = await auth()

  if (session?.user) {
    if (session.user.role === "RECRUITER") {
      redirect("/recruiter")
    } else if (session.user.role === "CANDIDATE") {
      redirect("/candidate")
    }
    // If Admin or other, maybe stay here or redirect to admin dashboard
  }

  return (
    <div className="flex flex-col min-h-screen bg-black text-foreground relative selection:bg-yellow-500/30">
      <StarBackground />
      <LandingNavbar />

      <main className="flex-1 relative z-10">
        <LandingHero />
        <TrustedCompanies />
        <HowItWorks />
        <LandingFeatures />

        {/* Call to Action Section */}
        <section className="py-24 container mx-auto px-4 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-yellow-500/5 -z-10 blur-3xl" />
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">Ready to transform your hiring?</h2>
          <p className="text-zinc-400 mb-10 max-w-2xl mx-auto text-lg">
            Join thousands of companies using CROOt to build their dream teams with gold-standard precision.
          </p>
          <Link
            href="/register"
            className="inline-flex h-14 items-center justify-center rounded-lg bg-yellow-500 px-10 text-lg font-bold text-black transition-all hover:bg-yellow-400 hover:scale-105 shadow-xl shadow-yellow-500/20"
          >
            Get Started Today
          </Link>
        </section>
      </main>

      <footer className="py-8 border-t bg-muted/20">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © 2026 CROOt. built by Antigravity using Next.js 14.
          </p>
          <div className="flex gap-6">
            <Link href="#" className="text-sm text-muted-foreground hover:text-foreground">Terms</Link>
            <Link href="#" className="text-sm text-muted-foreground hover:text-foreground">Privacy</Link>
            <Link href="#" className="text-sm text-muted-foreground hover:text-foreground">Contact</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
