export type LayoutItem = {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
};

export type LayoutConfig = {
  layoutMode?: "grid"; // future: "free"
  layout: LayoutItem[];
};