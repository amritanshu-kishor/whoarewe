export const particleVertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uAppear;
  uniform float uMorph;
  uniform float uPixelRatio;
  uniform float uPointScale;
  uniform vec3 uPointer;
  uniform float uPointerActive;
  uniform vec3 uSphereCenter;

  attribute vec3 aTarget;
  attribute vec3 aRandom;
  attribute float aSize;
  attribute vec3 aNormal;

  varying float vIridescence;
  varying float vRim;
  varying float vAlpha;
  varying float vMorph;

  // Compact 3D Simplex Noise
  vec4 permute(vec4 x) { return mod(((x * 34.0) + 1.0) * x, 289.0); }
  vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

  float snoise(vec3 v) {
    const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
    const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);

    vec3 i  = floor(v + dot(v, C.yyy));
    vec3 x0 = v - i + dot(i, C.xxx);

    vec3 g = step(x0.yzx, x0.xyz);
    vec3 l = 1.0 - g;
    vec3 i1 = min(g.xyz, l.zxy);
    vec3 i2 = max(g.xyz, l.zxy);

    vec3 x1 = x0 - i1 + C.xxx;
    vec3 x2 = x0 - i2 + C.yyy;
    vec3 x3 = x0 - D.yyy;

    i = mod(i, 289.0);
    vec4 p = permute(permute(permute(
              i.z + vec4(0.0, i1.z, i2.z, 1.0))
            + i.y + vec4(0.0, i1.y, i2.y, 1.0))
            + i.x + vec4(0.0, i1.x, i2.x, 1.0));

    float n_ = 1.0 / 7.0;
    vec3 ns = n_ * D.wyz - D.xzx;

    vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
    vec4 x_ = floor(j * ns.z);
    vec4 y_ = floor(j - 7.0 * x_);

    vec4 x = x_ * ns.x + ns.yyyy;
    vec4 y = y_ * ns.x + ns.yyyy;
    vec4 h = 1.0 - abs(x) - abs(y);

    vec4 b0 = vec4(x.xy, y.xy);
    vec4 b1 = vec4(x.zw, y.zw);

    vec4 s0 = floor(b0) * 2.0 + 1.0;
    vec4 s1 = floor(b1) * 2.0 + 1.0;
    vec4 sh = -step(h, vec4(0.0));

    vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
    vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;

    vec3 p0 = vec3(a0.xy, h.x);
    vec3 p1 = vec3(a0.zw, h.y);
    vec3 p2 = vec3(a1.xy, h.z);
    vec3 p3 = vec3(a1.zw, h.w);

    vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
    p0 *= norm.x;
    p1 *= norm.y;
    p2 *= norm.z;
    p3 *= norm.w;

    vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
    m = m * m;
    return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
  }

  vec3 curlNoise(vec3 p) {
    float e = 0.1;
    float n1 = snoise(p + vec3(0.0, e, 0.0));
    float n2 = snoise(p - vec3(0.0, e, 0.0));
    float n3 = snoise(p + vec3(0.0, 0.0, e));
    float n4 = snoise(p - vec3(0.0, 0.0, e));
    float n5 = snoise(p + vec3(e, 0.0, 0.0));
    float n6 = snoise(p - vec3(e, 0.0, 0.0));
    return normalize(vec3(
      (n1 - n2) - (n3 - n4),
      (n3 - n4) - (n5 - n6),
      (n5 - n6) - (n1 - n2)
    ) + 0.0001);
  }

  float easeInOutCubic(float t) {
    if (t < 0.5) {
      return 4.0 * t * t * t;
    }
    float k = -2.0 * t + 2.0;
    return 1.0 - (k * k * k) * 0.5;
  }

  void main() {
    // State 1: Appearance from outer void into organic formation
    float appearDelay = aRandom.x * 0.35;
    float localAppear = clamp((uAppear - appearDelay) / 0.65, 0.0, 1.0);
    float easedAppear = easeInOutCubic(localAppear);

    // State 2 & 3: Organic liquid undulation on source structure
    float slowTime = uTime * 0.28;
    float surfaceNoise = snoise(position * 0.65 + vec3(slowTime, slowTime * 0.7, -slowTime * 0.5));
    vec3 organicPos = position + aNormal * (surfaceNoise * 0.24);

    // Gentle orbital float & rotation around the sphere's own center
    float angle = uTime * 0.14;
    mat2 rotY = mat2(cos(angle), -sin(angle), sin(angle), cos(angle));
    vec3 rotatedOrganic = organicPos - uSphereCenter;
    rotatedOrganic.xz = rotY * rotatedOrganic.xz;
    rotatedOrganic += uSphereCenter;
    rotatedOrganic.y += sin(uTime * 0.45 + aRandom.y * 6.2831) * 0.06;

    // Initial scattered position before State 1 assembly
    vec3 scatterOrigin = rotatedOrganic * 1.6 + vec3(
      (aRandom.x - 0.5) * 1.8,
      (aRandom.y - 0.5) * 1.6,
      (aRandom.z - 0.5) * 1.8
    );
    vec3 startPos = mix(scatterOrigin, rotatedOrganic, easedAppear);

    // State 4 & 5: Scroll-triggered staggered morph to INNOVATION typography
    float morphStagger = aRandom.x * 0.28;
    float localMorph = clamp((uMorph - morphStagger) / 0.72, 0.0, 1.0);
    float easedMorph = easeInOutCubic(localMorph);

    // Mid-flight 3D curl turbulence (peaks at 0.5 morph, settles to 0 at 0 and 1)
    float flightArc = sin(easedMorph * 3.14159265);
    vec3 turbulence = curlNoise(startPos * 0.75 + vec3(0.0, uTime * 0.2, 0.0)) * flightArc * 1.45;

    // Subtle breathing on settled target typography
    vec3 settledTarget = aTarget + vec3(
      0.0,
      sin(uTime * 0.8 + aTarget.x * 1.5) * 0.014 * easedMorph,
      cos(uTime * 0.6 + aTarget.y * 2.0) * 0.015 * easedMorph
    );

    vec3 finalPos = mix(startPos, settledTarget, easedMorph) + turbulence;

    // State 3: Pointer proximity displacement & attraction back
    vec3 toParticle = finalPos - uPointer;
    float distToPointer = length(toParticle);
    float influenceRadius = 1.65;
    float pointerForce = smoothstep(influenceRadius, 0.0, distToPointer) * uPointerActive;
    vec3 pushDir = normalize(toParticle + vec3(0.0001));
    // Swirl + radial displacement
    vec3 swirl = cross(pushDir, vec3(0.0, 0.0, 1.0)) * 0.35;
    finalPos += (pushDir * 0.52 + swirl) * pointerForce;

    vec4 mvPosition = modelViewMatrix * vec4(finalPos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    // Rim lighting & restrained iridescence calculation
    vec3 viewNormal = normalize(normalMatrix * aNormal);
    float fresnel = pow(max(1.0 - abs(viewNormal.z), 0.0001), 2.1);

    vRim = mix(fresnel, 0.65, easedMorph);
    vIridescence = aRandom.z * 0.6 + surfaceNoise * 0.4;
    vAlpha = easedAppear * (0.55 + 0.45 * vRim);
    vMorph = easedMorph;

    // Perspective point sizing
    float baseSize = aSize * uPointScale * uPixelRatio;
    float morphedSize = mix(baseSize, baseSize * 0.58, easedMorph);
    gl_PointSize = morphedSize * (6.2 / max(-mvPosition.z, 1.2));
  }
`;

export const particleFragmentShader = /* glsl */ `
  uniform float uLightMode;

  varying float vIridescence;
  varying float vRim;
  varying float vAlpha;
  varying float vMorph;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float dist = length(uv);
    if (dist > 0.5) discard;

    // Soft glossy core with crisp center
    float core = smoothstep(0.5, 0.02, dist);
    float specular = smoothstep(0.28, 0.0, dist);

    // Dark-mode silver/white + restrained iridescence
    vec3 silver = vec3(0.86, 0.89, 0.94);
    vec3 iceHighlight = vec3(0.74, 0.86, 0.95);
    vec3 pearlHighlight = vec3(0.95, 0.88, 0.80);

    vec3 iriTint = mix(iceHighlight, pearlHighlight, clamp(vIridescence * 0.5 + 0.5, 0.0, 1.0));
    vec3 darkModeColor = mix(silver * 0.85, iriTint, vRim * 0.75);
    darkModeColor = mix(darkModeColor, vec3(1.0, 1.0, 1.0), specular * (0.6 + 0.3 * vMorph));

    // Light-mode obsidian/graphite ink + cool slate highlight
    vec3 obsidian = vec3(0.05, 0.06, 0.08);
    vec3 slateRim = vec3(0.24, 0.29, 0.36);
    vec3 lightModeColor = mix(obsidian, slateRim, vRim * 0.55);
    lightModeColor = mix(lightModeColor, vec3(0.02, 0.02, 0.03), specular * (0.5 + 0.3 * vMorph));

    vec3 color = mix(darkModeColor, lightModeColor, uLightMode);
    float alpha = core * vAlpha * mix(0.92, 0.88, uLightMode);
    gl_FragColor = vec4(color, alpha);
  }
`;
