import { useState } from "react"
import { motion } from "motion/react"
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
  RADAR_METRICS,
  RADAR_SERIES,
} from "@/data/portfolio"

export default function BenchmarksCharts() {
  const [hoveredRadar, setHoveredRadar] = useState<number | null>(null)

  return (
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
  )
}
