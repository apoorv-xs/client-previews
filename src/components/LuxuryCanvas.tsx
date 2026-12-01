import { useEffect, useRef } from 'react';

interface LuxuryCanvasProps {
  variant: 'jewellery' | 'clinic';
}

export function LuxuryCanvas({ variant }: LuxuryCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let t = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const drawJewellery = (w: number, h: number, time: number) => {
      ctx.clearRect(0, 0, w, h);
      const cx = w * 0.5;
      const cy = h * 0.5;
      const r = Math.min(w, h) * 0.41;

      // Luminous warm champagne & white diamond halo
      const halo = ctx.createRadialGradient(cx, cy, r * 0.1, cx, cy, r * 1.45);
      halo.addColorStop(0, 'rgba(255, 244, 218, 0.38)');
      halo.addColorStop(0.45, 'rgba(222, 188, 124, 0.16)');
      halo.addColorStop(1, 'rgba(12, 10, 8, 0)');
      ctx.fillStyle = halo;
      ctx.fillRect(0, 0, w, h);

      // Brilliant-cut diamond facets with crisp white/gold fire
      const rot = time * 0.18;
      const sides = 8;
      const outer: [number, number][] = [];
      const crown: [number, number][] = [];
      const table: [number, number][] = [];

      for (let i = 0; i < sides; i++) {
        const a = rot + (i * Math.PI * 2) / sides;
        const a2 = a + Math.PI / sides;
        outer.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]);
        crown.push([cx + Math.cos(a2) * r * 0.72, cy + Math.sin(a2) * r * 0.72]);
        table.push([cx + Math.cos(a) * r * 0.44, cy + Math.sin(a) * r * 0.44]);
      }

      for (let i = 0; i < sides; i++) {
        const nxt = (i + 1) % sides;
        const light = 0.5 + 0.5 * Math.cos(rot + (i * Math.PI * 2) / sides - 0.7);
        const alpha = 0.14 + light * 0.34;
        ctx.fillStyle = `rgba(255, 246, 224, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(outer[i][0], outer[i][1]);
        ctx.lineTo(outer[nxt][0], outer[nxt][1]);
        ctx.lineTo(crown[i][0], crown[i][1]);
        ctx.closePath();
        ctx.fill();

        const innerAlpha = 0.1 + (1 - light) * 0.28;
        ctx.fillStyle = `rgba(232, 202, 146, ${innerAlpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(crown[i][0], crown[i][1]);
        ctx.lineTo(table[i][0], table[i][1]);
        ctx.lineTo(table[nxt][0], table[nxt][1]);
        ctx.closePath();
        ctx.fill();
      }

      // Bright table facet gradient
      const tableGrad = ctx.createLinearGradient(cx - r * 0.4, cy - r * 0.4, cx + r * 0.4, cy + r * 0.4);
      tableGrad.addColorStop(0, 'rgba(255, 252, 242, 0.52)');
      tableGrad.addColorStop(0.5, 'rgba(232, 202, 146, 0.2)');
      tableGrad.addColorStop(1, 'rgba(255, 246, 220, 0.42)');
      ctx.fillStyle = tableGrad;
      ctx.beginPath();
      table.forEach(([x, y], idx) => (idx === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
      ctx.closePath();
      ctx.fill();

      // Crisp bright facet edges
      ctx.lineWidth = 0.9;
      ctx.strokeStyle = 'rgba(255, 244, 216, 0.78)';
      ctx.beginPath();
      outer.forEach(([x, y], idx) => (idx === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
      ctx.closePath();
      ctx.stroke();

      ctx.strokeStyle = 'rgba(255, 252, 242, 0.7)';
      ctx.beginPath();
      table.forEach(([x, y], idx) => (idx === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
      ctx.closePath();
      ctx.stroke();

      // Specular star glint on top-left bezel
      const glintPhase = 0.35 + 0.65 * Math.pow(Math.max(0, Math.sin(time * 1.1)), 4);
      const gx = cx - r * 0.4;
      const gy = cy - r * 0.4;
      const len = 8 * glintPhase;
      ctx.strokeStyle = `rgba(255, 252, 245, ${(0.95 * glintPhase).toFixed(3)})`;
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(gx - len, gy);
      ctx.lineTo(gx + len, gy);
      ctx.moveTo(gx, gy - len);
      ctx.lineTo(gx, gy + len);
      ctx.stroke();
    };

    const drawClinic = (w: number, h: number, time: number) => {
      ctx.clearRect(0, 0, w, h);

      const g = ctx.createRadialGradient(w * 0.75, h * 0.2, 10, w * 0.7, h * 0.3, w * 0.9);
      g.addColorStop(0, 'rgba(176, 145, 104, 0.16)');
      g.addColorStop(1, 'rgba(247, 244, 239, 0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);

      ctx.lineWidth = 1;
      for (let k = 0; k < 5; k++) {
        const alpha = 0.1 + k * 0.03;
        ctx.strokeStyle = `rgba(124, 96, 60, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        const baseY = h * (0.28 + k * 0.12);
        for (let x = 0; x <= w; x += 12) {
          const y =
            baseY +
            Math.sin(x * 0.014 + time * 0.65 + k * 0.7) * 14 +
            Math.cos(x * 0.008 - time * 0.4 + k) * 7;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
    };

    const renderFrame = () => {
      const rect = canvas.getBoundingClientRect();
      if (variant === 'jewellery') drawJewellery(rect.width, rect.height, t);
      else drawClinic(rect.width, rect.height, t);
      if (!reducedMotion) {
        t += 0.016;
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    return () => {
      window.removeEventListener('resize', resize);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [variant]);

  return <canvas ref={canvasRef} className="luxury-canvas" aria-hidden="true" />;
}
