import { useEffect, useRef } from "react";

/**
 * ParticleBackground
 *
 * Interactive background inspired by Vitraga.com:
 * - Micro-dash particles scattered across the section container in a jittered grid
 * - Minimal, architectural monochrome palette (near-black / graphite with subtle opacity)
 * - Radial repulsion field responding instantly to cursor movement
 * - Elastic spring-damper physics returning dashes to their home position and orientation
 * - Sleeps when particles are at rest or scrolled out of viewport for near-zero TBT
 */
export default function ParticleBackground({
  className = "absolute inset-0 pointer-events-none z-0 overflow-hidden",
}) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return undefined;

    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let animationFrameId = 0;
    let isRunning = false;
    let inView = true;
    let width = container.clientWidth || window.innerWidth;
    let height = container.clientHeight || window.innerHeight;

    const mouse = {
      x: -1000,
      y: -1000,
      active: false,
      radius: 140,
    };

    let particles = [];

    const drawFrame = (stepPhysics) => {
      ctx.clearRect(0, 0, width, height);

      const radius = mouse.radius;
      const radiusSq = radius * radius;
      let maxMotion = 0;

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];

        if (stepPhysics && !prefersReducedMotion) {
          if (mouse.active) {
            const dx = p.x - mouse.x;
            const dy = p.y - mouse.y;
            const distSq = dx * dx + dy * dy;

            if (distSq < radiusSq && distSq > 0) {
              const dist = Math.sqrt(distSq);
              const force = Math.pow(1 - dist / radius, 1.5) * 11;
              const nx = dx / dist;
              const ny = dy / dist;

              p.vx += nx * force;
              p.vy += ny * force;

              const pushAngle = Math.atan2(dy, dx);
              p.vAngle += (pushAngle - p.angle) * 0.08 * (1 - dist / radius);
            }
          }

          const fx = (p.baseX - p.x) * 0.048;
          const fy = (p.baseY - p.y) * 0.048;
          p.vx = (p.vx + fx) * 0.86;
          p.vy = (p.vy + fy) * 0.86;
          p.x += p.vx;
          p.y += p.vy;

          const fa = (p.baseAngle - p.angle) * 0.04;
          p.vAngle = (p.vAngle + fa) * 0.86;
          p.angle += p.vAngle;

          const motion =
            Math.abs(p.vx) +
            Math.abs(p.vy) +
            Math.abs(p.vAngle) +
            Math.abs(p.baseX - p.x) +
            Math.abs(p.baseY - p.y) +
            Math.abs(p.baseAngle - p.angle);
          if (motion > maxMotion) maxMotion = motion;
        }

        const half = p.length * 0.5;
        const dxLine = Math.cos(p.angle) * half;
        const dyLine = Math.sin(p.angle) * half;

        ctx.strokeStyle = p.strokeColor;
        ctx.lineWidth = p.strokeWidth;
        ctx.lineCap = "square";
        ctx.beginPath();
        ctx.moveTo(p.x - dxLine, p.y - dyLine);
        ctx.lineTo(p.x + dxLine, p.y + dyLine);
        ctx.stroke();
      }

      return maxMotion;
    };

    const renderLoop = () => {
      if (!inView) {
        isRunning = false;
        animationFrameId = 0;
        return;
      }

      const maxMotion = drawFrame(true);

      if (!prefersReducedMotion && (mouse.active || maxMotion > 0.004)) {
        animationFrameId = requestAnimationFrame(renderLoop);
      } else {
        isRunning = false;
        animationFrameId = 0;
      }
    };

    const wakeLoop = () => {
      if (prefersReducedMotion || !inView || isRunning) return;
      isRunning = true;
      animationFrameId = requestAnimationFrame(renderLoop);
    };

    const initParticles = () => {
      particles = [];
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = container.clientWidth || window.innerWidth;
      height = container.clientHeight || window.innerHeight;

      if (width === 0 || height === 0) return;

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(dpr, dpr);

      const stepX = 52;
      const stepY = 52;
      const cols = Math.ceil(width / stepX) + 1;
      const rows = Math.ceil(height / stepY) + 1;

      for (let i = 0; i < cols; i += 1) {
        for (let j = 0; j < rows; j += 1) {
          const jitterX = (Math.random() - 0.5) * (stepX * 0.7);
          const jitterY = (Math.random() - 0.5) * (stepY * 0.7);
          const baseX = i * stepX + jitterX;
          const baseY = j * stepY + jitterY;

          const length = 4.5 + Math.random() * 3;
          const strokeWidth = 1.2 + Math.random() * 0.3;
          const baseAngle = (Math.random() - 0.5) * Math.PI;
          const alpha = (0.16 + Math.random() * 0.22).toFixed(3);

          particles.push({
            baseX,
            baseY,
            x: baseX,
            y: baseY,
            vx: 0,
            vy: 0,
            baseAngle,
            angle: baseAngle,
            vAngle: 0,
            length,
            strokeWidth,
            strokeColor: `rgba(9, 9, 11, ${alpha})`,
          });
        }
      }

      drawFrame(false);
    };

    initParticles();

    let io = null;
    if (typeof IntersectionObserver !== "undefined") {
      io = new IntersectionObserver(
        ([entry]) => {
          inView = entry.isIntersecting;
          if (inView && mouse.active) {
            wakeLoop();
          }
        },
        { threshold: 0.01 }
      );
      io.observe(container);
    }

    const handleMouseMove = (e) => {
      if (!container) return;
      const rect = container.getBoundingClientRect();
      const clientX = e.clientX;
      const clientY = e.clientY;

      if (
        clientX >= rect.left &&
        clientX <= rect.right &&
        clientY >= rect.top &&
        clientY <= rect.bottom
      ) {
        mouse.x = clientX - rect.left;
        mouse.y = clientY - rect.top;
        mouse.active = true;
        wakeLoop();
      } else {
        mouse.active = false;
        mouse.x = -1000;
        mouse.y = -1000;
      }
    };

    const handleMouseLeave = () => {
      mouse.active = false;
      mouse.x = -1000;
      mouse.y = -1000;
    };

    const handleTouchMove = (e) => {
      if (!container || !e.touches || e.touches.length === 0) return;
      const rect = container.getBoundingClientRect();
      const clientX = e.touches[0].clientX;
      const clientY = e.touches[0].clientY;

      if (
        clientX >= rect.left &&
        clientX <= rect.right &&
        clientY >= rect.top &&
        clientY <= rect.bottom
      ) {
        mouse.x = clientX - rect.left;
        mouse.y = clientY - rect.top;
        mouse.active = true;
        wakeLoop();
      } else {
        mouse.active = false;
      }
    };

    const handleTouchEnd = () => {
      mouse.active = false;
      mouse.x = -1000;
      mouse.y = -1000;
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);
    window.addEventListener("touchmove", handleTouchMove, { passive: true });
    window.addEventListener("touchend", handleTouchEnd);

    let resizeObserver = null;
    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(() => {
        initParticles();
      });
      resizeObserver.observe(container);
    } else {
      window.addEventListener("resize", initParticles);
    }

    return () => {
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
      if (io) io.disconnect();
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleTouchEnd);
      if (resizeObserver) {
        resizeObserver.disconnect();
      } else {
        window.removeEventListener("resize", initParticles);
      }
    };
  }, []);

  return (
    <div ref={containerRef} className={className} aria-hidden="true">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_0%,rgba(244,244,245,0.7),rgba(255,255,255,0))]" />
      <canvas ref={canvasRef} className="block w-full h-full" />
    </div>
  );
}
