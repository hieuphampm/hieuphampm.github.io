import { useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { ArrowUpRight, FolderGit2, GitBranch, Globe } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { PROJECTS } from "@/data/portfolio"

const CATEGORIES = [
  "All",
  "AI Agents & MCP",
  "Generative CV",
  "Computer Vision",
  "Representation Learning",
] as const

export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All")

  const visibleProjects =
    selectedCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === selectedCategory)

  return (
    <motion.section
      id="projects"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="scroll-mt-24 py-16 sm:py-20"
    >
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            05 / Build
          </p>
          <h2
            data-scroll-index="true"
            className="mt-1 text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
          >
            Projects
          </h2>
        </div>

        <Tabs
          value={selectedCategory}
          onValueChange={(value) => setSelectedCategory(String(value))}
        >
          <TabsList className="flex-wrap">
            {CATEGORIES.map((category) => (
              <TabsTrigger key={category} value={category} className="text-xs">
                {category}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>

      <motion.div layout className="grid gap-6 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {visibleProjects.map((project, idx) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{
                duration: 0.38,
                delay: idx * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -5 }}
              className="h-full"
            >
              <Card className="flex h-full flex-col justify-between">
                <CardHeader>
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <Badge variant="secondary" className="font-mono text-[11px]">
                      {project.category}
                    </Badge>
                    <FolderGit2 className="size-4 text-muted-foreground" />
                  </div>
                  <CardTitle className="text-lg leading-snug">
                    {project.title}
                  </CardTitle>
                  <CardDescription className="pt-1 leading-relaxed">
                    {project.description}
                  </CardDescription>
                  <CardAction />
                </CardHeader>

                <CardContent className="space-y-3">
                  <div className="space-y-1.5">
                    {project.highlights.map((highlight) => (
                      <div
                        key={highlight}
                        className="flex items-center gap-2 text-xs text-muted-foreground"
                      >
                        <span
                          aria-hidden="true"
                          className="size-1.5 rounded-full bg-foreground/60"
                        />
                        <span>{highlight}</span>
                      </div>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.tags.map((tag) => (
                      <Badge
                        key={tag}
                        variant="outline"
                        className="font-mono text-[11px] font-normal"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>

                <CardFooter className="flex flex-wrap gap-2">
                  {project.liveUrl && (
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.97 }}
                      className="flex-1 min-w-[140px]"
                    >
                      <Button
                        variant="default"
                        className="w-full justify-between"
                        render={
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Open live site for ${project.title}`}
                          />
                        }
                      >
                        <span className="inline-flex items-center gap-2">
                          <Globe className="size-4" />
                          Live Website
                        </span>
                        <ArrowUpRight className="size-4" />
                      </Button>
                    </motion.div>
                  )}

                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    className="flex-1 min-w-[140px]"
                  >
                    <Button
                      variant="outline"
                      className="w-full justify-between"
                      render={
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`View ${project.title} on GitHub`}
                        />
                      }
                    >
                      <span className="inline-flex items-center gap-2">
                        <GitBranch className="size-4" />
                        GitHub
                      </span>
                      <ArrowUpRight className="size-4" />
                    </Button>
                  </motion.div>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </motion.section>
  )
}
