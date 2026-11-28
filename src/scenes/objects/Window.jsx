export default function Window({ night, onToggleTheme }) {
  return <g className="room-window" aria-label={`Window showing ${night ? 'night' : 'day'}`}>
    <rect x="585" y="96" width="355" height="294" rx="12" fill="var(--structure)" />
    <rect x="603" y="114" width="319" height="258" rx="5" fill="var(--accent-soft)" />
    <rect x="617" y="128" width="291" height="230" rx="3" fill="var(--wall)" />
    <g className="window-sky">
      <rect x="620" y="131" width="285" height="224" fill={night ? 'var(--bg)' : 'var(--accent-soft)'} />
      {night ? <g fill="var(--ink)"><circle cx="670" cy="170" r="3"/><circle cx="742" cy="204" r="2.5"/><circle cx="850" cy="166" r="3"/><circle cx="815" cy="237" r="2"/><path d="m775 155 3 7 7 2-7 2-3 7-2-7-7-2 7-2z"/></g> : <><circle cx="842" cy="177" r="31" fill="var(--accent-soft)"/><path d="M620 302q60-64 119-5 62-89 166-5v63H620z" fill="var(--floor)" opacity=".9"/></>}
      <path d="M620 280q70-72 142-6t143-8v89H620z" fill="var(--window-depth)" opacity=".82" />
    </g>
    <path d="M762 128v230M620 245h285" stroke="var(--structure)" strokeWidth="14" />
    <path d="M600 376h325" stroke="var(--ink)" strokeWidth="8" opacity=".2" />
    <foreignObject x="820" y="326" width="76" height="44">
      <button xmlns="http://www.w3.org/1999/xhtml" className="window-theme-toggle" type="button" onClick={onToggleTheme} aria-label={`Switch to ${night ? 'day' : 'night'} mode using the window`}>
        <span aria-hidden="true">{night ? '☼' : '☾'}</span>{night ? 'DAY' : 'NIGHT'}
      </button>
    </foreignObject>
  </g>;
}
