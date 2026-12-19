import React from "react";
import Box from "./Box.jsx";
import silentValleyLogoUrl from "../assets/silent-valley-logo.png";
import { CARGO, WHEEL } from "../constants.js";

const SIDES = 12; // tyre is a 12-sided prism so it looks round from every angle
const AXLES = [-148, -68, 158, 236, 344];
const WHEEL_Z = [78, -78];

const face = (w, h, transform) => ({
  width: w,
  height: h,
  left: -w / 2,
  top: -h / 2,
  transform,
});

/* ----------------------------------------------------------- wheel */
function Wheel({ x, z, spin, chrome }) {
  const { r, y, half } = WHEEL;
  const apothem = r * Math.cos(Math.PI / SIDES);
  const chord = 2 * r * Math.sin(Math.PI / SIDES) + 1.5;

  return (
    <div className="node3d" style={{ transform: `translate3d(${x}px, ${y}px, ${z}px)` }}>
      <div className="node3d" style={{ transform: `rotateZ(${spin}deg)` }}>
        {Array.from({ length: SIDES }, (_, k) => (
          <div
            key={k}
            className={`face tread ${k % 2 ? "alt" : ""}`}
            style={face(
              chord,
              half * 2,
              `rotateZ(${k * (360 / SIDES)}deg) rotateX(90deg) translateZ(${apothem}px)`
            )}
          />
        ))}
        {[1, -1].map((side) => (
          <div
            key={side}
            className={`face wheel-side ${chrome ? "chrome-rim" : ""}`}
            style={face(
              r * 2,
              r * 2,
              side === 1 ? `translateZ(${half}px)` : `rotateY(180deg) translateZ(${half}px)`
            )}
          >
            <i className="hub" />
          </div>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------ cargo bits */
const CargoLogo = () => (
  <div className="cargo-logo">
    <img
      src={silentValleyLogoUrl}
      alt="Silent Valley International"
      className="cargo-logo-img"
      draggable={false}
    />
    <div className="logo-stripe" />
  </div>
);

function Door({ side, angle }) {
  const { L, H, W } = CARGO;
  const w = W / 2 - 1;
  const h = H - 16;
  const rot = side === 1 ? angle : -angle;
  const common = {
    width: w,
    height: h,
    left: side === 1 ? -w : 0,
    top: -h / 2,
    transformOrigin: side === 1 ? "100% 50%" : "0% 50%",
  };
  const seam = side === 1 ? { left: 8 } : { right: 8 };
  const lamp = side === 1 ? { right: 8 } : { left: 8 };

  return (
    <div
      className="node3d"
      style={{ transform: `translate3d(${-L / 2}px, 0px, ${side * (W / 2)}px) rotateY(${rot}deg)` }}
    >
      <div className="face door-outer" style={{ ...common, transform: "rotateY(-90deg)" }}>
        <i className="lock-bar" style={seam} />
        <i className="door-lamp" style={lamp} />
      </div>
      <div
        className="face door-inner"
        style={{ ...common, transform: "rotateY(-90deg) rotateX(180deg)" }}
      />
    </div>
  );
}

const TAPE_SIDE = "linear-gradient(180deg,#c79a5c 0 44%,#e9d7ac 44% 56%,#c79a5c 56%)";
const TAPE_TOP = "linear-gradient(90deg,#c79a5c 0 44%,#e9d7ac 44% 56%,#c79a5c 56%)";

function Cargo({ doorAngle }) {
  const { L, H, W } = CARGO;
  const iL = L - 10;
  const iH = H - 10;
  const iW = W - 10;

  const cartons = [];
  [64, 2, -60].forEach((cy, row) =>
    [-57, 0, 57].forEach((cz, col) =>
      cartons.push(
        <Box
          key={`${row}-${col}`}
          x={150}
          y={cy}
          z={cz}
          w={70}
          h={62}
          d={52}
          color="#c79a5c"
          colors={{ left: TAPE_SIDE, top: TAPE_TOP }}
          hide={["bottom", "right"]}
        />
      )
    )
  );

  return (
    <div className="node3d">
      {/* ---- outside shell ---- */}
      <div className="face cargo-side" style={face(L, H, `translateZ(${W / 2}px)`)}>
        <CargoLogo />
      </div>
      <div className="face cargo-side" style={face(L, H, `rotateY(180deg) translateZ(${W / 2}px)`)}>
        <CargoLogo />
      </div>
      <div className="face cargo-roof" style={face(L, W, `rotateX(90deg) translateZ(${H / 2}px)`)} />
      <div className="face cargo-front" style={face(W, H, `rotateY(90deg) translateZ(${L / 2}px)`)} />
      <div className="face cargo-under" style={face(L, W, `rotateX(-90deg) translateZ(${H / 2}px)`)} />

      {/* ---- inside (only visible once the doors are open) ---- */}
      <div className="face interior-floor" style={face(iL, iW, `rotateX(90deg) translateZ(${-(H / 2 - 5)}px)`)} />
      <div className="face interior-wall" style={face(iL, iW, `rotateX(-90deg) translateZ(${-(H / 2 - 5)}px)`)} />
      <div className="face interior-wall flip" style={face(iL, iH, `rotateY(180deg) translateZ(${-(W / 2 - 5)}px)`)} />
      <div className="face interior-wall" style={face(iL, iH, `translateZ(${-(W / 2 - 5)}px)`)} />
      <div className="face interior-front" style={face(iW, iH, `rotateY(-90deg) translateZ(${-(L / 2 - 5)}px)`)} />
      {cartons}

      {/* ---- rear frame ---- */}
      <Box x={-192} y={-H / 2 + 4} w={8} h={8} d={W} color="#1d2026" />
      <Box x={-192} y={H / 2 - 4} w={8} h={8} d={W} color="#1d2026" />
      <Box x={-192} y={0} z={W / 2 - 4} w={8} h={H} d={8} color="#1d2026" />
      <Box x={-192} y={0} z={-(W / 2 - 4)} w={8} h={H} d={8} color="#1d2026" />

      {/* ---- doors ---- */}
      <Door side={1} angle={doorAngle} />
      <Door side={-1} angle={doorAngle} />
    </div>
  );
}

/* --------------------------------------- conventional long-nose cab */
const CabWindshieldFace = () => (
  <div className="cab-windshield-face">
    <div className="windshield-glass">
      <i className="wiper wiper-l" />
      <i className="wiper wiper-r" />
    </div>
  </div>
);

const CabSide = ({ mirror }) => (
  <div className={`cab-side ${mirror ? "mirror" : ""}`}>
    <div className="cab-window" />
    <div className="sleeper-vent" />
    <div className="cab-seam" />
    <div className="cab-handle" />
    <div className="cab-step-cutout" />
  </div>
);

const HoodGrilleFace = () => (
  <div className="hood-grille-face">
    <div className="chrome-grille">
      <i className="grille-slash" />
      <i className="grille-emblem" />
    </div>
    <i className="headlight hl-l" />
    <i className="headlight hl-r" />
  </div>
);

const HoodSide = ({ mirror }) => (
  <div className={`hood-side ${mirror ? "mirror" : ""}`}>
    <div className="hood-intake" />
    <div className="hood-marker" />
    <div className="hood-headlight-sweep" />
  </div>
);

const BumperFront = () => (
  <div className="bumper-front">
    <div className="bumper-intake" />
    <i className="fog-lamp fog-l" />
    <i className="fog-lamp fog-r" />
  </div>
);

/* ----------------------------------------------------------- truck */
export default function Truck({ x, spin, bounce, pitch, doorAngle, glow, children }) {
  return (
    <div className="node3d" style={{ transform: `translate3d(${x}px, 0px, 0px)` }}>
      <div className="shadow" />
      <div className="light-spill" style={{ opacity: glow }} />

      {AXLES.flatMap((ax) =>
        WHEEL_Z.map((z) => <Wheel key={`${ax}_${z}`} x={ax} z={z} spin={spin} chrome={ax > 0} />)
      )}

      {/* body: bounces while driving and nose-dives a little when braking */}
      <div
        className="node3d"
        style={{
          transformOrigin: "80px 125px 0px",
          transform: `translate3d(0px, ${bounce}px, 0px) rotateZ(${pitch}deg)`,
        }}
      >
        <Cargo doorAngle={doorAngle} />

        {/* extended chassis + fifth-wheel deck */}
        <Box x={90} y={109} w={576} h={18} d={148} color="#1f232b" />
        <Box x={194} y={54} w={10} h={94} d={150} color="#181b22" />

        {/* main sleeper + driver cabin */}
        <Box
          x={252}
          y={24}
          w={104}
          h={168}
          d={172}
          color="#106b58"
          colors={{ top: "#157e68", left: "#0a4c3e", bottom: "#093a30" }}
          content={{ right: <CabWindshieldFace />, front: <CabSide />, back: <CabSide mirror /> }}
        />

        {/* tall aerodynamic sleeper roof fairing */}
        <Box
          x={224}
          y={-80}
          w={48}
          h={40}
          d={164}
          color="#106b58"
          colors={{ top: "#178b73", left: "#0a4c3e" }}
        />
        <div
          className="node3d"
          style={{ transform: "translate3d(274px, -78px, 0px) rotateZ(35deg)" }}
        >
          <Box
            w={68}
            h={18}
            d={162}
            color="#127661"
            colors={{ top: "#19947b", left: "#0b5243" }}
          />
        </div>
        {/* sun visor above windshield */}
        <Box x={306} y={-54} w={14} h={8} d={174} color="#0b5243" />

        {/* long forward engine hood */}
        <Box
          x={341}
          y={58}
          w={74}
          h={88}
          d={154}
          color="#11715d"
          colors={{ top: "#178b73", left: "#0a4c3e" }}
          content={{ right: <HoodGrilleFace />, front: <HoodSide />, back: <HoodSide mirror /> }}
        />
        <div
          className="node3d"
          style={{ transform: "translate3d(341px, 16px, 0px) rotateZ(6deg)" }}
        >
          <Box w={74} h={10} d={152} color="#178b73" />
        </div>

        {/* sculpted front wheel fenders */}
        <Box x={342} y={84} z={80} w={68} h={38} d={12} color="#0e6150" />
        <Box x={342} y={84} z={-80} w={68} h={38} d={12} color="#0e6150" />

        {/* front & rear bumpers */}
        <Box
          x={382}
          y={98}
          w={14}
          h={24}
          d={176}
          color="#106b58"
          colors={{ top: "#178b73" }}
          content={{ right: <BumperFront /> }}
        />
        <Box x={-198} y={114} w={14} h={16} d={176} color="#cfd3d9" />

        {/* door-mounted chrome mirrors */}
        <Box x={298} y={-12} z={98} w={9} h={38} d={8} color="#d6dce4" />
        <Box x={298} y={-12} z={-98} w={9} h={38} d={8} color="#d6dce4" />

        {/* hood-mounted fender mirrors */}
        <Box x={356} y={12} z={82} w={6} h={20} d={6} color="#1b1f26" />
        <Box x={356} y={12} z={-82} w={6} h={20} d={6} color="#1b1f26" />
        <Box x={360} y={0} z={88} w={8} h={10} d={14} color="#e2e6ed" />
        <Box x={360} y={0} z={-88} w={8} h={10} d={14} color="#e2e6ed" />

        {/* dark side step & fuel tank skirts */}
        <Box x={64} y={134} z={74} w={84} h={32} d={28} color="#242933" />
        <Box x={64} y={134} z={-74} w={84} h={32} d={28} color="#242933" />
      </div>

      {children}
    </div>
  );
}
