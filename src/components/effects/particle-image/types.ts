import type { CSSProperties, RefObject } from "react";

export interface ParticleImageProps {
  readonly image: string;
  readonly assembled?: boolean;
  /** Elemen acuan posisi & ukuran foto agar partikel tetap sejajar 1:1 walau kanvas diperluas. */
  readonly anchorRef?: RefObject<HTMLElement | null>;
  /** Persentase tinggi bagian bawah foto yang tetap menjadi partikel saat hover (0.1 = 10%). */
  readonly bottomScatterRatio?: number;
  /** Kecepatan aliran partikel (makin kecil makin pelan & tenang). */
  readonly windSpeed?: number;
  /** Base sampling grid resolution per side (higher = denser particles). */
  readonly resolution?: number;
  /** Particle diameter multiplier in CSS pixels. */
  readonly particleSize?: number;
  /** Peak particle opacity (0..1). */
  readonly particleOpacity?: number;
  /** Optional DPR cap. */
  readonly dpr?: number;
  /** Subtle pointer repulsion/sweep inside the canvas. */
  readonly cursorInteraction?: boolean;
  readonly className?: string;
  readonly style?: CSSProperties;
}

export interface SampledParticleData {
  readonly count: number;
  readonly positions: Float32Array; // vec2 (home normalized x, y in [0..1])
  readonly colors: Float32Array; // vec3 (rgb in [0..1])
  readonly seeds: Float32Array; // vec4 (phaseX, phaseY, speedMul, sizeMul)
  readonly bottomMask: Float32Array; // float (0 = assembles on hover, 1 = always stays particle)
}
