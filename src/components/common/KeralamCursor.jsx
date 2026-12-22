import { useEffect, useRef, useState } from 'react';

const MAX_TRAIL_POINTS = 24;
const LERP_FACTOR = 0.25;
const TURBINE_RADIUS = 12.5; // 25px diameter

export default function KeralamCursor() {
  const canvasRef = useRef(null);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const isCoarse = window.matchMedia('(pointer: coarse)').matches;
    if (!isCoarse) {
      setIsDesktop(true);
    }
  }, []);

  useEffect(() => {
    if (!isDesktop) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Hide native OS cursor across desktop elements while custom turbine cursor is active
    const styleEl = document.createElement('style');
    styleEl.id = 'keralam-hide-native-cursor';
    styleEl.textContent =
      '@media (pointer: fine) { html.keralam-custom-cursor, html.keralam-custom-cursor * { cursor: none !important; } }';
    document.head.appendChild(styleEl);
    document.documentElement.classList.add('keralam-custom-cursor');

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    let mouseX = -100;
    let mouseY = -100;
    let cursorX = -100;
    let cursorY = -100;
    let prevMouseX = -100;
    let prevMouseY = -100;
    let angle = 0;
    let velocity = 0;
    let visible = false;
    let movedThisFrame = false;
    let moveDx = 0;
    let moveDy = 0;

    const trail = [];
    const particles = [];

    const spawnMistParticles = (x, y, dx, dy) => {
      const mag = Math.hypot(dx, dy) || 1;
      const oppX = -dx / mag;
      const oppY = -dy / mag;

      for (let i = 0; i < 2; i++) {
        particles.push({
          x: x + (Math.random() - 0.5) * 8,
          y: y + (Math.random() - 0.5) * 8,
          vx: oppX * (0.4 + Math.random() * 0.9) + (Math.random() - 0.5) * 0.6,
          vy: oppY * (0.4 + Math.random() * 0.9) + (Math.random() - 0.5) * 0.6,
          radius: 1.5 + Math.random() * 2.2, // 1.5 - 3.7px
          alpha: 0.75,
          decay: 0.025 + Math.random() * 0.02,
        });
      }
      if (particles.length > 72) {
        particles.splice(0, particles.length - 72);
      }
    };

    const onMouseMove = (e) => {
      if (!visible) {
        cursorX = e.clientX;
        cursorY = e.clientY;
        prevMouseX = e.clientX;
        prevMouseY = e.clientY;
        visible = true;
      }
      mouseX = e.clientX;
      mouseY = e.clientY;
      moveDx = mouseX - prevMouseX;
      moveDy = mouseY - prevMouseY;
      prevMouseX = mouseX;
      prevMouseY = mouseY;
      velocity = Math.min(Math.hypot(moveDx, moveDy), 45);
      movedThisFrame = true;
    };

    const onMouseLeave = () => {
      visible = false;
      trail.length = 0;
    };

    const onMouseEnter = (e) => {
      cursorX = e.clientX;
      cursorY = e.clientY;
      mouseX = e.clientX;
      mouseY = e.clientY;
      prevMouseX = e.clientX;
      prevMouseY = e.clientY;
      visible = true;
    };

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);

    let rafId = 0;

    const drawTurbine = (x, y, rotAngle) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rotAngle);

      // 4 curved fan blades alternating #38bdf8 and #0ea5e9
      for (let i = 0; i < 4; i++) {
        ctx.save();
        ctx.rotate((i * Math.PI) / 2);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(5.5, -5.5, 10, -2.5);
        ctx.quadraticCurveTo(8, 3.5, 0, 2);
        ctx.closePath();
        ctx.fillStyle = i % 2 === 0 ? '#38bdf8' : '#0ea5e9';
        ctx.fill();
        ctx.restore();
      }

      // Outer ring (#0284c7, 2px stroke)
      ctx.beginPath();
      ctx.arc(0, 0, TURBINE_RADIUS - 1, 0, Math.PI * 2);
      ctx.strokeStyle = '#0284c7';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Center hub (#e0f2fe)
      ctx.beginPath();
      ctx.arc(0, 0, 3.2, 0, Math.PI * 2);
      ctx.fillStyle = '#e0f2fe';
      ctx.fill();

      ctx.restore();
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      if (visible) {
        cursorX += (mouseX - cursorX) * LERP_FACTOR;
        cursorY += (mouseY - cursorY) * LERP_FACTOR;

        trail.push({ x: cursorX, y: cursorY });
        if (trail.length > MAX_TRAIL_POINTS) {
          trail.shift();
        }

        if (movedThisFrame) {
          spawnMistParticles(cursorX, cursorY, moveDx, moveDy);
          movedThisFrame = false;
        }

        // Continuous rotation accelerated slightly by mouse velocity
        angle += 0.05 + velocity * 0.008;
        velocity *= 0.88;
      }

      // Draw 24-point tapering airflow stream
      if (trail.length > 1) {
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        for (let i = 1; i < trail.length; i++) {
          const t = i / trail.length;
          ctx.beginPath();
          ctx.moveTo(trail[i - 1].x, trail[i - 1].y);
          ctx.lineTo(trail[i].x, trail[i].y);
          ctx.strokeStyle = `rgba(56, 189, 248, ${(t * 0.38).toFixed(3)})`;
          ctx.lineWidth = t * 7;
          ctx.stroke();
        }
      }

      // Update & draw cool-mist particles (#7dd3fc)
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= p.decay;
        if (p.alpha <= 0) {
          particles.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(125, 211, 252, ${p.alpha.toFixed(3)})`;
        ctx.fill();
      }

      if (visible) {
        drawTurbine(cursorX, cursorY, angle);
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
      document.documentElement.classList.remove('keralam-custom-cursor');
      if (styleEl.parentNode) styleEl.parentNode.removeChild(styleEl);
    };
  }, [isDesktop]);

  if (!isDesktop) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        pointerEvents: 'none',
      }}
    />
  );
}
