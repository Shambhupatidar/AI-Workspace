import { create } from "zustand";

export type Widget = {
  id: string;
  type: "bar" | "line" | "table";
  data: any[];
};

export type LayoutItem = {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
};

type WorkspaceState = {
  widgets: Widget[];
  layout: LayoutItem[];

  addWidget: (widget: Widget) => void;
  setLayout: (layout: LayoutItem[]) => void;
  setWidgets: (widgets: Widget[]) => void;
};

export const useWorkspaceStore = create<WorkspaceState>((set) => ({
  widgets: [],
  layout: [],

  addWidget: (widget) =>
    set((state) => ({
      widgets: [...state.widgets, widget],
    })),

  setLayout: (layout) => set({ layout }),
  setWidgets: (widgets) => set({ widgets }),
}));