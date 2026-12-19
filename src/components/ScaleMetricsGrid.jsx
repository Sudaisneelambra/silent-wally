import React, { useEffect, useRef, useState } from "react";

function parseMetricValue(valueStr) {
  const match = String(valueStr).trim().match(/^([\d,]+)(.*)$/);
  if (!match) return null;
  const [, rawNum, suffix] = match;
  const target = Number(rawNum.replace(/,/g, ""));
  if (!Number.isFinite(target)) return null;
  return {
    target,
    useGrouping: rawNum.includes(","),
    suffix,
  };
}

function formatMetricProgress(valueStr, progress) {
  if (progress >= 1) return valueStr;
  const parsed = parseMetricValue(valueStr);
  if (!parsed) return valueStr;

  const current = Math.round(parsed.target * progress);
  const formatted = parsed.useGrouping ? current.toLocaleString("en-US") : String(current);
  return `${formatted}${parsed.suffix}`;
}

/**
 * Displays company scale metrics with an ease-out count-up animation
 * that triggers when the user reaches this section and stops on each exact value.
 */
export default function ScaleMetricsGrid({ metrics }) {
  const gridRef = useRef(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const el = gridRef.current;
    if (!el) return undefined;

    let rafId = 0;
    let isVisible = false;

    const cancelAnim = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const runCountUp = () => {
      cancelAnim();
      const duration = 1400;
      const startTime = performance.now();

      const tick = (now) => {
        const elapsed = now - startTime;
        const t = Math.min(1, elapsed / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        setProgress(eased);

        if (t < 1) {
          rafId = requestAnimationFrame(tick);
        } else {
          setProgress(1);
          rafId = 0;
        }
      };

      rafId = requestAnimationFrame(tick);
    };

    const checkInView = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || document.documentElement.clientHeight;
      const entered = rect.top <= vh * 0.88 && rect.bottom >= 60;
      const completelyOffscreen = rect.top > vh + 40 || rect.bottom < -40;

      if (entered && !isVisible) {
        isVisible = true;
        runCountUp();
      } else if (completelyOffscreen && isVisible) {
        isVisible = false;
        cancelAnim();
        setProgress(0);
      }
    };

    // Delay initial check until hero layout settles so offscreen metrics don't fire prematurely
    const initTimer = setTimeout(checkInView, 180);

    window.addEventListener("scroll", checkInView, { passive: true });
    window.addEventListener("resize", checkInView, { passive: true });

    return () => {
      clearTimeout(initTimer);
      cancelAnim();
      window.removeEventListener("scroll", checkInView);
      window.removeEventListener("resize", checkInView);
    };
  }, []);

  return (
    <div ref={gridRef} className="metrics-grid">
      {metrics.map((metric) => (
        <div key={metric.label} className="metric-card">
          <span className="metric-value">{formatMetricProgress(metric.value, progress)}</span>
          <span className="metric-label">{metric.label}</span>
          <span className="metric-detail">{metric.detail}</span>
        </div>
      ))}
    </div>
  );
}
