import { useEffect, useState } from "react";

/**
 * Returns a smoothed 0 → 1 value describing how far the user has scrolled
 * through the tall "track" element. Sleeps when settled for zero idle CPU.
 */
export default function useScrollProgress(trackRef, smoothing = 0.09) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let raf = 0;
    let target = 0;
    let current = 0;

    const tick = () => {
      const diff = target - current;
      if (Math.abs(diff) > 0.00015) {
        current += diff * smoothing;
        setProgress(current);
        raf = requestAnimationFrame(tick);
      } else {
        if (current !== target) {
          current = target;
          setProgress(current);
        }
        raf = 0;
      }
    };

    const readTarget = () => {
      const el = trackRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      target = total > 0 ? Math.min(1, Math.max(0, -rect.top / total)) : 0;
      if (!raf && Math.abs(target - current) > 0.00015) {
        raf = requestAnimationFrame(tick);
      }
    };

    readTarget();
    current = target;
    setProgress(current);

    window.addEventListener("scroll", readTarget, { passive: true });
    window.addEventListener("resize", readTarget);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", readTarget);
      window.removeEventListener("resize", readTarget);
    };
  }, [trackRef, smoothing]);

  return progress;
}
