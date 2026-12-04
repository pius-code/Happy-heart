"use client";

import { Check, Copy, Landmark, Smartphone } from "lucide-react";
import { useState } from "react";

import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

function CopyButton({ value, label }: { value: string; label: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      const input = document.createElement("input");
      input.value = value;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={label}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-pill px-3 py-1.5 text-xs font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-brand-coral focus-visible:outline-none",
        copied
          ? "bg-accent-emerald text-white"
          : "border border-border-subtle bg-surface-canvas text-ink-primary hover:bg-surface-sand",
      )}
    >
      {copied ? (
        <>
          <Check className="size-3.5" />
          <span>Copied</span>
        </>
      ) : (
        <>
          <Copy className="size-3.5" />
          <span>Copy</span>
        </>
      )}
    </button>
  );
}

export default function GivingChannels() {
  const { bank, momo } = site.giving;

  return (
    <div className="mt-8 grid gap-5 md:grid-cols-2">
      {/* Bank Account */}
      <div className="rounded-card border border-border-subtle bg-surface-canvas p-5 sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="flex size-10 items-center justify-center rounded-card bg-brand-navy text-accent-marigold">
              <Landmark className="size-5" aria-hidden="true" />
            </span>
            <div>
              <p className="font-label text-xs font-semibold tracking-[0.04em] text-ink-muted uppercase">
                Bank Transfer
              </p>
              <h3 className="font-display text-lg font-semibold text-ink-primary">
                {bank.bankName}
              </h3>
            </div>
          </div>
          <CopyButton value={bank.accountNumber} label="Copy Ecobank account number" />
        </div>

        <dl className="mt-5 space-y-2 border-t border-border-subtle pt-4 text-sm">
          <div className="flex flex-wrap justify-between gap-2">
            <dt className="text-ink-muted">Account Name</dt>
            <dd className="font-semibold text-ink-primary">{bank.accountName}</dd>
          </div>
          <div className="flex flex-wrap justify-between gap-2">
            <dt className="text-ink-muted">Account Number</dt>
            <dd className="font-mono font-semibold tracking-wide text-ink-primary">
              {bank.accountNumber}
            </dd>
          </div>
        </dl>
      </div>

      {/* Mobile Money */}
      <div className="rounded-card border border-border-subtle bg-surface-canvas p-5 sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="flex size-10 items-center justify-center rounded-card bg-accent-marigold text-ink-primary">
              <Smartphone className="size-5" aria-hidden="true" />
            </span>
            <div>
              <p className="font-label text-xs font-semibold tracking-[0.04em] text-ink-muted uppercase">
                Mobile Money (MoMo)
              </p>
              <h3 className="font-display text-lg font-semibold text-ink-primary">
                {momo.accountNumber}
              </h3>
            </div>
          </div>
          <CopyButton value={momo.accountNumber} label="Copy Mobile Money number" />
        </div>

        <dl className="mt-5 space-y-2 border-t border-border-subtle pt-4 text-sm">
          <div className="flex flex-wrap justify-between gap-2">
            <dt className="text-ink-muted">Account Name</dt>
            <dd className="font-semibold text-ink-primary">{momo.accountName}</dd>
          </div>
          <div className="flex flex-wrap justify-between gap-2">
            <dt className="text-ink-muted">MoMo Number</dt>
            <dd className="font-mono font-semibold tracking-wide text-ink-primary">
              {momo.accountNumber}
            </dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
