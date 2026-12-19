import React from "react";

/**
 * A solid 3D box made of six CSS planes, centred on (x, y, z).
 *  w = size along x, h = size along y, d = size along z.
 *
 *  color   – default background for every face
 *  colors  – per-face override: front(+z) back(-z) right(+x) left(-x) top bottom
 *  content – per-face React nodes drawn on that face
 *  hide    – faces that are never visible (saves DOM nodes)
 */
export default function Box({
  w,
  h,
  d,
  x = 0,
  y = 0,
  z = 0,
  color = "#888",
  colors = {},
  content = {},
  hide = [],
  className = "",
  style,
  children,
}) {
  const faces = {
    front: { width: w, height: h, left: -w / 2, top: -h / 2, transform: `translateZ(${d / 2}px)` },
    back: { width: w, height: h, left: -w / 2, top: -h / 2, transform: `rotateY(180deg) translateZ(${d / 2}px)` },
    right: { width: d, height: h, left: -d / 2, top: -h / 2, transform: `rotateY(90deg) translateZ(${w / 2}px)` },
    left: { width: d, height: h, left: -d / 2, top: -h / 2, transform: `rotateY(-90deg) translateZ(${w / 2}px)` },
    top: { width: w, height: d, left: -w / 2, top: -d / 2, transform: `rotateX(90deg) translateZ(${h / 2}px)` },
    bottom: { width: w, height: d, left: -w / 2, top: -d / 2, transform: `rotateX(-90deg) translateZ(${h / 2}px)` },
  };

  return (
    <div
      className={`node3d ${className}`}
      style={{ transform: `translate3d(${x}px, ${y}px, ${z}px)`, ...style }}
    >
      {Object.entries(faces).map(([name, f]) =>
        hide.includes(name) ? null : (
          <div
            key={name}
            className={`face face-${name}`}
            style={{ ...f, background: colors[name] || color }}
          >
            {content[name]}
          </div>
        )
      )}
      {children}
    </div>
  );
}
