import type { BusinessLead } from "@/types/scanner";

const columns: Array<{ key: keyof BusinessLead | "opportunitySignals" | "tags"; label: string }> =
  [
    { key: "businessName", label: "Business Name" },
    { key: "niche", label: "Niche" },
    { key: "city", label: "City" },
    { key: "state", label: "State" },
    { key: "zip", label: "ZIP" },
    { key: "streetAddress", label: "Address" },
    { key: "phone", label: "Phone" },
    { key: "websiteUrl", label: "Website" },
    { key: "googleRating", label: "Google Rating" },
    { key: "reviewCount", label: "Review Count" },
    { key: "visibilityScore", label: "Visibility Score" },
    { key: "opportunityScore", label: "Opportunity Score" },
    { key: "leadScore", label: "Lead Score" },
    { key: "opportunitySignals", label: "Opportunity Signals" },
    { key: "tags", label: "Tags" },
    { key: "notes", label: "Notes" },
  ];

function escapeCsv(value: string | number | null | undefined) {
  const stringValue = value === null || value === undefined ? "" : String(value);
  if (/[",\n]/.test(stringValue)) {
    return `"${stringValue.replace(/"/g, '""')}"`;
  }
  return stringValue;
}

export function buildLeadCsv(leads: BusinessLead[]) {
  const header = columns.map((column) => column.label).join(",");
  const rows = leads.map((lead) =>
    columns
      .map((column) => {
        const value =
          column.key === "opportunitySignals"
            ? lead.opportunitySignals.join(" | ")
            : column.key === "tags"
              ? lead.tags.join(" | ")
              : lead[column.key as keyof BusinessLead];
        return escapeCsv(value as string | number | null | undefined);
      })
      .join(","),
  );

  return [header, ...rows].join("\n");
}
