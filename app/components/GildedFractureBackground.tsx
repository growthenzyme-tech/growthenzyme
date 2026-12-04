"use client";

import { useEffect, useRef } from "react";

type GildedFractureBackgroundProps = {
  className?: string;
};

const vertexShaderSource = `
attribute vec2 a_pos;

void main() {
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

const fragmentShaderSource = `
precision highp float;

uniform float u_time;
uniform vec2 u_res;
uniform float u_crackSpeed;
uniform float u_glowIntensity;
uniform vec2 u_mouse;

#define PI 3.14159265359

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

vec2 hash2(vec2 p) {
  return vec2(
    fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453),
    fract(sin(dot(p, vec2(269.5, 183.3))) * 43758.5453)
  );
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);

  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));

  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

float fbm(vec2 p) {
  float value = 0.0;
  float amplitude = 0.5;
  float frequency = 1.0;

  for (int i = 0; i < 5; i++) {
    value += amplitude * noise(p * frequency);
    frequency *= 2.03;
    amplitude *= 0.49;
    p += vec2(1.7, 9.2);
  }

  return value;
}

/*
  Returns:
  x = distance to nearest cell point
  y = distance between nearest and second-nearest points
  z = nearest cell hash
*/
vec3 voronoi(vec2 p, float t, float warpAmount, float seedOffset, float cellMotion) {
  vec2 warp = vec2(
    fbm(p * 0.8 + t * 0.05),
    fbm(p * 0.8 + vec2(5.2, 1.3) + t * 0.04)
  );

  p += warp * warpAmount;

  vec2 cell = floor(p);
  vec2 local = fract(p);

  float nearest = 10.0;
  float secondNearest = 10.0;
  vec2 nearestCell = vec2(0.0);

  for (int y = -2; y <= 2; y++) {
    for (int x = -2; x <= 2; x++) {
      vec2 neighbor = vec2(float(x), float(y));
      vec2 cellId = cell + neighbor;
      vec2 h = hash2(cellId + vec2(seedOffset));

      vec2 point = neighbor + h * 0.85 + 0.075;
      point.x += sin(t * cellMotion + h.x * 20.0) * 0.06;
      point.y += cos(t * cellMotion * 0.85 + h.y * 20.0) * 0.06;

      float distanceToPoint = dot(point - local, point - local);

      if (distanceToPoint < nearest) {
        secondNearest = nearest;
        nearest = distanceToPoint;
        nearestCell = cellId;
      } else if (distanceToPoint < secondNearest) {
        secondNearest = distanceToPoint;
      }
    }
  }

  float edge = sqrt(secondNearest) - sqrt(nearest);
  return vec3(sqrt(nearest), edge, hash(nearestCell + vec2(seedOffset)));
}

float crackReveal(float cellHash, float t) {
  float phase = cellHash * PI * 2.0;
  float cycle = t * 0.12;

  float reveal = sin(cycle + phase) * 0.5 + 0.5;
  reveal *= sin(cycle * 0.7 + phase * 1.3) * 0.3 + 0.7;

  return smoothstep(0.15, 0.65, reveal);
}

float goldDust(vec2 p, float t, float crackProximity) {
  vec2 dp1 = p * 30.0 + vec2(t * 0.2, t * 0.15);
  float d1 = smoothstep(0.72, 0.78, noise(dp1));

  vec2 dp2 = p * 55.0 + vec2(-t * 0.3, t * 0.25);
  float d2 = smoothstep(0.78, 0.82, noise(dp2));

  vec2 dp3 = p * 18.0 + vec2(t * 0.08, -t * 0.12);
  float d3 = smoothstep(0.82, 0.86, noise(dp3));
  d3 *= 0.5 + 0.5 * sin(t * 2.0 + d3 * 20.0);

  return (d1 * 0.6 + d2 * 0.4 + d3 * 0.8) * crackProximity;
}

void main() {
  vec2 fragCoord = gl_FragCoord.xy;
  vec2 p = (fragCoord - u_res * 0.5) / min(u_res.x, u_res.y);

  vec2 mouseShift = vec2(0.0);

  if (u_mouse.x > 0.0) {
    vec2 mouseNormalized = u_mouse / u_res - 0.5;
    mouseShift = -mouseNormalized * 0.12;
  }

  float t = u_time * u_crackSpeed;

  // Large primary cracks.
  vec3 coarse = voronoi(
    (p + mouseShift * 0.8) * 2.5,
    t,
    0.6,
    0.0,
    0.07
  );

  // Medium secondary cracks.
  vec3 medium = voronoi(
    (p + mouseShift * 1.8) * 5.5,
    t,
    0.4,
    50.0,
    0.05
  );

  // Fine hairline cracks.
  vec3 micro = voronoi(
    (p + mouseShift * 3.0) * 14.0,
    t,
    0.0,
    200.0,
    0.03
  );

  float coarseEdge = coarse.y;
  float mediumEdge = medium.y;
  float microEdge = micro.y;

  float coarseReveal = crackReveal(coarse.z, t);
  float mediumReveal = crackReveal(medium.z, t * 1.3 + 1.0);
  float microReveal = mix(coarseReveal, mediumReveal, 0.5);

  float coarseCrack = smoothstep(0.08, 0.0, coarseEdge) * coarseReveal;
  float coarseGlow = smoothstep(0.22, 0.0, coarseEdge) * coarseReveal;
  float coarseBloom = smoothstep(0.45, 0.0, coarseEdge) * coarseReveal;

  float mediumCrack = smoothstep(0.06, 0.0, mediumEdge) * mediumReveal * 0.7;
  float mediumGlow = smoothstep(0.16, 0.0, mediumEdge) * mediumReveal * 0.5;

  float microCrack = smoothstep(0.04, 0.0, microEdge) * microReveal * 0.25;
  float microGlow = smoothstep(0.10, 0.0, microEdge) * microReveal * 0.15;

  float crackCore = max(coarseCrack, max(mediumCrack, microCrack));
  float crackGlow = max(coarseGlow, max(mediumGlow, microGlow));

  // Dark ceramic surface.
  vec3 darkBase = vec3(0.03, 0.025, 0.02);
  vec3 darkTexture = vec3(0.06, 0.045, 0.03);

  float grain = fbm(p * 8.0 + coarse.z * 40.0);
  float fineGrain = noise(p * 30.0 + medium.z * 60.0) * 0.5;
  float plateTone = 0.3 + grain * 0.4 + fineGrain * 0.3;

  vec3 surface = mix(darkBase, darkTexture, plateTone);

  vec3 plateHighlight = vec3(0.10, 0.07, 0.04);
  float edgeHighlight = smoothstep(0.5, 0.15, coarse.x) * 0.3;
  surface += plateHighlight * edgeHighlight;

  // Gold crack colors.
  vec3 goldCore = vec3(1.0, 0.82, 0.55);
  vec3 goldEdge = vec3(0.78, 0.58, 0.24);
  vec3 goldHot = vec3(1.0, 0.92, 0.72);

  float flowTurbulence = fbm(p * 6.0 + t * vec2(0.08, -0.06));
  float flowTurbulence2 = fbm(p * 10.0 + t * vec2(-0.05, 0.07) + vec2(30.0));
  float moltenFlow = flowTurbulence * 0.6 + flowTurbulence2 * 0.4;

  float goldTemperature = clamp(
    crackCore * (0.6 + moltenFlow * 0.4),
    0.0,
    1.0
  );

  vec3 goldColor = mix(
    goldEdge,
    goldCore,
    smoothstep(0.2, 0.6, goldTemperature)
  );

  goldColor = mix(
    goldColor,
    goldHot,
    smoothstep(0.6, 1.0, goldTemperature)
  );

  float emissive = smoothstep(0.3, 1.0, crackCore);
  goldColor += goldHot * emissive * emissive * 0.5;

  // Surface glow and crack compositing.
  vec3 warmCast = goldEdge * crackGlow * 0.4 * u_glowIntensity;
  surface += warmCast;
  surface += vec3(0.12, 0.08, 0.03) * coarseBloom * 0.25 * u_glowIntensity;

  float blendFactor = smoothstep(0.0, 0.12, crackCore);
  vec3 color = mix(surface, goldColor, blendFactor);

  color += goldEdge * crackGlow * 0.3 * u_glowIntensity;

  // Gold dust.
  float crackProximity = smoothstep(0.5, 0.0, coarseEdge) * coarseReveal;
  crackProximity = max(
    crackProximity,
    smoothstep(0.3, 0.0, mediumEdge) * mediumReveal * 0.5
  );

  float dust = goldDust(p, u_time, crackProximity);
  color += goldHot * dust * 0.35 * u_glowIntensity;

  // Subsurface warmth and slow breathing.
  float subsurface = coarseBloom * 0.15 * u_glowIntensity;
  color += vec3(0.08, 0.05, 0.02) * subsurface;

  float breathe = sin(u_time * 0.15) * 0.08 + 0.92;
  color *= breathe;

  // Vignette.
  float edgeDistance = length(p * vec2(1.0, 1.1));
  float vignette = 1.0 - smoothstep(0.4, 1.3, edgeDistance);
  color *= 0.5 + vignette * 0.5;

  // Tone mapping and color grading.
  color = color / (1.0 + color * 0.15);
  color = pow(color, vec3(0.95, 1.0, 1.1));
  color = clamp(color, 0.0, 1.0);
  color = color * color * (3.0 - 2.0 * color) * 0.7 + color * 0.3;

  gl_FragColor = vec4(color, 1.0);
}
`;

function createShader(
  gl: WebGLRenderingContext,
  type: number,
  source: string
): WebGLShader {
  const shader = gl.createShader(type);

  if (!shader) {
    throw new Error("Unable to create WebGL shader.");
  }

  gl.shaderSource(shader, source);
  gl.compileShader(shader);

  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    const message = gl.getShaderInfoLog(shader) || "Unknown shader compile error.";
    gl.deleteShader(shader);
    throw new Error(message);
  }

  return shader;
}

export default function GildedFractureBackground({
  className = "",
}: GildedFractureBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;

    if (!canvas) return;

    const gl = canvas.getContext("webgl", {
      alpha: false,
      antialias: false,
      preserveDrawingBuffer: false,
    });

    if (!gl) {
      console.warn("WebGL is not available in this browser.");
      return;
    }

    let program: WebGLProgram | null = null;
    let buffer: WebGLBuffer | null = null;
    let animationFrame = 0;
    let paused = document.hidden;
    let needsResize = true;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const params = new URLSearchParams(window.location.search);
    const requestedPixelScale = Number.parseFloat(params.get("p") || "1");
    const pixelScale =
      Number.isFinite(requestedPixelScale) && requestedPixelScale > 0
        ? requestedPixelScale
        : 1;

    const dpr = Math.min(window.devicePixelRatio || 1, 2) * pixelScale;

    let mouseX = -1;
    let mouseY = -1;
    let crackSpeed = 0.3;
    let glowIntensity = 1;

    let uTime: WebGLUniformLocation | null = null;
    let uResolution: WebGLUniformLocation | null = null;
    let uCrackSpeed: WebGLUniformLocation | null = null;
    let uGlowIntensity: WebGLUniformLocation | null = null;
    let uMouse: WebGLUniformLocation | null = null;

const handleContextLost = (event: Event) => {
  event.preventDefault();
  cancelAnimationFrame(animationFrame);
};

const handleContextRestored = () => {
  // WebGL resources are invalid after context restoration.
  // Reloading rebuilds the program, shaders, buffer, and uniforms.
  window.location.reload();
};

    try {
      const vertexShader = createShader(
        gl,
        gl.VERTEX_SHADER,
        vertexShaderSource
      );

      const fragmentShader = createShader(
        gl,
        gl.FRAGMENT_SHADER,
        fragmentShaderSource
      );

      program = gl.createProgram();

      if (!program) {
        throw new Error("Unable to create WebGL program.");
      }

      gl.attachShader(program, vertexShader);
      gl.attachShader(program, fragmentShader);
      gl.linkProgram(program);

      gl.deleteShader(vertexShader);
      gl.deleteShader(fragmentShader);

      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        throw new Error(
          gl.getProgramInfoLog(program) || "Unknown WebGL program link error."
        );
      }

      gl.useProgram(program);

      buffer = gl.createBuffer();

      if (!buffer) {
        throw new Error("Unable to create WebGL buffer.");
      }

      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(
        gl.ARRAY_BUFFER,
        new Float32Array([-1, -1, 3, -1, -1, 3]),
        gl.STATIC_DRAW
      );

      const positionLocation = gl.getAttribLocation(program, "a_pos");

      gl.enableVertexAttribArray(positionLocation);
      gl.vertexAttribPointer(positionLocation, 2, gl.FLOAT, false, 0, 0);

      uTime = gl.getUniformLocation(program, "u_time");
      uResolution = gl.getUniformLocation(program, "u_res");
      uCrackSpeed = gl.getUniformLocation(program, "u_crackSpeed");
      uGlowIntensity = gl.getUniformLocation(program, "u_glowIntensity");
      uMouse = gl.getUniformLocation(program, "u_mouse");
    } catch (error) {
      console.error("Gilded Fracture WebGL initialization failed:", error);

      if (program) gl.deleteProgram(program);
      if (buffer) gl.deleteBuffer(buffer);

      return;
    }

   const resize = () => {
  needsResize = false;

  const width = Math.max(1, Math.round(canvas.clientWidth * dpr));
  const height = Math.max(1, Math.round(canvas.clientHeight * dpr));

  if (canvas.width !== width) canvas.width = width;
  if (canvas.height !== height) canvas.height = height;

  gl.viewport(0, 0, width, height);

  if (uResolution) {
    gl.uniform2f(uResolution, width, height);
  }
};

   const render = (now: number) => {
  if (!paused) {
    if (needsResize) resize();

    if (uTime) {
      gl.uniform1f(uTime, prefersReducedMotion ? 0 : now * 0.001);
    }

    if (uCrackSpeed) gl.uniform1f(uCrackSpeed, crackSpeed);
    if (uGlowIntensity) gl.uniform1f(uGlowIntensity, glowIntensity);
    if (uMouse) gl.uniform2f(uMouse, mouseX, mouseY);

    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  animationFrame = requestAnimationFrame(render);
};

const startRenderLoop = () => {
  if (canvas.clientWidth === 0 || canvas.clientHeight === 0) {
    animationFrame = requestAnimationFrame(startRenderLoop);
    return;
  }

  needsResize = true;
  resize();
  animationFrame = requestAnimationFrame(render);
};
    const handleResize = () => {
      needsResize = true;
    };

    const handleVisibilityChange = () => {
      paused = document.hidden;

      if (!paused) {
        needsResize = true;
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();

      mouseX = (event.clientX - rect.left) * dpr;
      mouseY = (rect.bottom - event.clientY) * dpr;
    };

    const resetPointer = () => {
      mouseX = -1;
      mouseY = -1;
    };

    const handleMessage = (event: MessageEvent) => {
      if (!event.data || event.data.type !== "param") return;

      const value = Number(event.data.value);
      if (!Number.isFinite(value)) return;

      if (event.data.name === "CRACK_SPEED") {
        crackSpeed = value;
      }

      if (event.data.name === "GLOW_INTENSITY") {
        glowIntensity = value;
      }
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(canvas);

    window.addEventListener("resize", handleResize);
    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerleave", resetPointer);
    window.addEventListener("message", handleMessage);
    document.addEventListener("visibilitychange", handleVisibilityChange);
    canvas.addEventListener("webglcontextrestored", handleContextRestored);
    canvas.addEventListener("webglcontextlost", handleContextLost);

startRenderLoop();

    return () => {
      cancelAnimationFrame(animationFrame);
      resizeObserver.disconnect();

      window.removeEventListener("resize", handleResize);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", resetPointer);
      window.removeEventListener("message", handleMessage);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      canvas.removeEventListener("webglcontextlost", handleContextLost);
      canvas.removeEventListener("webglcontextrestored", handleContextRestored);

      if (buffer) gl.deleteBuffer(buffer);
      if (program) gl.deleteProgram(program);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className={`absolute inset-0 overflow-hidden ${className}`}
    >
      <canvas
        ref={canvasRef}
        className="block h-full w-full"
        style={{ filter: "hue-rotate(175deg)" }}
      />
    </div>
  );
}