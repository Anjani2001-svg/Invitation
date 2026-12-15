"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";

/** Never report success unless the clipboard operation succeeds. */
export function CopyAddress({ address }: { address: string }) {
  const fieldId = useId();
  const [status, setStatus] = useState<"idle" | "copied" | "manual">("idle");
  const timer = useRef<number | null>(null);
  const active = useRef(true);
  const inputRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    active.current = true;
    return () => { active.current = false; if (timer.current !== null) window.clearTimeout(timer.current); };
  }, []);
  useEffect(() => {
    if (status === "manual") { inputRef.current?.focus(); inputRef.current?.select(); }
  }, [status]);
  async function copy() {
    let copied = false;
    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard API unavailable");
      await navigator.clipboard.writeText(address);
      copied = true;
    } catch {
      // Fallback to a selectable field on browsers that do not grant clipboard access.
    }
    if (!active.current) return;
    if (timer.current !== null) window.clearTimeout(timer.current);
    setStatus(copied ? "copied" : "manual");
    if (copied) timer.current = window.setTimeout(() => setStatus("idle"), 2600);
  }
  return (
    <div className="av-copy-address">
      <button className="av-outline-button" type="button" onClick={copy}>{status === "copied" ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}{status === "copied" ? "Address copied" : "Copy address"}</button>
      <span className="sr-only" role="status">{status === "copied" ? "Address copied to clipboard." : status === "manual" ? "Clipboard access unavailable. Copy the selected address manually." : ""}</span>
      {status === "manual" ? <div className="mt-3"><label className="block text-xs text-muted" htmlFor={fieldId}>Copy the selected address manually</label><input id={fieldId} ref={inputRef} className="input-field mt-2" value={address} readOnly onFocus={(e) => e.currentTarget.select()} /></div> : null}
    </div>
  );
}
