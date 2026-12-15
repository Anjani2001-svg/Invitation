"use client";

import { CalendarDays, ChevronDown, Download } from "lucide-react";
import { getWeddingCalendarEvent } from "@/lib/calendar";
import { googleCalendarUrl, weddingIcs } from "@/lib/calendar-core";

/** Google saves one event at a time; a single .ics file contains both events. */
export function WeddingCalendarActions() {
  const mass = getWeddingCalendarEvent("ceremony");
  const reception = getWeddingCalendarEvent("reception");
  function downloadBoth() {
    const url = URL.createObjectURL(new Blob([weddingIcs([mass, reception])], { type: "text/calendar;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "anjani-vihan-wedding-day.ics";
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 5000);
  }
  return (
    <details className="refined-disclosure refined-calendar">
      <summary><CalendarDays size={17} aria-hidden="true" /><span>Add to calendar</span><ChevronDown size={16} aria-hidden="true" /></summary>
      <div className="refined-disclosure-content">
      <div className="av-calendar-grid">
        <a className="av-outline-button" href={googleCalendarUrl(mass)} target="_blank" rel="noopener noreferrer"><CalendarDays size={16} aria-hidden="true" /> Google · Mass</a>
        <a className="av-outline-button" href={googleCalendarUrl(reception)} target="_blank" rel="noopener noreferrer"><CalendarDays size={16} aria-hidden="true" /> Google · Reception</a>
        <button type="button" onClick={downloadBoth} className="av-primary-button av-calendar-both"><Download size={16} aria-hidden="true" /> Both events · Apple / Outlook (.ics)</button>
      </div>
      <p className="av-calendar-help">Save each event in Google, or import both using the calendar file.</p>
      </div>
    </details>
  );
}
