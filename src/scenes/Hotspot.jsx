export default function Hotspot({ item, firstVisit, disabled, onActivate }) {
  return <foreignObject x={item.x * 16} y={item.y * 9} width={item.width * 16} height={item.height * 9} overflow="visible">
    <button xmlns="http://www.w3.org/1999/xhtml" className={`room-hotspot${firstVisit ? ' room-hotspot-first' : ''}`} type="button" aria-label={item.ariaLabel} disabled={disabled} onClick={() => onActivate(item)}>
      <span className="hotspot-label handwritten">{item.label} <span aria-hidden="true">→</span></span>
    </button>
  </foreignObject>;
}
