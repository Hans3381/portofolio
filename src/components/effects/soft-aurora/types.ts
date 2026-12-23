import type { CSSProperties } from "react";

export interface SoftAuroraProps {
  readonly color1?: string;
  readonly color2?: string;
  readonly spectrum?: number;
  readonly speed?: number;
  readonly colorSpeed?: number;
  readonly scale?: number;
  readonly brightness?: number;
  readonly noiseFrequency?: number;
  readonly noiseAmplitude?: number;
  readonly bandHeight?: number;
  readonly bandSpread?: number;
  readonly tilt?: number;
  readonly curve?: number;
  readonly octaveDecay?: number;
  readonly layerOffset?: number;
  readonly enableMouseInteraction?: boolean;
  readonly mouseInfluence?: number;
  readonly clickPulse?: boolean;
  readonly intro?: boolean;
  readonly lightMode?: boolean;
  readonly opacity?: number;
  readonly className?: string;
  readonly style?: CSSProperties;
}

export interface ProgramInfo {
  readonly program: WebGLProgram;
  readonly uniforms: Record<string, WebGLUniformLocation | null>;
}

export interface NormalizedAuroraSettings {
  readonly speed: number;
  readonly scale: number;
  readonly brightness: number;
  readonly color1: readonly [number, number, number];
  readonly color2: readonly [number, number, number];
  readonly noiseFrequency: number;
  readonly noiseAmplitude: number;
  readonly bandHeight: number;
  readonly bandSpread: number;
  readonly octaveDecay: number;
  readonly layerOffset: number;
  readonly colorSpeed: number;
  readonly spectrum: number;
  readonly tilt: number;
  readonly curve: number;
  readonly mouse: boolean;
  readonly influence: number;
  readonly clickPulse: boolean;
  readonly intro: boolean;
  readonly light: boolean;
  readonly opacity: number;
}
