import type { Lang } from "@/lib/core/types";
import { DOC_VISUALS, UDID_BANDS, type DocFeature, type UdidBand } from "@/lib/ui/doc-visuals";

/**
 * Simplified, clearly-marked sample of a document (no emblems, placeholder numbers).
 * Helps people recognise "this is the paper they mean" — not a replica.
 */
export default function DocPicture({ id, lang, band, className = "" }: { id: string; lang: Lang; band?: UdidBand; className?: string }) {
  const v = DOC_VISUALS[id];
  if (!v) return null;
  const color = id === "udid" && band ? UDID_BANDS[band].color : v.color;
  const dark = isDark(color);
  const has = (f: DocFeature) => v.features.includes(f);
  const title = v.title[lang];
  const watermark = lang === "en" ? "SAMPLE" : lang === "or" ? "ନମୁନା · SAMPLE" : "नमूना · SAMPLE";

  return (
    <svg viewBox="0 0 200 140" className={className} role="img" aria-label={`${title} — ${watermark}`}>
      {v.shape === "card" && (
        <g>
          <rect x="8" y="10" width="184" height="120" rx="12" fill="#fff" stroke="#e3d6c3" strokeWidth="2" />
          <path d="M8 22a12 12 0 0 1 12-12h160a12 12 0 0 1 12 12v12H8z" fill={color} />
          {id === "aadhaar" && <rect x="8" y="122" width="184" height="8" rx="4" fill="#2e9e5b" />}
          <text x="100" y="28" textAnchor="middle" fontSize="13" fontWeight="700" fill={dark ? "#fff" : "#3b1f0e"}>
            {title}
          </text>
          {has("photo") && <Person x={20} y={44} w={40} h={48} />}
          {has("lines") && <Lines x={70} y={48} widths={[78, 60, 70]} />}
          {has("number") && (
            <text x={id === "aadhaar" ? 100 : 70} y="112" textAnchor={id === "aadhaar" ? "middle" : "start"} fontSize="12" fontWeight="700" letterSpacing="1.5" fill="#3b1f0e" fontFamily="monospace">
              XXXX XXXX 0000
            </text>
          )}
          {has("code") && (
            <text x="70" y="112" fontSize="12" fontWeight="700" letterSpacing="1.5" fill="#3b1f0e" fontFamily="monospace">
              ABCXX0000X
            </text>
          )}
          {has("qr") && <Qr x={150} y={70} s={32} />}
        </g>
      )}

      {v.shape === "booklet" && (
        <g>
          <rect x="44" y="8" width="112" height="124" rx="8" fill={color} />
          <rect x="44" y="8" width="12" height="124" rx="4" fill="#000" opacity="0.18" />
          <circle cx="106" cy="52" r="16" fill="none" stroke={dark ? "#fff" : "#3b1f0e"} strokeOpacity="0.55" strokeWidth="2" />
          <text x="106" y="92" textAnchor="middle" fontSize="13" fontWeight="700" fill={dark ? "#fff" : "#3b1f0e"}>
            {title}
          </text>
          {has("photo") && <Person x={92} y={38} w={28} h={28} light />}
          {has("lines") && <Lines x={70} y={104} widths={[72, 56]} light={dark} />}
        </g>
      )}

      {v.shape === "paper" && (
        <g>
          <rect x="42" y="6" width="116" height="128" rx="5" fill="#fff" stroke="#e3d6c3" strokeWidth="2" />
          <rect x="42" y="6" width="116" height="20" rx="5" fill={color} />
          <text x="100" y="20" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={isDark(color) ? "#fff" : "#3b1f0e"}>
            {title}
          </text>
          {has("rx") && (
            <text x="52" y="48" fontSize="20" fontWeight="700" fill={color}>
              ℞
            </text>
          )}
          {has("sprout") && <path d="M60 52c0-10 8-14 14-14-1 8-6 12-14 14zm0 0c0-8-6-12-12-12 1 7 5 10 12 12zm0 0v10" fill="#6b9e2e" stroke="#4d7a1f" strokeWidth="1.5" />}
          {has("photo") && <Person x={126} y={32} w={24} h={28} />}
          {has("number") && (
            <text x="52" y="102" fontSize="10" fontWeight="700" letterSpacing="1" fill="#3b1f0e" fontFamily="monospace">
              0000 XXXX 0000
            </text>
          )}
          {has("lines") && <Lines x={has("rx") || has("sprout") ? 78 : 52} y={36} widths={has("rx") || has("sprout") ? [66, 50, 60] : has("photo") ? [66, 56, 64, 88] : [94, 80, 88, 70]} />}
          {has("table") && <Table x={52} y={has("lines") ? 72 : has("photo") ? 68 : 36} w={96} rows={has("lines") ? 3 : 5} />}
          {has("stamp") && (
            <g>
              <circle cx="128" cy="112" r="13" fill="none" stroke={color} strokeWidth="2.5" strokeDasharray="3 2" opacity="0.8" />
              <circle cx="128" cy="112" r="7" fill="none" stroke={color} strokeWidth="1.5" opacity="0.6" />
            </g>
          )}
          {has("signatures") && (
            <g fill="none" stroke="#3b1f0e" strokeWidth="1.6" strokeLinecap="round">
              <path d="M54 118c6-8 10 4 16-3s7 2 12 0" />
              {v.features.includes("stamp") ? null : <path d="M108 118c6-8 10 4 16-3s7 2 12 0" />}
            </g>
          )}
        </g>
      )}

      {v.shape === "cheque" && (
        <g>
          <text x="100" y="20" textAnchor="middle" fontSize="13" fontWeight="700" fill="#3b1f0e">
            {title}
          </text>
          <rect x="8" y="30" width="184" height="84" rx="6" fill="#eef4fb" stroke="#b9cbe0" strokeWidth="2" />
          <Lines x={20} y={42} widths={[70, 110, 90]} />
          <rect x="144" y="62" width="38" height="16" fill="#fff" stroke="#b9cbe0" />
          <text x="20" y="106" fontSize="10" fontWeight="700" letterSpacing="1.5" fill="#3b1f0e" fontFamily="monospace">
            000000 XXXX0000
          </text>
          <g stroke={color} strokeWidth="2">
            <line x1="28" y1="104" x2="148" y2="36" />
            <line x1="52" y1="110" x2="172" y2="42" />
          </g>
          <text x="104" y="77" textAnchor="middle" fontSize="13" fontWeight="800" fill={color} transform="rotate(-29.5 104 73)">
            CANCELLED
          </text>
        </g>
      )}

      {v.shape === "phone" && (
        <g>
          <rect x="68" y="6" width="64" height="108" rx="10" fill={color} />
          <rect x="73" y="14" width="54" height="84" rx="4" fill="#fff" />
          <text x="100" y="48" textAnchor="middle" fontSize="12" fontWeight="800" fill="#2e9e5b">
            OTP
          </text>
          <text x="100" y="68" textAnchor="middle" fontSize="14" fontWeight="700" letterSpacing="2" fill="#3b1f0e">
            ••••
          </text>
          <circle cx="100" cy="106" r="4" fill="#fff" opacity="0.6" />
          <text x="100" y="132" textAnchor="middle" fontSize="12" fontWeight="700" fill="#3b1f0e">
            {title}
          </text>
        </g>
      )}

      {v.shape === "photo" && (
        <g>
          <rect x="62" y="10" width="76" height="98" rx="4" fill="#fff" stroke="#e3d6c3" strokeWidth="2" />
          <Person x={68} y={16} w={64} h={86} />
          <text x="100" y="128" textAnchor="middle" fontSize="11" fontWeight="700" fill="#7a5a45">
            3.5 × 4.5 cm
          </text>
        </g>
      )}

      <text x="100" y="80" textAnchor="middle" fontSize="18" fontWeight="800" fill="#ff5a3c" opacity="0.28" transform="rotate(-18 100 80)" letterSpacing="2">
        {watermark}
      </text>
    </svg>
  );
}

function isDark(hex: string) {
  const n = parseInt(hex.slice(1), 16);
  const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  return 0.299 * r + 0.587 * g + 0.114 * b < 150;
}

function Person({ x, y, w, h, light }: { x: number; y: number; w: number; h: number; light?: boolean }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="4" fill={light ? "#ffffff" : "#e9f1fb"} opacity={light ? 0.85 : 1} />
      <circle cx={x + w / 2} cy={y + h * 0.4} r={Math.min(w, h) * 0.2} fill="#b9a38c" />
      <path d={`M${x + w * 0.18} ${y + h} a${w * 0.32} ${h * 0.3} 0 0 1 ${w * 0.64} 0z`} fill="#b9a38c" />
    </g>
  );
}

function Lines({ x, y, widths, light }: { x: number; y: number; widths: number[]; light?: boolean }) {
  return (
    <g fill={light ? "#ffffff" : "#e6dccd"} opacity={light ? 0.6 : 1}>
      {widths.map((w, i) => (
        <rect key={i} x={x} y={y + i * 12} width={w} height="6" rx="3" />
      ))}
    </g>
  );
}

function Table({ x, y, w, rows }: { x: number; y: number; w: number; rows: number }) {
  const rh = 9;
  return (
    <g fill="none" stroke="#c9b9a3" strokeWidth="1">
      <rect x={x} y={y} width={w} height={rows * rh} />
      {Array.from({ length: rows - 1 }, (_, i) => (
        <line key={`r${i}`} x1={x} x2={x + w} y1={y + (i + 1) * rh} y2={y + (i + 1) * rh} />
      ))}
      {[0.3, 0.62].map((f) => (
        <line key={f} x1={x + w * f} x2={x + w * f} y1={y} y2={y + rows * rh} />
      ))}
    </g>
  );
}

/** A fixed decorative pattern — not a scannable code. */
function Qr({ x, y, s }: { x: number; y: number; s: number }) {
  const n = 7, c = s / n;
  const on = (i: number, j: number) => (i * 7 + j * 3 + ((i * j) % 5)) % 3 === 0 || (i < 2 && j < 2) || (i > 4 && j < 2) || (i < 2 && j > 4);
  return (
    <g>
      <rect x={x - 2} y={y - 2} width={s + 4} height={s + 4} rx="2" fill="#fff" stroke="#e3d6c3" />
      {Array.from({ length: n }, (_, i) =>
        Array.from({ length: n }, (_, j) => (on(i, j) ? <rect key={`${i}-${j}`} x={x + j * c} y={y + i * c} width={c} height={c} fill="#3b1f0e" /> : null)),
      )}
    </g>
  );
}
