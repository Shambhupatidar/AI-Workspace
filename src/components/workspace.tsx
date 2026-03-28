"use client";
import { useWorkspaceStore } from "@/store/workspaceStore";
import LayoutRenderer from "./layout/LayoutRenderer";
import WidgetRenderer from "./widget/widgetRenderer";

export default function Workspace() {
  const { widgets, layout } = useWorkspaceStore();

  const widgetsMap = Object.fromEntries(
    widgets.map((w: any) => [
      w.id,
      <WidgetRenderer key={w.id} widget={w} />,
    ])
  );

  return <LayoutRenderer layout={layout} widgetsMap={widgetsMap} />;
}