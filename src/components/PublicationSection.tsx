import { motion } from "motion/react"
import { BookOpenCheck, ExternalLink } from "lucide-react"
import AttractButton from "@/components/kokonutui/attract-button"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { PUBLICATION } from "@/data/portfolio"

export function PublicationSection() {
  return (
    <motion.section
      id="publications"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="scroll-mt-24 py-16 sm:py-20"
    >
      <div className="mb-8">
        <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
          04 / Research
        </p>
        <h2
          data-scroll-index="true"
          className="mt-1 text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
        >
          Publications
        </h2>
      </div>

      <motion.div
        whileHover={{ y: -3 }}
        transition={{ type: "spring", stiffness: 300, damping: 26 }}
      >
        <Card>
          <CardHeader>
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <Badge variant="default" className="gap-1.5 font-mono text-xs">
                <BookOpenCheck className="size-3.5" />
                {PUBLICATION.venue}
              </Badge>
              <Badge variant="secondary" className="font-mono text-xs">
                {PUBLICATION.roleNote}
              </Badge>
            </div>
            <CardTitle className="text-xl leading-snug sm:text-2xl">
              {PUBLICATION.title}
            </CardTitle>
            <CardDescription className="pt-1 text-sm">
              {PUBLICATION.authors.map((author, index) => (
                <span key={author.name}>
                  {author.isFirstAuthor ? (
                    <strong className="font-semibold text-foreground">
                      {author.name}
                    </strong>
                  ) : (
                    author.name
                  )}
                  {index < PUBLICATION.authors.length - 1 ? ", " : ""}
                </span>
              ))}
            </CardDescription>
            <CardAction>
              <span className="font-mono text-xs text-muted-foreground">
                {PUBLICATION.year}
              </span>
            </CardAction>
          </CardHeader>

          <CardContent className="space-y-4">
            <Separator />
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
              {PUBLICATION.abstract}
            </p>
            <div className="flex flex-wrap gap-1.5">
              {PUBLICATION.tags.map((tag) => (
                <Badge
                  key={tag}
                  variant="outline"
                  className="font-mono text-[11px]"
                >
                  {tag}
                </Badge>
              ))}
            </div>
          </CardContent>

          <CardFooter className="flex flex-wrap items-center justify-between gap-4">
            <span className="text-xs text-muted-foreground">
              Hosted on Zenodo Open Access Repository
            </span>
            <AttractButton
              radius={48}
              density={0.85}
              onClick={() => {
                window.open(PUBLICATION.pdfUrl, "_blank", "noopener,noreferrer")
              }}
            >
              Read Full PDF
              <ExternalLink className="size-3.5" />
            </AttractButton>
          </CardFooter>
        </Card>
      </motion.div>
    </motion.section>
  )
}
