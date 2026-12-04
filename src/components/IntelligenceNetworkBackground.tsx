import React, { useEffect, useRef } from 'react';

interface NetworkNode {
  baseX: number;
  baseY: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  label: string;
  color: string;
  radius: number;
  depth: number;
}

interface PulsePacket {
  fromIdx: number;
  toIdx: number;
  progress: number;
  speed: number;
  color: string;
}

const NODE_SEEDS = [
  { label: 'Customers', color: '#00D4FF' },
  { label: 'Suppliers', color: '#A855F7' },
  { label: 'Invoices', color: '#00D4FF' },
  { label: 'Payments', color: '#00FF99' },
  { label: 'Opportunities', color: '#00FF99' },
  { label: 'Risks', color: '#FFB649' },
  { label: 'Decisions', color: '#A855F7' },
  { label: 'Customers', color: '#00D4FF' },
  { label: 'Invoices', color: '#00D4FF' },
  { label: 'Payments', color: '#00FF99' },
  { label: 'Risks', color: '#FFB649' },
  { label: 'Opportunities', color: '#00FF99' },
  { label: 'Suppliers', color: '#A855F7' },
  { label: 'Decisions', color: '#A855F7' },
];

export const IntelligenceNetworkBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const mouse = { x: width / 2, y: height / 2, tx: width / 2, ty: height / 2 };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const nodes: NetworkNode[] = NODE_SEEDS.map((seed, i) => {
      const col = i % 4;
      const row = Math.floor(i / 4);
      const bx = ((col + 0.5) / 4) * width + (((i * 73) % 120) - 60);
      const by = ((row + 0.45) / 4) * height + (((i * 59) % 100) - 50);
      return {
        baseX: bx,
        baseY: by,
        x: bx,
        y: by,
        vx: (i % 2 === 0 ? 1 : -1) * (0.12 + (i % 3) * 0.045),
        vy: (i % 3 === 0 ? -1 : 1) * (0.1 + (i % 4) * 0.035),
        label: seed.label,
        color: seed.color,
        radius: i < 7 ? 3.2 : 2,
        depth: 0.4 + (i % 3) * 0.35,
      };
    });

    const pulses: PulsePacket[] = Array.from({ length: 9 }, (_, idx) => ({
      fromIdx: idx % nodes.length,
      toIdx: (idx * 3 + 2) % nodes.length,
      progress: (idx * 0.12) % 1,
      speed: 0.0024 + (idx % 3) * 0.0008,
      color: nodes[idx % nodes.length].color,
    }));

    const handleMouseMove = (e: MouseEvent) => {
      mouse.tx = e.clientX;
      mouse.ty = e.clientY;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('resize', resize);

    let animId = 0;

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      mouse.x += (mouse.tx - mouse.x) * 0.05;
      mouse.y += (mouse.ty - mouse.y) * 0.05;
      const offsetX = ((mouse.x - width / 2) / width) * 18;
      const offsetY = ((mouse.y - height / 2) / height) * 18;

      if (!prefersReduced) {
        for (const n of nodes) {
          n.baseX += n.vx;
          n.baseY += n.vy;
          if (n.baseX < 40 || n.baseX > width - 40) n.vx *= -1;
          if (n.baseY < 40 || n.baseY > height - 40) n.vy *= -1;
          n.x = n.baseX + offsetX * n.depth;
          n.y = n.baseY + offsetY * n.depth;
        }
      }

      // Neural pathways
      const maxDist = Math.min(360, Math.max(220, width * 0.27));
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[j].x - nodes[i].x;
          const dy = nodes[j].y - nodes[i].y;
          const dist = Math.hypot(dx, dy);
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * 0.13;
            ctx.strokeStyle = `rgba(0, 212, 255, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            const mx = (nodes[i].x + nodes[j].x) / 2;
            const my = (nodes[i].y + nodes[j].y) / 2 - 14;
            ctx.quadraticCurveTo(mx, my, nodes[j].x, nodes[j].y);
            ctx.stroke();
          }
        }
      }

      // Moving neural signal pulses
      if (!prefersReduced) {
        for (const p of pulses) {
          p.progress += p.speed;
          if (p.progress >= 1) {
            p.progress = 0;
            p.fromIdx = p.toIdx;
            p.toIdx = (p.toIdx + 3) % nodes.length;
            p.color = nodes[p.fromIdx].color;
          }
          const a = nodes[p.fromIdx];
          const b = nodes[p.toIdx];
          const t = p.progress;
          const mx = (a.x + b.x) / 2;
          const my = (a.y + b.y) / 2 - 14;
          const px = (1 - t) * (1 - t) * a.x + 2 * (1 - t) * t * mx + t * t * b.x;
          const py = (1 - t) * (1 - t) * a.y + 2 * (1 - t) * t * my + t * t * b.y;

          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(px, py, 2.1, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Nodes & subtle entity labels
      ctx.font = '500 10px "JetBrains Mono", monospace';
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        ctx.fillStyle = `${n.color}24`;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius * 3.6, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = `${n.color}BB`;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
        ctx.fill();

        if (i < 7) {
          ctx.fillStyle = 'rgba(248, 250, 252, 0.26)';
          ctx.fillText(n.label, n.x + 11, n.y + 3);
        }
      }

      if (!prefersReduced) {
        animId = window.requestAnimationFrame(drawFrame);
      }
    };

    drawFrame();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', resize);
      if (animId) window.cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-80"
    />
  );
};
