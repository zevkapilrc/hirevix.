export {
  HIREVIX_VIZ_PALETTE,
  HIREVIX_SERIES_COLORS,
  clampScore,
  toPercentage,
  getScoreTier,
  computeArcGeometry,
  computeDonutSegments,
  computeSeriesMax,
  type ScoreTier,
  type ScoreTierMeta,
  type ArcGeometry,
  type DonutSliceInput,
  type DonutSegmentComputed,
} from "./tokens";

export {
  VisualizationCard,
  ChartHeader,
  ChartLegend,
  ChartTooltip,
  EmptyChartState,
  ChartLoadingState,
  type VisualizationCardProps,
  type ChartHeaderProps,
  type ChartLegendItem,
  type ChartTooltipRow,
} from "./VisualizationCard";

export { ScoreIndicator, type ScoreIndicatorProps } from "./ScoreIndicator";

export {
  ProgressIndicator,
  SegmentedProgress,
  type ProgressIndicatorProps,
  type SegmentedProgressProps,
  type ProgressTone,
} from "./ProgressIndicator";

export {
  PremiumBarChart,
  type PremiumBarChartProps,
  type BarDatum,
} from "./PremiumBarChart";

export {
  PremiumLineChart,
  type PremiumLineChartProps,
  type LineSeriesPoint,
} from "./PremiumLineChart";

export {
  PremiumDonutChart,
  type PremiumDonutChartProps,
} from "./PremiumDonutChart";

export {
  PremiumRadarChart,
  type PremiumRadarChartProps,
  type RadarAxisDatum,
} from "./PremiumRadarChart";

export {
  ComparisonVisualization,
  type ComparisonVisualizationProps,
  type ComparisonRow,
} from "./ComparisonVisualization";

export {
  InsightBreakdown,
  type InsightStatus,
  type InsightRequirementItem,
} from "./InsightBreakdown";
