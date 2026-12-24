// Dübelin kütükteki deliğe yerleştirilme şeması
export default function DowelDiagram(props) {
  return (
    <svg viewBox="0 0 160 160" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <g className="stroke-metin/50">
        <path d="M18 84h26M58 84h12M136 105H82a8 8 0 0 0-8 8v26" />
      </g>
      <circle cx="50" cy="112" r="15" className="fill-vurgu/10 stroke-metin/40" />
      <circle cx="50" cy="112" r="9" className="fill-isima/50 stroke-vurgu/50" />
      <circle cx="50" cy="112" r="2.5" className="fill-vurgu" />
      <path d="M48.5 40h3v8h-3zM48.5 48v58l1.5 4 1.5-4V48" className="stroke-ahsap/80" />
      <g transform="rotate(45 114 48)" className="stroke-ahsap">
        <rect x="104" y="20" width="20" height="56" rx="4" />
        <path d="M104 28h20M104 68h20M109 28v40M114 28v40M119 28v40" strokeWidth="0.8" />
      </g>
      <path d="M88 76 66 98M66 88v10h10" className="stroke-vurgu" strokeWidth="2.5" />
    </svg>
  )
}
