import AddWidgetButton from "@/components/addWidgetButton";
import UserList from "@/components/presence/UserList";
import Workspace from "@/components/workspace";
import { ThemeProvider } from "@/theme/themeProvider";

const theme = {
  name: "dark",
  colors: {
    bg: "#0f172a",
    surface: "#020617",        // sidebar, input, panels
    card: "#1e293b",
    border: "#334155",
    text: "#e5e7eb",
    textMuted: "#94a3b8",
    primary: "#2563eb",
    hover: "#1e293b",
    focus: "#2563eb"
  }
};

export default function Home() {
  return (
    <ThemeProvider theme={theme}>
      <div className="flex h-screen bg-[var(--bg)] text-[var(--text)]">
        
        {/* Sidebar */}
        <aside className="w-64 bg-[var(--surface)] border-r border-[var(--border)] p-4 flex flex-col gap-4">
          <h1 className="text-xl font-semibold">AI Workspace</h1>
          
          <div className="space-y-2">
            <AddWidgetButton />
          </div>
        </aside>

        {/* Main */}
        <main className="flex-1 flex flex-col">
          
          {/* Topbar */}
          <div className="h-14 border-b border-[var(--border)] flex items-center px-6">
            <input
              placeholder="Ask AI to generate dashboard..."
              className="w-full bg-[var(--surface)] border border-[var(--border)] rounded-md px-3 py-2 text-sm outline-none"
            />
            <UserList />
          </div>

          {/* Workspace */}
          <div className="flex-1 overflow-auto p-4">
            <Workspace />
          </div>

        </main>
      </div>
    </ThemeProvider>
  );
}