import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import {
  ArrowUp,
  Briefcase,
  Copy,
  GitBranch,
  GraduationCap,
  Mail,
  MapPin,
} from "lucide-react"
import ParticleButton from "@/components/kokonutui/particle-button"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { PROFILE } from "@/data/portfolio"

export function ContactSection() {
  const copyEmail = async () => {
    await navigator.clipboard.writeText(PROFILE.email)
  }

  return (
    <motion.section
      id="contact"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="scroll-mt-24 py-16 sm:py-20"
    >
      <div className="mb-8 text-center">
        <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
          06 / Get in touch
        </p>
        <h2
          data-scroll-index="true"
          className="mt-1 text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
        >
          Let&apos;s Connect
        </h2>
      </div>

      <motion.div
        whileHover={{ y: -3 }}
        transition={{ type: "spring", stiffness: 300, damping: 26 }}
        className="mx-auto max-w-2xl"
      >
        <Card className="text-center">
          <CardHeader>
            <CardTitle className="text-xl">
              Open to AI Engineering &amp; Research Collaborations
            </CardTitle>
            <CardDescription>
              Feel free to reach out directly via email or connect on GitHub,
              Google Scholar, and LinkedIn.
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-6">
            <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href={PROFILE.socials.email}
                className="font-mono text-base font-medium text-foreground underline-offset-4 hover:underline sm:text-lg"
              >
                {PROFILE.email}
              </a>

              <ParticleButton
                variant="default"
                size="default"
                onClick={copyEmail}
                successLabel="Copied!"
                pendingLabel="Copying..."
                icon={<Copy className="size-3.5" />}
              >
                Copy Email
              </ParticleButton>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2">
              {[
                {
                  label: "Send Email",
                  href: PROFILE.socials.email,
                  icon: Mail,
                  external: false,
                },
                {
                  label: "Google Scholar",
                  href: PROFILE.socials.scholar,
                  icon: GraduationCap,
                  external: true,
                },
                {
                  label: "GitHub",
                  href: PROFILE.socials.github,
                  icon: GitBranch,
                  external: true,
                },
                {
                  label: "LinkedIn",
                  href: PROFILE.socials.linkedin,
                  icon: Briefcase,
                  external: true,
                },
              ].map(({ label, href, icon: Icon, external }) => (
                <motion.div
                  key={label}
                  whileHover={{ y: -2, scale: 1.03 }}
                  whileTap={{ scale: 0.96 }}
                >
                  <Button
                    variant="outline"
                    size="sm"
                    render={
                      <a
                        href={href}
                        target={external ? "_blank" : undefined}
                        rel={external ? "noopener noreferrer" : undefined}
                      />
                    }
                  >
                    <Icon className="size-3.5" />
                    {label}
                  </Button>
                </motion.div>
              ))}
            </div>

            <Separator />

            <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
              <MapPin className="size-3.5 shrink-0" />
              <span>
                {PROFILE.affiliation} · {PROFILE.location}
              </span>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </motion.section>
  )
}

export function SiteFooter() {
  const [showBackToTop, setShowBackToTop] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 420)
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <footer className="border-t border-border py-8 pb-14 sm:pb-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-xs text-muted-foreground sm:flex-row sm:px-6 sm:pr-16 lg:px-8 lg:pr-16">
        <p>&copy; 2026 {PROFILE.name}. Powered by GitHub Pages.</p>

        <nav aria-label="Social profiles" className="flex flex-wrap items-center gap-4">
          <a
            href={PROFILE.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-foreground"
          >
            GitHub
          </a>
          <a
            href={PROFILE.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-foreground"
          >
            LinkedIn
          </a>
          <a
            href={PROFILE.socials.scholar}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-foreground"
          >
            Google Scholar
          </a>
          <a
            href={PROFILE.socials.email}
            className="transition-colors hover:text-foreground"
          >
            Email
          </a>
        </nav>

        <p className="font-mono">
          Built with shadcn/ui · Kokonut UI · Bklit · Motion
        </p>
      </div>

      <AnimatePresence>
        {showBackToTop && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.85 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.85 }}
            transition={{ type: "spring", stiffness: 360, damping: 26 }}
            className="fixed right-5 bottom-5 z-40"
          >
            <Button
              variant="outline"
              size="icon"
              aria-label="Back to top"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="shadow-md"
            >
              <ArrowUp className="size-4" />
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  )
}
