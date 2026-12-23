import type { SampledParticleData } from "./types";

// --- Pengaturan kepadatan & sebaran partikel bagian bawah (saat hover membentuk foto) ---
/** Peluang partikel di area bawah tetap dipertahankan (0.0 = kosong, 1.0 = semua piksel dipakai). */
const BOTTOM_PARTICLE_KEEP_CHANCE = 0.45;
/** Jumlah duplikat ekstra per piksel di area bawah (0 = tanpa duplikat, 1–3 = makin padat). */
const BOTTOM_EXTRA_COPIES = 3;
/** Sebaran acak horizontal & vertikal partikel area bawah supaya tepinya tidak membentuk kotak. */
const BOTTOM_EDGE_JITTER_X = 0.08;
const BOTTOM_EDGE_JITTER_Y = 0.07;

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / Math.max(1e-5, edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

/** Deterministic PRNG so particle distribution stays consistent across renders. */
function mulberry32(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export async function samplePortraitParticles(
  imageSrc: string,
  resolution: number,
  bottomScatterRatio: number,
): Promise<SampledParticleData | null> {
  const img = new window.Image();
  img.crossOrigin = "anonymous";

  const loaded = await new Promise<boolean>((resolve) => {
    img.onload = () => resolve(true);
    img.onerror = () => resolve(false);
    img.src = imageSrc;
  });

  if (!loaded || img.naturalWidth === 0 || img.naturalHeight === 0) {
    return null;
  }

  const maxSide = Math.max(64, Math.min(260, Math.round(resolution)));
  const aspect = img.naturalWidth / img.naturalHeight;
  const sampleW = aspect >= 1 ? maxSide : Math.max(1, Math.round(maxSide * aspect));
  const sampleH = aspect >= 1 ? Math.max(1, Math.round(maxSide / aspect)) : maxSide;

  const canvas = document.createElement("canvas");
  canvas.width = sampleW;
  canvas.height = sampleH;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return null;

  ctx.drawImage(img, 0, 0, sampleW, sampleH);
  const { data } = ctx.getImageData(0, 0, sampleW, sampleH);

  const rand = mulberry32(20261222);
  const positionsArr: number[] = [];
  const colorsArr: number[] = [];
  const seedsArr: number[] = [];
  const bottomArr: number[] = [];

  const scatterStart = Math.max(0, Math.min(1, 1 - bottomScatterRatio - 0.05));
  const scatterFull = Math.max(
    scatterStart + 0.01,
    Math.min(1, 1 - bottomScatterRatio + 0.02),
  );

  const pushParticle = (
    nx: number,
    ny: number,
    r: number,
    g: number,
    b: number,
    bottomMask: number,
    extraJitter = 0.45,
  ) => {
    const jx = (rand() - 0.5) * (extraJitter / sampleW);
    const jy = (rand() - 0.5) * (extraJitter / sampleH);
    positionsArr.push(nx + jx, ny + jy);
    colorsArr.push(r, g, b);
    seedsArr.push(rand(), rand(), rand(), rand());
    bottomArr.push(bottomMask);
  };

  for (let y = 0; y < sampleH; y += 1) {
    const ny = (y + 0.5) / sampleH;
    for (let x = 0; x < sampleW; x += 1) {
      const idx = (y * sampleW + x) * 4;
      const r = (data[idx] ?? 0) / 255;
      const g = (data[idx + 1] ?? 0) / 255;
      const b = (data[idx + 2] ?? 0) / 255;
      const a = (data[idx + 3] ?? 255) / 255;
      const luma = 0.299 * r + 0.587 * g + 0.114 * b;

      // Skip pure black background pixels so every particle belongs to the portrait
      if (a < 0.1 || luma < 0.045) continue;

      const nx = (x + 0.5) / sampleW;
      const jitterThreshold = (rand() - 0.5) * 0.04;
      const bottomMask = smoothstep(
        scatterStart,
        scatterFull,
        ny + jitterThreshold,
      );

      // Kurangi kepadatan partikel secara bertahap di area bawah supaya lebih ringan & tidak menumpuk
      if (bottomMask > 0.3) {
        const edgeDistX = Math.abs(nx - 0.5) * 2; // 0 di tengah, 1 di tepi kiri/kanan
        const fadeFactor = Math.max(0.15, 1 - bottomMask * 0.55 - edgeDistX * 0.35);
        if (rand() > BOTTOM_PARTICLE_KEEP_CHANCE + fadeFactor * 0.35) {
          continue;
        }
        const spreadX = (rand() - 0.5) * BOTTOM_EDGE_JITTER_X * bottomMask;
        const spreadY = (rand() - 0.35) * BOTTOM_EDGE_JITTER_Y * bottomMask;
        pushParticle(nx + spreadX, ny + spreadY, r, g, b, bottomMask, 1.4);

        for (let c = 0; c < BOTTOM_EXTRA_COPIES; c += 1) {
          const tintMix = rand() * 0.22;
          const dr = Math.min(1, r * (1 - tintMix) + 0.58 * tintMix);
          const dg = Math.min(1, g * (1 - tintMix) + 0.88 * tintMix);
          const db = Math.min(1, b * (1 - tintMix) + 0.86 * tintMix);
          pushParticle(
            nx + (rand() - 0.5) * BOTTOM_EDGE_JITTER_X,
            ny + (rand() - 0.3) * BOTTOM_EDGE_JITTER_Y,
            dr,
            dg,
            db,
            1.0,
            2.0,
          );
        }
        continue;
      }

      pushParticle(nx, ny, r, g, b, bottomMask);
    }
  }

  return {
    count: positionsArr.length / 2,
    positions: new Float32Array(positionsArr),
    colors: new Float32Array(colorsArr),
    seeds: new Float32Array(seedsArr),
    bottomMask: new Float32Array(bottomArr),
  };
}
