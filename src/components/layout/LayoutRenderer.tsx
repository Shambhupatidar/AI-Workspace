"use client";

export default function LayoutRenderer({ layout, widgetsMap }: any) {
  return (
    <div className="grid grid-cols-12 gap-4">
      {layout.map((item: any) => (
        <div
          key={item.id}
          className="bg-[var(--card)] rounded-xl p-4 border border-[var(--border)] shadow-sm"
          style={{
            gridColumn: `span ${item.w}`,
            gridRow: `span ${item.h}`,
          }}
        >
          {widgetsMap[item.id]}
        </div>
      ))}
    </div>
  );
}