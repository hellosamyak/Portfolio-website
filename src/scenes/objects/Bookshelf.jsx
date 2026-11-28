import skills from '../../data/skills.js';

const spines = skills.flatMap((group) => group.items.map((name) => ({ name, group: group.group })));
const spineColors = [
  { fill: 'var(--door)', text: 'var(--on-door)' },
  { fill: 'var(--accent-soft)', text: 'var(--on-soft)' },
  { fill: 'var(--structure)', text: 'var(--on-structure)' },
];

export default function Bookshelf() {
  return <g className="bookshelf" aria-label="Bookshelf of Samyak’s skills">
    <rect x="72" y="195" width="320" height="526" rx="13" fill="var(--structure)" />
    <rect x="91" y="214" width="282" height="488" rx="5" fill="var(--surface-raised)" />
    {[370, 518, 664].map((y) => <g key={y}><rect x="88" y={y} width="288" height="13" rx="4" fill="var(--structure)"/><path d={`M93 ${y + 13}h278`} stroke="var(--ink)" strokeWidth="3" opacity=".15"/></g>)}
    {spines.map((spine, index) => {
      const row = Math.floor(index / 7);
      const column = index % 7;
      const baseline = [360, 508, 653][row];
      const height = [[126, 112, 134, 118, 128, 108, 122], [111, 121, 105, 117, 108, 124, 112], [108, 98, 112, 102, 110, 96, 106]][row][column];
      const x = 97 + column * 39;
      const color = spineColors[index % spineColors.length];
      const centerX = x + 17;
      const centerY = baseline - height / 2;
      return <g key={`${spine.group}-${spine.name}`} aria-label={`${spine.group}: ${spine.name}`}>
        <rect x={x} y={baseline - height} width="34" height={height} rx="4" fill={color.fill} stroke="var(--structure)" strokeWidth="2" />
        <path d={`M${x + 6} ${baseline - height + 8}v${height - 16}`} stroke={color.text} strokeWidth="2" opacity=".55" />
        <text x={centerX} y={centerY} transform={`rotate(-90 ${centerX} ${centerY})`} textAnchor="middle" dominantBaseline="middle" fill={color.text} fontFamily="var(--font-body)" fontSize="9" fontWeight="500">{spine.name}</text>
      </g>;
    })}
    <path d="M82 721h300" stroke="var(--ink)" strokeWidth="8" opacity=".16" />
  </g>;
}
