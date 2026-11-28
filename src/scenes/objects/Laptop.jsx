export default function Laptop() {
  return <g className="laptop" aria-label="Laptop showing a project in progress">
    <path d="M715 497q0-13 14-13h251q14 0 14 13v143H715z" fill="var(--structure)" stroke="var(--ink)" strokeWidth="5" />
    <rect x="729" y="500" width="221" height="125" rx="4" fill="var(--wall)" />
    <rect x="744" y="514" width="190" height="97" rx="5" fill="var(--surface)" />
    <path d="M744 514h190v18H744z" fill="var(--door)" />
    <circle cx="755" cy="523" r="3" fill="var(--accent-soft)"/><circle cx="766" cy="523" r="3" fill="var(--accent-soft)"/><circle cx="777" cy="523" r="3" fill="var(--accent-soft)"/>
    <path d="M761 553h49m-49 12h80m-80 12h61m-61 12h111" stroke="var(--structure)" strokeWidth="4" strokeLinecap="round" opacity=".48" />
    <rect className="monitor-cursor" x="873" y="577" width="4" height="20" rx="2" fill="var(--accent)" />
    <path d="M688 640h322l42 17q7 6-4 9H665q-11-3-4-9z" fill="var(--surface-raised)" stroke="var(--structure)" strokeWidth="4" />
    <path d="M820 647h59" stroke="var(--outline)" strokeWidth="3" />
  </g>;
}
