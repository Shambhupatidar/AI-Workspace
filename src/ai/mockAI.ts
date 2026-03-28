import { Widget, LayoutItem } from "@/store/workspaceStore";

type DashboardResponse = {
  widgets: Widget[];
  layout: LayoutItem[];
};

export const generateDashboard = (): DashboardResponse => ({
  widgets: [
    {
      id: "w1",
      type: "bar", // ✅ now strictly typed
      data: [
        { label: "A", value: 10 },
        { label: "B", value: 20 },
      ],
    },
  ],
  layout: [{ id: "w1", x: 0, y: 0, w: 6, h: 4 }],
});