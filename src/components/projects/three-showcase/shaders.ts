export const BASE_RIBBON_TILT_RAD = (14 * Math.PI) / 180; // Kemiringan tetap pita kartu ("/" miring kanan)

export const POST_VERTEX_SHADER = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`;

export const POST_FRAGMENT_SHADER = `
precision highp float;
uniform sampler2D uStrip;
uniform float uAspect;
uniform float uTilt;
uniform float uTime;
uniform vec2 uMouse;
varying vec2 vUv;

vec4 sampleStripBlurred(vec2 uv, float blurRadius, float rgbSplit) {
  if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) {
    return vec4(0.0);
  }
  if (blurRadius <= 0.0005) {
    return texture2D(uStrip, uv);
  }

  vec4 acc = vec4(0.0);
  float total = 0.0;

  for (int i = -3; i <= 3; i++) {
    float fi = float(i);
    float w = exp(-(fi * fi) / 5.5);
    vec2 off = vec2(fi * blurRadius, fi * blurRadius * 0.28);
    vec2 suv = clamp(uv + off, vec2(0.001), vec2(0.999));

    float r = texture2D(uStrip, clamp(suv + vec2(rgbSplit, 0.0), vec2(0.001), vec2(0.999))).r;
    float g = texture2D(uStrip, suv).g;
    float b = texture2D(uStrip, clamp(suv - vec2(rgbSplit, 0.0), vec2(0.001), vec2(0.999))).b;
    float a = texture2D(uStrip, suv).a;

    acc += vec4(r, g, b, a) * w;
    total += w;
  }
  return acc / max(total, 1e-4);
}

void main() {
  vec2 p = (vUv - 0.5) * vec2(uAspect, 1.0);

  float c = cos(uTilt);
  float s = sin(uTilt);
  vec2 rot = vec2(c * p.x + s * p.y, -s * p.x + c * p.y);

  float rx = rot.x;
  float r2 = rx * rx;
  float curveArch = 0.055 * sin(rx * 1.9 + uMouse.x * 0.15) - 0.025 * r2 + uMouse.y * 0.03 * (1.0 - r2);
  float localY = rot.y - curveArch;

  float bandHalfH = 0.29 * (1.0 + 0.85 * r2);
  float normY = localY / bandHalfH;
  float edgeDist = abs(normY);

  float ribbonAlpha = 1.0 - smoothstep(0.975, 1.01, edgeDist);
  if (ribbonAlpha <= 0.001) {
    discard;
  }

  float radialWarp = 1.0 + 0.09 * r2 - 0.06 * normY * normY;
  float stripU = 0.5 + (rx * radialWarp) / 3.25;
  float stripV = 0.5 + 0.49 * normY;

  // Sharp central focal eye, dreamy fog-eye blur on outer left/right wings
  float wingFactor = smoothstep(0.42, 0.96, abs(rx));
  float blurRadius = wingFactor * 0.028;
  float rgbSplit = wingFactor * 0.0025;

  vec4 col = sampleStripBlurred(vec2(stripU, stripV), blurRadius, rgbSplit);

  float edgeRim = smoothstep(0.84, 0.99, edgeDist) * (1.0 - wingFactor * 0.7);
  col.rgb += vec3(0.306, 0.804, 0.769) * edgeRim * 0.18;

  vec3 fogTint = vec3(0.06, 0.14, 0.14);
  col.rgb = mix(col.rgb, col.rgb * 0.82 + fogTint * 0.35, wingFactor * 0.55);

  float outerFade = 1.0 - smoothstep(0.84, 1.42, abs(rx));
  float finalAlpha = col.a * ribbonAlpha * outerFade;
  gl_FragColor = vec4(col.rgb, finalAlpha);
}
`;
