import { useMemo, useState } from "react"
import { motion } from "motion/react"
import { AudioLines, CheckCircle2, Eye, Sparkles } from "lucide-react"
import { BarChart } from "@/components/charts/bar-chart"
import { Bar } from "@/components/charts/bar"
import { BarXAxis } from "@/components/charts/bar-x-axis"
import { Grid } from "@/components/charts/grid"
import { ChartTooltip } from "@/components/charts/tooltip"
import { RadarChart } from "@/components/charts/radar-chart"
import { RadarGrid } from "@/components/charts/radar-grid"
import { RadarAxis } from "@/components/charts/radar-axis"
import { RadarLabels } from "@/components/charts/radar-labels"
import { RadarArea } from "@/components/charts/radar-area"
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
  RADAR_SERIES,
} from "@/data/portfolio"

const PIPELINE_ICONS = [AudioLines, Eye, Sparkles] as const

export function AnalyticsSection() {
  const [hoveredRadar, setHoveredRadar] = useState<number | null>(null)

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
      id="analytics"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="scroll-mt-24 py-16 sm:py-20"
    >
      <div className="mb-8">
        <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
          02 / Benchmarks & Capabilities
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

      {/* Two-Column Bklit Charts Grid */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Bklit BarChart: Reported Model Accuracy vs Baseline */}
        <motion.div
          whileHover={{ y: -3 }}
          transition={{ type: "spring", stiffness: 320, damping: 26 }}
        >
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
            <CardContent className="flex flex-col justify-between gap-4">
              <div className="w-full pt-2">
                <BarChart
                  data={MODEL_BENCHMARKS}
                  xDataKey="shortLabel"
                  aspectRatio="16 / 10"
                >
                  <Grid horizontal />
                  <Bar
                    dataKey="score"
                    fill="var(--chart-line-primary)"
                    lineCap="round"
                  />
                  <Bar
                    dataKey="baseline"
                    fill="var(--chart-line-secondary)"
                    lineCap="round"
                  />
                  <BarXAxis showAllLabels />
                  <ChartTooltip />
                </BarChart>
              </div>

              <div className="space-y-2 border-t border-border pt-3 text-xs text-muted-foreground">
                {MODEL_BENCHMARKS.map((item) => (
                  <div
                    key={item.model}
                    className="flex flex-wrap items-center justify-between gap-2"
                  >
                    <span className="font-medium text-foreground">
                      {item.model}
                    </span>
                    <span className="font-mono tabular-nums">
                      {item.metricLabel}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Bklit RadarChart: AI Domain Competency Profile */}
        <motion.div
          whileHover={{ y: -3 }}
          transition={{ type: "spring", stiffness: 320, damping: 26 }}
        >
          <Card className="h-full">
            <CardHeader>
              <CardTitle>AI Engineering &amp; Research Profile</CardTitle>
              <CardDescription>
                Hover or click vertices to inspect focus across Production vs.
                Applied Research
              </CardDescription>
              <CardAction>
                <Badge variant="outline" className="font-mono text-[11px]">
                  Bklit Radar
                </Badge>
              </CardAction>
            </CardHeader>
            <CardContent className="flex flex-col items-center justify-between gap-4">
              <div className="flex w-full items-center justify-center">
                <RadarChart
                  data={RADAR_SERIES}
                  metrics={RADAR_METRICS}
                  size={330}
                  levels={5}
                  margin={56}
                  hoveredIndex={hoveredRadar}
                  onHoverChange={setHoveredRadar}
                  lockOnPointClick
                >
                  <RadarGrid showLabels />
                  <RadarAxis />
                  <RadarLabels interactive fontSize={11} offset={20} />
                  {RADAR_SERIES.map((series, index) => (
                    <RadarArea key={series.label} index={index} />
                  ))}
                </RadarChart>
              </div>

              <div className="flex w-full flex-wrap items-center justify-center gap-3 border-t border-border pt-3">
                {RADAR_SERIES.map((series, index) => (
                  <motion.button
                    key={series.label}
                    type="button"
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.96 }}
                    onMouseEnter={() => setHoveredRadar(index)}
                    onMouseLeave={() => setHoveredRadar(null)}
                    className="inline-flex items-center gap-2 rounded-md border border-border bg-secondary/50 px-2.5 py-1 text-xs font-medium text-foreground transition-colors hover:bg-secondary"
                  >
                    <span
                      className="size-2.5 rounded-full"
                      style={{
                        backgroundColor:
                          index === 0 ? "var(--chart-1)" : "var(--chart-2)",
                      }}
                    />
                    {series.label}
                  </motion.button>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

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
