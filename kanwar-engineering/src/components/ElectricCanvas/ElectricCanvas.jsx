import { useEffect, useRef, useCallback } from 'react';

function seededRand(seed) {
  let s = seed;
  return () => { s = (s * 16807 + 0) % 2147483647; return (s - 1) / 2147483646; };
}

function buildCircuit(W, H, rand) {
  const spacing = W < 480 ? 52 : W < 768 ? 64 : 80;
  const cols = Math.ceil(W / spacing);
  const rows = Math.ceil(H / spacing);
  const nodes = [];
  const edges = [];
  for (let r = 0; r <= rows; r++) {
    for (let c = 0; c <= cols; c++) {
      nodes.push({
        x: c * spacing + (rand() - 0.5) * 28,
        y: r * spacing + (rand() - 0.5) * 28,
        pulse: rand() * Math.PI * 2,
        pulseSpeed: 0.4 + rand() * 0.8,
        activeFade: 0,
      });
    }
  }
  const stride = cols + 1;
  for (let r = 0; r <= rows; r++) {
    for (let c = 0; c <= cols; c++) {
      const i = r * stride + c;
      if (c < cols) edges.push({ a: i, b: i + 1, flowDir: rand() > 0.5 ? 1 : -1, flowOffset: rand() });
      if (r < rows) edges.push({ a: i, b: i + stride, flowDir: rand() > 0.5 ? 1 : -1, flowOffset: rand() });
      if (c < cols && r < rows && rand() > 0.72)
        edges.push({ a: i, b: i + stride + 1, flowDir: 1, flowOffset: rand() });
    }
  }
  return { nodes, edges };
}

export default function ElectricCanvas({ intensity = 1 }) {
  const canvasRef = useRef(null);
  const stateRef = useRef(null);
  const rafRef = useRef(null);
  const mousePosRef = useRef({ x: -9999, y: -9999 });

  useEffect(() => {
    const onMove = (e) => { mousePosRef.current = { x: e.clientX, y: e.clientY }; };
    const onLeave = () => { mousePosRef.current = { x: -9999, y: -9999 }; };
    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  const init = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const W = canvas.offsetWidth;
    const H = canvas.offsetHeight;
    if (!W || !H) return;
    canvas.width = W;
    canvas.height = H;
    const rand = seededRand(42);
    stateRef.current = { ...buildCircuit(W, H, rand), W, H };
  }, []);

  useEffect(() => {
    init();
    const ro = new ResizeObserver(init);
    if (canvasRef.current) ro.observe(canvasRef.current);
    return () => ro.disconnect();
  }, [init]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const RADIUS = 200;
    const FLOW_SPEED = 0.005;

    const draw = () => {
      if (document.hidden) {
        rafRef.current = null;
        return;
      }

      const s = stateRef.current;
      if (!s) { rafRef.current = requestAnimationFrame(draw); return; }
      const { nodes, edges, W, H } = s;
      const mx = mousePosRef.current.x;
      const my = mousePosRef.current.y;

      ctx.clearRect(0, 0, W, H);

      nodes.forEach((n) => {
        const dist = Math.sqrt((n.x - mx) ** 2 + (n.y - my) ** 2);
        if (dist < RADIUS) {
          n.activeFade = Math.min(1, n.activeFade + 0.07 * (1 - dist / RADIUS));
        } else {
          n.activeFade = Math.max(0, n.activeFade - 0.02);
        }
        n.pulse += n.pulseSpeed * 0.018;
      });

      edges.forEach((e) => {
        const na = nodes[e.a];
        const nb = nodes[e.b];
        const fade = Math.max(na.activeFade, nb.activeFade);

        ctx.beginPath();
        ctx.moveTo(na.x, na.y);
        ctx.lineTo(nb.x, nb.y);
        ctx.strokeStyle = fade < 0.01
          ? 'rgba(0,240,255,0.05)'
          : `rgba(0,240,255,${0.09 + fade * 0.52})`;
        ctx.lineWidth = fade < 0.01 ? 0.5 : 0.6 + fade * 1.6;
        if (fade > 0.01) {
          ctx.shadowBlur = fade * 14;
          ctx.shadowColor = fade > 0.5 ? 'rgba(160,254,255,0.7)' : 'rgba(0,240,255,0.6)';
        }
        ctx.stroke();
        ctx.shadowBlur = 0;

        if (fade > 0.05) {
          e.flowOffset = (e.flowOffset + FLOW_SPEED * e.flowDir + 1) % 1;
          const px = na.x + (nb.x - na.x) * e.flowOffset;
          const py = na.y + (nb.y - na.y) * e.flowOffset;
          // outer glow particle
          ctx.beginPath();
          ctx.arc(px, py, 2.8 + fade * 1.8, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(22,119,255,${fade * 0.35})`;
          ctx.shadowBlur = 12 * fade;
          ctx.shadowColor = 'rgba(22,119,255,0.6)';
          ctx.fill();
          ctx.shadowBlur = 0;
          // bright core particle
          ctx.beginPath();
          ctx.arc(px, py, 1.2 + fade * 1.2, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(160,254,255,${fade * 0.95})`;
          ctx.shadowBlur = 9 * fade;
          ctx.shadowColor = 'rgba(160,254,255,0.9)';
          ctx.fill();
          ctx.shadowBlur = 0;
        }
      });

      nodes.forEach((n) => {
        if (n.activeFade < 0.01) {
          ctx.beginPath();
          ctx.arc(n.x, n.y, 1.5, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(0,240,255,0.07)';
          ctx.fill();
          return;
        }
        const r = 2.5 + n.activeFade * 3.5;
        const pulse = Math.sin(n.pulse) * 0.5 + 0.5;
        // outer ring
        ctx.beginPath();
        ctx.arc(n.x, n.y, r + pulse * 7 * n.activeFade, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(0,240,255,${n.activeFade * 0.18 * (1 - pulse)})`;
        ctx.lineWidth = 1;
        ctx.stroke();
        // mid halo
        ctx.beginPath();
        ctx.arc(n.x, n.y, r + 2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(22,119,255,${n.activeFade * 0.25})`;
        ctx.shadowBlur = 16 * n.activeFade;
        ctx.shadowColor = 'rgba(22,119,255,0.7)';
        ctx.fill();
        ctx.shadowBlur = 0;
        // bright core
        ctx.beginPath();
        ctx.arc(n.x, n.y, r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(144,254,255,${0.6 + n.activeFade * 0.4})`;
        ctx.shadowBlur = 12 * n.activeFade;
        ctx.shadowColor = 'rgba(0,240,255,0.95)';
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      rafRef.current = requestAnimationFrame(draw);
    };

    const start = () => {
      if (rafRef.current === null) rafRef.current = requestAnimationFrame(draw);
    };
    const onVisibilityChange = () => {
      if (document.hidden) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      } else {
        start();
      }
    };

    document.addEventListener('visibilitychange', onVisibilityChange);
    start();
    return () => {
      document.removeEventListener('visibilitychange', onVisibilityChange);
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', opacity: intensity }}
      aria-hidden="true"
    />
  );
}
