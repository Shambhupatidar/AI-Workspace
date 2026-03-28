"use client";
import { useWorkspaceStore } from "@/store/workspaceStore";
import { generateDashboard } from "@/ai/mockAI";

export default function AddWidgetButton() {
  const addWidget = useWorkspaceStore((s) => s.addWidget);
  const setLayout = useWorkspaceStore((s) => s.setLayout);

  return (
    <button
      className="w-full bg-blue-600 hover:bg-blue-700 transition px-3 py-2 rounded-md text-sm font-medium"
      onClick={() => {
        const res = generateDashboard();
        res.widgets.forEach((w) => addWidget(w));
        setLayout(res.layout);
      }}
    >
      Generate Dashboard
    </button>
  );
}