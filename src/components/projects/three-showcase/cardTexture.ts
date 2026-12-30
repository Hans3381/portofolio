import * as THREE from "three";
import type { Project, SurrealMotif } from "@/types/portfolio";

const LOGICAL_WIDTH = 960;
const LOGICAL_HEIGHT = 620;
const CARD_WIDTH = 640;
const CARD_HEIGHT = 412;

function drawMotifPattern(
  ctx: CanvasRenderingContext2D,
  motif: SurrealMotif,
  w: number,
  h: number,
) {
  ctx.save();
  switch (motif) {
    case "beam-descent": {
      const grad = ctx.createLinearGradient(w * 0.35, 0, w * 0.65, h);
      grad.addColorStop(0, "rgba(78, 205, 196, 0.68)");
      grad.addColorStop(0.55, "rgba(56, 189, 248, 0.24)");
      grad.addColorStop(1, "rgba(3, 3, 4, 0)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(w * 0.44, 0);
      ctx.lineTo(w * 0.68, 0);
      ctx.lineTo(w * 0.48, h);
      ctx.lineTo(w * 0.22, h);
      ctx.closePath();
      ctx.fill();
      break;
    }
    case "stepped-void": {
      ctx.fillStyle = "rgba(78, 205, 196, 0.34)";
      ctx.fillRect(w * 0.18, h * 0.22, w * 0.24, h * 0.56);
      ctx.fillStyle = "rgba(16, 185, 129, 0.28)";
      ctx.fillRect(w * 0.4, h * 0.38, w * 0.24, h * 0.4);
      ctx.fillStyle = "rgba(255, 255, 255, 0.18)";
      ctx.fillRect(w * 0.62, h * 0.54, w * 0.2, h * 0.24);
      break;
    }
    case "horizon-eclipse": {
      const rg = ctx.createRadialGradient(
        w * 0.52,
        h * 0.44,
        14,
        w * 0.52,
        h * 0.44,
        210,
      );
      rg.addColorStop(0, "rgba(78, 205, 196, 0.72)");
      rg.addColorStop(0.5, "rgba(14, 165, 233, 0.24)");
      rg.addColorStop(1, "rgba(3, 3, 4, 0)");
      ctx.fillStyle = rg;
      ctx.fillRect(0, 0, w, h);
      ctx.beginPath();
      ctx.arc(w * 0.52, h * 0.44, 82, 0, Math.PI * 2);
      ctx.fillStyle = "#080B0E";
      ctx.fill();
      ctx.lineWidth = 3;
      ctx.strokeStyle = "rgba(78, 205, 196, 0.85)";
      ctx.stroke();
      break;
    }
    case "monolith-rift": {
      const lg = ctx.createLinearGradient(w * 0.44, 0, w * 0.56, 0);
      lg.addColorStop(0, "rgba(78, 205, 196, 0)");
      lg.addColorStop(0.5, "rgba(78, 205, 196, 0.78)");
      lg.addColorStop(1, "rgba(78, 205, 196, 0)");
      ctx.fillStyle = lg;
      ctx.fillRect(w * 0.44, h * 0.14, w * 0.12, h * 0.6);
      break;
    }
    case "inverted-prism": {
      ctx.beginPath();
      ctx.moveTo(w * 0.5, h * 0.16);
      ctx.lineTo(w * 0.78, h * 0.7);
      ctx.lineTo(w * 0.22, h * 0.7);
      ctx.closePath();
      ctx.fillStyle = "rgba(78, 205, 196, 0.32)";
      ctx.fill();
      ctx.lineWidth = 2.5;
      ctx.strokeStyle = "rgba(255, 255, 255, 0.55)";
      ctx.stroke();
      break;
    }
    case "silent-corridor": {
      for (let i = 1; i <= 3; i += 1) {
        const inset = i * 56;
        ctx.strokeStyle =
          i === 2 ? "rgba(78, 205, 196, 0.6)" : "rgba(255, 255, 255, 0.24)";
        ctx.lineWidth = 2.5;
        ctx.strokeRect(inset, inset * 0.58, w - inset * 2, h - inset * 1.35);
      }
      break;
    }
    default: {
      const exhaustive: never = motif;
      throw new Error(`Unhandled motif: ${String(exhaustive)}`);
    }
  }
  ctx.restore();
}

function drawImageCover(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  w: number,
  h: number,
) {
  const imgRatio = img.naturalWidth / Math.max(1, img.naturalHeight);
  const canvasRatio = w / h;

  let sx = 0;
  let sy = 0;
  let sw = img.naturalWidth;
  let sh = img.naturalHeight;

  if (imgRatio > canvasRatio) {
    sw = img.naturalHeight * canvasRatio;
    sx = (img.naturalWidth - sw) / 2;
  } else {
    sh = img.naturalWidth / canvasRatio;
    sy = (img.naturalHeight - sh) / 2;
  }

  ctx.drawImage(img, sx, sy, sw, sh, 0, 0, w, h);
}

function drawCardContent(
  ctx: CanvasRenderingContext2D,
  project: Project,
  heroImage: HTMLImageElement | null,
) {
  const w = LOGICAL_WIDTH;
  const h = LOGICAL_HEIGHT;
  ctx.setTransform(
    CARD_WIDTH / LOGICAL_WIDTH,
    0,
    0,
    CARD_HEIGHT / LOGICAL_HEIGHT,
    0,
    0,
  );

  ctx.fillStyle = "#0E1116";
  ctx.fillRect(0, 0, w, h);

  if (heroImage) {
    // Full-bleed project hero photo
    drawImageCover(ctx, heroImage, w, h);

    // Subtle dark gradient scrim so top metadata & bottom title stay crisp over any photo
    const topScrim = ctx.createLinearGradient(0, 0, 0, h * 0.28);
    topScrim.addColorStop(0, "rgba(3, 3, 4, 0.72)");
    topScrim.addColorStop(1, "rgba(3, 3, 4, 0)");
    ctx.fillStyle = topScrim;
    ctx.fillRect(0, 0, w, h * 0.28);

    const bottomScrim = ctx.createLinearGradient(0, h * 0.38, 0, h);
    bottomScrim.addColorStop(0, "rgba(3, 3, 4, 0)");
    bottomScrim.addColorStop(0.55, "rgba(3, 3, 4, 0.56)");
    bottomScrim.addColorStop(1, "rgba(3, 3, 4, 0.9)");
    ctx.fillStyle = bottomScrim;
    ctx.fillRect(0, h * 0.38, w, h * 0.62);
  } else {
    ctx.strokeStyle = "rgba(255, 255, 255, 0.08)";
    ctx.lineWidth = 1;
    const step = 32;
    for (let x = 0; x <= w; x += step) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = 0; y <= h; y += step) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    ctx.save();
    ctx.beginPath();
    ctx.rect(w * 0.54, h * 0.46, w * 0.4, h * 0.44);
    ctx.clip();
    ctx.fillStyle = "#071416";
    ctx.fillRect(w * 0.54, h * 0.46, w * 0.4, h * 0.44);
    drawMotifPattern(ctx, project.heroMotif, w, h);
    ctx.restore();

    ctx.strokeStyle = "rgba(78, 205, 196, 0.55)";
    ctx.lineWidth = 2;
    ctx.strokeRect(w * 0.54, h * 0.46, w * 0.4, h * 0.44);

    ctx.save();
    ctx.globalAlpha = 0.35;
    drawMotifPattern(ctx, project.heroMotif, w, h);
    ctx.restore();
  }

  ctx.strokeStyle = "rgba(78, 205, 196, 0.68)";
  ctx.lineWidth = 3;
  ctx.strokeRect(2, 2, w - 4, h - 4);

  ctx.fillStyle = "rgba(255, 255, 255, 0.88)";
  ctx.font = "500 20px monospace";
  ctx.textAlign = "right";
  ctx.fillText(project.year, w - 44, 60);
  ctx.textAlign = "left";

  ctx.fillStyle = "#FFFFFF";
  ctx.font = "700 58px sans-serif";
  const clippedTitle =
    project.title.length > 20 ? `${project.title.slice(0, 19)}…` : project.title;
  ctx.fillText(clippedTitle, 44, heroImage ? h - 88 : h * 0.58);

  ctx.fillStyle = "rgba(235, 235, 240, 0.92)";
  ctx.font = "400 22px sans-serif";
  const clippedSub =
    project.subtitle.length > 52
      ? `${project.subtitle.slice(0, 51)}…`
      : project.subtitle;
  ctx.fillText(clippedSub, 44, heroImage ? h - 46 : h * 0.68);
}

export function createProjectCardTexture(
  project: Project,
  isActive: () => boolean = () => true,
): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = CARD_WIDTH;
  canvas.height = CARD_HEIGHT;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    drawCardContent(ctx, project, null);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.generateMipmaps = false;
  texture.minFilter = THREE.LinearFilter;
  texture.anisotropy = 2;

  if (ctx && project.heroImageSrc) {
    const img = new window.Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      if (!isActive() || img.naturalWidth === 0) return;
      drawCardContent(ctx, project, img);
      texture.needsUpdate = true;
    };
    img.src = project.heroImageSrc;
  }

  return texture;
}
