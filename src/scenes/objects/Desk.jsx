export default function Desk() {
  return <g className="desk" aria-label="Desk with notes and a phone for contact">
    <path d="M480 615q0-15 17-15h638q17 0 17 15v36H480z" fill="var(--accent-soft)" stroke="var(--structure)" strokeWidth="7" />
    <path d="M510 651h610l-24 151H534z" fill="var(--door)" stroke="var(--structure)" strokeWidth="7" />
    <path d="m557 652-12 146m528-146 14 146" stroke="var(--structure)" strokeWidth="9" strokeLinecap="round" />
    <path d="M573 690h135v78H573z" fill="var(--surface)" stroke="var(--structure)" strokeWidth="4" />
    <path d="M590 711h96m-96 12h76m-76 12h91" stroke="var(--accent)" strokeWidth="4" strokeLinecap="round" opacity=".72" />
    <rect x="953" y="671" width="48" height="82" rx="8" fill="var(--structure)" stroke="var(--surface)" strokeWidth="3" />
    <rect x="960" y="680" width="34" height="57" rx="4" fill="var(--accent-soft)" />
    <circle cx="977" cy="745" r="3" fill="var(--surface)" />
    <path d="M504 803h644" stroke="var(--ink)" strokeWidth="5" opacity=".16" />
  </g>;
}
