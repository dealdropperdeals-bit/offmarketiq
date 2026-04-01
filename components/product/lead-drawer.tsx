"use client";

import { useState } from "react";
import { Bookmark, ExternalLink, MapPin, Sparkles, X } from "lucide-react";
import { Badge } from "@/components/shared/badge";
import { Button } from "@/components/shared/button";
import { Card } from "@/components/shared/card";
import type { BusinessLead } from "@/types/scanner";
import { formatNumber, formatRating } from "@/lib/utils";

type LeadDrawerProps = {
  lead: BusinessLead | null;
  open: boolean;
  onClose: () => void;
  onSaveToggle: (lead: BusinessLead) => void;
  onSaveNotes: (lead: BusinessLead, notes: string) => Promise<void>;
  onSaveTags: (lead: BusinessLead, tags: string[]) => Promise<void>;
};

export function LeadDrawer({
  lead,
  open,
  onClose,
  onSaveToggle,
  onSaveNotes,
  onSaveTags,
}: LeadDrawerProps) {
  const [notes, setNotes] = useState(lead?.notes ?? "");
  const [tagInput, setTagInput] = useState(lead?.tags.join(", ") ?? "");

  if (!lead || !open) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/70 backdrop-blur-sm">
      <aside className="h-full w-full max-w-2xl overflow-y-auto border-l border-white/10 bg-slate-950/95 p-6 shadow-2xl">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-semibold tracking-[0.18em] text-cyan-200 uppercase">
              Why this score?
            </p>
            <h2 className="mt-2 text-3xl font-semibold text-white">{lead.businessName}</h2>
            <p className="mt-2 flex items-center gap-2 text-sm text-slate-400">
              <MapPin className="h-4 w-4" />
              {lead.streetAddress}, {lead.city}, {lead.state} {lead.zip}
            </p>
          </div>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="h-4 w-4" />
          </Button>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {[
            ["Lead Score", lead.leadScore],
            ["Visibility Score", lead.visibilityScore],
            ["Opportunity Score", lead.opportunityScore],
          ].map(([label, value]) => (
            <Card key={label} className="p-4">
              <p className="text-xs uppercase tracking-[0.16em] text-slate-500">{label}</p>
              <p className="mt-2 text-3xl font-semibold text-white">{value}</p>
            </Card>
          ))}
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <Card className="p-5">
            <p className="text-sm font-semibold text-white">Business snapshot</p>
            <div className="mt-4 space-y-3 text-sm text-slate-300">
              <p>Niche: {lead.niche}</p>
              <p>Google rating: {formatRating(lead.googleRating)}</p>
              <p>Review count: {formatNumber(lead.reviewCount)}</p>
              <p>Years in business: {lead.yearsInBusiness}</p>
              <p>Estimated team size: {lead.employeeEstimate}</p>
              <p>Website: {lead.hasWebsiteFlag ? "Present" : "Missing"}</p>
              <p>Google profile: {lead.claimedGoogleProfileFlag ? "Claimed" : "Unclaimed"}</p>
            </div>
          </Card>

          <Card className="p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold text-white">Opportunity signals</p>
              <Button
                size="sm"
                variant={lead.saved ? "primary" : "secondary"}
                icon={<Bookmark className="h-3.5 w-3.5" />}
                onClick={() => onSaveToggle(lead)}
              >
                {lead.saved ? "Saved" : "Save lead"}
              </Button>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {lead.opportunitySignals.map((signal) => (
                <Badge key={signal} className="capitalize">
                  {signal}
                </Badge>
              ))}
            </div>
            <div className="mt-4 space-y-2 text-sm text-slate-400">
              <p>Phone: {lead.phone ?? "Not captured"}</p>
              {lead.websiteUrl ? (
                <a
                  className="inline-flex items-center gap-2 text-cyan-200 hover:underline"
                  href={lead.websiteUrl}
                  rel="noreferrer"
                  target="_blank"
                >
                  Visit website
                  <ExternalLink className="h-4 w-4" />
                </a>
              ) : null}
            </div>
          </Card>
        </div>

        <Card className="mt-6 p-5">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-cyan-200" />
            <p className="text-sm font-semibold text-white">Score explanation</p>
          </div>
          <div className="mt-4 space-y-3">
            {lead.scoreReasons.map((reason) => (
              <div key={`${lead.id}-${reason.label}`} className="rounded-2xl border border-white/8 bg-white/5 p-4">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-medium text-white">{reason.label}</p>
                  <Badge>weight {reason.weight}</Badge>
                </div>
                <p className="mt-2 text-sm text-slate-200">{reason.value}</p>
                <p className="mt-1 text-sm leading-6 text-slate-400">{reason.description}</p>
              </div>
            ))}
          </div>
        </Card>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <Card className="p-5">
            <p className="text-sm font-semibold text-white">Tags</p>
            <input
              className="mt-3 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none ring-0 placeholder:text-slate-500"
              onChange={(event) => setTagInput(event.target.value)}
              placeholder="website gap, low reviews, follow up"
              value={tagInput}
            />
            <Button
              className="mt-3 w-full"
              variant="secondary"
              onClick={() =>
                onSaveTags(
                  lead,
                  tagInput
                    .split(",")
                    .map((tag) => tag.trim())
                    .filter(Boolean),
                )
              }
            >
              Save tags
            </Button>
          </Card>

          <Card className="p-5">
            <p className="text-sm font-semibold text-white">Notes</p>
            <textarea
              className="mt-3 min-h-32 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-500"
              onChange={(event) => setNotes(event.target.value)}
              placeholder="Add pitch angle, audit notes, or outreach context."
              value={notes}
            />
            <Button className="mt-3 w-full" variant="secondary" onClick={() => onSaveNotes(lead, notes)}>
              Save note
            </Button>
          </Card>
        </div>
      </aside>
    </div>
  );
}
