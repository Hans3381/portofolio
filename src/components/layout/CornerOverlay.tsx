const CORNER_LABEL_CLASS =
  "whitespace-nowrap font-mono text-[10px] font-semibold tracking-[0.16em] text-[#4ECDC4] underline decoration-[#4ECDC4]/80 underline-offset-4 [writing-mode:vertical-rl] sm:text-[11px]";

export function CornerOverlay() {
  return (
    <div
      aria-hidden="true"
      data-testid="corner-overlay"
      className="pointer-events-none fixed inset-0 z-[60] overflow-hidden select-none"
    >
      {/* Top-left: di bawah floating logo island agar tidak bertabrakan */}
      <span
        className={`absolute top-24 left-3 rotate-180 sm:top-28 sm:left-4 ${CORNER_LABEL_CLASS}`}
      >
        RAIHAN.A.P
      </span>

      {/* Top-right: di bawah floating translate island agar tidak bertabrakan */}
      <span
        className={`absolute top-24 right-3 sm:top-28 sm:right-4 ${CORNER_LABEL_CLASS}`}
      >
        V1.0.0
      </span>

      {/* Bottom-left: diberi jarak dari tepi bawah agar tidak tertutup badge dev */}
      <span
        className={`absolute bottom-20 left-3 rotate-180 sm:bottom-24 sm:left-4 ${CORNER_LABEL_CLASS}`}
      >
        EST 2026
      </span>

      {/* Bottom-right: sejajar simetris dengan bottom-left */}
      <span
        className={`absolute right-3 bottom-20 sm:right-4 sm:bottom-24 ${CORNER_LABEL_CLASS}`}
      >
        PORTOFOLIO
      </span>
    </div>
  );
}
