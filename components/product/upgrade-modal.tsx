"use client";

import { X } from "lucide-react";
import { productConfig } from "@/lib/config/product";
import { Button } from "@/components/shared/button";
import { Card } from "@/components/shared/card";

export function UpgradeModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  if (!open) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 px-4 backdrop-blur-sm">
      <Card className="w-full max-w-lg border-cyan-300/20 p-6">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm font-semibold tracking-[0.16em] text-cyan-200 uppercase">
              Beta upgrade modal
            </p>
            <h2 className="mt-2 text-3xl font-semibold text-white">
              Future upgrade hooks live here
            </h2>
          </div>
          <Button size="sm" variant="ghost" onClick={onClose}>
            <X className="h-4 w-4" />
          </Button>
        </div>
        <p className="mt-4 text-sm leading-6 text-slate-300">
          Real billing is intentionally not built. This placeholder is here so all 5 scanners can
          share the same upgrade surface later for live data, extra exports, and team workflows.
        </p>
        <div className="mt-5 space-y-3 rounded-3xl border border-white/10 bg-white/4 p-5 text-sm text-slate-200">
          {productConfig.pricing.map((tier) => (
            <div key={tier.name} className="flex items-center justify-between gap-4">
              <span>{tier.name}</span>
              <span className="font-semibold text-white">{tier.price}</span>
            </div>
          ))}
        </div>
        <Button className="mt-6 w-full" onClick={onClose}>
          Keep exploring demo mode
        </Button>
      </Card>
    </div>
  );
}
