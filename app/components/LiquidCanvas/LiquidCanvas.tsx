"use client";

import { useEffect, useRef } from "react";

interface Particle {
  originX: number;
  originY: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
}

const settings = {
  spacing: 16,
  radius: 1.15,
  interactionRadius: 125,
  force: 8,
  spring: 0.035,
  friction: 0.86,
};

export default function LiquidCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const particles: Particle[] = [];
    let width = 0;
    let height = 0;
    let dpr = 1;
    let animationFrameId = 0;

    const pointer = {
      x: -1000,
      y: -1000,
      active: false,
    };

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    function createParticles() {
      particles.length = 0;

      const columns = Math.ceil(width / settings.spacing);
      const rows = Math.ceil(height / settings.spacing);

      for (let row = 0; row <= rows; row++) {
        for (let col = 0; col <= columns; col++) {
          const x = col * settings.spacing;
          const y = row * settings.spacing;

          particles.push({
            originX: x,
            originY: y,
            x: x + (Math.random() - 0.5) * 0.7,
            y: y + (Math.random() - 0.5) * 0.7,
            vx: 0,
            vy: 0,
            size: settings.radius * (0.7 + Math.random() * 0.6),
            alpha: 0.28 + Math.random() * 0.22,
          });
        }
      }
    }

    function resizeCanvas() {
      if (!canvas || !ctx) return;
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      createParticles();
    }

    function updatePointer(e: PointerEvent) {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    }

    function clearPointer() {
      pointer.active = false;
    }

    function updateParticles() {
      for (const particle of particles) {
        const returnX = particle.originX - particle.x;
        const returnY = particle.originY - particle.y;

        particle.vx += returnX * settings.spring;
        particle.vy += returnY * settings.spring;

        if (pointer.active) {
          const dx = particle.x - pointer.x;
          const dy = particle.y - pointer.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < settings.interactionRadius && distance > 0) {
            const influence = 1 - distance / settings.interactionRadius;
            const strength = influence * influence * settings.force;

            particle.vx += (dx / distance) * strength;
            particle.vy += (dy / distance) * strength;
          }
        }

        particle.vx *= settings.friction;
        particle.vy *= settings.friction;

        particle.x += particle.vx;
        particle.y += particle.vy;
      }
    }

    function drawParticles() {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);

      for (const particle of particles) {
        const normalizedY = height > 0 ? particle.originY / height : 0;

        let fade = 1;
        if (normalizedY < 0.04) {
          fade = normalizedY / 0.04;
        }
        if (normalizedY > 0.94) {
          fade = (1 - normalizedY) / 0.06;
        }
        fade = Math.max(0, Math.min(1, fade));

        const dx = particle.x - particle.originX;
        const dy = particle.y - particle.originY;
        const displacement = Math.sqrt(dx * dx + dy * dy);
        const activated = Math.min(displacement / 35, 1);

        const red = Math.round(150 - activated * 120);
        const green = Math.round(170 + activated * 22);
        const blue = Math.round(158 - activated * 60);

        ctx.beginPath();
        ctx.arc(
          particle.x,
          particle.y,
          particle.size + activated * 0.45,
          0,
          Math.PI * 2
        );
        ctx.fillStyle = `rgba(${red}, ${green}, ${blue}, ${particle.alpha * fade})`;
        ctx.fill();
      }
    }

    function animate() {
      if (!reducedMotion) {
        updateParticles();
      }
      drawParticles();
      animationFrameId = window.requestAnimationFrame(animate);
    }

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);
    window.addEventListener("pointermove", updatePointer);
    window.addEventListener("pointerleave", clearPointer);
    document.addEventListener("mouseleave", clearPointer);

    animate();

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("pointermove", updatePointer);
      window.removeEventListener("pointerleave", clearPointer);
      document.removeEventListener("mouseleave", clearPointer);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      id="liquidCanvas"
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none"
    />
  );
}
