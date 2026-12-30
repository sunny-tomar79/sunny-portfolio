import { useEffect, useRef } from "react";
import "./BrainAnimation.css";

export default function BrainAnimation() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let time = 0;
    let animationId = 0;
    let lastTime = 0;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const particles: number[][] = [];
    const connections: number[][] = [];
    const rings: number[][] = [];

    let seed = 812;

    function random() {
      seed = (seed * 16807) % 2147483647;
      return seed / 2147483647;
    }

    // Outer holographic particles
    for (let i = 0; i < 2400; i++) {
      const a = random() * Math.PI * 2;
      const b = Math.acos(2 * random() - 1);

      const r =
        0.82 +
        0.19 * random() +
        0.055 * Math.sin(a * 9) * Math.sin(b * 7);

      particles.push([
        r * Math.sin(b) * Math.cos(a),
        r * Math.cos(b),
        r * Math.sin(b) * Math.sin(a),
        random(),
        random(),
      ]);
    }

    // Internal energy particles
    for (let i = 0; i < 650; i++) {
      const a = random() * Math.PI * 2;
      const b = Math.acos(2 * random() - 1);
      const r = 0.15 + 0.62 * random();

      particles.push([
        r * Math.sin(b) * Math.cos(a),
        r * Math.cos(b),
        r * Math.sin(b) * Math.sin(a),
        random(),
        random(),
      ]);
    }

    // Neural connections
    for (let i = 0; i < 900; i++) {
      const j = Math.floor(random() * particles.length);
      const p = particles[j];

      for (let k = 0; k < 30; k++) {
        const l = Math.floor(random() * particles.length);
        const q = particles[l];

        const distance = Math.hypot(
          p[0] - q[0],
          p[1] - q[1],
          p[2] - q[2]
        );

        if (distance < 0.35 && distance > 0.035) {
          connections.push([j, l, random()]);
          break;
        }
      }
    }

    // Rotating holographic circuits
    for (let i = 0; i < 28; i++) {
      rings.push([
        0.6 + random() * 0.55,
        random() * Math.PI * 2,
        random() * Math.PI * 2,
        random() * Math.PI * 2,
        0.15 + random() * 1.6,
      ]);
    }

    function resize() {
      if (!canvas || !ctx) return;

      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      width = rect.width;
      height = rect.height;

      canvas.width = width * dpr;
      canvas.height = height * dpr;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    resize();

    function draw(timestamp: number) {
      if (!ctx) return;

      const delta = lastTime
        ? Math.min((timestamp - lastTime) / 1000, 0.05)
        : 0;

      lastTime = timestamp;

      if (!reducedMotion) {
        time += delta;
      }

      ctx.clearRect(0, 0, width, height);

      const scale = Math.min(width * 0.32, height * 0.345);
      const cx = width / 2;
      const cy = height * 0.46 + Math.sin(time) * 6;

      const cyan = "38,196,255";
      const purple = "139,108,255";

      function project(x: number, y: number, z: number) {
        const angle = time * 0.28;

        const xx =
          x * Math.cos(angle) + z * Math.sin(angle);

        let zz =
          z * Math.cos(angle) - x * Math.sin(angle);

        const yy =
          y * Math.cos(0.24) - zz * Math.sin(0.24);

        zz =
          y * Math.sin(0.24) + zz * Math.cos(0.24);

        const perspective = 4 / (4 - zz);

        return [
          cx + xx * scale * perspective,
          cy + yy * scale * perspective,
          zz,
          perspective,
        ];
      }

      // Background energy glow
      const glow = ctx.createRadialGradient(
        cx, cy, 0,
        cx, cy, scale * 1.4
      );

      glow.addColorStop(0, `rgba(${cyan},0.13)`);
      glow.addColorStop(0.5, `rgba(${cyan},0.035)`);
      glow.addColorStop(1, `rgba(${cyan},0)`);

      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      ctx.globalCompositeOperation = "lighter";

      // Bottom holographic platform
      for (let i = 0; i < 4; i++) {
        ctx.beginPath();

        ctx.ellipse(
          cx,
          height * 0.86,
          scale * (0.8 + i * 0.15),
          scale * (0.1 + i * 0.025),
          0,
          0,
          Math.PI * 2
        );

        ctx.strokeStyle =
          `rgba(${cyan},${0.3 - i * 0.05})`;

        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // Rotating digital circuits
      rings.forEach((ring, j) => {
        const [r, a, b, start, length] = ring;

        ctx.beginPath();

        for (let k = 0; k <= 50; k++) {
          const u =
            start +
            (k / 50) * length +
            time * (j % 2 ? 0.19 : -0.22);

          const x = r * Math.cos(u);
          const y = r * Math.sin(u);

          const yy = y * Math.cos(a);
          let zz = y * Math.sin(a);

          const xx =
            x * Math.cos(b) + zz * Math.sin(b);

          zz =
            zz * Math.cos(b) - x * Math.sin(b);

          const p = project(xx, yy, zz);

          if (k === 0) {
            ctx.moveTo(p[0], p[1]);
          } else {
            ctx.lineTo(p[0], p[1]);
          }
        }

        ctx.strokeStyle = `rgba(
          ${j % 3 ? cyan : purple},
          ${0.16 + 0.12 * Math.sin(time + j)}
        )`;

        ctx.lineWidth = j % 5 === 0 ? 1.8 : 0.65;
        ctx.stroke();
      });

      const projected = particles.map((p) =>
        project(p[0], p[1], p[2])
      );

      // Neural network lines
      connections.forEach(([i, j, k]) => {
        const a = projected[i];
        const b = projected[j];

        ctx.beginPath();
        ctx.moveTo(a[0], a[1]);
        ctx.lineTo(b[0], b[1]);

        ctx.strokeStyle =
          `rgba(${cyan},${0.07 + 0.12 * k})`;

        ctx.lineWidth = 0.6;
        ctx.stroke();

        // Moving energy pulses
        if (k > 0.78) {
          const u = (time * (0.4 + k) + k * 10) % 1;

          const x = a[0] + (b[0] - a[0]) * u;
          const y = a[1] + (b[1] - a[1]) * u;

          ctx.fillStyle = `rgba(${purple},0.85)`;
          ctx.fillRect(x, y, 2, 2);
        }
      });

      // Glowing particles
      particles.forEach((p, i) => {
        const q = projected[i];

        const pulse =
          0.5 + 0.5 * Math.sin(time * 3 + p[3] * 40);

        const alpha =
          (0.12 + 0.34 * pulse) * (0.8 + q[2] * 0.3);

        const radius = (0.4 + p[4] * 1.15) * q[3];

        ctx.fillStyle = `rgba(
          ${p[3] > 0.76 ? purple : cyan},
          ${alpha}
        )`;

        ctx.fillRect(q[0], q[1], radius, radius);

        if (p[4] > 0.985) {
          ctx.beginPath();

          ctx.arc(
            q[0],
            q[1],
            2.1 * q[3],
            0,
            Math.PI * 2
          );

          ctx.fillStyle = `rgba(${cyan},0.7)`;
          ctx.fill();
        }
      });

      // Internal glowing energy core
      for (let j = 0; j < 7; j++) {
        const a = time * (0.5 + j * 0.03) + j * 2.4;
        const r = 0.18 + j * 0.08;

        const p = project(
          Math.cos(a) * r,
          Math.sin(a * 1.3) * r,
          Math.sin(a) * r
        );

        const size = scale * 0.17;

        const light = ctx.createRadialGradient(
          p[0], p[1], 0,
          p[0], p[1], size
        );

        light.addColorStop(0, `rgba(${purple},0.7)`);
        light.addColorStop(0.15, `rgba(${cyan},0.3)`);
        light.addColorStop(1, `rgba(${cyan},0)`);

        ctx.fillStyle = light;

        ctx.fillRect(
          p[0] - size,
          p[1] - size,
          size * 2,
          size * 2
        );
      }

      ctx.globalCompositeOperation = "source-over";

      animationId = requestAnimationFrame(draw);
    }

    animationId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animationId);
      observer.disconnect();
    };
  }, []);

  return (
    <div className="ultron-core">
      <canvas
        ref={canvasRef}
        className="ultron-canvas"
        aria-label="Animated AI holographic neural core"
        role="img"
      />
    </div>
  );
}
