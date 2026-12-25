import { MotionConfig } from "motion/react"
import ScrollIndex from "@/components/kokonutui/scroll-index"
import { ThemeProvider } from "@/components/theme-provider"
import { Navbar } from "@/components/Navbar"
import { HeroSection } from "@/components/HeroSection"
import { AboutSection } from "@/components/AboutSection"
import { AnalyticsSection } from "@/components/AnalyticsSection"
import { ExperienceSection } from "@/components/ExperienceSection"
import { PublicationSection } from "@/components/PublicationSection"
import { ProjectsSection } from "@/components/ProjectsSection"
import { ContactSection, SiteFooter } from "@/components/ContactSection"
import { Separator } from "@/components/ui/separator"

export function App() {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="hieu-portfolio-theme">
      <MotionConfig reducedMotion="user">
        <div className="min-h-screen bg-background text-foreground antialiased selection:bg-primary selection:text-primary-foreground">
          <Navbar />

          <main>
            <HeroSection />

            <ScrollIndex
              scroller="window"
              selector="h2[data-scroll-index]"
              className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 max-md:grid-cols-1 max-md:[&>nav]:hidden"
            >
              <AboutSection />
              <Separator />
              <AnalyticsSection />
              <Separator />
              <ExperienceSection />
              <Separator />
              <PublicationSection />
              <Separator />
              <ProjectsSection />
              <Separator />
              <ContactSection />
            </ScrollIndex>
          </main>

          <SiteFooter />
        </div>
      </MotionConfig>
    </ThemeProvider>
  )
}

export default App
