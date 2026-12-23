export function AtmosphereBeam() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#030304]"
    >
      {/* Small black ceramic tile grid */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(255, 255, 255, 0.055) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.055) 1px, transparent 1px),
            linear-gradient(135deg, rgba(255, 255, 255, 0.025) 0%, rgba(0, 0, 0, 0) 55%)
          `,
          backgroundSize: "30px 30px, 30px 30px, 30px 30px",
        }}
      />
      {/* Subtle depth vignette keeping pure black edges */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,transparent_25%,rgba(0,0,0,0.72)_100%)]" />
    </div>
  );
}
