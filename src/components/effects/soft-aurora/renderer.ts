import { MAX_PULSES } from "./shaders";
import type { NormalizedAuroraSettings } from "./types";
import { clamp, linkAuroraProgram, smoother } from "./utils";

interface AuroraRendererOptions {
  readonly container: HTMLDivElement;
  readonly canvas: HTMLCanvasElement;
  readonly settingsRef: { current: NormalizedAuroraSettings };
  readonly skipIntro: boolean;
  readonly onContextRestored: () => void;
}

export interface AuroraRendererHandle {
  readonly wake: () => void;
  readonly dispose: () => void;
}

export function createSoftAuroraRenderer({
  container,
  canvas,
  settingsRef,
  skipIntro,
  onContextRestored,
}: AuroraRendererOptions): AuroraRendererHandle | null {
  const gl = canvas.getContext("webgl2", {
    alpha: true,
    premultipliedAlpha: true,
    antialias: false,
    depth: false,
    stencil: false,
    powerPreference: "high-performance",
  });
  const shader = gl ? linkAuroraProgram(gl) : null;
  if (!gl || !shader) return null;

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const vao = gl.createVertexArray();
  const size = { width: 1, height: 1 };
  const pointer = { x: 0.5, y: 0.5, inside: false };
  const mouse = { x: 0.5, y: 0.5, presence: 0 };
  const pulses: { x: number; y: number; age: number }[] = [];
  const pulseData = new Float32Array(MAX_PULSES * 4);
  let flow = 0;
  let hue = 0;
  let opening = settingsRef.current.intro && !reduced && !skipIntro ? 0 : 1;
  let raf = 0;
  let last = 0;
  let visible = true;
  let pageVisible = document.visibilityState !== "hidden";
  let lost = false;
  let resizePending = false;

  const isLowCore =
    typeof navigator !== "undefined" &&
    typeof navigator.hardwareConcurrency === "number" &&
    navigator.hardwareConcurrency <= 4;

  const applyResize = () => {
    const s = settingsRef.current;
    const rect = container.getBoundingClientRect();
    const cssWidth = Math.max(1, rect.width);
    const cssHeight = Math.max(1, rect.height);
    const maxRatio = isLowCore ? 0.65 : 0.85;
    const ratio = clamp(0.35 + 0.04 * s.noiseFrequency * s.scale, 0.5, maxRatio);
    const width = Math.max(1, Math.round(cssWidth * ratio));
    const height = Math.max(1, Math.round(cssHeight * ratio));
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
    size.width = cssWidth;
    size.height = cssHeight;
  };

  const scheduleFrame = () => {
    if (raf || lost || !visible || !pageVisible) return;
    last = performance.now();
    raf = requestAnimationFrame(frame);
  };

  const requestResize = () => {
    resizePending = true;
    scheduleFrame();
  };

  const frame = (now: number) => {
    raf = 0;
    if (resizePending) {
      resizePending = false;
      applyResize();
    }
    if (lost) return;

    const s = settingsRef.current;
    const dt = clamp((now - last) / 1000 || 0, 0, 0.05);
    last = Math.max(last, now);
    const pace = reduced ? 0.35 : 1;
    flow += dt * s.speed * pace;
    hue += dt * s.speed * s.colorSpeed * pace;
    if (opening < 1) opening = Math.min(1, opening + dt / 2);

    const tracking = s.mouse && pointer.inside;
    const follow = 1 - Math.exp(-dt / 0.325);
    mouse.x += ((tracking ? pointer.x : 0.5) - mouse.x) * follow;
    mouse.y += ((tracking ? pointer.y : 0.5) - mouse.y) * follow;
    mouse.presence +=
      ((tracking ? 1 : 0) - mouse.presence) *
      (1 - Math.exp(-dt / (tracking ? 0.45 : 0.8)));

    for (let index = pulses.length - 1; index >= 0; index--) {
      const pulse = pulses[index];
      if (!pulse) continue;
      pulse.age += dt;
      if (pulse.age >= 2.6) pulses.splice(index, 1);
    }
    pulseData.fill(0);
    pulses.forEach((pulse, index) => {
      pulseData[index * 4] = pulse.x;
      pulseData[index * 4 + 1] = pulse.y;
      pulseData[index * 4 + 2] =
        smoother(pulse.age / 0.18) * (1 - smoother((pulse.age - 0.18) / 2.42));
      pulseData[index * 4 + 3] = pulse.age;
    });

    const eased = 1 - Math.pow(1 - opening, 3);
    const aspect = size.width / size.height;
    const strength = Math.min(1, s.influence * 4) * mouse.presence;
    const u = shader.uniforms;

    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.useProgram(shader.program);
    gl.bindVertexArray(vao);
    gl.uniform2f(u.uResolution ?? null, canvas.width, canvas.height);
    gl.uniform1f(u.uFlow ?? null, flow);
    gl.uniform1f(u.uHue ?? null, hue);
    gl.uniform1f(u.uScale ?? null, s.scale);
    gl.uniform1f(u.uBrightness ?? null, s.brightness);
    gl.uniform3f(u.uColor1 ?? null, s.color1[0], s.color1[1], s.color1[2]);
    gl.uniform3f(u.uColor2 ?? null, s.color2[0], s.color2[1], s.color2[2]);
    gl.uniform1f(u.uNoiseFreq ?? null, s.noiseFrequency);
    gl.uniform1f(u.uNoiseAmp ?? null, s.noiseAmplitude);
    gl.uniform1f(u.uBandHeight ?? null, s.bandHeight);
    gl.uniform1f(u.uBandSpread ?? null, s.bandSpread);
    gl.uniform1f(u.uOctaveDecay ?? null, s.octaveDecay);
    gl.uniform1f(u.uLayerOffset ?? null, s.layerOffset);
    gl.uniform2f(
      u.uShift ?? null,
      (mouse.x - 0.5) * s.influence * (s.mouse ? 1 : 0),
      (mouse.y - 0.5) * s.influence * (s.mouse ? 1 : 0),
    );
    gl.uniform4f(u.uCursor ?? null, mouse.x * aspect, mouse.y, strength, 0);
    gl.uniform4fv(u.uPulses ?? null, pulseData);
    gl.uniform1f(u.uSpectrum ?? null, s.spectrum);
    gl.uniform1f(u.uTilt ?? null, s.tilt);
    gl.uniform1f(u.uCurve ?? null, s.curve);
    gl.uniform3f(
      u.uIntro ?? null,
      smoother(opening / 0.7),
      1 + 3 * (1 - eased) * (1 - eased),
      0.25 + 0.75 * eased,
    );
    gl.uniform1f(u.uLightMode ?? null, s.light ? 1 : 0);
    gl.uniform1f(u.uOpacity ?? null, s.opacity);
    gl.drawArrays(gl.TRIANGLES, 0, 3);

    const settling =
      Math.abs(mouse.x - (tracking ? pointer.x : 0.5)) > 1e-4 ||
      Math.abs(mouse.y - (tracking ? pointer.y : 0.5)) > 1e-4 ||
      Math.abs((tracking ? 1 : 0) - mouse.presence) > 1e-3 ||
      pulses.length > 0;
    const busy = s.speed > 0 || opening < 1 || settling;
    if (busy && visible && pageVisible) raf = requestAnimationFrame(frame);
  };

  const locate = (event: PointerEvent) => {
    const rect = container.getBoundingClientRect();
    return {
      x: (event.clientX - rect.left) / Math.max(1, rect.width),
      y: 1 - (event.clientY - rect.top) / Math.max(1, rect.height),
      inside:
        event.clientX >= rect.left &&
        event.clientX <= rect.right &&
        event.clientY >= rect.top &&
        event.clientY <= rect.bottom,
    };
  };

  const onPointerMove = (event: PointerEvent) => {
    const spot = locate(event);
    pointer.x = spot.x;
    pointer.y = spot.y;
    pointer.inside = spot.inside;
    scheduleFrame();
  };

  const onPointerDown = (event: PointerEvent) => {
    const s = settingsRef.current;
    const spot = locate(event);
    if (!spot.inside || !s.clickPulse || reduced) return;
    pulses.push({ x: spot.x * (size.width / size.height), y: spot.y, age: 0 });
    if (pulses.length > MAX_PULSES) pulses.shift();
    scheduleFrame();
  };

  const onLeave = () => {
    pointer.inside = false;
    scheduleFrame();
  };

  const onPointerUp = (event: PointerEvent) => {
    if (event.pointerType !== "mouse") onLeave();
  };

  const onLost = (event: Event) => {
    event.preventDefault();
    lost = true;
    cancelAnimationFrame(raf);
    raf = 0;
  };

  const onVisibility = () => {
    pageVisible = document.visibilityState !== "hidden";
    scheduleFrame();
  };

  window.addEventListener("pointermove", onPointerMove, { passive: true });
  window.addEventListener("pointerdown", onPointerDown, { passive: true });
  window.addEventListener("pointerup", onPointerUp, { passive: true });
  window.addEventListener("pointercancel", onPointerUp, { passive: true });
  document.documentElement.addEventListener("pointerleave", onLeave);
  canvas.addEventListener("webglcontextlost", onLost);
  canvas.addEventListener("webglcontextrestored", onContextRestored);
  document.addEventListener("visibilitychange", onVisibility);

  const resizeObserver = new ResizeObserver(requestResize);
  resizeObserver.observe(container);

  const intersection = new IntersectionObserver((entries) => {
    visible = entries.some((entry) => entry.isIntersecting);
    scheduleFrame();
  });
  intersection.observe(container);

  requestResize();
  scheduleFrame();

  return {
    wake: requestResize,
    dispose: () => {
      cancelAnimationFrame(raf);
      resizeObserver.disconnect();
      intersection.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", onVisibility);
      canvas.removeEventListener("webglcontextlost", onLost);
      canvas.removeEventListener("webglcontextrestored", onContextRestored);
      if (!gl.isContextLost()) {
        gl.deleteVertexArray(vao);
        gl.deleteProgram(shader.program);
      }
    },
  };
}
