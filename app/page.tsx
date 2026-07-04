import Sidebar from "@/components/Sidebar";
import MetricCard from "@/components/MetricCard";
import AIRecommendations from "@/components/AIRecommendations";
import DigitalTwin from "@/components/DigitalTwin";
import ExecutiveActions from "@/components/ExecutiveActions";
import { api } from "@/lib/api";
import { mockMetrics, mockRecommendations, mockDigitalTwin, mockExecutiveActions } from "@/lib/mockData";

// Falls back to mock data if the Django API isn't reachable yet (e.g. NEXT_PUBLIC_API_BASE_URL unset).
async function safe<T>(fn: () => Promise<T>, fallback: T): Promise<T> {
  try {
    return await fn();
  } catch {
    return fallback;
  }
}

export default async function ExecutiveDashboardPage() {
  const [metrics, recommendations, digitalTwin, executiveActions] = await Promise.all([
    safe(api.metrics, mockMetrics),
    safe(api.recommendations, mockRecommendations),
    safe(api.digitalTwin, mockDigitalTwin),
    safe(api.executiveActions, mockExecutiveActions),
  ]);

  return (
    <div className="flex min-h-screen">
      <Sidebar />

      <main className="flex-1 px-6 py-6 lg:px-10 lg:py-8 max-w-[1400px]">
        <header className="flex items-center justify-between mb-8">
          <div>
            <p className="text-[11px] uppercase tracking-wider text-muted mb-1">Acme Manufacturing Co.</p>
            <h1 className="font-display text-2xl font-semibold tracking-tight">Executive Dashboard</h1>
          </div>
          <div className="flex items-center gap-2 panel rounded-full px-3 py-1.5">
            <span className="h-2 w-2 rounded-full bg-verify" />
            <span className="text-[12px] text-muted">Synced just now</span>
          </div>
        </header>

        <section className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3.5 mb-6">
          {metrics.map((m) => (
            <MetricCard key={m.id} metric={m} />
          ))}
        </section>

        <section className="grid grid-cols-1 xl:grid-cols-3 gap-5">
          <div className="xl:col-span-1">
            <DigitalTwin data={digitalTwin} />
          </div>
          <div className="xl:col-span-1">
            <AIRecommendations items={recommendations} />
          </div>
          <div className="xl:col-span-1">
            <ExecutiveActions actions={executiveActions} />
          </div>
        </section>
      </main>
    </div>
  );
}
