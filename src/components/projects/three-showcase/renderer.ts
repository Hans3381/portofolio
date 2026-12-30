import * as THREE from "three";
import type { Project } from "@/types/portfolio";
import { createProjectCardTexture } from "./cardTexture";
import {
  BASE_RIBBON_TILT_RAD,
  POST_FRAGMENT_SHADER,
  POST_VERTEX_SHADER,
} from "./shaders";

export function wrapIndex(index: number, length: number): number {
  return ((index % length) + length) % length;
}

interface ShowcaseRendererOptions {
  readonly container: HTMLDivElement;
  readonly projects: readonly Project[];
  readonly initialLocalizedProjects: readonly Project[];
  readonly manualOffsetRef: { current: number };
  readonly currentScrollRef: { current: number };
  readonly onActiveIndexChange: (index: number) => void;
  readonly onSelectSlug: (slug: string) => void;
}

export interface ShowcaseRendererHandle {
  readonly updateTextures: (localizedProjects: readonly Project[]) => void;
  readonly dispose: () => void;
}

export function createShowcaseRenderer({
  container,
  projects,
  initialLocalizedProjects,
  manualOffsetRef,
  currentScrollRef,
  onActiveIndexChange,
  onSelectSlug,
}: ShowcaseRendererOptions): ShowcaseRendererHandle | null {
  if (projects.length === 0) return null;

  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({
      antialias: false,
      alpha: true,
      powerPreference: "high-performance",
    });
  } catch {
    return null;
  }

  const isLowCore =
    typeof navigator !== "undefined" &&
    typeof navigator.hardwareConcurrency === "number" &&
    navigator.hardwareConcurrency <= 4;
  const maxDpr = isLowCore ? 1.25 : 1.5;
  const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
  renderer.setPixelRatio(dpr);
  renderer.setClearColor(0x000000, 0);

  const width = Math.max(1, container.clientWidth);
  const height = Math.max(1, container.clientHeight);
  renderer.setSize(width, height);
  container.innerHTML = "";
  container.appendChild(renderer.domElement);

  const computeStripSize = (viewW: number) => {
    const rawW = Math.round(viewW * dpr * 1.15);
    const maxW = isLowCore ? 1280 : 2048;
    const targetW = Math.max(1024, Math.min(maxW, Math.round(rawW / 64) * 64));
    const targetH = Math.max(420, Math.round(targetW / 2.44));
    return { targetW, targetH };
  };

  const initialStrip = computeStripSize(width);
  const stripTarget = new THREE.WebGLRenderTarget(
    initialStrip.targetW,
    initialStrip.targetH,
    {
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      format: THREE.RGBAFormat,
    },
  );
  const stripScene = new THREE.Scene();
  const stripCam = new THREE.PerspectiveCamera(26, 2.44, 0.1, 20);
  stripCam.position.z = 2.15;

  const slotCount = 7;
  const slotHalf = Math.floor(slotCount / 2);
  const orbitRadius = 3.5;
  const angleStep = 0.4;
  const cardGeometry = new THREE.PlaneGeometry(1.26, 0.86);
  let disposed = false;
  let textureGeneration = 0;
  let textures = initialLocalizedProjects.map((proj) =>
    createProjectCardTexture(proj, () => !disposed && textureGeneration === 0),
  );

  const slotMaterials: THREE.MeshBasicMaterial[] = [];
  const slotMeshes: THREE.Mesh[] = [];

  for (let i = 0; i < slotCount; i += 1) {
    const mat = new THREE.MeshBasicMaterial({
      map: textures[0] ?? null,
      transparent: true,
      opacity: 1,
    });
    const mesh = new THREE.Mesh(cardGeometry, mat);
    slotMaterials.push(mat);
    slotMeshes.push(mesh);
    stripScene.add(mesh);
  }

  const postScene = new THREE.Scene();
  const postCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const postUniforms = {
    uStrip: { value: stripTarget.texture },
    uAspect: { value: width / height },
    uTilt: { value: BASE_RIBBON_TILT_RAD },
    uTime: { value: 0 },
    uMouse: { value: new THREE.Vector2(0, 0) },
  };
  const postMaterial = new THREE.ShaderMaterial({
    vertexShader: POST_VERTEX_SHADER,
    fragmentShader: POST_FRAGMENT_SHADER,
    uniforms: postUniforms,
    transparent: true,
    depthWrite: false,
    depthTest: false,
  });
  const postQuad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), postMaterial);
  postScene.add(postQuad);

  let autoOrbit = 0;
  let currentScroll = 0;
  let reportedIndex = 0;
  const reduceMotion =
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
  const smoothMouse = { x: 0, y: 0 };
  const pointerTarget = { x: 0, y: 0, inside: false };
  let dragStartX: number | null = null;
  let dragMoved = false;
  let rafId = 0;
  let isVisible = true;
  let isPageVisible = document.visibilityState !== "hidden";

  const scheduleFrame = () => {
    if (disposed || rafId || !isVisible || !isPageVisible) return;
    lastNow = null;
    rafId = window.requestAnimationFrame(animate);
  };

  const handleResize = () => {
    const w = Math.max(1, container.clientWidth);
    const h = Math.max(1, container.clientHeight);
    postUniforms.uAspect.value = w / h;
    renderer.setSize(w, h);
    const nextStrip = computeStripSize(w);
    if (
      stripTarget.width !== nextStrip.targetW ||
      stripTarget.height !== nextStrip.targetH
    ) {
      stripTarget.setSize(nextStrip.targetW, nextStrip.targetH);
    }
    scheduleFrame();
  };

  const resizeObserver = new ResizeObserver(handleResize);
  resizeObserver.observe(container);

  const intersection = new IntersectionObserver(
    (entries) => {
      isVisible = entries.some((entry) => entry.isIntersecting);
      if (isVisible) {
        scheduleFrame();
      } else if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    },
    { rootMargin: "200px 0px" },
  );
  intersection.observe(container);

  const onVisibilityChange = () => {
    isPageVisible = document.visibilityState !== "hidden";
    if (isPageVisible) {
      scheduleFrame();
    } else if (rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = 0;
    }
  };
  document.addEventListener("visibilitychange", onVisibilityChange);

  const hitClassify = (clientX: number, clientY: number) => {
    const rect = container.getBoundingClientRect();
    const aspect = Math.max(1, rect.width) / Math.max(1, rect.height);
    const nx = (clientX - rect.left) / Math.max(1, rect.width);
    const ny = 1 - (clientY - rect.top) / Math.max(1, rect.height);
    const px = (nx - 0.5) * aspect;
    const py = ny - 0.5;
    const c = Math.cos(BASE_RIBBON_TILT_RAD);
    const s = Math.sin(BASE_RIBBON_TILT_RAD);
    const rx = c * px + s * py;
    const ry = -s * px + c * py;
    const r2 = rx * rx;
    const curveArch =
      0.055 * Math.sin(rx * 1.9 + smoothMouse.x * 0.15) -
      0.025 * r2 +
      smoothMouse.y * 0.03 * (1 - r2);
    const localY = ry - curveArch;
    const bandHalfH = 0.29 * (1.0 + 0.85 * r2);
    const inside = Math.abs(rx) <= 1.05 && Math.abs(localY) <= bandHalfH;
    return { inside, rx };
  };

  const onPointerMove = (event: PointerEvent) => {
    const rect = container.getBoundingClientRect();
    pointerTarget.x =
      ((event.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
    pointerTarget.y = -(
      ((event.clientY - rect.top) / Math.max(1, rect.height)) * 2 -
      1
    );
    pointerTarget.inside =
      event.clientX >= rect.left &&
      event.clientX <= rect.right &&
      event.clientY >= rect.top &&
      event.clientY <= rect.bottom;

    if (dragStartX !== null && Math.abs(event.clientX - dragStartX) > 10) {
      dragMoved = true;
    }

    const hit = hitClassify(event.clientX, event.clientY);
    renderer.domElement.style.cursor = hit.inside ? "pointer" : "default";
  };

  const onPointerDown = (event: PointerEvent) => {
    dragStartX = event.clientX;
    dragMoved = false;
  };

  const onPointerUp = (event: PointerEvent) => {
    if (dragStartX !== null && dragMoved) {
      const deltaX = event.clientX - dragStartX;
      if (Math.abs(deltaX) > 36) {
        manualOffsetRef.current += deltaX < 0 ? 1 : -1;
      }
    }
    dragStartX = null;
  };

  const onClick = (event: MouseEvent) => {
    if (dragMoved) {
      dragMoved = false;
      return;
    }
    const hit = hitClassify(event.clientX, event.clientY);
    if (!hit.inside) return;

    if (Math.abs(hit.rx) < 0.34) {
      const current = projects[wrapIndex(reportedIndex, projects.length)];
      if (current) {
        onSelectSlug(current.slug);
      }
    } else if (hit.rx < 0) {
      manualOffsetRef.current -= 1;
    } else {
      manualOffsetRef.current += 1;
    }
  };

  const onWheel = (event: WheelEvent) => {
    // Allow browser pinch-zoom
    if (event.ctrlKey || event.metaKey) return;

    const hit = hitClassify(event.clientX, event.clientY);
    // Hanya putar kartu jika kursor berada di atas kartu Three.js; di luar kartu biarkan halaman scroll normal
    if (!hit.inside) return;

    event.preventDefault();
    event.stopPropagation();

    const rawDelta =
      Math.abs(event.deltaX) > Math.abs(event.deltaY)
        ? event.deltaX
        : event.deltaY;
    const unitMultiplier =
      event.deltaMode === 1
        ? 32
        : event.deltaMode === 2
          ? window.innerHeight
          : 1;
    // Pengali kecepatan putar kartu saat di-scroll (makin besar angka pembagi = makin pelan & halus)
    manualOffsetRef.current += (rawDelta * unitMultiplier) / 420;
  };

  container.addEventListener("pointermove", onPointerMove);
  container.addEventListener("pointerdown", onPointerDown);
  container.addEventListener("wheel", onWheel, { passive: false });
  window.addEventListener("pointerup", onPointerUp);
  container.addEventListener("click", onClick);

  let startTime: number | null = null;
  let lastNow: number | null = null;

  const animate = (now: number) => {
    rafId = 0;
    if (disposed || !isVisible || !isPageVisible) return;
    if (startTime === null) startTime = now;
    if (lastNow === null) lastNow = now;
    const dt = Math.min(0.05, Math.max(0.001, (now - lastNow) / 1000));
    lastNow = now;
    const elapsed = (now - startTime) / 1000;
    postUniforms.uTime.value = elapsed;

    if (!reduceMotion) {
      autoOrbit += dt * 0.26;
    }

    // Putaran kartu hanya dikendalikan oleh autoOrbit + scroll/drag/klik pada kartu (bukan scroll halaman)
    const targetScroll = autoOrbit + manualOffsetRef.current;

    const smoothFactor = 1 - Math.exp(-dt * 7.5);
    currentScroll += (targetScroll - currentScroll) * smoothFactor;
    currentScrollRef.current = currentScroll;

    // Kemiringan kartu dikunci tetap agar tidak miring berubah-ubah atau mengganggu scroll
    postUniforms.uTilt.value = BASE_RIBBON_TILT_RAD;

    const nextActiveIdx = wrapIndex(Math.round(currentScroll), projects.length);
    if (nextActiveIdx !== reportedIndex) {
      reportedIndex = nextActiveIdx;
      onActiveIndexChange(nextActiveIdx);
    }

    const targetMx = pointerTarget.inside ? pointerTarget.x : 0;
    const targetMy = pointerTarget.inside ? pointerTarget.y : 0;
    smoothMouse.x += (targetMx - smoothMouse.x) * (1 - Math.exp(-dt * 6));
    smoothMouse.y += (targetMy - smoothMouse.y) * (1 - Math.exp(-dt * 6));
    postUniforms.uMouse.value.set(smoothMouse.x, smoothMouse.y);

    const baseIndex = Math.round(currentScroll);
    const frac = currentScroll - baseIndex;

    slotMeshes.forEach((mesh, i) => {
      const slotOffset = i - slotHalf;
      const virtualIndex = baseIndex + slotOffset;
      const projectIndex = wrapIndex(virtualIndex, projects.length);
      const mat = slotMaterials[i];
      const tex = textures[projectIndex];
      if (mat && tex && mat.map !== tex) {
        mat.map = tex;
        mat.needsUpdate = true;
      }
      const theta = (slotOffset - frac) * angleStep;
      mesh.position.x = Math.sin(theta) * orbitRadius;
      mesh.position.z = (Math.cos(theta) - 1) * orbitRadius;
      mesh.position.y = 0;
      mesh.rotation.y = -theta * 0.92;
      mesh.rotation.z = -theta * 0.08;
    });

    renderer.setRenderTarget(stripTarget);
    renderer.clear();
    renderer.render(stripScene, stripCam);

    renderer.setRenderTarget(null);
    renderer.clear();
    renderer.render(postScene, postCam);

    rafId = window.requestAnimationFrame(animate);
  };

  rafId = window.requestAnimationFrame(animate);

  return {
    updateTextures: (localizedProjects) => {
      textureGeneration += 1;
      const gen = textureGeneration;
      const oldTextures = textures;
      textures = localizedProjects.map((proj) =>
        createProjectCardTexture(proj, () => !disposed && textureGeneration === gen),
      );
      oldTextures.forEach((tex) => tex.dispose());
    },
    dispose: () => {
      disposed = true;
      window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      intersection.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      container.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerdown", onPointerDown);
      container.removeEventListener("wheel", onWheel);
      window.removeEventListener("pointerup", onPointerUp);
      container.removeEventListener("click", onClick);
      stripTarget.dispose();
      cardGeometry.dispose();
      postQuad.geometry.dispose();
      postMaterial.dispose();
      slotMaterials.forEach((mat) => mat.dispose());
      textures.forEach((tex) => tex.dispose());
      textures = [];
      renderer.dispose();
    },
  };
}
