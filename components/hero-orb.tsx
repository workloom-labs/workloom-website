"use client";

import { useEffect, useRef } from "react";

/*
 * 3D hero orb: a raymarched, iridescent "liquid" sphere with three satellite
 * droplets that melt into it, reacting to the pointer.
 *
 * Hand-written WebGL instead of three.js keeps the homepage JS tiny
 * (Lighthouse 90+ rule). Performance guards:
 * - starts after the browser is idle, so it never competes with first paint
 * - pauses when scrolled off screen or the tab is hidden
 * - caps pixel ratio and renders at lower resolution on small screens
 * - prefers-reduced-motion: draws a single still frame
 * - no WebGL: the CSS orb underneath stays visible
 */

const VERTEX = `
attribute vec2 p;
void main() { gl_Position = vec4(p, 0.0, 1.0); }
`;

const FRAGMENT = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif

uniform vec2 uRes;
uniform float uTime;
uniform vec2 uMouse;

mat2 rot(float a) { float c = cos(a), s = sin(a); return mat2(c, -s, s, c); }

float smin(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
  return mix(b, a, h) - k * h * (1.0 - h);
}

float map(vec3 p) {
  p.xz *= rot(uTime * 0.15 + uMouse.x * 0.8);
  p.yz *= rot(uMouse.y * 0.5);
  float wobble = sin(3.0 * p.x + uTime) * sin(3.0 * p.y + uTime * 1.3) * sin(3.0 * p.z + uTime * 0.7);
  float d = length(p) - 1.0 + 0.09 * wobble;
  for (int i = 0; i < 3; i++) {
    float fi = float(i);
    vec3 o = vec3(
      sin(uTime * 0.55 + fi * 2.1),
      cos(uTime * 0.45 + fi * 1.7),
      sin(uTime * 0.35 + fi * 2.9)
    ) * 1.1;
    d = smin(d, length(p - o) - 0.3, 0.5);
  }
  return d;
}

vec3 normalAt(vec3 p) {
  const vec2 k = vec2(1.0, -1.0);
  const float e = 0.002;
  return normalize(
    k.xyy * map(p + k.xyy * e) +
    k.yyx * map(p + k.yyx * e) +
    k.yxy * map(p + k.yxy * e) +
    k.xxx * map(p + k.xxx * e)
  );
}

void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
  vec3 ro = vec3(0.0, 0.0, 5.6);
  vec3 rd = normalize(vec3(uv, -1.6));

  float t = 0.0;
  float closest = 1e3;
  bool hit = false;
  for (int i = 0; i < 64; i++) {
    float d = map(ro + rd * t);
    closest = min(closest, d);
    if (d < 0.001) { hit = true; break; }
    t += d;
    if (t > 8.0) break;
  }

  vec3 violet = vec3(0.56, 0.36, 1.0);
  vec3 cyan = vec3(0.25, 0.85, 1.0);
  vec3 pink = vec3(1.0, 0.4, 0.75);

  if (hit) {
    vec3 p = ro + rd * t;
    vec3 n = normalAt(p);
    float fres = pow(1.0 - max(dot(n, -rd), 0.0), 2.5);
    vec3 irid = 0.5 + 0.5 * cos(6.2831 * (vec3(0.0, 0.33, 0.67) + fres * 0.9 + dot(n, vec3(0.35, 0.2, 0.1)) + uTime * 0.04));
    vec3 base = mix(violet, cyan, 0.5 + 0.5 * n.y);
    base = mix(base, pink, smoothstep(0.2, 0.9, n.x) * 0.6);
    vec3 col = mix(base * 0.55, irid, 0.45);
    float diff = max(dot(n, normalize(vec3(0.6, 0.8, 0.6))), 0.0);
    float spec = pow(max(dot(reflect(rd, n), normalize(vec3(0.5, 0.9, 0.7))), 0.0), 40.0);
    col = col * (0.35 + 0.75 * diff) + spec * 0.9 + fres * mix(cyan, pink, 0.5) * 0.9;
    gl_FragColor = vec4(col, 1.0);
  } else {
    float glow = exp(-closest * 3.5) * 0.55;
    vec3 col = mix(violet, cyan, 0.5 + 0.5 * uv.y) * glow;
    gl_FragColor = vec4(col, glow);
  }
}
`;

function compile(gl: WebGLRenderingContext, type: number, source: string) {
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

export function HeroOrb({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let cancelled = false;
    let cleanup = () => {};

    const start = () => {
      if (cancelled) return;
      const gl = canvas.getContext("webgl", {
        alpha: true,
        premultipliedAlpha: true,
        antialias: false,
        powerPreference: "low-power",
      });
      if (!gl) return;

      const vs = compile(gl, gl.VERTEX_SHADER, VERTEX);
      const fs = compile(gl, gl.FRAGMENT_SHADER, FRAGMENT);
      const program = gl.createProgram();
      if (!vs || !fs || !program) return;
      gl.attachShader(program, vs);
      gl.attachShader(program, fs);
      gl.linkProgram(program);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
      gl.useProgram(program);

      const buffer = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(
        gl.ARRAY_BUFFER,
        new Float32Array([-1, -1, 3, -1, -1, 3]),
        gl.STATIC_DRAW,
      );
      const loc = gl.getAttribLocation(program, "p");
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

      const uRes = gl.getUniformLocation(program, "uRes");
      const uTime = gl.getUniformLocation(program, "uTime");
      const uMouse = gl.getUniformLocation(program, "uMouse");

      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      const resize = () => {
        const rect = canvas.getBoundingClientRect();
        const cap = Math.min(window.devicePixelRatio || 1, 1.5);
        // Small screens: shave resolution on high-DPI phones, never below 1x.
        const dpr = rect.width < 480 ? Math.max(1, cap * 0.75) : cap;
        canvas.width = Math.max(1, Math.round(rect.width * dpr));
        canvas.height = Math.max(1, Math.round(rect.height * dpr));
        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.uniform2f(uRes, canvas.width, canvas.height);
      };
      resize();

      const target = { x: 0, y: 0 };
      const mouse = { x: 0, y: 0 };
      const onPointer = (event: PointerEvent) => {
        target.x = (event.clientX / window.innerWidth) * 2 - 1;
        target.y = (event.clientY / window.innerHeight) * 2 - 1;
      };

      const draw = (time: number) => {
        mouse.x += (target.x - mouse.x) * 0.05;
        mouse.y += (target.y - mouse.y) * 0.05;
        gl.uniform1f(uTime, time / 1000);
        gl.uniform2f(uMouse, mouse.x, mouse.y);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        canvas.dataset.ready = "true";
      };

      let frame = 0;
      let onScreen = true;
      const loop = (time: number) => {
        draw(time);
        frame = requestAnimationFrame(loop);
      };
      const play = () => {
        if (frame || reduceMotion || !onScreen || document.hidden) return;
        frame = requestAnimationFrame(loop);
      };
      const pause = () => {
        cancelAnimationFrame(frame);
        frame = 0;
      };

      const resizeObserver = new ResizeObserver(() => {
        resize();
        if (reduceMotion) draw(4000);
      });
      resizeObserver.observe(canvas);

      const visibility = new IntersectionObserver(([entry]) => {
        onScreen = entry?.isIntersecting ?? true;
        if (onScreen) play();
        else pause();
      });
      visibility.observe(canvas);

      const onVisibilityChange = () => (document.hidden ? pause() : play());
      document.addEventListener("visibilitychange", onVisibilityChange);
      window.addEventListener("pointermove", onPointer, { passive: true });

      if (reduceMotion) draw(4000);
      else play();

      cleanup = () => {
        pause();
        resizeObserver.disconnect();
        visibility.disconnect();
        document.removeEventListener("visibilitychange", onVisibilityChange);
        window.removeEventListener("pointermove", onPointer);
        gl.getExtension("WEBGL_lose_context")?.loseContext();
      };
    };

    // Wait until the page has painted and the main thread is free.
    const hasIdle = typeof window.requestIdleCallback === "function";
    const idle = hasIdle
      ? window.requestIdleCallback(start, { timeout: 1500 })
      : window.setTimeout(start, 300);

    return () => {
      cancelled = true;
      if (hasIdle) window.cancelIdleCallback(idle);
      else window.clearTimeout(idle);
      cleanup();
    };
  }, []);

  return (
    <div className={`relative ${className}`} aria-hidden="true">
      <canvas
        ref={canvasRef}
        className="peer absolute inset-0 z-10 size-full opacity-0 transition-opacity duration-1000 [mask-image:radial-gradient(closest-side,black_70%,transparent)] data-[ready=true]:opacity-100"
      />
      {/* CSS fallback, fades out once WebGL draws its first frame. */}
      <div className="orb-fallback absolute inset-[22%] rounded-full transition-opacity duration-1000 peer-data-[ready=true]:opacity-0" />
    </div>
  );
}
