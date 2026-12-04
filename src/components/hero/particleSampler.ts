/**
 * Deterministic PRNG (Mulberry32) so particle layouts are reproducible
 * and never flicker across re-renders.
 */
function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export interface ParticleBuffers {
  count: number;
  sourcePositions: Float32Array;
  targetPositions: Float32Array;
  randoms: Float32Array;
  sizes: Float32Array;
  normals: Float32Array;
}

/**
 * Generates deterministic 3D source positions (an organic liquid-like sphere)
 * and target positions (the company name rendered as volumetric 3D particle typography).
 *
 * Replacing `text` with any other company name automatically updates the morph target
 * without modifying the shader or engine.
 */
export function buildParticleBuffers(
  count: number,
  text: string,
  isCompactViewport: boolean
): ParticleBuffers {
  const rand = mulberry32(20261204);

  const sourcePositions = new Float32Array(count * 3);
  const targetPositions = new Float32Array(count * 3);
  const randoms = new Float32Array(count * 3);
  const sizes = new Float32Array(count);
  const normals = new Float32Array(count * 3);

  // 1. Source: Organic volumetric sphere (Fibonacci distribution + multi-frequency liquid undulation)
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  const baseRadius = isCompactViewport ? 1.35 : 1.85;
  const offsetX = isCompactViewport ? 0.0 : 1.65;
  const offsetY = isCompactViewport ? -0.25 : 0.0;

  for (let i = 0; i < count; i++) {
    const t = i / count;
    const y = 1 - t * 2; // 1 to -1
    const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = goldenAngle * i;

    const nx = Math.cos(theta) * radiusAtY;
    const ny = y;
    const nz = Math.sin(theta) * radiusAtY;

    // Organic liquid lobes
    const lobe1 = Math.sin(nx * 2.7 + ny * 1.9) * 0.16;
    const lobe2 = Math.cos(nz * 3.1 - nx * 2.2) * 0.12;
    const shellThickness = (rand() - 0.5) * 0.14;
    const r = baseRadius * (1.0 + lobe1 + lobe2) + shellThickness;

    const idx = i * 3;
    sourcePositions[idx] = nx * r + offsetX;
    sourcePositions[idx + 1] = ny * r + offsetY;
    sourcePositions[idx + 2] = nz * r;

    normals[idx] = nx;
    normals[idx + 1] = ny;
    normals[idx + 2] = nz;

    randoms[idx] = rand(); // stagger seed
    randoms[idx + 1] = rand(); // phase seed
    randoms[idx + 2] = rand(); // color/iridescence seed

    sizes[i] = 0.65 + rand() * 1.15;
  }

  // 2. Target: Sample 3D points from the rendered word on an offscreen canvas
  const sampledTextPoints = sampleTextCoordinates(text, rand);
  const totalTextPts = sampledTextPoints.length;

  const textWidthWorld = isCompactViewport ? 4.4 : 7.8;
  const textHeightWorld = textWidthWorld * (280 / 1400);

  for (let i = 0; i < count; i++) {
    const idx = i * 3;
    if (totalTextPts > 0) {
      // Deterministic wrap around sampled coordinates with micro-jitter for volumetric density
      const pt = sampledTextPoints[(i * 7 + Math.floor(rand() * 3)) % totalTextPts];
      const jitterX = (rand() - 0.5) * 0.028;
      const jitterY = (rand() - 0.5) * 0.028;
      const depthZ = (rand() - 0.5) * 0.38;

      targetPositions[idx] = (pt.x - 0.5) * textWidthWorld + jitterX;
      targetPositions[idx + 1] = (0.5 - pt.y) * textHeightWorld + jitterY;
      targetPositions[idx + 2] = depthZ;
    } else {
      // Fallback ring if canvas 2D context is unavailable
      const angle = (i / count) * Math.PI * 2;
      targetPositions[idx] = Math.cos(angle) * 2.2;
      targetPositions[idx + 1] = Math.sin(angle) * 0.6;
      targetPositions[idx + 2] = (rand() - 0.5) * 0.4;
    }
  }

  return {
    count,
    sourcePositions,
    targetPositions,
    randoms,
    sizes,
    normals,
  };
}

function sampleTextCoordinates(
  text: string,
  rand: () => number
): Array<{ x: number; y: number }> {
  if (typeof document === "undefined") return [];

  const canvas = document.createElement("canvas");
  const width = 1400;
  const height = 280;
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext("2d");
  if (!ctx) return [];

  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = "#ffffff";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  // Dynamically fit font size to canvas width for any company name length
  let fontSize = 158;
  const fontFamily = '"Syne", "Inter", system-ui, sans-serif';
  ctx.font = `800 ${fontSize}px ${fontFamily}`;
  const measured = ctx.measureText(text).width;
  const maxAllowed = width * 0.88;
  if (measured > maxAllowed && measured > 0) {
    fontSize = Math.floor(fontSize * (maxAllowed / measured));
    ctx.font = `800 ${fontSize}px ${fontFamily}`;
  }

  ctx.fillText(text, width / 2, height / 2);

  const imageData = ctx.getImageData(0, 0, width, height).data;
  const points: Array<{ x: number; y: number }> = [];

  // Step 3px for crisp letterforms without excessive memory overhead
  const step = 3;
  for (let y = 0; y < height; y += step) {
    for (let x = 0; x < width; x += step) {
      const alpha = imageData[(y * width + x) * 4 + 3];
      if (alpha > 128) {
        points.push({ x: x / width, y: y / height });
      }
    }
  }

  // Deterministic Fisher-Yates shuffle so particles distribute evenly across all letters
  for (let i = points.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    const tmp = points[i];
    points[i] = points[j];
    points[j] = tmp;
  }

  return points;
}
