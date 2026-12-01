import { useEffect, useRef } from 'react';

interface LuxuryCanvasProps {
  variant: 'jewellery' | 'clinic' | 'interior';
}

const VERT_SRC = `
attribute vec2 a_pos;
varying vec2 v_uv;
void main() {
  v_uv = a_pos * 0.5 + 0.5;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

const FRAG_JEWELLERY = `
precision mediump float;
varying vec2 v_uv;
uniform float u_time;
uniform vec2 u_res;

float facetWave(vec2 p, float angle, float freq) {
  vec2 d = vec2(cos(angle), sin(angle));
  return abs(sin(dot(p, d) * freq));
}

void main() {
  vec2 uv = (v_uv - 0.5) * vec2(u_res.x / max(u_res.y, 1.0), 1.0);
  float r = length(uv);
  float a = atan(uv.y, uv.x);

  // Octagonal emerald/brilliant gem silhouette mask
  float seg = 6.2831853 / 8.0;
  float poly = cos(floor(0.5 + a / seg) * seg - a) * r;
  float mask = smoothstep(0.43, 0.415, poly);
  float tableMask = smoothstep(0.22, 0.205, poly);

  // Refractive dispersion caustics (RGB micro-offset)
  float t = u_time * 0.35;
  float cR = facetWave(uv, a * 0.5 + t, 14.0) * facetWave(uv, -a + t * 0.7, 9.0);
  float cG = facetWave(uv + 0.008, a * 0.5 + t + 0.04, 14.0) * facetWave(uv, -a + t * 0.7, 9.0);
  float cB = facetWave(uv - 0.008, a * 0.5 + t + 0.08, 14.0) * facetWave(uv, -a + t * 0.7, 9.0);

  vec3 gold = vec3(0.88, 0.75, 0.52);
  vec3 fire = vec3(cR, cG * 0.96, cB * 0.9) * vec3(1.0, 0.92, 0.78);
  vec3 core = mix(vec3(0.14, 0.11, 0.08), gold * 0.85, 0.35 + 0.65 * fire.r);
  core += fire * 0.42 * (1.0 - tableMask * 0.4);

  // Crisp bezel & table specular edge
  float bezel = smoothstep(0.018, 0.0, abs(poly - 0.415));
  float tableEdge = smoothstep(0.012, 0.0, abs(poly - 0.21));
  core += vec3(1.0, 0.96, 0.86) * (bezel * 0.7 + tableEdge * 0.55);

  // Subtle rotating glint
  float glint = pow(max(0.0, cos(a * 4.0 - u_time * 0.9)), 12.0) * smoothstep(0.45, 0.12, r);
  core += vec3(1.0, 0.97, 0.9) * glint * 0.55;

  // Soft ambient halo outside gem
  float halo = exp(-r * 3.8) * 0.28;
  vec3 bg = vec3(0.047, 0.039, 0.031) + gold * halo;
  vec3 col = mix(bg, core, mask);

  gl_FragColor = vec4(col, 1.0);
}
`;

const FRAG_CLINIC = `
precision mediump float;
varying vec2 v_uv;
uniform float u_time;
uniform vec2 u_res;

void main() {
  vec2 uv = v_uv;
  float aspect = u_res.x / max(u_res.y, 1.0);
  vec2 p = vec2((uv.x - 0.5) * aspect, uv.y - 0.5);

  float t = u_time * 0.28;
  float w1 = sin(p.x * 4.2 + t + cos(p.y * 3.1 - t * 0.6));
  float w2 = cos(p.y * 5.0 - t * 0.8 + sin(p.x * 2.6 + t * 0.5));
  float silk = 0.5 + 0.5 * sin((w1 + w2) * 1.4);

  // Contour light ribbons
  float ribbon = smoothstep(0.08, 0.0, abs(fract(silk * 2.5) - 0.5));

  vec3 alabaster = vec3(0.988, 0.980, 0.965);
  vec3 warmStone = vec3(0.925, 0.898, 0.855);
  vec3 bronze = vec3(0.55, 0.43, 0.28);

  vec3 col = mix(alabaster, warmStone, silk * 0.55);
  col = mix(col, bronze, ribbon * 0.14);

  // Soft directional sunlight bloom top-right
  float sun = exp(-length(p - vec2(0.35, 0.28)) * 2.4) * 0.08;
  col += vec3(0.88, 0.78, 0.64) * sun;

  gl_FragColor = vec4(col, 1.0);
}
`;

const FRAG_INTERIOR = `
precision mediump float;
varying vec2 v_uv;
uniform float u_time;
uniform vec2 u_res;

void main() {
  vec2 uv = v_uv;
  float aspect = u_res.x / max(u_res.y, 1.0);
  vec2 p = vec2((uv.x - 0.5) * aspect, uv.y - 0.5);

  float t = u_time * 0.18;
  // Subtle architectural fluted-travertine light bands
  float flute = 0.5 + 0.5 * sin(p.x * 16.0 + sin(p.y * 2.5 + t) * 0.6);
  float sunShaft = smoothstep(0.65, -0.35, p.x * 0.7 + p.y * 0.9 + sin(t) * 0.08);

  vec3 travertine = vec3(0.945, 0.922, 0.882);
  vec3 sandstone = vec3(0.875, 0.824, 0.745);
  vec3 bronze = vec3(0.54, 0.40, 0.24);

  vec3 col = mix(sandstone, travertine, sunShaft * 0.78 + flute * 0.14);
  col = mix(col, bronze, (1.0 - flute) * 0.07);

  gl_FragColor = vec4(col, 1.0);
}
`;

function compileShader(gl: WebGLRenderingContext, type: number, src: string): WebGLShader | null {
  const s = gl.createShader(type);
  if (!s) return null;
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
    gl.deleteShader(s);
    return null;
  }
  return s;
}

export function LuxuryCanvas({ variant }: LuxuryCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const gl = canvas.getContext('webgl', { alpha: false, antialias: true, powerPreference: 'low-power' });

    if (!gl) {
      // Graceful 2D fallback
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      const draw2D = () => {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const rect = canvas.getBoundingClientRect();
        canvas.width = Math.max(1, Math.floor(rect.width * dpr));
        canvas.height = Math.max(1, Math.floor(rect.height * dpr));
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        const g = ctx.createRadialGradient(rect.width * 0.5, rect.height * 0.5, 4, rect.width * 0.5, rect.height * 0.5, rect.width * 0.55);
        if (variant === 'jewellery') {
          g.addColorStop(0, 'rgba(222, 192, 136, 0.35)');
          g.addColorStop(1, 'rgba(12, 10, 8, 1)');
        } else {
          g.addColorStop(0, 'rgba(247, 244, 239, 1)');
          g.addColorStop(1, 'rgba(232, 224, 212, 1)');
        }
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, rect.width, rect.height);
      };
      draw2D();
      window.addEventListener('resize', draw2D);
      return () => window.removeEventListener('resize', draw2D);
    }

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERT_SRC);
    const fragSrc =
      variant === 'jewellery'
        ? FRAG_JEWELLERY
        : variant === 'clinic'
          ? FRAG_CLINIC
          : FRAG_INTERIOR;
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, fragSrc);
    const prog = gl.createProgram();
    if (!vs || !fs || !prog) return;

    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);

    const locPos = gl.getAttribLocation(prog, 'a_pos');
    const locTime = gl.getUniformLocation(prog, 'u_time');
    const locRes = gl.getUniformLocation(prog, 'u_res');

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    resize();
    window.addEventListener('resize', resize);

    let rafId = 0;
    let t = 0;

    const render = () => {
      gl.useProgram(prog);
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.enableVertexAttribArray(locPos);
      gl.vertexAttribPointer(locPos, 2, gl.FLOAT, false, 0, 0);
      if (locTime) gl.uniform1f(locTime, t);
      if (locRes) gl.uniform2f(locRes, canvas.width, canvas.height);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

      if (!reducedMotion) {
        t += 0.016;
        rafId = requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      window.removeEventListener('resize', resize);
      if (rafId) cancelAnimationFrame(rafId);
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [variant]);

  return <canvas ref={canvasRef} className="luxury-canvas" aria-hidden="true" />;
}
