import { motion } from "motion/react"
import { Briefcase, Calendar, GraduationCap } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { EDUCATION, EXPERIENCES } from "@/data/portfolio"

export function ExperienceSection() {
  return (
    <motion.section
      id="experience"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="scroll-mt-24 py-16 sm:py-20"
    >
      <div className="mb-10">
        <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
          03 / Career &amp; Education
        </p>
        <h2
          data-scroll-index="true"
          className="mt-1 text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
        >
          Work Experience
        </h2>
      </div>

      <div className="relative pl-6 sm:pl-8">
        {/* Animated vertical rail */}
        <motion.div
          aria-hidden="true"
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="absolute top-2 bottom-2 left-2 w-px origin-top bg-border sm:left-3"
        />

        <div className="space-y-6">
          {EXPERIENCES.map((exp, idx) => (
            <motion.article
              key={exp.id}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.45,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative"
            >
              {/* Timeline node */}
              <span
                aria-hidden="true"
                className="absolute top-6 -left-[22px] flex size-3.5 items-center justify-center rounded-full border border-border bg-background sm:-left-[26px]"
              >
                <span
                  className={
                    exp.isCurrent
                      ? "size-2 rounded-full bg-chart-positive"
                      : "size-1.5 rounded-full bg-muted-foreground"
                  }
                />
              </span>

              <motion.div
                whileHover={{ y: -3, x: 2 }}
                transition={{ type: "spring", stiffness: 320, damping: 26 }}
              >
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
                      <Briefcase className="size-4 text-muted-foreground" />
                      {exp.role}
                    </CardTitle>
                    <CardDescription className="font-medium text-foreground/80">
                      {exp.company}
                      {exp.location ? ` · ${exp.location}` : ""}
                    </CardDescription>
                    <CardAction>
                      <Badge
                        variant={exp.isCurrent ? "default" : "secondary"}
                        className="gap-1.5 font-mono text-[11px]"
                      >
                        <Calendar className="size-3" />
                        {exp.period}
                      </Badge>
                    </CardAction>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <ul className="space-y-2 text-sm leading-relaxed text-muted-foreground">
                      {exp.bullets.map((bullet, bIdx) => (
                        <li key={bIdx} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2 size-1.5 shrink-0 rounded-full bg-muted-foreground/70"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {exp.tags.map((tag) => (
                        <motion.div
                          key={tag}
                          whileHover={{ scale: 1.06, y: -1 }}
                          transition={{
                            type: "spring",
                            stiffness: 420,
                            damping: 22,
                          }}
                        >
                          <Badge
                            variant="outline"
                            className="font-mono text-[11px] font-normal"
                          >
                            {tag}
                          </Badge>
                        </motion.div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Education from LinkedIn Profile */}
      <div className="mt-12">
        <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold tracking-tight text-foreground">
          <GraduationCap className="size-5 text-muted-foreground" />
          Education
        </h3>
        <div className="grid gap-4 md:grid-cols-2">
          {EDUCATION.map((edu) => (
            <motion.div
              key={edu.id}
              whileHover={{ y: -2 }}
              transition={{ type: "spring", stiffness: 320, damping: 26 }}
            >
              <Card className="h-full">
                <CardHeader>
                  <CardTitle className="text-base">{edu.institution}</CardTitle>
                  <CardDescription>{edu.program}</CardDescription>
                  <CardAction>
                    <Badge variant="outline" className="font-mono text-[11px]">
                      {edu.period}
                    </Badge>
                  </CardAction>
                </CardHeader>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  )
}
