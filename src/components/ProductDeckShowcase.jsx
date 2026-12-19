import React, { useCallback, useEffect, useRef, useState } from "react";

/**
 * Compact stacked product-line deck:
 * Auto-advances every 6 seconds and supports horizontal scroll, touch swipe,
 * mouse drag, arrow controls, and pill selection on both desktop and mobile.
 */
export default function ProductDeckShowcase({ items, onEnquire }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const wheelLockRef = useRef(0);
  const dragStartXRef = useRef(null);
  const touchStartRef = useRef(null);
  const pillsRowRef = useRef(null);
  const pillRefs = useRef([]);
  const stageRef = useRef(null);

  const count = items.length;
  const activeItem = items[activeIndex];

  // Auto-scroll every 6 seconds; resets whenever activeIndex changes manually
  useEffect(() => {
    if (count <= 1) return undefined;
    const timer = setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % count);
    }, 6000);
    return () => clearTimeout(timer);
  }, [activeIndex, count]);

  // Keep the active brand pill centered horizontally inside the pill bar without scrolling the page
  useEffect(() => {
    const row = pillsRowRef.current;
    const pill = pillRefs.current[activeIndex];
    if (!row || !pill) return;
    const targetLeft = pill.offsetLeft - row.clientWidth / 2 + pill.clientWidth / 2;
    row.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" });
  }, [activeIndex]);

  const stepBy = useCallback(
    (delta) => {
      setActiveIndex((prev) => (prev + delta + count) % count);
    },
    [count]
  );

  // Use a non-passive native wheel listener so horizontal swipe/scroll can preventDefault cleanly
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return undefined;

    const onWheel = (e) => {
      const horiz = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.shiftKey ? e.deltaY : 0;
      if (Math.abs(horiz) < 14) return;
      e.preventDefault();
      const now = Date.now();
      if (now - wheelLockRef.current < 260) return;
      wheelLockRef.current = now;
      stepBy(horiz > 0 ? 1 : -1);
    };

    stage.addEventListener("wheel", onWheel, { passive: false });
    return () => stage.removeEventListener("wheel", onWheel);
  }, [stepBy]);

  const handleTouchStart = (e) => {
    if (e.touches.length !== 1) return;
    const t = e.touches[0];
    touchStartRef.current = { x: t.clientX, y: t.clientY };
  };

  const handleTouchEnd = (e) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    if (!start || e.changedTouches.length === 0) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - start.x;
    const dy = t.clientY - start.y;
    if (Math.abs(dx) > 28 && Math.abs(dx) > Math.abs(dy) * 0.85) {
      stepBy(dx < 0 ? 1 : -1);
    }
  };

  const handlePointerDown = (e) => {
    if (e.pointerType === "touch") return;
    dragStartXRef.current = e.clientX;
  };

  const handlePointerUp = (e) => {
    if (e.pointerType === "touch" || dragStartXRef.current === null) return;
    const dx = e.clientX - dragStartXRef.current;
    dragStartXRef.current = null;
    if (Math.abs(dx) > 36) {
      stepBy(dx < 0 ? 1 : -1);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      stepBy(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      stepBy(-1);
    }
  };

  const getDeckStyle = (index) => {
    let rel = (index - activeIndex + count) % count;
    if (rel > count / 2) rel -= count;

    const abs = Math.abs(rel);
    if (abs > 3) {
      return {
        transform: `translate3d(${rel > 0 ? 38 : -38}%, 18px, 0) scale(0.72)`,
        opacity: 0,
        zIndex: 5,
        pointerEvents: "none",
      };
    }

    if (rel === 0) {
      return {
        transform: "translate3d(0%, 0px, 0) scale(1)",
        opacity: 1,
        zIndex: 30,
        pointerEvents: "auto",
      };
    }

    const dir = rel > 0 ? 1 : -1;
    const shiftX = dir * (abs === 1 ? 15 : abs === 2 ? 27 : 36);
    const shiftY = abs * 6;
    const scale = abs === 1 ? 0.9 : abs === 2 ? 0.81 : 0.73;
    const opacity = abs === 1 ? (dir > 0 ? 0.86 : 0.78) : abs === 2 ? 0.56 : 0.3;
    const zIndex = 28 - abs * 4 + (dir > 0 ? 1 : 0);

    return {
      transform: `translate3d(${shiftX}%, ${shiftY}px, 0) scale(${scale})`,
      opacity,
      zIndex,
      pointerEvents: abs <= 2 ? "auto" : "none",
    };
  };

  return (
    <div className="deck-showcase" aria-label="Filipino Food Product Lines">
      <div className="deck-header-row">
        <div className="deck-heading-group">
          <span className="deck-kicker">OUR FLAGSHIP BRAND LINES • {count} LINES</span>
          <h3 className="deck-heading">Scroll Sideways Through Our Filipino Product Lines</h3>
        </div>

        <div className="deck-controls">
          <span className="deck-counter">
            {String(activeIndex + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
          </span>
          <button
            type="button"
            className="deck-arrow-btn"
            onClick={() => stepBy(-1)}
            aria-label="Previous product line"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
          <button
            type="button"
            className="deck-arrow-btn"
            onClick={() => stepBy(1)}
            aria-label="Next product line"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </div>
      </div>

      {/* Stacked Card Stage */}
      <div
        ref={stageRef}
        className="deck-stage"
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label="Product lines stacked showcase"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={() => {
          touchStartRef.current = null;
        }}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={() => {
          dragStartXRef.current = null;
        }}
        onKeyDown={handleKeyDown}
      >
        {items.map((item, idx) => {
          const isFront = idx === activeIndex;
          const style = getDeckStyle(idx);
          return (
            <div
              key={item.id}
              className={`deck-card ${isFront ? "is-front" : "is-back"}`}
              style={style}
              onClick={() => {
                if (!isFront) setActiveIndex(idx);
              }}
              aria-hidden={!isFront}
            >
              <img
                src={item.image}
                alt={`${item.brand} — ${item.category}`}
                className="deck-card-img"
                draggable={false}
              />
              {!isFront && <div className="deck-card-dim" />}
              <div className="deck-card-badge">{item.brand}</div>
            </div>
          );
        })}
      </div>

      {/* Compact Active Brand Detail Strip + Enquire */}
      {activeItem && (
        <div className="deck-active-bar">
          <div className="deck-active-copy">
            <div className="deck-active-title-row">
              <strong>{activeItem.brand}</strong>
              <span className="deck-active-cat">{activeItem.category}</span>
            </div>
            <p className="deck-active-items">{activeItem.items}</p>
          </div>
          <button
            type="button"
            className="btn-primary small deck-enquire-btn"
            onClick={() =>
              onEnquire?.({ product: `${activeItem.brand} (${activeItem.category})` })
            }
          >
            Enquire {activeItem.brand} →
          </button>
        </div>
      )}

      {/* Horizontal Scrollable Brand Pills */}
      <div
        ref={pillsRowRef}
        className="deck-pills-row"
        role="tablist"
        aria-label="Select brand line"
      >
        {items.map((item, idx) => (
          <button
            key={item.id}
            ref={(el) => {
              pillRefs.current[idx] = el;
            }}
            type="button"
            role="tab"
            aria-selected={idx === activeIndex}
            className={`deck-brand-pill ${idx === activeIndex ? "active" : ""}`}
            onClick={() => setActiveIndex(idx)}
          >
            {item.brand}
          </button>
        ))}
      </div>
    </div>
  );
}
