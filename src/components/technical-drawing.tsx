type TechnicalDrawingProps = { variant: "housing" | "fixture" | "shaft" | "flange"; code: string };

const drawingData = {
  housing: { shape: "M28 116V48h38V28h108v20h38v68H28Z", inner: "M68 96V62h104v34", mark: "⌂" },
  fixture: { shape: "M28 108V38h48V24h96v14h48v70H28Z", inner: "M64 84h112M88 38v70", mark: "⊞" },
  shaft: { shape: "M26 70h42V42h124v28h42v28h-42v28H68V98H26Z", inner: "M84 56h92M84 84h92M84 112h92", mark: "◉" },
  flange: { shape: "M78 25h84v22h28v66h-28v22H78v-22H50V47h28V25Z", inner: "M92 48v66M148 48v66M78 80h84", mark: "○" },
} as const;

export function TechnicalDrawing({ variant, code }: TechnicalDrawingProps) {
  const drawing = drawingData[variant];
  return (
    <svg className="technical-drawing" viewBox="0 0 260 150" role="img" aria-label={`Bản vẽ minh họa ${code}`}>
      <g className="drawing-grid" aria-hidden="true">
        {Array.from({ length: 9 }, (_, index) => <line key={`v-${index}`} x1={20 + index * 28} x2={20 + index * 28} y1="14" y2="136" />)}
        {Array.from({ length: 5 }, (_, index) => <line key={`h-${index}`} x1="14" x2="246" y1={18 + index * 28} y2={18 + index * 28} />)}
      </g>
      <path className="drawing-shape" d={drawing.shape} />
      <path className="drawing-inner" d={drawing.inner} />
      <circle className="drawing-point" cx="28" cy="116" r="3" />
      <text className="drawing-mark" x="130" y="88" textAnchor="middle">{drawing.mark}</text>
      <text className="drawing-code" x="16" y="145">{code} / TECHNICAL VIEW</text>
    </svg>
  );
}
