export default function LightOverlay() {
  return <g aria-hidden="true" pointerEvents="none">
    <rect width="1600" height="900" fill="url(#room-vignette)" opacity=".32" />
    <ellipse cx="1138" cy="553" rx="294" ry="234" fill="url(#lamp-spill)" opacity=".38" />
    <path d="M0 0h1600v900H0z" fill="url(#room-grain)" opacity=".06" />
  </g>;
}
