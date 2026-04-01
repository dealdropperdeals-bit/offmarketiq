import { Bookmark, SearchCheck, Star, Store, TriangleAlert } from "lucide-react";
import { Card } from "@/components/shared/card";
import type { ScanSummary } from "@/types/scanner";

const items = [
  {
    key: "totalLeads",
    label: "Total leads found",
    icon: SearchCheck,
    accent: "text-cyan-200",
  },
  {
    key: "highOpportunityLeads",
    label: "High-opportunity leads",
    icon: Star,
    accent: "text-amber-200",
  },
  {
    key: "noWebsiteLeads",
    label: "No-website leads",
    icon: TriangleAlert,
    accent: "text-rose-200",
  },
  {
    key: "lowReviewLeads",
    label: "Low-review leads",
    icon: Store,
    accent: "text-violet-200",
  },
  {
    key: "savedLeads",
    label: "Saved leads",
    icon: Bookmark,
    accent: "text-emerald-200",
  },
] as const;

export function SummaryCards({ summary }: { summary: ScanSummary }) {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
      {items.map((item) => {
        const Icon = item.icon;

        return (
          <Card key={item.key} className="p-5">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-slate-400">{item.label}</p>
                <p className="mt-3 text-3xl font-semibold text-white">
                  {summary[item.key]}
                </p>
              </div>
              <div className={`rounded-2xl border border-white/10 bg-white/5 p-3 ${item.accent}`}>
                <Icon className="h-5 w-5" />
              </div>
            </div>
          </Card>
        );
      })}
    </div>
  );
}
