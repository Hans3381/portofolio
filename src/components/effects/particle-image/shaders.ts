export const PARTICLE_VERTEX_SHADER = `#version 300 es
precision highp float;

layout(location = 0) in vec2 aHome;       // [0..1] in image space (y=0 top, y=1 bottom)
layout(location = 1) in vec3 aColor;      // rgb [0..1]
layout(location = 2) in vec4 aSeed;       // (phaseX, phaseY, speedMul, sizeMul)
layout(location = 3) in float aBottom;    // 0 = forms photo on hover, 1 = always stays scattered

uniform float uTime;
uniform float uAssemble;                  // 0 = infinity loop, 1 = assembled portrait
uniform float uWindSpeed;                 // flow speed along infinity loop & bottom drift
uniform float uParticleSize;              // base CSS pixel diameter
uniform float uDpr;
uniform vec2 uImageScale;                 // portrait square half-extents inside clip space
uniform vec2 uImageOffset;                // portrait center offset in clip space
uniform vec2 uPointer;                    // pointer in clip space (-1..1)
uniform float uPointerActive;             // 0..1

out vec3 vColor;
out float vAlpha;

#define TAU 6.2831853

vec2 infinityPoint(float theta) {
  float s = sin(theta);
  float c = cos(theta);
  float denom = 1.0 + s * s;
  // Lemniscate of Bernoulli tuned to ~2:1 aspect ratio matching the reference ∞ mark
  return vec2(c / denom, (1.42 * s * c) / denom);
}

void main() {
  float phaseX = aSeed.x;
  float phaseY = aSeed.y;
  float speedMul = aSeed.z;
  float sizeMul = aSeed.w;

  // Effective assemble factor: bottom ~10% (aBottom == 1.0) remains particles even on hover
  float rawLock = clamp(uAssemble * (1.0 - aBottom), 0.0, 1.0);
  // Wide organic stagger so particles glide gently in waves toward the portrait
  float stagger = fract(phaseX * 1.73 + phaseY * 2.19) * 0.34;
  float lock = smoothstep(stagger, 1.0, rawLock);
  // Extra soft cubic S-curve for unhurried arrival
  lock = lock * lock * (3.0 - 2.0 * lock);

  // Home position inside clip space (square portrait above pedestal)
  vec2 homeNorm = vec2(aHome.x - 0.5, 0.5 - aHome.y);
  vec2 homeClip = uImageOffset + homeNorm * 2.0 * uImageScale;

  // --- Mode idle: Partikel mengalir pelan membentuk logo ∞ (infinity) tanpa border ---
  // Pengali kecepatan putaran logo ∞ (makin kecil = makin lambat)
  float flowRate = uWindSpeed * (1.05 + speedMul * 0.55);
  float theta = phaseX * TAU - uTime * flowRate;
  vec2 loopPos = infinityPoint(theta);

  // Arah singgung & normal tegak lurus supaya ketebalan pita ∞ merata di seluruh lengkungan
  vec2 loopNext = infinityPoint(theta + 0.02);
  vec2 tangent = normalize(loopNext - loopPos + vec2(1e-5, 0.0));
  vec2 normal = vec2(-tangent.y, tangent.x);

  // Distribusi lembut ke arah tepi pita (padat di tengah, memudar di pinggir -> tanpa border tegas)
  float rawRadial = phaseY * 2.0 - 1.0;
  float radialSoft = sign(rawRadial) * pow(abs(rawRadial), 1.45);
  float isAura = step(0.84, sizeMul);
  // Lebar pita ∞: 0.115 = inti, 0.28 = sebaran aura tipis di luar pita
  float ribbonHalfWidth = mix(0.115, 0.28, isAura);
  // Gerak mengambang lembut per partikel (0.42 = kecepatan goyang pelan)
  float flutter = sin(uTime * (0.42 + speedMul * 0.42) + phaseY * TAU) * 0.024;
  vec2 infLocal = loopPos + normal * (radialSoft * ribbonHalfWidth + flutter);

  // Gerak "bernapas" halus supaya logo ∞ terasa hidup tapi tetap tenang
  float breathX = sin(uTime * 0.16 + phaseY * 3.1) * 0.015;
  float breathY = cos(uTime * 0.2 + phaseX * 2.7) * 0.018;
  // Ukuran ∞ relatif terhadap foto portrait: X = lebar horizontal, Y = tinggi vertikal
  vec2 infScale = vec2(max(uImageScale.x * 2.45, 0.78), uImageScale.y * 1.95);
  // Posisi tengah ∞ (ubah + 0.06 untuk naik/turun)
  vec2 infCenter = vec2(uImageOffset.x, uImageOffset.y + 0.06);
  vec2 infinityClip = infCenter + (infLocal + vec2(breathX, breathY)) * infScale;

  // --- Perilaku partikel area bawah saat hover: menyebar halus tanpa garis/border kotak ---
  float t = uTime * (0.28 + speedMul * 0.3);
  // Lebar sebaran horizontal (naikkan angka pengali untuk sebaran lebih lebar)
  float driftSpan = max(uImageScale.x * 3.1, 0.72);
  float baseRelX = (aHome.x - 0.5) * 2.4 * uImageScale.x + (phaseX - 0.5) * 0.26 * uImageScale.x;
  float driftX = baseRelX - uTime * uWindSpeed * (0.42 + speedMul * 0.65) * uImageScale.x * 1.6;
  float wrappedBottomX = mod(driftX + driftSpan * 0.5, driftSpan) - driftSpan * 0.5;
  // Gelombang naik-turun & sebaran vertikal acak agar tepi bawah memudar alami
  float bottomWaveY = sin(t * 0.9 + phaseX * TAU) * 0.08 * uImageScale.y
                    + cos(t * 0.55 + phaseY * TAU) * 0.045 * uImageScale.y;
  float bottomSpreadY = (phaseY - 0.55) * 0.28 * uImageScale.y;
  vec2 bottomHoverClip = vec2(
    uImageOffset.x + wrappedBottomX,
    homeClip.y + bottomWaveY + bottomSpreadY
  );

  // When not hovered (uAssemble = 0), ALL particles (including bottom ones) form the ∞ loop.
  // When hovered (uAssemble = 1), top ~90% glide to homeClip while bottom ~10% flow as soft fading dust.
  float bottomEase = smoothstep(0.05, 0.95, uAssemble);
  vec2 bottomPos = mix(infinityClip, bottomHoverClip, bottomEase);
  vec2 targetPos = mix(mix(infinityClip, homeClip, lock), bottomPos, aBottom);

  // Subtle curved arc during transition so particles swirl gracefully into place
  float midArc = sin(clamp(uAssemble, 0.0, 1.0) * 3.14159) * (1.0 - aBottom);
  float arcDir = phaseX > 0.5 ? 1.0 : -1.0;
  vec2 pos = targetPos + vec2(
    sin(phaseY * TAU) * 0.08 * midArc,
    cos(phaseX * TAU) * 0.05 * midArc * arcDir
  );

  // Subtle pointer sweep pushes loose particles slightly away while keeping formed face steady
  vec2 toParticle = pos - uPointer;
  float dist = length(toParticle);
  float influence = smoothstep(0.28, 0.0, dist) * uPointerActive * (1.0 - lock * 0.84);
  if (dist > 0.0001) {
    pos += (toParticle / dist) * influence * 0.065;
  }

  gl_Position = vec4(pos, 0.0, 1.0);

  // Slightly crisper & fuller dots when assembled; softer dust in the bottom ~10%
  float sizePx = uParticleSize * (0.62 + sizeMul * 0.78) * mix(0.92, 1.36, lock);
  sizePx *= mix(1.0, 0.92, aBottom * uAssemble);
  gl_PointSize = max(1.0, sizePx * uDpr);

  // Redam transparansi partikel di pinggir pita ∞ supaya tepinya lembut tanpa border tajam
  float edgeRibbonFade = 1.0 - smoothstep(0.45, 1.0, abs(rawRadial));
  float infAlpha = mix(0.54 + 0.36 * sizeMul, 0.2 + 0.22 * sizeMul, isAura) * mix(0.35, 1.0, edgeRibbonFade);
  // Fade tambahan di tepi terluar kanvas supaya tidak pernah terpotong garis lurus
  float canvasFadeY = smoothstep(-0.98, -0.78, pos.y) * smoothstep(0.98, 0.78, pos.y);
  infAlpha *= canvasFadeY;
  float relBottomX = abs(pos.x - uImageOffset.x);
  float bottomFadeHalf = max(uImageScale.x * 1.15, 0.24);
  float bottomFadeX = 1.0 - smoothstep(bottomFadeHalf * 0.28, bottomFadeHalf * 1.05, relBottomX);
  float bottomFadeY = 1.0 - smoothstep(0.84, 1.01, aHome.y);
  // Ubah angka 0.42 & 0.34 di bawah untuk mengatur terang/tipisnya partikel bawah saat hover
  float bottomHoverAlpha = (0.42 + 0.34 * sizeMul) * bottomFadeX * bottomFadeY;
  float assembledAlpha = 0.96;

  float idleOrBottomAlpha = mix(infAlpha, bottomHoverAlpha, aBottom * uAssemble);
  vAlpha = mix(idleOrBottomAlpha, assembledAlpha, lock);

  vec3 infColor = mix(aColor * 0.9 + vec3(0.18, 0.22, 0.22), vec3(0.306, 0.804, 0.769), isAura * 0.6 + (1.0 - sizeMul) * 0.22);
  vec3 bottomColor = mix(aColor, vec3(0.306, 0.804, 0.769), 0.18 * (1.0 - sizeMul));
  vColor = mix(mix(infColor, bottomColor, aBottom * uAssemble), aColor, lock);
}
`;

export const PARTICLE_FRAGMENT_SHADER = `#version 300 es
precision highp float;

uniform float uParticleOpacity;

in vec3 vColor;
in float vAlpha;

out vec4 fragColor;

void main() {
  vec2 c = gl_PointCoord - 0.5;
  float r = length(c);
  if (r > 0.5) discard;

  float dotMask = smoothstep(0.5, 0.14, r);
  float alpha = dotMask * vAlpha * uParticleOpacity;
  fragColor = vec4(vColor * alpha, alpha);
}
`;
