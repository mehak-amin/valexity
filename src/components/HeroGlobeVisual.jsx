import React, { useEffect, useRef, useState } from "react";

// World continent polygons [lat, lon] so 360-degree Earth rotation shows authentic global landmasses
const WORLD_POLYGONS = [
  // North & Central America
  [
    [70, -162], [71, -135], [69, -110], [67, -85], [62, -77], [58, -64],
    [52, -55], [46, -60], [43, -70], [40, -74], [35, -75], [30, -81],
    [25, -80], [27, -83], [30, -85], [29, -90], [29, -95], [25, -97],
    [21, -97], [21, -90], [21, -87], [17, -88], [15, -83], [10, -83],
    [8, -78], [9, -84], [14, -92], [16, -98], [20, -105], [24, -108],
    [31, -114], [24, -110], [28, -114], [32, -117], [38, -123], [48, -125],
    [55, -133], [60, -148], [55, -162], [62, -166], [70, -162],
  ],
  // Greenland
  [
    [77, -68], [81, -40], [76, -20], [67, -33], [60, -44], [66, -54], [74, -58], [77, -68],
  ],
  // Cuba / Caribbean
  [
    [23, -84], [23, -79], [21, -74], [20, -77], [22, -84], [23, -84],
  ],
  // South America
  [
    [11, -75], [10, -63], [6, -54], [0, -50], [-6, -35], [-15, -39],
    [-23, -42], [-34, -53], [-42, -64], [-53, -68], [-55, -72], [-46, -75],
    [-33, -72], [-18, -71], [-5, -81], [4, -77], [11, -75],
  ],
  // Europe
  [
    [36, -9], [43, -9], [44, -2], [49, -5], [51, 2], [54, 8], [58, 6],
    [64, 10], [70, 20], [70, 30], [67, 42], [60, 48], [50, 44], [46, 36],
    [45, 29], [41, 29], [38, 23], [40, 18], [44, 13], [43, 6], [40, 0],
    [36, -5], [36, -9],
  ],
  // UK & Ireland
  [
    [58, -6], [58, -2], [52, 2], [50, -5], [54, -8], [58, -6],
  ],
  // Africa
  [
    [36, -6], [37, 10], [32, 15], [31, 32], [22, 37], [12, 44], [11, 51],
    [2, 45], [-6, 39], [-16, 40], [-26, 33], [-34, 26], [-34, 18], [-22, 14],
    [-12, 13], [-1, 9], [4, 9], [5, -4], [8, -13], [15, -17], [24, -16],
    [32, -9], [36, -6],
  ],
  // Madagascar
  [
    [-12, 49], [-16, 50], [-25, 47], [-24, 44], [-15, 46], [-12, 49],
  ],
  // Asia + Middle East + India + SE Asia
  [
    [41, 29], [42, 42], [47, 48], [55, 55], [66, 60], [72, 85], [74, 115],
    [70, 145], [66, 172], [58, 162], [52, 140], [42, 132], [35, 129],
    [38, 124], [34, 120], [28, 121], [22, 114], [20, 107], [12, 109],
    [9, 104], [13, 101], [2, 103], [6, 98], [16, 96], [22, 91], [16, 81],
    [8, 77], [20, 72], [25, 66], [26, 57], [23, 59], [13, 45], [20, 40],
    [30, 33], [36, 36], [37, 27], [41, 29],
  ],
  // Japan & Maritime SE Asia
  [
    [44, 145], [40, 142], [34, 136], [31, 130], [36, 137], [42, 140], [44, 145],
  ],
  [
    [6, 116], [2, 118], [-3, 115], [-3, 109], [2, 110], [6, 116],
  ],
  // Australia
  [
    [-12, 130], [-12, 136], [-15, 145], [-26, 153], [-37, 150], [-38, 141],
    [-34, 135], [-32, 124], [-34, 115], [-22, 114], [-15, 124], [-12, 130],
  ],
];

function pointInPolygon(lat, lon, poly) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i][0];
    const yi = poly[i][1];
    const xj = poly[j][0];
    const yj = poly[j][1];
    const intersect =
      yi > lon !== yj > lon &&
      lat < ((xj - xi) * (lon - yi)) / (yj - yi + 1e-9) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

// Precompute dotted landmass points once globally
const LAND_POINTS = (() => {
  const pts = [];
  for (let lat = -58; lat <= 80; lat += 2.6) {
    const cosLat = Math.cos((lat * Math.PI) / 180);
    const lonStep = Math.max(2.4, 2.6 / Math.max(0.28, cosLat));
    for (let lon = -178; lon <= 178; lon += lonStep) {
      if (WORLD_POLYGONS.some((poly) => pointInPolygon(lat, lon, poly))) {
        const latRad = (lat * Math.PI) / 180;
        const lonRad = (lon * Math.PI) / 180;
        const isNorthAmerica = lat >= 8 && lon <= -50;
        pts.push({
          latRad,
          lonRad,
          sinLat: Math.sin(latRad),
          cosLat: Math.cos(latRad),
          isNorthAmerica,
        });
      }
    }
  }
  return pts;
})();

// 6 US Regional Offices rendered as interactive beacons on the rotating Earth
const NETWORK_NODES = [
  { id: "illinois", label: "Illinois HQ", lat: 41.8, lon: -87.9, isHQ: true },
  { id: "california", label: "California", lat: 36.7, lon: -120.2, isHQ: false },
  { id: "florida", label: "Florida", lat: 27.6, lon: -81.5, isHQ: false },
  { id: "indiana", label: "Indiana", lat: 39.8, lon: -86.1, isHQ: false },
  { id: "minnesota", label: "Minnesota", lat: 45.2, lon: -93.4, isHQ: false },
  { id: "texas", label: "Texas", lat: 31.8, lon: -97.1, isHQ: false },
].map((n) => ({
  ...n,
  latRad: (n.lat * Math.PI) / 180,
  lonRad: (n.lon * Math.PI) / 180,
  sinLat: Math.sin((n.lat * Math.PI) / 180),
  cosLat: Math.cos((n.lat * Math.PI) / 180),
}));

const CENTER_LAT_RAD = (28 * Math.PI) / 180;
const SIN_C = Math.sin(CENTER_LAT_RAD);
const COS_C = Math.cos(CENTER_LAT_RAD);

function projectOrthographic(sinLat, cosLat, lonRad, centerLonRad, cx, cy, r) {
  const dLon = lonRad - centerLonRad;
  const cosDLon = Math.cos(dLon);
  const z = SIN_C * sinLat + COS_C * cosLat * cosDLon;
  if (z < 0) return null;
  const x = cx + r * cosLat * Math.sin(dLon);
  const y = cy - r * (COS_C * sinLat - SIN_C * cosLat * cosDLon);
  return { x, y, z };
}

export default function HeroGlobeVisual({
  selectedOfficeId = "illinois",
  onSelectOffice,
}) {
  const canvasRef = useRef(null);
  const selectedIdRef = useRef(selectedOfficeId);
  const onSelectRef = useRef(onSelectOffice);
  const dragRef = useRef({ dragging: false, lastX: 0, moved: false });
  const hoveredRef = useRef(false);
  const angleRef = useRef((-96 * Math.PI) / 180); // Start focused smoothly on North America
  const projectedPinHitboxesRef = useRef([]);
  const [cursorMode, setCursorMode] = useState("grab");

  useEffect(() => {
    selectedIdRef.current = selectedOfficeId;
  }, [selectedOfficeId]);

  useEffect(() => {
    onSelectRef.current = onSelectOffice;
  }, [onSelectOffice]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = null;
    let isVisible = true;
    let lastTime = performance.now();

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible && !animId) {
          lastTime = performance.now();
          animId = requestAnimationFrame(render);
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    const SIZE = 560;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = SIZE * dpr;
    canvas.height = SIZE * dpr;

    const cx = SIZE / 2;
    const cy = SIZE / 2;
    const radius = 238;

    const render = (now) => {
      if (!isVisible) {
        animId = null;
        return;
      }

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      // Smooth continuous Earth spin (slower while hovering, stops auto-spin while dragging)
      if (!dragRef.current.dragging) {
        const speed = hoveredRef.current ? 0.12 : 0.28;
        angleRef.current += speed * dt;
      }

      const centerLon = angleRef.current;
      const pulse = (Math.sin(now * 0.004) + 1) * 0.5;

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, SIZE, SIZE);

      // 1. Subtle outer atmospheric glow ring
      ctx.beginPath();
      ctx.arc(cx, cy, radius + 7, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(217, 120, 252, 0.35)";
      ctx.lineWidth = 2;
      ctx.stroke();

      // 2. 3D Sphere base shading
      const sphereGrad = ctx.createRadialGradient(
        cx + radius * 0.24,
        cy - radius * 0.14,
        radius * 0.08,
        cx,
        cy,
        radius
      );
      sphereGrad.addColorStop(0, "rgba(157, 62, 224, 0.94)");
      sphereGrad.addColorStop(0.5, "rgba(88, 28, 135, 0.96)");
      sphereGrad.addColorStop(0.84, "rgba(42, 9, 66, 0.98)");
      sphereGrad.addColorStop(1, "rgba(23, 4, 37, 0.97)");

      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.fillStyle = sphereGrad;
      ctx.fill();

      // Clip interior features strictly to sphere circle
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.clip();

      // 3. Rotating Latitude & Longitude Wireframe Graticule
      ctx.strokeStyle = "rgba(233, 213, 255, 0.15)";
      ctx.lineWidth = 1;

      for (let latDeg = -60; latDeg <= 75; latDeg += 22.5) {
        const latR = (latDeg * Math.PI) / 180;
        const sLat = Math.sin(latR);
        const cLat = Math.cos(latR);
        ctx.beginPath();
        let started = false;
        for (let lonDeg = -180; lonDeg <= 180; lonDeg += 6) {
          const p = projectOrthographic(
            sLat,
            cLat,
            (lonDeg * Math.PI) / 180,
            centerLon,
            cx,
            cy,
            radius
          );
          if (p) {
            if (!started) {
              ctx.moveTo(p.x, p.y);
              started = true;
            } else {
              ctx.lineTo(p.x, p.y);
            }
          } else {
            started = false;
          }
        }
        ctx.stroke();
      }

      for (let lonDeg = -180; lonDeg < 180; lonDeg += 24) {
        const lonR = (lonDeg * Math.PI) / 180;
        ctx.beginPath();
        let started = false;
        for (let latDeg = -85; latDeg <= 85; latDeg += 5) {
          const latR = (latDeg * Math.PI) / 180;
          const p = projectOrthographic(
            Math.sin(latR),
            Math.cos(latR),
            lonR,
            centerLon,
            cx,
            cy,
            radius
          );
          if (p) {
            if (!started) {
              ctx.moveTo(p.x, p.y);
              started = true;
            } else {
              ctx.lineTo(p.x, p.y);
            }
          } else {
            started = false;
          }
        }
        ctx.stroke();
      }

      // 4. Dotted World Landmass Points
      for (let i = 0; i < LAND_POINTS.length; i++) {
        const pt = LAND_POINTS[i];
        const p = projectOrthographic(
          pt.sinLat,
          pt.cosLat,
          pt.lonRad,
          centerLon,
          cx,
          cy,
          radius
        );
        if (!p || p.z < 0.02) continue;

        const rDot = 1.15 + p.z * 1.15;
        const alpha = pt.isNorthAmerica ? 0.38 + p.z * 0.58 : 0.25 + p.z * 0.45;
        ctx.beginPath();
        ctx.arc(p.x, p.y, rDot, 0, Math.PI * 2);
        ctx.fillStyle = pt.isNorthAmerica
          ? `rgba(243, 232, 255, ${alpha.toFixed(2)})`
          : `rgba(216, 180, 254, ${alpha.toFixed(2)})`;
        ctx.fill();
      }

      // 5. Geodesic 3D Arcs from Illinois HQ to Regional Nodes (when visible)
      const hq = NETWORK_NODES[0];
      const hqProj = projectOrthographic(
        hq.sinLat,
        hq.cosLat,
        hq.lonRad,
        centerLon,
        cx,
        cy,
        radius
      );

      const hitboxes = [];
      const projectedList = NETWORK_NODES.map((n) => ({
        node: n,
        pos: projectOrthographic(
          n.sinLat,
          n.cosLat,
          n.lonRad,
          centerLon,
          cx,
          cy,
          radius
        ),
      }));

      if (hqProj && hqProj.z > 0.05) {
        projectedList.forEach(({ node, pos }) => {
          if (node.isHQ || !pos || pos.z < 0.05) return;
          const isSel = selectedIdRef.current === node.id;

          ctx.beginPath();
          const steps = 20;
          let drawn = false;
          for (let s = 0; s <= steps; s++) {
            const t = s / steps;
            const lat = hq.latRad + (node.latRad - hq.latRad) * t;
            const lon = hq.lonRad + (node.lonRad - hq.lonRad) * t;
            // Lift mid-arc slightly off surface for 3D satellite arc effect
            const arcLift = Math.sin(Math.PI * t) * 14;
            const p = projectOrthographic(
              Math.sin(lat),
              Math.cos(lat),
              lon,
              centerLon,
              cx,
              cy,
              radius + arcLift
            );
            if (p) {
              if (!drawn) {
                ctx.moveTo(p.x, p.y);
                drawn = true;
              } else {
                ctx.lineTo(p.x, p.y);
              }
            }
          }
          ctx.strokeStyle = isSel
            ? "rgba(255, 255, 255, 0.95)"
            : "rgba(245, 208, 254, 0.72)";
          ctx.lineWidth = isSel ? 2.4 : 1.5;
          ctx.stroke();
        });
      }

      // 6. Glowing Regional & HQ Node Beacons
      projectedList.forEach(({ node, pos }) => {
        if (!pos || pos.z < 0.08) return;
        const isSel = selectedIdRef.current === node.id;
        hitboxes.push({ id: node.id, x: pos.x, y: pos.y });

        const haloR = (node.isHQ || isSel ? 22 : 12) + pulse * 6;
        const glowGrad = ctx.createRadialGradient(
          pos.x,
          pos.y,
          1,
          pos.x,
          pos.y,
          haloR
        );
        glowGrad.addColorStop(0, "rgba(255, 255, 255, 0.95)");
        glowGrad.addColorStop(0.4, "rgba(240, 171, 252, 0.75)");
        glowGrad.addColorStop(1, "rgba(175, 82, 222, 0)");

        ctx.beginPath();
        ctx.arc(pos.x, pos.y, haloR, 0, Math.PI * 2);
        ctx.fillStyle = glowGrad;
        ctx.fill();

        if (node.isHQ || isSel) {
          ctx.beginPath();
          ctx.arc(pos.x, pos.y, 11 + pulse * 5, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(245, 208, 254, ${(0.8 - pulse * 0.45).toFixed(2)})`;
          ctx.lineWidth = 1.4;
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(pos.x, pos.y, node.isHQ || isSel ? 5.2 : 3.4, 0, Math.PI * 2);
        ctx.fillStyle = "#ffffff";
        ctx.fill();
      });

      projectedPinHitboxesRef.current = hitboxes;

      // 7. Specular Atmospheric Glass Highlight (Upper-Left Rim)
      const rimGrad = ctx.createRadialGradient(
        cx - radius * 0.48,
        cy - radius * 0.42,
        radius * 0.05,
        cx - radius * 0.15,
        cy - radius * 0.15,
        radius * 1.15
      );
      rimGrad.addColorStop(0, "rgba(245, 208, 254, 0.48)");
      rimGrad.addColorStop(0.35, "rgba(217, 120, 252, 0.14)");
      rimGrad.addColorStop(0.75, "rgba(175, 82, 222, 0.01)");
      rimGrad.addColorStop(1, "rgba(255, 255, 255, 0)");

      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.fillStyle = rimGrad;
      ctx.fill();

      ctx.restore(); // End sphere clip

      // Crisp Glass Rim Edge
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(233, 213, 255, 0.55)";
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.restore();
      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      observer.disconnect();
      if (animId) cancelAnimationFrame(animId);
    };
  }, []);

  const getCanvasCoords = (e) => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    const scaleX = 560 / rect.width;
    const scaleY = 560 / rect.height;
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
    };
  };

  const handlePointerDown = (e) => {
    dragRef.current = { dragging: true, lastX: e.clientX, moved: false };
    setCursorMode("grabbing");
  };

  const handlePointerMove = (e) => {
    if (dragRef.current.dragging) {
      const dx = e.clientX - dragRef.current.lastX;
      if (Math.abs(dx) > 2) dragRef.current.moved = true;
      angleRef.current -= dx * 0.0065;
      dragRef.current.lastX = e.clientX;
      return;
    }

    const pt = getCanvasCoords(e);
    if (!pt) return;
    const overPin = projectedPinHitboxesRef.current.some(
      (hb) => Math.hypot(hb.x - pt.x, hb.y - pt.y) < 22
    );
    setCursorMode(overPin ? "pointer" : "grab");
  };

  const handlePointerUp = (e) => {
    const wasMoved = dragRef.current.moved;
    dragRef.current.dragging = false;
    setCursorMode("grab");

    if (!wasMoved && onSelectRef.current) {
      const pt = getCanvasCoords(e);
      if (!pt) return;
      const hit = projectedPinHitboxesRef.current.find(
        (hb) => Math.hypot(hb.x - pt.x, hb.y - pt.y) < 24
      );
      if (hit) {
        onSelectRef.current(hit.id);
      }
    }
  };

  return (
    <div className="relative w-full h-full flex items-center justify-center select-none">
      {/* Ambient Atmospheric Purple Halo Behind Sphere */}
      <div className="absolute w-[380px] sm:w-[460px] h-[380px] sm:h-[460px] rounded-full bg-gradient-to-br from-[#d978fc]/35 via-[#af52de]/25 to-[#7e22ce]/35 blur-3xl pointer-events-none" />

      <canvas
        ref={canvasRef}
        style={{ cursor: cursorMode }}
        onMouseEnter={() => {
          hoveredRef.current = true;
        }}
        onMouseLeave={() => {
          hoveredRef.current = false;
          dragRef.current.dragging = false;
          setCursorMode("grab");
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        className="w-full max-w-[540px] aspect-square relative z-10 touch-pan-y drop-shadow-[0_22px_50px_rgba(126,34,206,0.28)]"
        aria-label="Interactive rotating 3D Valexity coverage globe — drag to spin or click beacons"
      />
    </div>
  );
}
