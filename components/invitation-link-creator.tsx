"use client";

import { useRef, useState, type FormEvent } from "react";
import { ArrowUpRight, Check, ChevronDown, Copy, Link2 } from "lucide-react";
import { createInvitationLink, isValidGuestName, MAX_GUEST_NAME_LENGTH } from "@/lib/invitation-link";

/** Rendered only on the unpersonalised invitation. This is not an authenticated admin area. */
export function InvitationLinkCreator() {
  const [name, setName] = useState("");
  const [link, setLink] = useState("");
  const [error, setError] = useState("");
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "manual">("idle");
  const resultRef = useRef<HTMLInputElement>(null);

  function generate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setCopyStatus("idle");
    if (!isValidGuestName(name)) {
      setError("Please enter the guest's full name (2–100 characters).");
      return;
    }
    setError("");
    setLink(createInvitationLink(window.location.href, name));
  }

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(link);
      setCopyStatus("copied");
    } catch {
      // The selectable field also works on browsers that restrict clipboard access.
      resultRef.current?.focus();
      resultRef.current?.select();
      setCopyStatus("manual");
    }
  }

  return (
    <section id="create-invitation" className="personalised-link-section" aria-label="Invitation link creator">
      <details className="personalised-link-disclosure">
        <summary>
          <Link2 size={17} strokeWidth={1.6} aria-hidden="true" />
          <span>Create a personalised invitation</span>
          <ChevronDown size={16} className="personalised-link-chevron" aria-hidden="true" />
        </summary>
        <div className="personalised-link-content">
          <p className="kicker text-gold-deep">For the hosts</p>
          <h2 className="display-serif">An invitation just for them</h2>
          <p className="personalised-link-description">Enter a guest&apos;s full name to create a link with a personal greeting and a pre-filled RSVP name.</p>
          <form onSubmit={generate} noValidate className="personalised-link-form">
            <label htmlFor="invitation-guest-name" className="text-xs font-semibold tracking-wide text-charcoal">Guest&apos;s full name</label>
            <input id="invitation-guest-name" className="input-field" value={name} maxLength={MAX_GUEST_NAME_LENGTH} required placeholder="Enter guest's full name" autoComplete="off" aria-invalid={!!error} aria-describedby={error ? "invitation-name-error" : undefined} onChange={(event) => { setName(event.target.value); setLink(""); setError(""); setCopyStatus("idle"); }} />
            {error ? <p id="invitation-name-error" role="alert" className="text-xs text-gold-deep">{error}</p> : null}
            <button type="submit" className="personalised-link-primary">Generate invitation link <Link2 size={16} aria-hidden="true" /></button>
          </form>
          {link ? (
            <div className="personalised-link-result" key={link}>
              <label htmlFor="generated-invitation-link" className="text-xs font-semibold tracking-wide text-charcoal">Personalised invitation link</label>
              <input ref={resultRef} id="generated-invitation-link" className="input-field" value={link} readOnly spellCheck={false} onFocus={(event) => event.currentTarget.select()} />
              <div className="personalised-link-actions">
                <button type="button" className="personalised-link-primary" onClick={copyLink}>{copyStatus === "copied" ? <>Copied <Check size={16} aria-hidden="true" /></> : <>Copy link <Copy size={16} aria-hidden="true" /></>}</button>
                <a href={link} target="_blank" rel="noopener noreferrer" className="personalised-link-preview">Preview invitation <ArrowUpRight size={16} aria-hidden="true" /></a>
              </div>
              <p className="personalised-link-status" role="status">{copyStatus === "copied" ? "Link copied. You can now share it with your guest." : copyStatus === "manual" ? "Select and copy the link above to share it." : "Ready to share. The link creator will not appear on this invitation."}</p>
            </div>
          ) : null}
        </div>
      </details>
    </section>
  );
}
