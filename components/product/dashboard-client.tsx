"use client";

import { startTransition, useDeferredValue, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Download,
  Filter,
  RefreshCcw,
  SearchCheck,
  Sparkles,
} from "lucide-react";
import { DashboardShell } from "@/components/shared/dashboard-shell";
import { Badge } from "@/components/shared/badge";
import { Button } from "@/components/shared/button";
import { Card } from "@/components/shared/card";
import { LeadDrawer } from "@/components/product/lead-drawer";
import { ResultsTable } from "@/components/product/results-table";
import { SummaryCards } from "@/components/product/summary-cards";
import { UpgradeModal } from "@/components/product/upgrade-modal";
import { productConfig } from "@/lib/config/product";
import { trackScannerEvent } from "@/lib/enrichment/analytics";
import { formatNumber, formatRating } from "@/lib/utils";
import type { BusinessLead, LeadFilters, ScanResponse } from "@/types/scanner";

type DashboardClientProps = {
  initialData: ScanResponse;
};

type SortMode =
  | "lead-desc"
  | "visibility-desc"
  | "opportunity-desc"
  | "reviews-asc"
  | "rating-asc";

export function DashboardClient({ initialData }: DashboardClientProps) {
  const [data, setData] = useState(initialData);
  const [filters, setFilters] = useState<LeadFilters>(initialData.filters);
  const [sortMode, setSortMode] = useState<SortMode>("lead-desc");
  const [selectedLead, setSelectedLead] = useState<BusinessLead | null>(
    initialData.leads[0] ?? null,
  );
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [upgradeOpen, setUpgradeOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<"results" | "saved">("results");
  const [isLoading, setIsLoading] = useState(false);
  const deferredLeads = useDeferredValue(data.leads);

  const visibleLeads = [...(activeTab === "saved"
    ? deferredLeads.filter((lead) => lead.saved)
    : deferredLeads)].sort((left, right) => {
    switch (sortMode) {
      case "visibility-desc":
        return right.visibilityScore - left.visibilityScore;
      case "opportunity-desc":
        return right.opportunityScore - left.opportunityScore;
      case "reviews-asc":
        return left.reviewCount - right.reviewCount;
      case "rating-asc":
        return (left.googleRating ?? 0) - (right.googleRating ?? 0);
      default:
        return right.leadScore - left.leadScore;
    }
  });

  function updateLeadInState(updatedLead: BusinessLead) {
    setData((current) => {
      const nextLeads = current.leads.map((lead) =>
        lead.id === updatedLead.id ? updatedLead : lead,
      );

      return {
        ...current,
        leads: nextLeads,
        summary: {
          ...current.summary,
          savedLeads: nextLeads.filter((lead) => lead.saved).length,
        },
      };
    });

    setSelectedLead((current) => (current?.id === updatedLead.id ? updatedLead : current));
  }

  function buildQueryString(scope?: "current" | "saved" | "all") {
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => {
      params.set(key, String(value));
    });

    if (scope) {
      params.set("scope", scope);
    }

    return params.toString();
  }

  async function runScan(nextFilters = filters) {
    setIsLoading(true);
    trackScannerEvent("scan_started", {
      city: nextFilters.city,
      state: nextFilters.state,
      niche: nextFilters.niche,
    });

    const params = new URLSearchParams();
    Object.entries(nextFilters).forEach(([key, value]) => {
      params.set(key, String(value));
    });

    const response = await fetch(`/api/scan?${params.toString()}`);
    const payload = (await response.json()) as ScanResponse;

    startTransition(() => {
      setData(payload);
      setSelectedLead(payload.leads[0] ?? null);
    });

    setIsLoading(false);
    trackScannerEvent("scan_completed", { count: payload.leads.length });
  }

  async function updateLead<T extends "save" | "hide" | "notes" | "tags">(
    lead: BusinessLead,
    endpoint: T,
    payload: Record<string, unknown>,
  ) {
    const response = await fetch(`/api/leads/${lead.id}/${endpoint}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    const result = (await response.json()) as { lead: BusinessLead };
    updateLeadInState(result.lead);
    trackScannerEvent("lead_updated", { endpoint });
    return result.lead;
  }

  const averageReviews = Math.round(
    visibleLeads.reduce((sum, lead) => sum + lead.reviewCount, 0) /
      Math.max(visibleLeads.length, 1),
  );
  const weakestVisibilityLead = [...visibleLeads].sort(
    (left, right) => right.visibilityScore - left.visibilityScore,
  )[0];

  const header = (
    <div className="rounded-[28px] border border-white/10 bg-white/6 p-4 backdrop-blur-xl">
      <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <Badge className="border-cyan-300/25 bg-cyan-300/12 text-cyan-100">
              Demo mode active
            </Badge>
            <Badge>{data.adapter}</Badge>
          </div>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white">
            {productConfig.productName}
          </h1>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-300">
            Scan a city and niche, find businesses with weak visibility, and turn those gaps into
            cleaner outbound conversations.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button
            variant="secondary"
            icon={<Sparkles className="h-4 w-4" />}
            onClick={() => setUpgradeOpen(true)}
          >
            Upgrade
          </Button>
          <Link href="/">
            <Button variant="ghost" icon={<ArrowUpRight className="h-4 w-4" />}>
              Landing page
            </Button>
          </Link>
          <Button
            icon={<RefreshCcw className={`h-4 w-4 ${isLoading ? "animate-spin" : ""}`} />}
            onClick={() => void runScan()}
          >
            Run scan
          </Button>
        </div>
      </div>
    </div>
  );

  const sidebar = (
    <Card className="h-fit p-5">
      <div className="flex items-center gap-2">
        <Filter className="h-4 w-4 text-cyan-200" />
        <p className="text-sm font-semibold text-white">Scanner controls</p>
      </div>

      <div className="mt-5 space-y-4">
        <div>
          <label className="mb-2 block text-xs font-medium uppercase tracking-[0.14em] text-slate-500">
            City
          </label>
          <select
            className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none"
            value={filters.city}
            onChange={(event) => {
              const market = data.markets.find((item) => item.city === event.target.value);
              setFilters((current) => ({
                ...current,
                city: event.target.value,
                state: market?.state ?? current.state,
              }));
            }}
          >
            {data.markets.map((market) => (
              <option key={market.label} value={market.city} className="bg-slate-900">
                {market.label}
              </option>
            ))}
          </select>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-1">
          <div>
            <label className="mb-2 block text-xs font-medium uppercase tracking-[0.14em] text-slate-500">
              State
            </label>
            <input
              className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none"
              value={filters.state}
              onChange={(event) =>
                setFilters((current) => ({
                  ...current,
                  state: event.target.value.toUpperCase(),
                }))
              }
            />
          </div>
          <div>
            <label className="mb-2 block text-xs font-medium uppercase tracking-[0.14em] text-slate-500">
              ZIP
            </label>
            <input
              className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none"
              value={filters.zip}
              onChange={(event) =>
                setFilters((current) => ({ ...current, zip: event.target.value }))
              }
            />
          </div>
        </div>

        <div>
          <label className="mb-2 block text-xs font-medium uppercase tracking-[0.14em] text-slate-500">
            Niche
          </label>
          <select
            className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none"
            value={filters.niche}
            onChange={(event) =>
              setFilters((current) => ({
                ...current,
                niche: event.target.value as LeadFilters["niche"],
              }))
            }
          >
            {data.niches.map((niche) => (
              <option key={niche} value={niche} className="bg-slate-900">
                {niche}
              </option>
            ))}
          </select>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-1">
          <div>
            <label className="mb-2 block text-xs font-medium uppercase tracking-[0.14em] text-slate-500">
              Minimum lead score
            </label>
            <input
              className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none"
              type="number"
              value={filters.minLeadScore}
              onChange={(event) =>
                setFilters((current) => ({
                  ...current,
                  minLeadScore: Number(event.target.value) || 0,
                }))
              }
            />
          </div>
          <div>
            <label className="mb-2 block text-xs font-medium uppercase tracking-[0.14em] text-slate-500">
              Min reviews
            </label>
            <input
              className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none"
              type="number"
              value={filters.minimumReviews}
              onChange={(event) =>
                setFilters((current) => ({
                  ...current,
                  minimumReviews: Number(event.target.value) || 0,
                }))
              }
            />
          </div>
        </div>

        <div>
          <label className="mb-2 block text-xs font-medium uppercase tracking-[0.14em] text-slate-500">
            Maximum rating
          </label>
          <input
            className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none"
            max={5}
            min={0}
            step={0.1}
            type="number"
            value={filters.maximumRating}
            onChange={(event) =>
              setFilters((current) => ({
                ...current,
                maximumRating: Number(event.target.value) || 0,
              }))
            }
          />
        </div>

        <div className="grid gap-3 text-sm text-slate-300">
          {[
            ["noWebsiteOnly", "No website only"],
            ["unclaimedOnly", "Unclaimed profile only"],
            ["lowReviewsOnly", "Low reviews only"],
            ["adsInactiveOnly", "Ads inactive only"],
            ["savedOnly", "Saved only"],
            ["includeHidden", "Include hidden"],
          ].map(([key, label]) => (
            <label
              key={key}
              className="flex items-center justify-between rounded-2xl border border-white/8 bg-white/4 px-4 py-3"
            >
              <span>{label}</span>
              <input
                checked={Boolean(filters[key as keyof LeadFilters])}
                className="h-4 w-4 accent-cyan-300"
                onChange={(event) =>
                  setFilters((current) => ({
                    ...current,
                    [key]: event.target.checked,
                  }))
                }
                type="checkbox"
              />
            </label>
          ))}
        </div>

        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-1">
          <Button className="w-full" onClick={() => void runScan(filters)}>
            <SearchCheck className="h-4 w-4" />
            Apply filters
          </Button>
          <Button
            className="w-full"
            variant="ghost"
            onClick={() => {
              setFilters(productConfig.defaultFilters);
              void runScan(productConfig.defaultFilters);
            }}
          >
            Reset filters
          </Button>
        </div>
      </div>
    </Card>
  );

  return (
    <DashboardShell header={header} sidebar={sidebar}>
      <SummaryCards summary={data.summary} />

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_280px]">
        <Card className="p-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <div className="flex flex-wrap gap-2">
                <button
                  className={`rounded-full px-3 py-1.5 text-sm ${
                    activeTab === "results"
                      ? "bg-cyan-300 text-slate-950"
                      : "bg-white/6 text-slate-300"
                  }`}
                  onClick={() => setActiveTab("results")}
                  type="button"
                >
                  Results
                </button>
                <button
                  className={`rounded-full px-3 py-1.5 text-sm ${
                    activeTab === "saved"
                      ? "bg-cyan-300 text-slate-950"
                      : "bg-white/6 text-slate-300"
                  }`}
                  onClick={() => setActiveTab("saved")}
                  type="button"
                >
                  Saved leads
                </button>
              </div>
              <p className="mt-3 text-sm text-slate-400">
                {visibleLeads.length} {productConfig.entityLabels.plural} shown in {filters.city},{" "}
                {filters.state}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <select
                className="rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white outline-none"
                value={sortMode}
                onChange={(event) => setSortMode(event.target.value as SortMode)}
              >
                <option value="lead-desc" className="bg-slate-900">
                  Sort: Lead score
                </option>
                <option value="visibility-desc" className="bg-slate-900">
                  Sort: Visibility
                </option>
                <option value="opportunity-desc" className="bg-slate-900">
                  Sort: Opportunity
                </option>
                <option value="reviews-asc" className="bg-slate-900">
                  Sort: Lowest reviews
                </option>
                <option value="rating-asc" className="bg-slate-900">
                  Sort: Lowest rating
                </option>
              </select>
              <a href={`/api/export?${buildQueryString("current")}`}>
                <Button
                  variant="secondary"
                  icon={<Download className="h-4 w-4" />}
                  onClick={() => trackScannerEvent("export_clicked", { scope: "current" })}
                >
                  Export current
                </Button>
              </a>
              <a href={`/api/export?${buildQueryString("saved")}`}>
                <Button
                  variant="secondary"
                  onClick={() => trackScannerEvent("export_clicked", { scope: "saved" })}
                >
                  Export saved
                </Button>
              </a>
            </div>
          </div>
        </Card>

        <Card className="p-5">
          <p className="text-sm font-semibold text-white">Market snapshot</p>
          <div className="mt-4 space-y-3 text-sm text-slate-300">
            <p>Average reviews: {formatNumber(averageReviews)}</p>
            <p>Weakest visibility lead: {weakestVisibilityLead?.businessName ?? "—"}</p>
            <p>
              Lowest rating in view: {formatRating([...visibleLeads].sort((a, b) => (a.googleRating ?? 0) - (b.googleRating ?? 0))[0]?.googleRating ?? null)}
            </p>
            <p>Adapter mode: {data.adapter}</p>
          </div>
        </Card>
      </div>

      {visibleLeads.length > 0 ? (
        <ResultsTable
          leads={visibleLeads}
          onOpenLead={(lead) => {
            setSelectedLead(lead);
            setDrawerOpen(true);
          }}
          onToggleHide={(lead) => {
            void updateLead(lead, "hide", { hidden: !lead.hidden });
          }}
          onToggleSave={(lead) => {
            void updateLead(lead, "save", { saved: !lead.saved });
          }}
        />
      ) : (
        <Card className="p-10 text-center">
          <p className="text-lg font-semibold text-white">No leads match these filters yet</p>
          <p className="mt-3 text-sm text-slate-400">
            Lower the score threshold, relax a visibility toggle, or switch city and niche to widen
            the funnel.
          </p>
        </Card>
      )}

      <Card className="p-5">
        <div className="grid gap-4 lg:grid-cols-3">
          <div>
            <p className="text-sm font-semibold text-white">Reusable scanner shell</p>
            <p className="mt-2 text-sm leading-6 text-slate-400">
              The dashboard shell, filter pattern, export actions, and row interaction model are now
              structured to be reused across all 5 scanners.
            </p>
          </div>
          <div>
            <p className="text-sm font-semibold text-white">Demo mode profile</p>
            <p className="mt-2 text-sm leading-6 text-slate-400">
              Seeded leads span Orlando, Tampa, Jacksonville, Atlanta, and Dallas across Roofer,
              Plumber, HVAC, Med Spa, and Dentist niches.
            </p>
          </div>
          <div>
            <p className="text-sm font-semibold text-white">Current view quick stats</p>
            <p className="mt-2 text-sm leading-6 text-slate-400">
              Average rating:{" "}
              {formatRating(
                visibleLeads.reduce((sum, lead) => sum + (lead.googleRating ?? 0), 0) /
                  Math.max(visibleLeads.length, 1),
              )}
            </p>
          </div>
        </div>
      </Card>

      <LeadDrawer
        key={selectedLead?.id ?? "lead-drawer"}
        lead={selectedLead}
        onClose={() => setDrawerOpen(false)}
        onSaveNotes={async (lead, notes) => {
          await updateLead(lead, "notes", { notes });
        }}
        onSaveTags={async (lead, tags) => {
          await updateLead(lead, "tags", { tags });
        }}
        onSaveToggle={(lead) => {
          void updateLead(lead, "save", { saved: !lead.saved });
        }}
        open={drawerOpen}
      />

      <UpgradeModal open={upgradeOpen} onClose={() => setUpgradeOpen(false)} />
    </DashboardShell>
  );
}
