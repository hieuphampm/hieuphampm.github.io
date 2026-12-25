import { lazy, Suspense, useEffect, useMemo, useRef, useState } from "react"
import { motion } from "motion/react"
import { AudioLines, CheckCircle2, Eye, Sparkles } from "lucide-react"
import SmoothTab, { type SwipeTabItem } from "@/components/kokonutui/smooth-tab"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  MODEL_BENCHMARKS,
  PIPELINE_DEEP_DIVES,
  RADAR_METRICS,
} from "@/data/portfolio"

const LazyBenchmarksCharts = lazy(
  () => import("@/components/BenchmarksCharts")
)

const PIPELINE_ICONS = [AudioLines, Eye, Sparkles] as const

function ChartsFallback() {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card className="h-full">
        <CardHeader>
          <CardTitle>Model Accuracy Benchmarks (%)</CardTitle>
          <CardDescription>
            Achieved accuracy vs. pre-optimization baseline across deployed
            systems
          </CardDescription>
          <CardAction>
            <Badge variant="outline" className="font-mono text-[11px]">
              Bklit Bar
            </Badge>
          </CardAction>
        </CardHeader>
        <CardContent className="space-y-3 pt-2">
          {MODEL_BENCHMARKS.map((item) => (
            <div
              key={item.model}
              className="flex items-center justify-between rounded-lg border border-border bg-secondary/30 px-3 py-2.5 text-xs"
            >
              <div>
                <p className="font-medium text-foreground">{item.model}</p>
                <p className="text-muted-foreground">{item.context}</p>
              </div>
              <span className="font-mono text-sm font-semibold tabular-nums text-foreground">
                {item.score}%
              </span>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card className="h-full">
        <CardHeader>
          <CardTitle>AI Engineering &amp; Research Profile</CardTitle>
          <CardDescription>
            Focus across Production Engineering and Applied Research domains
          </CardDescription>
          <CardAction>
            <Badge variant="outline" className="font-mono text-[11px]">
              Bklit Radar
            </Badge>
          </CardAction>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-2 pt-2">
          {RADAR_METRICS.map((metric) => (
            <Badge
              key={metric.key}
              variant="secondary"
              className="font-mono text-xs"
            >
              {metric.label}
            </Badge>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}

export function AnalyticsSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [shouldLoadCharts, setShouldLoadCharts] = useState(false)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoadCharts(true)
          observer.disconnect()
        }
      },
      { rootMargin: "320px 0px" }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const pipelineTabs = useMemo<SwipeTabItem[]>(
    () =>
      PIPELINE_DEEP_DIVES.map((pipeline, idx) => ({
        id: pipeline.id,
        title: pipeline.title,
        icon: PIPELINE_ICONS[idx],
        content: (
          <div className="space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <h4 className="text-base font-semibold text-foreground">
                  {pipeline.title}
                </h4>
                <p className="text-xs text-muted-foreground">
                  {pipeline.organization}
                </p>
              </div>
              <Badge variant="secondary" className="font-mono text-xs">
                {pipeline.metric}
              </Badge>
            </div>

            <p className="text-sm leading-relaxed text-muted-foreground">
              {pipeline.summary}
            </p>

            <div className="grid gap-2 sm:grid-cols-2">
              {pipeline.stages.map((stage, stageIdx) => (
                <div
                  key={stage}
                  className="flex items-start gap-2 rounded-lg border border-border bg-secondary/40 p-2.5 text-xs text-foreground"
                >
                  <CheckCircle2 className="mt-0.5 size-3.5 shrink-0 text-muted-foreground" />
                  <span>
                    <span className="mr-1 font-mono text-muted-foreground">
                      0{stageIdx + 1}.
                    </span>
                    {stage}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-1.5 pt-1">
              {pipeline.stack.map((tech) => (
                <Badge
                  key={tech}
                  variant="outline"
                  className="font-mono text-[11px]"
                >
                  {tech}
                </Badge>
              ))}
            </div>
          </div>
        ),
      })),
    []
  )

  return (
    <motion.section
      ref={sectionRef}
      id="analytics"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="scroll-mt-24 py-16 sm:py-20"
    >
      <div className="mb-8">
        <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
          02 / Benchmarks &amp; Capabilities
        </p>
        <h2
          data-scroll-index="true"
          className="mt-1 text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
        >
          AI Benchmarks &amp; Profile
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
          Quantitative results from production ASR deployment, published ALPR
          research, and industrial Computer Vision projects — visualized with
          interactive Bklit charts.
        </p>
      </div>

      {/* Deferred Bklit Charts: keeps initial bundle lean & SSR HTML rich */}
      {shouldLoadCharts ? (
        <Suspense fallback={<ChartsFallback />}>
          <LazyBenchmarksCharts />
        </Suspense>
      ) : (
        <ChartsFallback />
      )}

      {/* Kokonut SmoothTab: Interactive Swipeable Architecture Deep-Dives */}
      <div className="mt-8">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-sm font-semibold tracking-tight text-foreground">
            Flagship System Pipelines
          </h3>
          <span className="font-mono text-xs text-muted-foreground">
            Swipe or select a system
          </span>
        </div>
        <SmoothTab
          items={pipelineTabs}
          defaultTabId="asr-llm"
          label="Flagship AI System Pipelines"
          className="max-w-none"
        />
      </div>
    </motion.section>
  )
}
