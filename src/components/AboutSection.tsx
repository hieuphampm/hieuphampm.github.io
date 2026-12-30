import { useMemo } from "react"
import { motion } from "motion/react"
import {
  AudioLines,
  BookOpen,
  Cpu,
  Layers,
  Sparkles,
} from "lucide-react"
import WidgetGrid, {
  type WidgetGridItem,
  type WidgetLayoutItem,
} from "@/components/kokonutui/bento-grid"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { ABOUT_PARAGRAPHS, CORE_SKILLS } from "@/data/portfolio"

const INITIAL_BENTO_LAYOUT: WidgetLayoutItem[] = [
  { id: "production-asr", span: 3 },
  { id: "alpr-research", span: 3 },
  { id: "motorola-genai", span: 2 },
  { id: "ai-toolkit", span: 4 },
]

export function AboutSection() {
  const widgets = useMemo<WidgetGridItem[]>(
    () => [
      {
        id: "production-asr",
        title: "Production ASR & vLLM",
        icon: <AudioLines className="size-4" />,
        defaultSpan: 3,
        render: (size) => (
          <div className="flex h-full flex-col justify-between gap-2">
            <div>
              <p className="font-mono text-2xl font-semibold tracking-tight tabular-nums text-foreground">
                16% WER
              </p>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                Fine-tuned ChunkFormer for long-form Vietnamese ASR on GPU API,
                post-processed by Qwen3.8-27B served via vLLM.
              </p>
            </div>
            {size !== "s" && (
              <div className="flex flex-wrap gap-1.5">
                <Badge variant="secondary" className="text-[11px]">
                  ChunkFormer
                </Badge>
                <Badge variant="secondary" className="text-[11px]">
                  vLLM
                </Badge>
                <Badge variant="secondary" className="text-[11px]">
                  Qwen3.8-27B
                </Badge>
              </div>
            )}
          </div>
        ),
      },
      {
        id: "alpr-research",
        title: "First-Author Publication",
        icon: <BookOpen className="size-4" />,
        defaultSpan: 3,
        render: (size) => (
          <div className="flex h-full flex-col justify-between gap-2">
            <div>
              <p className="font-mono text-2xl font-semibold tracking-tight tabular-nums text-foreground">
                96.07%
              </p>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                Character-level accuracy on Vietnamese ALPR at DCEST 2026 using
                YOLOv8, MobileNetV3, Swin2SR, and PARSeq.
              </p>
            </div>
            {size !== "s" && (
              <div className="flex flex-wrap gap-1.5">
                <Badge variant="outline" className="text-[11px]">
                  DCEST 2026
                </Badge>
                <Badge variant="secondary" className="text-[11px]">
                  Team Lead
                </Badge>
                <Badge variant="secondary" className="text-[11px]">
                  First Author
                </Badge>
              </div>
            )}
          </div>
        ),
      },
      {
        id: "motorola-genai",
        title: "Motorola Solutions CV",
        icon: <Sparkles className="size-4" />,
        defaultSpan: 2,
        render: () => (
          <div className="flex h-full flex-col justify-between gap-2">
            <div>
              <p className="font-mono text-2xl font-semibold tracking-tight tabular-nums text-foreground">
                99.0%
              </p>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                CNN classifier on 4,900 curated samples with Diffusion synthesis
                under a 24GB VRAM budget.
              </p>
            </div>
          </div>
        ),
      },
      {
        id: "ai-toolkit",
        title: "Full-Lifecycle AI Stack",
        icon: <Cpu className="size-4" />,
        defaultSpan: 4,
        render: (size) => (
          <div className="flex h-full flex-col justify-between gap-3">
            <p className="text-xs leading-relaxed text-muted-foreground">
              Data collection & annotation, multi-task architecture design,
              VRAM-constrained optimization, and production GPU API serving.
            </p>
            <div className="flex flex-wrap gap-1.5">
              {(size === "s" ? CORE_SKILLS.slice(0, 4) : CORE_SKILLS).map(
                (skill) => (
                  <Badge
                    key={skill}
                    variant="secondary"
                    className="font-mono text-[11px] font-normal"
                  >
                    {skill}
                  </Badge>
                )
              )}
            </div>
          </div>
        ),
      },
    ],
    []
  )

  return (
    <motion.section
      id="about"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="scroll-mt-24 py-16 sm:py-20"
    >
      <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            01 / Introduction
          </p>
          <h2
            data-scroll-index="true"
            className="mt-1 text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
          >
            About
          </h2>
        </div>
        <Badge variant="outline" className="w-fit gap-1.5 font-mono text-xs">
          <Layers className="size-3.5" />
          Drag or resize bento cards below
        </Badge>
      </div>

      {/* Narrative Card */}
      <motion.div
        whileHover={{ y: -2 }}
        transition={{ type: "spring", stiffness: 320, damping: 28 }}
      >
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Applied AI Engineer &amp; First-Author Researcher</CardTitle>
            <CardDescription>
              Speech AI (ASR), Local LLM Serving (vLLM) &amp; Computer Vision ·
              Ho Chi Minh City, Vietnam
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
            {ABOUT_PARAGRAPHS.map((paragraph, idx) => (
              <motion.p
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
              >
                {paragraph}
              </motion.p>
            ))}
          </CardContent>
        </Card>
      </motion.div>

      {/* Interactive Kokonut WidgetGrid (Bento Grid) */}
      <WidgetGrid
        items={widgets}
        defaultLayout={INITIAL_BENTO_LAYOUT}
        rowHeight={172}
        className="max-w-none"
      />
    </motion.section>
  )
}
