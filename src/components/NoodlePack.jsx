import React from "react";
import Box from "./Box.jsx";

const FLAVORS = {
  candy: {
    name: "CANDY VALLEY",
    tag: "CONFECTIONERY",
    bg: "linear-gradient(155deg, #ef4444 0%, #dc2626 58%, #991b1b 100%)",
    side: "#b91c1c",
    accent: "#fde047",
  },
};

function PackArt({ flavor = "candy", highlight = false }) {
  const f = FLAVORS[flavor] || FLAVORS.candy;

  return (
    <div className={`noodle-pack-face ${highlight ? "hero-pack" : ""}`} style={{ background: f.bg }}>
      <div className="pack-crimp pack-crimp-top" />
      <div className="pack-sheen" />

      <div className="pack-header">
        <span className="pack-brand">{f.name}</span>
        <span className="pack-tag" style={{ color: f.accent }}>
          {f.tag}
        </span>
      </div>

      <div className="pack-footer">
        <span className="pack-flavor">SILENT VALLEY</span>
        <span className="pack-weight">IMPORTED LINE</span>
      </div>

      <div className="pack-crimp pack-crimp-bottom" />
    </div>
  );
}

/**
 * A 3D product showcase item rendered in truck-local space.
 * When `image` is passed, renders the transparent PNG cutout facing out of the rear doors.
 */
export default function NoodlePack({
  x = 0,
  y = 0,
  z = 0,
  rotX = 0,
  rotY = 0,
  rotZ = 0,
  scale = 1,
  opacity = 1,
  hidden = false,
  flavor = "candy",
  highlight = false,
  variant = "cutout",
  image = null,
  imgRef = null,
  alt = "Candy Valley Confectionery Range",
}) {
  const f = FLAVORS[flavor] || FLAVORS.candy;

  return (
    <div
      className="node3d"
      style={{
        opacity: hidden ? 0 : opacity,
        visibility: hidden ? "hidden" : "visible",
        transform: `translate3d(${x}px, ${y}px, ${z}px) rotateY(-90deg) rotateX(${rotX}deg) rotateY(${rotY}deg) rotateZ(${rotZ}deg) scale3d(${scale}, ${scale}, ${scale})`,
      }}
    >
      {image ? (
        <img
          ref={imgRef}
          src={image}
          alt={alt}
          className={`noodle-pack-cutout-3d ${variant === "card" ? "is-card" : ""} ${highlight ? "hero" : ""}`}
          draggable={false}
        />
      ) : (
        <Box
          w={78}
          h={98}
          d={28}
          color={f.side}
          colors={{
            front: "transparent",
            back: f.side,
            top: f.side,
            bottom: f.side,
          }}
          content={{
            front: <PackArt flavor={flavor} highlight={highlight} />,
            back: <PackArt flavor={flavor} />,
          }}
        />
      )}
    </div>
  );
}
