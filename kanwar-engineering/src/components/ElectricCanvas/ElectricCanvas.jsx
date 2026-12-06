import { useEffect, useRef, useCallback, useState } from 'react';

function seededRand(seed) {
  let s = seed;
  return () => { s = (s * 16807 + 0) % 2147483647; return (s - 1) / 2147483646; };
}

function buildCircuit(W, H, rand) {
  const cols = Math.ceil(W / 80);
  const rows = Math.ceil(H / 80);
  const nodes = [];
  const edges = [];
  for (let r = 0; r <= rows; r++) {
    for (let c = 0; c <= cols; c++) {
      nodes.push({
        x: c * 80 + (rand() - 0.5) * 28,
        y: r * 80 + (rand() - 0.5) * 28,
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

export default function ElectricCanvas({ mousePos, intensity = 1 }) {
  const canvasRef = useRef(null);
  const stateRef = useRef(null);
  const rafRef = useRef(null);
  const mousePosRef = useRef({ x: -9999, y: -9999 });

  useEffect(() => {
    mousePosRef.current = mousePos || { x: -9999, y: -9999 };
  }, [mousePos]);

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
    const RADIUS = 200;
    const FLOW_SPEED = 0.005;

    const draw = () => {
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
        ctx.strokeStyle = fade < 0.01 ? 'rgba(0,229,255,0.04)' : `rgba(0,229,255,${0.07 + fade * 0.42})`;
        ctx.lineWidth = fade < 0.01 ? 0.5 : 0.5 + fade * 1.2;
        if (fade > 0.01) { ctx.shadowBlur = fade * 10; ctx.shadowColor = 'rgba(0,229,255,0.55)'; }
        ctx.stroke();
        ctx.shadowBlur = 0;

        if (fade > 0.05) {
          e.flowOffset = (e.flowOffset + FLOW_SPEED * e.flowDir + 1) % 1;
          const px = na.x + (nb.x - na.x) * e.flowOffset;
          const py = na.y + (nb.y - na.y) * e.flowOffset;
          ctx.beginPath();
          ctx.arc(px, py, 1.4 + fade * 1.4, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(125,249,255,${fade * 0.85})`;
          ctx.shadowBlur = 7 * fade;
          ctx.shadowColor = 'rgba(125,249,255,0.8)';
          ctx.fill();
          ctx.shadowBlur = 0;
        }
      });

      nodes.forEach((n) => {
        if (n.activeFade < 0.01) {
          ctx.beginPath();
          ctx.arc(n.x, n.y, 1.5, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(0,229,255,0.06)';
          ctx.fill();
          return;
        }
        const r = 2 + n.activeFade * 3;
        const pulse = Math.sin(n.pulse) * 0.5 + 0.5;
        ctx.beginPath();
        ctx.arc(n.x, n.y, r + pulse * 5 * n.activeFade, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(0,229,255,${n.activeFade * 0.22 * (1 - pulse)})`;
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(n.x, n.y, r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(125,249,255,${0.5 + n.activeFade * 0.5})`;
        ctx.shadowBlur = 9 * n.activeFade;
        ctx.shadowColor = 'rgba(0,229,255,0.9)';
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      rafRef.current = requestAnimationFrame(draw);
    };

    rafRef.current = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', opacity: intensity }}
      aria-hidden="true"
    />
  );
}
