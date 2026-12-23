import { AURORA_FRAGMENT_SHADER, AURORA_VERTEX_SHADER } from "./shaders";
import type {
  NormalizedAuroraSettings,
  ProgramInfo,
  SoftAuroraProps,
} from "./types";

export const clamp = (value: number, min: number, max: number): number =>
  Math.min(max, Math.max(min, value));

export const smoother = (t: number): number => {
  const x = clamp(t, 0, 1);
  return x * x * x * (x * (x * 6 - 15) + 10);
};

export const parseColor = (
  value: string,
): readonly [number, number, number] | null => {
  const text = String(value || "").trim();
  const hex = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(text);
  if (hex && hex[1]) {
    const raw = hex[1];
    const full =
      raw.length === 3 ? raw.replace(/./g, (digit) => digit + digit) : raw;
    return [
      parseInt(full.slice(0, 2), 16) / 255,
      parseInt(full.slice(2, 4), 16) / 255,
      parseInt(full.slice(4, 6), 16) / 255,
    ];
  }
  const rgb = /^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)/i.exec(text);
  if (rgb && rgb[1] && rgb[2] && rgb[3]) {
    return [
      clamp(parseFloat(rgb[1]) / 255, 0, 1),
      clamp(parseFloat(rgb[2]) / 255, 0, 1),
      clamp(parseFloat(rgb[3]) / 255, 0, 1),
    ];
  }
  return null;
};

export function normalizeAuroraSettings(
  props: SoftAuroraProps,
): NormalizedAuroraSettings {
  const {
    speed = 0.6,
    scale = 1.5,
    brightness = 1.0,
    color1 = "#f7f7f7",
    color2 = "#e100ff",
    noiseFrequency = 2.5,
    noiseAmplitude = 1.0,
    bandHeight = 0.5,
    bandSpread = 1.0,
    octaveDecay = 0.1,
    layerOffset = 0,
    colorSpeed = 1.0,
    spectrum = 1,
    tilt = 0,
    curve = 0,
    enableMouseInteraction = true,
    mouseInfluence = 0.25,
    clickPulse = true,
    intro = true,
    lightMode = false,
    opacity = 1,
  } = props;

  return {
    speed: Math.max(0, speed),
    scale: Math.max(0.01, scale),
    brightness: Math.max(0, brightness),
    color1: parseColor(color1) ?? [0.969, 0.969, 0.969],
    color2: parseColor(color2) ?? [0.882, 0, 1],
    noiseFrequency: Math.max(0.01, noiseFrequency),
    noiseAmplitude: Math.max(0, noiseAmplitude),
    bandHeight,
    bandSpread: Math.max(0, bandSpread),
    octaveDecay: Math.max(0, octaveDecay),
    layerOffset,
    colorSpeed,
    spectrum: clamp(spectrum, 0, 1),
    tilt: (clamp(tilt, -90, 90) * Math.PI) / 180,
    curve: clamp(curve, -1.5, 1.5),
    mouse: enableMouseInteraction,
    influence: Math.max(0, mouseInfluence),
    clickPulse,
    intro,
    light: lightMode,
    opacity: clamp(opacity, 0, 1),
  };
}

const compileShader = (
  gl: WebGL2RenderingContext,
  type: number,
  source: string,
): WebGLShader | null => {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
};

export const linkAuroraProgram = (
  gl: WebGL2RenderingContext,
): ProgramInfo | null => {
  const vertex = compileShader(gl, gl.VERTEX_SHADER, AURORA_VERTEX_SHADER);
  const fragment = compileShader(
    gl,
    gl.FRAGMENT_SHADER,
    AURORA_FRAGMENT_SHADER,
  );
  const program = vertex && fragment ? gl.createProgram() : null;
  if (!vertex || !fragment || !program) {
    if (vertex) gl.deleteShader(vertex);
    if (fragment) gl.deleteShader(fragment);
    return null;
  }
  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.linkProgram(program);
  gl.deleteShader(vertex);
  gl.deleteShader(fragment);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return null;
  }
  const uniforms: Record<string, WebGLUniformLocation | null> = {};
  const count = gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS);
  for (let index = 0; index < count; index++) {
    const info = gl.getActiveUniform(program, index);
    if (info) {
      uniforms[info.name.replace(/\[0\]$/, "")] = gl.getUniformLocation(
        program,
        info.name,
      );
    }
  }
  return { program, uniforms };
};
