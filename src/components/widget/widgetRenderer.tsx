"use client";
import { getChartComponent } from "@/visualization/chartFactory";

export default function WidgetRenderer({ widget }: any) {
  const Chart = getChartComponent(widget.type);

  return (
    <div className="h-full flex flex-col">
      
      {/* Header */}
      <div className="flex justify-between items-center mb-2">
        <h3 className="text-sm font-medium text-gray-300">
          {widget.type.toUpperCase()}
        </h3>
        <span className="text-gray-500">⋮</span>
      </div>

      {/* Content */}
      <div className="flex-1">
        <Chart data={widget.data} />
      </div>
    </div>
  );
}