import { ArrowUpRight, MapPin } from "lucide-react";
import type { ReactNode } from "react";
import { wedding } from "@/config/wedding";
import { CopyAddress } from "@/components/copy-address";
import type { WeddingCalendarKind } from "@/lib/calendar";

type EventData = { title: string; label: string; venue: string; address: string; time: string; note: string; directionsUrl?: string };

/** One compact card per venue, with no repeated maps or calendar actions. */
export function EventCard({ icon, event, eventKind }: { icon: ReactNode; event: EventData; eventKind: WeddingCalendarKind }) {
  const directionsUrl = event.directionsUrl || (eventKind === "ceremony" ? wedding.ceremony.directionsUrl : wedding.location.directionsUrl);
  return (
    <article className="refined-event-card">
      <div className="refined-event-top"><span className="refined-event-icon">{icon}</span><p className="kicker text-gold-deep">{event.label}</p></div>
      <h3 className="display-serif">{event.title}</h3>
      <p className="refined-event-time">{event.time} <span>· Sri Lanka time</span></p>
      <div className="refined-event-place"><MapPin size={17} aria-hidden="true" /><div><strong>{event.venue}</strong><p>{event.address}</p></div></div>
      <div className="refined-event-actions">
        <a href={directionsUrl} target="_blank" rel="noopener noreferrer" className="av-primary-button">Get directions <ArrowUpRight size={15} aria-hidden="true" /></a>
        <CopyAddress address={`${event.venue}, ${event.address}`} />
      </div>
    </article>
  );
}
