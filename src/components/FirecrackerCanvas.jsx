import React, { useCallback, useEffect, useImperativeHandle, useRef } from "react";

const CRACKER_COLORS = [
  "#ffb703",
  "#fde047",
  "#ff5a2f",
  "#fb7185",
  "#38bdf8",
  "#4ade80",
  "#ffffff",
];

const MAX_PARTICLES = 240;

const pickColor = () => CRACKER_COLORS[Math.floor(Math.random() * CRACKER_COLORS.length)];

/**
 * Lightweight Canvas overlay for a standard cursor-click cracker burst across the entire page.
 * Renders above all page sections and sleeps when idle (zero CPU usage between clicks).
 */
const FirecrackerCanvas = React.forwardRef(function FirecrackerCanvas(
  { listenClicks = false },
  ref
) {
  const canvasRef = useRef(null);
  const particlesRef = useRef([]);
  const ringsRef = useRef([]);
  const flashesRef = useRef([]);
  const rafRef = useRef(0);

  const syncSize = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = window.innerWidth;
    const h = window.innerHeight;
    const targetW = Math.round(w * dpr);
    const targetH = Math.round(h * dpr);
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }
    const ctx = canvas.getContext("2d");
    if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return ctx;
  }, []);

  const startLoop = useCallback(() => {
    if (rafRef.current) return;
    if (!syncSize()) return;

    let last = performance.now();

    const step = (now) => {
      const dt = Math.min(0.035, Math.max(0.008, (now - last) / 1000));
      last = now;

      const ctx = syncSize();
      if (!ctx) {
        rafRef.current = 0;
        return;
      }

      const cw = window.innerWidth;
      const ch = window.innerHeight;
      ctx.clearRect(0, 0, cw, ch);
      ctx.globalCompositeOperation = "lighter";

      // 1. Brief center pop flash
      const nextFlashes = [];
      for (let i = 0; i < flashesRef.current.length; i++) {
        const fl = flashesRef.current[i];
        fl.age += dt;
        const t = fl.age / fl.life;
        if (t >= 1) continue;

        const r = fl.maxRadius * (1 - t);
        ctx.beginPath();
        ctx.arc(fl.x, fl.y, Math.max(1, r), 0, Math.PI * 2);
        ctx.fillStyle = "#fde047";
        ctx.globalAlpha = (1 - t) * 0.75;
        ctx.fill();
        nextFlashes.push(fl);
      }
      flashesRef.current = nextFlashes;

      // 2. Expanding cracker ring
      const nextRings = [];
      for (let i = 0; i < ringsRef.current.length; i++) {
        const ring = ringsRef.current[i];
        ring.age += dt;
        const t = ring.age / ring.life;
        if (t >= 1) continue;

        const radius = ring.maxRadius * (1 - Math.pow(1 - t, 3));
        ctx.beginPath();
        ctx.arc(ring.x, ring.y, radius, 0, Math.PI * 2);
        ctx.strokeStyle = ring.color;
        ctx.globalAlpha = (1 - t) * 0.78;
        ctx.lineWidth = Math.max(1, 2.8 * (1 - t));
        ctx.stroke();

        nextRings.push(ring);
      }
      ringsRef.current = nextRings;

      // 3. Crisp radial cracker sparks with glowing heads
      const nextParticles = [];
      ctx.lineCap = "round";

      for (let i = 0; i < particlesRef.current.length; i++) {
        const pt = particlesRef.current[i];
        pt.age += dt;
        if (pt.age >= pt.life || pt.y > ch + 24) continue;

        pt.prevX = pt.x;
        pt.prevY = pt.y;

        const damp = Math.pow(pt.drag, dt * 60);
        pt.vx *= damp;
        pt.vy = pt.vy * damp + pt.gravity * dt;

        pt.x += pt.vx * dt;
        pt.y += pt.vy * dt;

        const progress = pt.age / pt.life;
        const alpha = Math.max(0, 1 - progress * progress);

        // Outer soft glow trail
        ctx.strokeStyle = pt.color;
        ctx.globalAlpha = alpha * 0.35;
        ctx.lineWidth = pt.size * 2.4;
        ctx.beginPath();
        ctx.moveTo(pt.prevX, pt.prevY);
        ctx.lineTo(pt.x, pt.y);
        ctx.stroke();

        // Bright core trail
        ctx.globalAlpha = alpha;
        ctx.lineWidth = pt.size;
        ctx.beginPath();
        ctx.moveTo(pt.prevX, pt.prevY);
        ctx.lineTo(pt.x, pt.y);
        ctx.stroke();

        // Spark tip dot
        ctx.fillStyle = "#ffffff";
        ctx.globalAlpha = alpha * 0.85;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.size * 0.55, 0, Math.PI * 2);
        ctx.fill();

        nextParticles.push(pt);
      }
      particlesRef.current = nextParticles;
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";

      if (
        particlesRef.current.length > 0 ||
        ringsRef.current.length > 0 ||
        flashesRef.current.length > 0
      ) {
        rafRef.current = requestAnimationFrame(step);
      } else {
        ctx.clearRect(0, 0, cw, ch);
        rafRef.current = 0;
      }
    };

    rafRef.current = requestAnimationFrame(step);
  }, [syncSize]);

  const spawnBurst = useCallback(
    (x, y) => {
      const isCompact = window.innerWidth < 640;

      flashesRef.current.push({
        x,
        y,
        maxRadius: isCompact ? 11 : 14,
        age: 0,
        life: 0.18,
      });

      ringsRef.current.push({
        x,
        y,
        maxRadius: isCompact ? 42 : 56,
        age: 0,
        life: 0.44,
        color: "#fde047",
      });

      const sparkCount = isCompact ? 18 : 22;
      for (let i = 0; i < sparkCount; i++) {
        const angle = (Math.PI * 2 * i) / sparkCount + (Math.random() - 0.5) * 0.3;
        const speed = isCompact
          ? 100 + Math.random() * 140
          : 135 + Math.random() * 185;
        particlesRef.current.push({
          x,
          y,
          prevX: x,
          prevY: y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 35,
          gravity: 340,
          drag: 0.94,
          size: 2.0 + Math.random() * 1.6,
          color: pickColor(),
          age: 0,
          life: 0.62 + Math.random() * 0.32,
        });
      }

      if (particlesRef.current.length > MAX_PARTICLES) {
        particlesRef.current = particlesRef.current.slice(-MAX_PARTICLES);
      }

      startLoop();
    },
    [startLoop]
  );

  useImperativeHandle(
    ref,
    () => ({
      triggerClickBurst(x, y) {
        spawnBurst(x, y);
      },
      triggerBlast(origins = []) {
        const safeOrigins =
          origins.length > 0
            ? origins
            : [{ x: window.innerWidth * 0.5, y: window.innerHeight * 0.5 }];
        safeOrigins.forEach((origin) => spawnBurst(origin.x, origin.y));
      },
    }),
    [spawnBurst]
  );

  useEffect(() => {
    window.addEventListener("resize", syncSize);
    return () => {
      window.removeEventListener("resize", syncSize);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [syncSize]);

  useEffect(() => {
    if (!listenClicks) return undefined;

    let lastTapAt = 0;

    const triggerAt = (x, y) => {
      if (typeof x !== "number" || typeof y !== "number") return;
      spawnBurst(x, y);
    };

    const handlePointerDown = (e) => {
      if (typeof e.button === "number" && e.button > 0) return;
      if (e.pointerType === "touch") {
        lastTapAt = performance.now();
      }
      triggerAt(e.clientX, e.clientY);
    };

    const handleTouchStart = (e) => {
      // Avoid double-burst when both pointerdown(touch) and touchstart fire for one tap
      if (performance.now() - lastTapAt < 80) return;
      const touch = e.changedTouches?.[0];
      if (!touch) return;
      lastTapAt = performance.now();
      triggerAt(touch.clientX, touch.clientY);
    };

    window.addEventListener("pointerdown", handlePointerDown, {
      capture: true,
      passive: true,
    });
    window.addEventListener("touchstart", handleTouchStart, {
      capture: true,
      passive: true,
    });

    return () => {
      window.removeEventListener("pointerdown", handlePointerDown, { capture: true });
      window.removeEventListener("touchstart", handleTouchStart, { capture: true });
    };
  }, [listenClicks, spawnBurst]);

  return <canvas ref={canvasRef} className="firecracker-canvas" aria-hidden="true" />;
});

export default FirecrackerCanvas;
