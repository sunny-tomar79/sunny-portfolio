import "./AnimatedBackground.css";
import { useEffect, useRef } from "react";

export default function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let animationId = 0;

    const mouse = {
      x: -1000,
      y: -1000,
    };

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const particles = Array.from(
      { length: window.innerWidth < 768 ? 40 : 100 },
      () => ({
        x: Math.random(),
        y: Math.random(),

        vx: (Math.random() - 0.5) * 0.00012,
        vy: (Math.random() - 0.5) * 0.00015,

        radius: Math.random() * 1.5 + 0.5,

        phase: Math.random() * Math.PI * 2,

        color:
          Math.random() > 0.7
            ? "167, 139, 250"
            : "56, 189, 248",
      })
    );

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;

      const dpr = Math.min(
        window.devicePixelRatio || 1,
        2
      );

      canvas.width = width * dpr;
      canvas.height = height * dpr;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (reducedMotion) animate(0);
    };

    const handleMouse = (event: PointerEvent) => {
      mouse.x = event.clientX;
      mouse.y = event.clientY;
    };

    const resetMouse = () => {
      mouse.x = -1000;
      mouse.y = -1000;
    };

    function animate(time: number) {
      if (!ctx) return;

      ctx.clearRect(0, 0, width, height);

      // FLOATING PARTICLES

      particles.forEach((particle) => {
        if (!reducedMotion) {
          particle.x += particle.vx;
          particle.y += particle.vy;
        }

        if (particle.x > 1) particle.x = 0;
        if (particle.x < 0) particle.x = 1;

        if (particle.y > 1) particle.y = 0;
        if (particle.y < 0) particle.y = 1;
      });

      const positions = particles.map((particle) => {
        let x = particle.x * width;
        let y = particle.y * height;

        const dx = x - mouse.x;
        const dy = y - mouse.y;

        const distance = Math.hypot(dx, dy);

        if (
          !reducedMotion &&
          distance < 140 &&
          distance > 0
        ) {
          const force = (140 - distance) * 0.15;

          x += (dx / distance) * force;
          y += (dy / distance) * force;
        }

        return { x, y };
      });

      // NEURAL CONNECTION LINES

      for (let i = 0; i < particles.length; i++) {
        for (
          let j = i + 1;
          j < particles.length;
          j++
        ) {
          const a = positions[i];
          const b = positions[j];

          const distance = Math.hypot(
            a.x - b.x,
            a.y - b.y
          );

          if (distance < 125) {
            ctx.beginPath();

            ctx.strokeStyle = `rgba(
              56, 189, 248,
              ${(1 - distance / 125) * 0.12}
            )`;

            ctx.lineWidth = 0.6;

            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);

            ctx.stroke();
          }
        }
      }

      // GLOWING PARTICLES

      particles.forEach((particle, index) => {
        const { x, y } = positions[index];

        const opacity =
          0.32 +
          Math.sin(
            time * 0.001 + particle.phase
          ) *
            0.18;

        ctx.beginPath();

        ctx.fillStyle = `rgba(
          ${particle.color},
          ${opacity}
        )`;

        ctx.shadowBlur = 5;
        ctx.shadowColor = `rgba(
          ${particle.color}, 0.4
        )`;

        ctx.arc(
          x,
          y,
          particle.radius,
          0,
          Math.PI * 2
        );

        ctx.fill();
      });

      ctx.shadowBlur = 0;

      // ANIMATED DOTTED DATA WAVES

      for (let wave = 0; wave < 4; wave++) {
        for (let x = 0; x < width; x += 10) {
          const y =
            height * 0.88 +
            wave * 15 +
            Math.sin(
              x * 0.008 +
                time * 0.0005 +
                wave * 0.8
            ) *
              24 +
            Math.sin(
              x * 0.003 - time * 0.0003
            ) *
              18;

          ctx.beginPath();

          ctx.fillStyle =
            wave % 2 === 0
              ? "rgba(56, 189, 248, 0.20)"
              : "rgba(139, 92, 246, 0.16)";

          ctx.arc(
            x,
            y,
            1.1,
            0,
            Math.PI * 2
          );

          ctx.fill();
        }
      }

      if (!reducedMotion) {
        animationId =
          requestAnimationFrame(animate);
      }
    }

    resize();

    window.addEventListener("resize", resize);

    window.addEventListener(
      "pointermove",
      handleMouse
    );

    window.addEventListener(
      "blur",
      resetMouse
    );

    document.documentElement.addEventListener(
      "pointerleave",
      resetMouse
    );

    if (!reducedMotion) {
      animationId =
        requestAnimationFrame(animate);
    }

    return () => {
      cancelAnimationFrame(animationId);

      window.removeEventListener(
        "resize",
        resize
      );

      window.removeEventListener(
        "pointermove",
        handleMouse
      );

      window.removeEventListener(
        "blur",
        resetMouse
      );

      document.documentElement.removeEventListener(
        "pointerleave",
        resetMouse
      );
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="animated-network-background"
      aria-hidden="true"
    />
  );
}
