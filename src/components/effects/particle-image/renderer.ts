import type { RefObject } from "react";
import {
  isGateBlocking,
  markHeroReady,
  subscribeGateBlocking,
} from "@/lib/heroReady";
import {
  PARTICLE_FRAGMENT_SHADER,
  PARTICLE_VERTEX_SHADER,
} from "./shaders";
import type { SampledParticleData } from "./types";

interface ParticleRendererOptions {
  readonly container: HTMLDivElement;
  readonly canvas: HTMLCanvasElement;
  readonly anchorRef?: RefObject<HTMLElement | null>;
  readonly data: SampledParticleData;
  readonly stateRef: {
    current: {
      assembled: boolean;
      windSpeed: number;
      particleSize: number;
      particleOpacity: number;
      dpr: number;
      cursorInteraction: boolean;
    };
  };
  readonly onContextRestored: () => void;
}

export interface ParticleRendererHandle {
  readonly dispose: () => void;
}

function compileShader(
  gl: WebGL2RenderingContext,
  type: number,
  source: string,
): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

function createProgram(gl: WebGL2RenderingContext): WebGLProgram | null {
  const vs = compileShader(gl, gl.VERTEX_SHADER, PARTICLE_VERTEX_SHADER);
  const fs = compileShader(gl, gl.FRAGMENT_SHADER, PARTICLE_FRAGMENT_SHADER);
  const program = vs && fs ? gl.createProgram() : null;
  if (!vs || !fs || !program) {
    if (vs) gl.deleteShader(vs);
    if (fs) gl.deleteShader(fs);
    return null;
  }
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  gl.deleteShader(vs);
  gl.deleteShader(fs);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return null;
  }
  return program;
}

export function createParticleImageRenderer({
  container,
  canvas,
  anchorRef,
  data,
  stateRef,
  onContextRestored,
}: ParticleRendererOptions): ParticleRendererHandle | null {
  const gl = canvas.getContext("webgl2", {
    alpha: true,
    premultipliedAlpha: true,
    antialias: false,
    depth: false,
    stencil: false,
    powerPreference: "high-performance",
  });
  const program = gl ? createProgram(gl) : null;
  if (!gl || !program) return null;

  const vao = gl.createVertexArray();
  gl.bindVertexArray(vao);

  const buffers: WebGLBuffer[] = [];
  const bindAttrib = (location: number, values: Float32Array, size: number) => {
    const buffer = gl.createBuffer();
    if (!buffer) return;
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, values, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(location);
    gl.vertexAttribPointer(location, size, gl.FLOAT, false, 0, 0);
    buffers.push(buffer);
  };

  bindAttrib(0, data.positions, 2);
  bindAttrib(1, data.colors, 3);
  bindAttrib(2, data.seeds, 4);
  bindAttrib(3, data.bottomMask, 1);
  gl.bindVertexArray(null);

  const uTime = gl.getUniformLocation(program, "uTime");
  const uAssemble = gl.getUniformLocation(program, "uAssemble");
  const uWindSpeed = gl.getUniformLocation(program, "uWindSpeed");
  const uParticleSize = gl.getUniformLocation(program, "uParticleSize");
  const uParticleOpacity = gl.getUniformLocation(program, "uParticleOpacity");
  const uDpr = gl.getUniformLocation(program, "uDpr");
  const uImageScale = gl.getUniformLocation(program, "uImageScale");
  const uImageOffset = gl.getUniformLocation(program, "uImageOffset");
  const uPointer = gl.getUniformLocation(program, "uPointer");
  const uPointerActive = gl.getUniformLocation(program, "uPointerActive");

  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  const reduceMotion =
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
  let width = 1;
  let height = 1;
  let dpr = 1;
  let halfScaleX = 0.9;
  let halfScaleY = 0.9;
  let offsetX = 0;
  let offsetY = -0.1;
  let time = 0;
  let assemble = stateRef.current.assembled ? 1 : 0;
  let pointerX = 0;
  let pointerY = 0;
  let pointerActive = 0;
  let pointerTargetX = 0;
  let pointerTargetY = 0;
  let pointerInside = false;
  let rafId = 0;
  let lastNow = performance.now();
  let visible = true;
  let pageVisible = document.visibilityState !== "hidden";
  let gateBlocked = isGateBlocking();
  let lost = false;

  const isLowCore =
    typeof navigator !== "undefined" &&
    typeof navigator.hardwareConcurrency === "number" &&
    navigator.hardwareConcurrency <= 4;

  const updateAnchorMetrics = () => {
    const canvasRect = container.getBoundingClientRect();
    width = Math.max(1, canvasRect.width);
    height = Math.max(1, canvasRect.height);

    const anchorEl = anchorRef?.current;
    if (anchorEl) {
      const anchorRect = anchorEl.getBoundingClientRect();
      if (anchorRect.width > 0 && anchorRect.height > 0) {
        halfScaleX = anchorRect.width / width;
        halfScaleY = anchorRect.height / height;
        const centerX = anchorRect.left + anchorRect.width / 2;
        const centerY = anchorRect.top + anchorRect.height / 2;
        offsetX = ((centerX - canvasRect.left) / width) * 2 - 1;
        offsetY = 1 - ((centerY - canvasRect.top) / height) * 2;
        return;
      }
    }

    halfScaleX = Math.min(height * 0.9, width * 0.9) / width;
    halfScaleY = Math.min(height * 0.9, width * 0.9) / height;
    offsetX = 0;
    offsetY = -1 + halfScaleY;
  };

  const resize = () => {
    updateAnchorMetrics();
    const maxDpr = isLowCore
      ? Math.min(stateRef.current.dpr, 1.25)
      : Math.min(stateRef.current.dpr, 1.5);
    dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
    const pxW = Math.max(1, Math.round(width * dpr));
    const pxH = Math.max(1, Math.round(height * dpr));
    if (canvas.width !== pxW || canvas.height !== pxH) {
      canvas.width = pxW;
      canvas.height = pxH;
    }
  };

  const onPointerMove = (event: PointerEvent) => {
    const rect = container.getBoundingClientRect();
    const nx = ((event.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
    const ny = -(
      ((event.clientY - rect.top) / Math.max(1, rect.height)) * 2 -
      1
    );
    pointerTargetX = nx;
    pointerTargetY = ny;
    pointerInside =
      event.clientX >= rect.left &&
      event.clientX <= rect.right &&
      event.clientY >= rect.top &&
      event.clientY <= rect.bottom;
  };

  const onPointerLeave = () => {
    pointerInside = false;
  };

  const onContextLost = (event: Event) => {
    event.preventDefault();
    lost = true;
    cancelAnimationFrame(rafId);
    rafId = 0;
  };

  const scheduleLoop = () => {
    if (!rafId && !lost && visible && pageVisible && !gateBlocked) {
      lastNow = performance.now();
      rafId = requestAnimationFrame(render);
    }
  };

  const onVisibility = () => {
    pageVisible = document.visibilityState !== "hidden";
    scheduleLoop();
  };

  const unsubscribeGate = subscribeGateBlocking(() => {
    gateBlocked = isGateBlocking();
    if (!gateBlocked) {
      updateAnchorMetrics();
      scheduleLoop();
    } else if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
  });

  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(container);

  let metricsRafId = 0;
  const onScroll = () => {
    if (!visible || gateBlocked || metricsRafId) return;
    metricsRafId = requestAnimationFrame(() => {
      metricsRafId = 0;
      if (visible && !gateBlocked) {
        updateAnchorMetrics();
      }
    });
  };

  const intersection = new IntersectionObserver((entries) => {
    visible = entries.some((entry) => entry.isIntersecting);
    if (visible) {
      updateAnchorMetrics();
      scheduleLoop();
    }
  });
  intersection.observe(container);

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("pointermove", onPointerMove, { passive: true });
  document.documentElement.addEventListener("pointerleave", onPointerLeave);
  canvas.addEventListener("webglcontextlost", onContextLost);
  canvas.addEventListener("webglcontextrestored", onContextRestored);
  document.addEventListener("visibilitychange", onVisibility);

  resize();

  const drawFrame = (dt: number) => {
    const s = stateRef.current;

    if (!reduceMotion) {
      time += dt;
    }

    const targetAssemble = s.assembled ? 1 : 0;
    // Slower, graceful transition from infinity loop -> portrait photo (and back)
    const assembleRate = s.assembled ? 0.95 : 0.85;
    const smooth = reduceMotion ? 1 : 1 - Math.exp(-dt * assembleRate);
    assemble += (targetAssemble - assemble) * smooth;

    const pointerSmooth = 1 - Math.exp(-dt * 8);
    pointerX += (pointerTargetX - pointerX) * pointerSmooth;
    pointerY += (pointerTargetY - pointerY) * pointerSmooth;
    const targetActive = s.cursorInteraction && pointerInside ? 1 : 0;
    pointerActive += (targetActive - pointerActive) * (1 - Math.exp(-dt * 7));

    // Metrics di-cache di resize/scroll agar loop render tidak memicu layout reflow tiap frame
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.useProgram(program);
    gl.bindVertexArray(vao);

    gl.uniform1f(uTime, time);
    gl.uniform1f(uAssemble, assemble);
    gl.uniform1f(uWindSpeed, reduceMotion ? 0 : s.windSpeed);
    gl.uniform1f(uParticleSize, s.particleSize);
    gl.uniform1f(uParticleOpacity, s.particleOpacity);
    gl.uniform1f(uDpr, dpr);
    gl.uniform2f(uImageScale, halfScaleX, halfScaleY);
    gl.uniform2f(uImageOffset, offsetX, offsetY);
    gl.uniform2f(uPointer, pointerX, pointerY);
    gl.uniform1f(uPointerActive, pointerActive);

    gl.drawArrays(gl.POINTS, 0, data.count);
  };

  const render = (now: number) => {
    rafId = 0;
    if (lost || !visible || !pageVisible || gateBlocked) return;

    const dt = Math.min(0.05, Math.max(0.001, (now - lastNow) / 1000));
    lastNow = now;
    drawFrame(dt);

    rafId = requestAnimationFrame(render);
  };

  // Warmup 1 frame selama loading screen agar shader sudah terkompilasi tanpa stutter saat reveal
  drawFrame(0.016);
  markHeroReady();
  scheduleLoop();

  return {
    dispose: () => {
      cancelAnimationFrame(rafId);
      if (metricsRafId) cancelAnimationFrame(metricsRafId);
      unsubscribeGate();
      resizeObserver.disconnect();
      intersection.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onPointerMove);
      document.documentElement.removeEventListener(
        "pointerleave",
        onPointerLeave,
      );
      canvas.removeEventListener("webglcontextlost", onContextLost);
      canvas.removeEventListener("webglcontextrestored", onContextRestored);
      document.removeEventListener("visibilitychange", onVisibility);
      if (!gl.isContextLost()) {
        buffers.forEach((buffer) => gl.deleteBuffer(buffer));
        gl.deleteVertexArray(vao);
        gl.deleteProgram(program);
      }
    },
  };
}
