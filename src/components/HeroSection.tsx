import { motion } from "motion/react"
import {
  ArrowDown,
  Copy,
  GitBranch,
  GraduationCap,
  Briefcase,
  Mail,
} from "lucide-react"
import BackgroundPaths from "@/components/kokonutui/background-paths"
import TypewriterTitle from "@/components/kokonutui/type-writer"
import AttractButton from "@/components/kokonutui/attract-button"
import ParticleButton from "@/components/kokonutui/particle-button"
import { Avatar, AvatarBadge, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  PROFILE,
  PUBLICATION,
  TECH_STACK,
  TYPEWRITER_ROLES,
} from "@/data/portfolio"

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
  },
}

export function HeroSection() {
  const copyEmail = async () => {
    await navigator.clipboard.writeText(PROFILE.email)
  }

  return (
    <section id="top" className="relative overflow-hidden pt-16">
      <BackgroundPaths
        count={24}
        spread={0.62}
        speed={0.55}
        interactive
        className="min-h-[calc(100svh-4rem)] bg-background text-foreground dark:bg-background dark:text-foreground"
      >
        <motion.div
          variants={containerVariants}
          initial={false}
          animate="visible"
          className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center px-4 py-16 text-center sm:px-6 lg:py-24"
        >
          {/* Avatar with live status badge */}
          <motion.div
            variants={itemVariants}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 360, damping: 24 }}
            className="mb-6"
          >
            <Avatar className="size-28 border-2 border-border shadow-md sm:size-32">
              <AvatarImage
                src={PROFILE.avatar}
                alt={PROFILE.name}
                width={128}
                height={128}
                className="object-cover"
              />
              <AvatarFallback className="text-lg font-semibold">
                HP
              </AvatarFallback>
              <AvatarBadge className="size-3.5 bg-chart-positive ring-2 ring-background" />
            </Avatar>
          </motion.div>

          {/* Current role status badge */}
          <motion.div variants={itemVariants} className="mb-5">
            <Badge
              variant="secondary"
              className="gap-2 rounded-full border border-border px-3.5 py-1 text-xs font-medium"
            >
              <span className="relative flex size-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-chart-positive opacity-75" />
                <span className="relative inline-flex size-2 rounded-full bg-chart-positive" />
              </span>
              {PROFILE.status}
            </Badge>
          </motion.div>

          {/* Primary Heading */}
          <motion.h1
            variants={itemVariants}
            className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl"
          >
            {PROFILE.name}
          </motion.h1>

          {/* Kokonut Typewriter Role Sequence */}
          <motion.div variants={itemVariants} className="mt-4 w-full max-w-2xl">
            <TypewriterTitle
              as="p"
              sequences={TYPEWRITER_ROLES}
              typingSpeed={55}
              deleteSpeed={28}
              deleteMode="select"
              autoLoop
              loopDelay={1400}
              naturalVariance
              typos={false}
              className="justify-center text-muted-foreground dark:text-muted-foreground"
              textClassName="justify-items-center text-center pr-0 !text-lg sm:!text-xl md:!text-2xl font-medium tracking-tight"
            />
          </motion.div>

          {/* Subtitle & Affiliation */}
          <motion.div
            variants={itemVariants}
            className="mt-4 space-y-1 text-sm text-muted-foreground sm:text-base"
          >
            <p className="font-medium text-foreground/90">{PROFILE.subtitle}</p>
            <p>{PROFILE.affiliation}</p>
          </motion.div>

          {/* Primary Interactive CTAs (Kokonut AttractButton + ParticleButton) */}
          <motion.div
            variants={itemVariants}
            className="mt-9 flex flex-wrap items-center justify-center gap-4"
          >
            <AttractButton
              radius={52}
              density={0.9}
              onClick={() => {
                window.open(PUBLICATION.pdfUrl, "_blank", "noopener,noreferrer")
              }}
            >
              Read DCEST 2026 Paper
            </AttractButton>

            <ParticleButton
              variant="outline"
              size="lg"
              onClick={copyEmail}
              successLabel="Email Copied"
              pendingLabel="Copying..."
              icon={<Copy className="size-4" />}
              className="h-10 px-4"
            >
              Copy Email
            </ParticleButton>
          </motion.div>

          {/* Social Links Row */}
          <motion.div
            variants={itemVariants}
            className="mt-6 flex flex-wrap items-center justify-center gap-2"
          >
            {[
              {
                label: "Email",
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
                transition={{ type: "spring", stiffness: 400, damping: 24 }}
              >
                <Button
                  variant="ghost"
                  size="sm"
                  render={
                    <a
                      href={href}
                      target={external ? "_blank" : undefined}
                      rel={external ? "noopener noreferrer" : undefined}
                    />
                  }
                >
                  <Icon className="size-4" />
                  {label}
                </Button>
              </motion.div>
            ))}
          </motion.div>

          {/* Scroll Cue */}
          <motion.a
            variants={itemVariants}
            href="#about"
            aria-label="Scroll to About section"
            animate={{ y: [0, 5, 0] }}
            transition={{
              repeat: Number.POSITIVE_INFINITY,
              duration: 2.2,
              ease: "easeInOut",
            }}
            className="mt-12 inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <span>Scroll to explore</span>
            <ArrowDown className="size-3.5" />
          </motion.a>
        </motion.div>
      </BackgroundPaths>

      {/* Motion infinite tech stack marquee */}
      <div
        aria-label="Core AI Stack"
        className="relative overflow-hidden border-y border-border bg-card/50 py-3.5"
      >
        <motion.div
          className="flex w-max items-center gap-3"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            repeat: Number.POSITIVE_INFINITY,
            repeatType: "loop",
            duration: 34,
            ease: "linear",
          }}
        >
          {[...TECH_STACK, ...TECH_STACK].map((tech, idx) => (
            <Badge
              key={`${tech}-${idx}`}
              variant="secondary"
              className="shrink-0 font-mono text-xs font-normal"
            >
              {tech}
            </Badge>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
