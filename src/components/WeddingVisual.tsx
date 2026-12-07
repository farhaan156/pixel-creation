// A decorative illustration for the Wedding Cam app: a phone scanning a QR code,
// with photos floating in. Replace with a real screenshot/video via `image`/`video` in content.ts.

function qrCells() {
  const n = 17;
  const cells: [number, number][] = [];
  const finder = (x: number, y: number) => x < 5 && y < 5 || x > n - 6 && y < 5 || x < 5 && y > n - 6;
  let seed = 7;
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      seed = (seed * 9301 + 49297) % 233280;
      if (finder(x, y)) continue;
      if (seed / 233280 > 0.5) cells.push([x, y]);
    }
  }
  return { n, cells };
}

export default function WeddingVisual() {
  const { n, cells } = qrCells();
  const finders = [[0, 0], [n - 5, 0], [0, n - 5]];
  return (
    <div className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-[#12384a] via-[#0b2029] to-[#0b3a42]" aria-hidden="true">
      <div className="drift absolute -left-10 top-0 size-64 rounded-full bg-[#007e89]/30 blur-3xl" />
      <div className="drift absolute -right-10 bottom-0 size-64 rounded-full bg-[#0061ad]/30 blur-3xl" style={{ animationDelay: "-6s" }} />

      {/* printed QR card */}
      <div className="float relative z-10 -mr-2 rounded-xl bg-white p-3 sm:-mr-6 sm:p-4 shadow-2xl" style={{ ["--r" as string]: "-5deg" }}>
        <p className="mb-2 text-center font-display text-[9px] sm:text-[11px] font-semibold text-[#102d3a]">Bob &amp; Sally’s Wedding</p>
        <svg viewBox={`0 0 ${n} ${n}`} className="size-24 sm:size-36" shapeRendering="crispEdges">
          {cells.map(([x, y]) => <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill="#102d3a" />)}
          {finders.map(([x, y]) => (
            <g key={`${x}-${y}`}>
              <rect x={x} y={y} width="5" height="5" fill="#102d3a" />
              <rect x={x + 1} y={y + 1} width="3" height="3" fill="#fff" />
              <rect x={x + 2} y={y + 2} width="1" height="1" fill="#102d3a" />
            </g>
          ))}
        </svg>
        <p className="mt-2 text-center text-[8px] text-[#526873] sm:text-[10px]">Scan to share photos</p>
      </div>

      {/* phone */}
      <div className="float relative z-20 w-[36%] max-w-[170px] rounded-[26px] border-[5px] border-[#1d4455] bg-[#0b2029] p-2 shadow-2xl" style={{ animationDelay: "-2s" }}>
        <div className="mx-auto mb-2 h-1 w-8 rounded-full bg-[#1d4455]" />
        <div className="grid grid-cols-3 gap-1">
          {["#e8f1fa", "#e0f3ef", "#a8e9e0", "#007e89", "#0061ad", "#c8f5ed", "#e0f3ef", "#7dd3fc", "#e8f1fa"].map((c, i) => (
            <div key={i} className="aspect-square rounded-[4px]" style={{ background: c, opacity: 0.55 + (i % 3) * 0.2 }} />
          ))}
        </div>
        <div className="mt-2 rounded-full bg-[#007e89] py-1.5 text-center text-[9px] font-semibold text-white">Upload photos</div>
      </div>

      <img src="/projects/wedding-cam-icon.jpg" alt="" className="float absolute left-[7%] top-[10%] z-30 size-14 rounded-2xl shadow-2xl ring-1 ring-white/30 sm:size-20" style={{ animationDelay: "-4s" }} />

      {/* floating photo chips */}
      <div className="float absolute right-[10%] top-[14%] z-10 rounded-lg bg-white/90 px-3 py-2 text-[11px] font-semibold text-[#102d3a] shadow-xl" style={{ animationDelay: "-1s" }}>📸 +48 new photos</div>
      <div className="float absolute bottom-[12%] right-[14%] z-10 rounded-lg bg-[#5eead4] px-3 py-2 text-[11px] font-semibold text-[#08323a] shadow-xl" style={{ animationDelay: "-3.5s" }}>⬇ Download all (zip)</div>
    </div>
  );
}
