import BarChart from "@/components/charts/BarChart";

export const getChartComponent = (type: string) => {
  if (type === "bar") return BarChart;
  return () => "<div>Unsupported</div>";
};