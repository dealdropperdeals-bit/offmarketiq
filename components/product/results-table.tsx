import { EyeOff, MessageSquareMore, Star, Tags } from "lucide-react";
import { Badge } from "@/components/shared/badge";
import { Button } from "@/components/shared/button";
import { Card } from "@/components/shared/card";
import type { BusinessLead } from "@/types/scanner";
import { cn, formatNumber, formatRating } from "@/lib/utils";

type ResultsTableProps = {
  leads: BusinessLead[];
  onToggleSave: (lead: BusinessLead) => void;
  onToggleHide: (lead: BusinessLead) => void;
  onOpenLead: (lead: BusinessLead) => void;
};

function scoreTone(score: number) {
  if (score >= 75) {
    return "border-emerald-400/20 bg-emerald-500/10 text-emerald-100";
  }

  if (score >= 60) {
    return "border-amber-400/20 bg-amber-500/10 text-amber-100";
  }

  return "border-white/10 bg-white/5 text-slate-200";
}

export function ResultsTable({
  leads,
  onToggleSave,
  onToggleHide,
  onOpenLead,
}: ResultsTableProps) {
  return (
    <Card className="overflow-hidden">
      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead className="border-b border-white/10 bg-white/4 text-slate-400">
            <tr>
              {[
                "Business",
                "City",
                "Niche",
                "Rating / Reviews",
                "Website",
                "Google Profile",
                "Visibility",
                "Opportunity",
                "Lead Score",
                "Source",
                "Actions",
              ].map((column) => (
                <th key={column} className="px-4 py-3 font-medium whitespace-nowrap">
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {leads.map((lead) => (
              <tr
                key={lead.id}
                className="border-b border-white/6 text-slate-200 transition hover:bg-white/4"
              >
                <td className="px-4 py-4 align-top">
                  <button
                    className="text-left"
                    onClick={() => onOpenLead(lead)}
                    type="button"
                  >
                    <p className="font-semibold text-white">{lead.businessName}</p>
                    <p className="mt-1 text-xs text-slate-400">{lead.streetAddress}</p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {lead.opportunitySignals.slice(0, 2).map((signal) => (
                        <Badge key={signal} className="text-[11px] capitalize">
                          {signal}
                        </Badge>
                      ))}
                    </div>
                  </button>
                </td>
                <td className="px-4 py-4 align-top whitespace-nowrap">
                  {lead.city}, {lead.state}
                </td>
                <td className="px-4 py-4 align-top whitespace-nowrap">{lead.niche}</td>
                <td className="px-4 py-4 align-top whitespace-nowrap">
                  {formatRating(lead.googleRating)} / {formatNumber(lead.reviewCount)}
                </td>
                <td className="px-4 py-4 align-top whitespace-nowrap">
                  {lead.hasWebsiteFlag ? (
                    <a className="text-cyan-200 underline-offset-4 hover:underline" href={lead.websiteUrl ?? "#"} target="_blank" rel="noreferrer">
                      Live
                    </a>
                  ) : (
                    <Badge className="text-rose-100">Missing</Badge>
                  )}
                </td>
                <td className="px-4 py-4 align-top whitespace-nowrap">
                  {lead.claimedGoogleProfileFlag ? "Claimed" : "Unclaimed"}
                </td>
                <td className="px-4 py-4 align-top">
                  <span className={cn("inline-flex rounded-full border px-2.5 py-1 font-medium", scoreTone(lead.visibilityScore))}>
                    {lead.visibilityScore}
                  </span>
                </td>
                <td className="px-4 py-4 align-top">
                  <span className={cn("inline-flex rounded-full border px-2.5 py-1 font-medium", scoreTone(lead.opportunityScore))}>
                    {lead.opportunityScore}
                  </span>
                </td>
                <td className="px-4 py-4 align-top">
                  <span className={cn("inline-flex rounded-full border px-2.5 py-1 font-semibold", scoreTone(lead.leadScore))}>
                    {lead.leadScore}
                  </span>
                </td>
                <td className="px-4 py-4 align-top">
                  <p className="max-w-48 text-xs leading-5 text-slate-400">{lead.sourceName}</p>
                </td>
                <td className="px-4 py-4 align-top">
                  <div className="flex flex-wrap gap-2">
                    <Button
                      size="sm"
                      variant={lead.saved ? "primary" : "secondary"}
                      icon={<Star className="h-3.5 w-3.5" />}
                      onClick={() => onToggleSave(lead)}
                    >
                      Save
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      icon={<EyeOff className="h-3.5 w-3.5" />}
                      onClick={() => onToggleHide(lead)}
                    >
                      Hide
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      icon={<Tags className="h-3.5 w-3.5" />}
                      onClick={() => onOpenLead(lead)}
                    >
                      Tag
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      icon={<MessageSquareMore className="h-3.5 w-3.5" />}
                      onClick={() => onOpenLead(lead)}
                    >
                      Why this score?
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
