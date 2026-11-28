export default function BackWall() {
  return <g aria-hidden="true">
    <rect width="1600" height="665" fill="var(--wall)" />
    <path d="M0 665Q360 635 780 666t820-2v236H0z" fill="var(--floor)" />
    <path d="M0 665Q360 635 780 666t820-2" fill="none" stroke="var(--ink)" strokeWidth="4" opacity=".2" />
    <path d="M0 810q400-18 800 0t800-4" fill="none" stroke="var(--ink)" strokeWidth="2" opacity=".1" />
    <path d="M0 0h1600v900H0z" fill="url(#room-paper)" opacity=".16" />
  </g>;
}
