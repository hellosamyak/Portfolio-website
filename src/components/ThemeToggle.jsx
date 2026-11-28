export default function ThemeToggle({ night, onToggle }) {
  return <button className="theme-toggle" type="button" onClick={onToggle} aria-label={`Switch to ${night ? 'day' : 'night'} mode`} aria-pressed={night}>
    <span aria-hidden="true">{night ? '☼' : '☾'}</span><span className="theme-toggle-label">{night ? 'Day' : 'Night'}</span>
  </button>;
}
