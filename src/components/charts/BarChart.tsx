"use client";
import ReactECharts from "echarts-for-react";

export default function BarChart({ data }: any) {
  return (
    <ReactECharts
      option={{
        xAxis: { type: "category", data: data.map((d: any) => d.label) },
        yAxis: { type: "value" },
        series: [{ data: data.map((d: any) => d.value), type: "bar" }],
      }}
    />
  );
}