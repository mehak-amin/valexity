import React, { useEffect, useRef } from "react";
import * as THREE from "three";

export default function ThreeHero3D({ className = "" }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // ==========================================
    // 1. PERFORMANCE GUARD: INTERSECTION OBSERVER
    // Automatically pauses rendering when scrolled out of view
    // ==========================================
    let isVisible = true;
    let animId = null;

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible && !animId) {
          lastTime = performance.now();
          animate();
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    // ==========================================
    // 2. SCENE & CAMERA
    // ==========================================
    const scene = new THREE.Scene();

    const w = container.clientWidth || 550;
    const h = container.clientHeight || 520;

    const camera = new THREE.PerspectiveCamera(36, w / h, 0.1, 60);
    camera.position.set(2.0, 3.1, 4.9);
    camera.lookAt(0.3, 0.1, 0);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true, // Transparent for seamless single-background look
      powerPreference: "high-performance",
    });
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.25));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    container.appendChild(renderer.domElement);

    // ==========================================
    // 3. CINEMATIC STUDIO LIGHTING
    // Warm key light, Valexity neon purple fill & electric cyan rim light
    // ==========================================
    const ambientLight = new THREE.AmbientLight(0xffffff, 2.4);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 3.2);
    keyLight.position.set(4, 7, 3);
    scene.add(keyLight);

    // Primary Valexity Neon Purple Light (#af52de)
    const purpleLight = new THREE.PointLight(0xaf52de, 5.0, 14);
    purpleLight.position.set(0.6, 1.8, 1.6);
    scene.add(purpleLight);

    // High-tech Electric Cyan Rim Light (#38bdf8) for edge contrast
    const cyanRimLight = new THREE.PointLight(0x38bdf8, 3.5, 12);
    cyanRimLight.position.set(-2.5, 2.2, -0.5);
    scene.add(cyanRimLight);

    // Soft Lavender Underlight (#e9d5ff)
    const lavenderLight = new THREE.PointLight(0xd978fc, 2.8, 10);
    lavenderLight.position.set(1.5, 0.5, 2.2);
    scene.add(lavenderLight);

    // ==========================================
    // 4. TEXTURES & PROCEDURAL ASSETS
    // ==========================================
    // Perforated metallic track texture with subtle dots
    const trackCanvas = document.createElement("canvas");
    trackCanvas.width = 128;
    trackCanvas.height = 128;
    const tCtx = trackCanvas.getContext("2d");
    tCtx.fillStyle = "#faf3fd";
    tCtx.fillRect(0, 0, 128, 128);

    // Subtle metallic grid squares
    tCtx.strokeStyle = "#eedcf8";
    tCtx.lineWidth = 1;
    for (let i = 0; i < 128; i += 32) {
      tCtx.strokeRect(i, 0, 32, 128);
    }

    // Micro-dots
    tCtx.fillStyle = "#af52de";
    for (let x = 8; x < 128; x += 16) {
      for (let y = 8; y < 128; y += 16) {
        tCtx.beginPath();
        tCtx.arc(x, y, 2.0, 0, Math.PI * 2);
        tCtx.fill();
      }
    }
    const trackTexture = new THREE.CanvasTexture(trackCanvas);
    trackTexture.wrapS = THREE.RepeatWrapping;
    trackTexture.wrapT = THREE.RepeatWrapping;
    trackTexture.repeat.set(3, 48);

    // Soft radial contact shadow texture for under each robot
    const shadowCanvas = document.createElement("canvas");
    shadowCanvas.width = 64;
    shadowCanvas.height = 64;
    const sCtx = shadowCanvas.getContext("2d");
    const shadowGrad = sCtx.createRadialGradient(32, 32, 2, 32, 32, 30);
    shadowGrad.addColorStop(0, "rgba(42, 9, 66, 0.65)");
    shadowGrad.addColorStop(0.5, "rgba(42, 9, 66, 0.25)");
    shadowGrad.addColorStop(1, "rgba(42, 9, 66, 0)");
    sCtx.fillStyle = shadowGrad;
    sCtx.fillRect(0, 0, 64, 64);
    const shadowTexture = new THREE.CanvasTexture(shadowCanvas);

    // Particle sprite texture (Soft glowing circular mote)
    const pCanvas = document.createElement("canvas");
    pCanvas.width = 32;
    pCanvas.height = 32;
    const pCtx = pCanvas.getContext("2d");
    const pGrad = pCtx.createRadialGradient(16, 16, 0, 16, 16, 16);
    pGrad.addColorStop(0, "rgba(255, 255, 255, 1)");
    pGrad.addColorStop(0.3, "rgba(217, 120, 252, 0.85)");
    pGrad.addColorStop(0.7, "rgba(175, 82, 222, 0.35)");
    pGrad.addColorStop(1, "rgba(175, 82, 222, 0)");
    pCtx.fillStyle = pGrad;
    pCtx.fillRect(0, 0, 32, 32);
    const particleTexture = new THREE.CanvasTexture(pCanvas);

    // ==========================================
    // 5. PREMIUM MATERIALS
    // ==========================================
    // Pearlescent gloss silver chassis
    const botBodyMat = new THREE.MeshStandardMaterial({
      color: 0xf1f5f9,
      metalness: 0.88,
      roughness: 0.14,
    });

    // Mirror-like obsidian gloss visor
    const visorMat = new THREE.MeshStandardMaterial({
      color: 0x0f0318,
      metalness: 0.92,
      roughness: 0.05,
    });

    // Glowing Neon Magenta Eyes (#ec4899 / #af52de)
    const eyeMat = new THREE.MeshBasicMaterial({
      color: 0xff38db,
    });

    // Polished Mirror Chrome
    const chromeMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      metalness: 0.98,
      roughness: 0.08,
    });

    // Neon Purple glowing antenna tips / accents
    const neonTipMat = new THREE.MeshBasicMaterial({
      color: 0xd978fc,
    });

    // Frosted Holographic Scanner Glass
    const glassMat = new THREE.MeshStandardMaterial({
      color: 0xd978fc,
      transparent: true,
      opacity: 0.42,
      roughness: 0.08,
      metalness: 0.3,
    });

    // Conveyor track surface material
    const trackMat = new THREE.MeshStandardMaterial({
      map: trackTexture,
      metalness: 0.4,
      roughness: 0.35,
    });

    // Neon edge rails
    const railMat = new THREE.MeshBasicMaterial({ color: 0xaf52de });
    const cyanRailMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });

    // Contact shadow material
    const contactShadowMat = new THREE.MeshBasicMaterial({
      map: shadowTexture,
      transparent: true,
      depthWrite: false,
    });

    // ==========================================
    // 6. CONTINUOUS CONVEYOR STAGE
    // ==========================================
    const trackWidth = 2.1;
    const trackLength = 36; // Long geometry so ends never cut off inside viewport
    const trackGeo = new THREE.BoxGeometry(trackWidth, 0.1, trackLength);
    const trackMesh = new THREE.Mesh(trackGeo, trackMat);
    trackMesh.position.set(0.4, -0.45, 0.1);
    trackMesh.rotation.y = -0.52;
    scene.add(trackMesh);

    // Glowing track guide rails
    const leftRailGeo = new THREE.BoxGeometry(0.04, 0.06, trackLength);
    const leftRail = new THREE.Mesh(leftRailGeo, railMat);
    leftRail.position.set(-trackWidth / 2 + 0.05, 0.06, 0);
    trackMesh.add(leftRail);

    const rightRailGeo = new THREE.BoxGeometry(0.04, 0.06, trackLength);
    const rightRail = new THREE.Mesh(rightRailGeo, railMat);
    rightRail.position.set(trackWidth / 2 - 0.05, 0.06, 0);
    trackMesh.add(rightRail);

    // Holographic Scanner Gate
    const postGeo = new THREE.CylinderGeometry(0.055, 0.055, 1.85, 20);
    const post1 = new THREE.Mesh(postGeo, chromeMat);
    post1.position.set(-0.4, 0.4, 0.55);
    scene.add(post1);

    const post2 = new THREE.Mesh(postGeo, chromeMat);
    post2.position.set(1.7, 0.4, -0.5);
    scene.add(post2);

    // Glowing base pedestal rings for posts
    const ringGeo = new THREE.TorusGeometry(0.1, 0.025, 12, 24);
    ringGeo.rotateX(Math.PI / 2);
    const ring1 = new THREE.Mesh(ringGeo, railMat);
    ring1.position.set(-0.4, -0.4, 0.55);
    scene.add(ring1);

    const ring2 = new THREE.Mesh(ringGeo, cyanRailMat);
    ring2.position.set(1.7, -0.4, -0.5);
    scene.add(ring2);

    // Glass Screen
    const glassWidth = 2.5;
    const glassGeo = new THREE.BoxGeometry(glassWidth, 1.3, 0.03);
    const glassMesh = new THREE.Mesh(glassGeo, glassMat);
    glassMesh.position.set(0.65, 0.42, 0.05);
    glassMesh.rotation.y = -0.52;
    scene.add(glassMesh);

    // Glowing Top Rim
    const glassRimGeo = new THREE.BoxGeometry(glassWidth + 0.06, 0.04, 0.05);
    const glassRim = new THREE.Mesh(glassRimGeo, railMat);
    glassRim.position.set(0.65, 1.07, 0.05);
    glassRim.rotation.y = -0.52;
    scene.add(glassRim);

    // Animated holographic scanning laser line on the glass
    const scanBeamGeo = new THREE.PlaneGeometry(0.04, 1.25);
    const scanBeamMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.85,
      side: THREE.DoubleSide,
    });
    const scanBeam = new THREE.Mesh(scanBeamGeo, scanBeamMat);
    scanBeam.position.set(0, 0, 0.02);
    glassMesh.add(scanBeam);

    // ==========================================
    // 7. FLOATING DIGITAL LIGHT MOTE PARTICLES
    // ==========================================
    const particleCount = 45;
    const particleGeo = new THREE.BufferGeometry();
    const particlePos = new Float32Array(particleCount * 3);
    const particleVel = [];

    for (let i = 0; i < particleCount; i++) {
      particlePos[i * 3] = (Math.random() - 0.4) * 6.5;
      particlePos[i * 3 + 1] = Math.random() * 3.5 - 0.5;
      particlePos[i * 3 + 2] = (Math.random() - 0.5) * 6.0;

      particleVel.push({
        y: 0.003 + Math.random() * 0.006,
        sway: Math.random() * Math.PI * 2,
        swaySpeed: 0.8 + Math.random() * 1.2,
      });
    }
    particleGeo.setAttribute("position", new THREE.BufferAttribute(particlePos, 3));

    const particleMat = new THREE.PointsMaterial({
      size: 0.22,
      map: particleTexture,
      transparent: true,
      opacity: 0.75,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // ==========================================
    // 8. LUXURY CUTE ROBOTS
    // ==========================================
    const createCuteRobot = () => {
      const botGroup = new THREE.Group();

      // Rounded squircle chassis with smooth bevel curvature
      const bodyGeo = new THREE.BoxGeometry(1.0, 0.9, 1.0, 4, 4, 4);
      const pos = bodyGeo.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i);
        const y = pos.getY(i);
        const z = pos.getZ(i);
        const r = Math.hypot(x, y, z);
        pos.setXYZ(
          i,
          x * (1 - 0.14 * (r / 1.35)),
          y * (1 - 0.14 * (r / 1.35)),
          z * (1 - 0.14 * (r / 1.35))
        );
      }
      bodyGeo.computeVertexNormals();

      const bodyMesh = new THREE.Mesh(bodyGeo, botBodyMat);
      botGroup.add(bodyMesh);

      // Recessed gloss screen visor
      const visorGeo = new THREE.PlaneGeometry(0.76, 0.54);
      const visorMesh = new THREE.Mesh(visorGeo, visorMat);
      visorMesh.position.set(0, 0.02, 0.51);
      botGroup.add(visorMesh);

      // Glowing Neon Pink/Purple Eyes
      const eyeGeo = new THREE.CapsuleGeometry(0.08, 0.14, 6, 14);
      eyeGeo.rotateZ(Math.PI / 2);

      const leftEye = new THREE.Mesh(eyeGeo, eyeMat);
      leftEye.position.set(-0.19, 0.04, 0.52);
      botGroup.add(leftEye);

      const rightEye = new THREE.Mesh(eyeGeo, eyeMat);
      rightEye.position.set(0.19, 0.04, 0.52);
      botGroup.add(rightEye);

      // Chrome top antennas with glowing tips
      const antGeo = new THREE.CylinderGeometry(0.035, 0.045, 0.24, 12);
      const tipGeo = new THREE.SphereGeometry(0.065, 12, 12);

      const leftAnt = new THREE.Mesh(antGeo, chromeMat);
      leftAnt.position.set(-0.22, 0.52, -0.04);
      leftAnt.rotation.z = -0.12;
      const leftTip = new THREE.Mesh(tipGeo, neonTipMat);
      leftTip.position.set(0, 0.14, 0);
      leftAnt.add(leftTip);
      botGroup.add(leftAnt);

      const rightAnt = new THREE.Mesh(antGeo, chromeMat);
      rightAnt.position.set(0.22, 0.52, -0.04);
      rightAnt.rotation.z = 0.12;
      const rightTip = new THREE.Mesh(tipGeo, neonTipMat);
      rightTip.position.set(0, 0.14, 0);
      rightAnt.add(rightTip);
      botGroup.add(rightAnt);

      // Ground Contact Shadow on the conveyor surface
      const shadowGeo = new THREE.PlaneGeometry(1.3, 1.3);
      shadowGeo.rotateX(-Math.PI / 2);
      const shadowMesh = new THREE.Mesh(shadowGeo, contactShadowMat);
      shadowMesh.position.set(0, -0.44, 0);
      botGroup.add(shadowMesh);

      return { group: botGroup, leftEye, rightEye, leftTip, rightTip };
    };

    // 5 robots gliding continuously along the extended path
    const NUM_BOTS = 5;
    const bots = [];
    const startPoint = new THREE.Vector3(4.4, 0.1, -6.9);
    const endPoint = new THREE.Vector3(-3.6, 0.1, 7.1);

    for (let i = 0; i < NUM_BOTS; i++) {
      const botObj = createCuteRobot();
      scene.add(botObj.group);
      bots.push({
        ...botObj,
        offset: i / NUM_BOTS,
      });
    }

    // ==========================================
    // 9. HIGH-PERFORMANCE ANIMATION LOOP
    // ==========================================
    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const handleMouseMove = (e) => {
      const rect = container.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      mouse.targetX = Math.max(-1, Math.min(1, x)) * 0.25;
      mouse.targetY = Math.max(-1, Math.min(1, y)) * 0.18;
    };
    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    let trackProgress = 0;
    const CONVEYOR_SPEED = 0.08;
    let lastTime = performance.now();

    const animate = () => {
      if (!isVisible) {
        animId = null;
        return;
      }

      animId = requestAnimationFrame(animate);

      const now = performance.now();
      const delta = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;
      const elapsedTime = now * 0.001;

      // Mouse lerp for silky smooth parallax
      mouse.x += (mouse.targetX - mouse.x) * 0.05;
      mouse.y += (mouse.targetY - mouse.y) * 0.05;

      camera.position.x = 2.0 + mouse.x * 0.45;
      camera.position.y = 3.1 + mouse.y * 0.35;
      camera.lookAt(0.3 + mouse.x * 0.1, 0.1 + mouse.y * 0.08, 0);

      // Continuous conveyor progression
      trackProgress = (trackProgress + delta * CONVEYOR_SPEED) % 1.0;
      trackTexture.offset.y -= delta * CONVEYOR_SPEED * 1.8;

      // Oscillate scanner laser beam across glass
      scanBeam.position.x = Math.sin(elapsedTime * 2.2) * 1.05;

      // Update ambient light particles
      const positions = particleGeo.attributes.position.array;
      for (let i = 0; i < particleCount; i++) {
        const vel = particleVel[i];
        positions[i * 3 + 1] += vel.y;
        positions[i * 3] += Math.sin(elapsedTime * vel.swaySpeed + vel.sway) * 0.0025;

        // Loop particles vertically
        if (positions[i * 3 + 1] > 3.2) {
          positions[i * 3 + 1] = -0.5;
        }
      }
      particleGeo.attributes.position.needsUpdate = true;

      // Update bots along path
      bots.forEach((bot) => {
        const u = (trackProgress + bot.offset) % 1.0;

        const currentX = THREE.MathUtils.lerp(startPoint.x, endPoint.x, u);
        const currentZ = THREE.MathUtils.lerp(startPoint.z, endPoint.z, u);
        const bob = Math.sin(elapsedTime * 2.4 + bot.offset * Math.PI * 2) * 0.035;

        bot.group.position.set(currentX, startPoint.y + bob, currentZ);
        // Subtle curious head rotation towards viewer
        bot.group.rotation.y = -0.52 + mouse.x * 0.12 + Math.sin(elapsedTime * 1.5 + bot.offset) * 0.04;

        // Smooth fade-in / fade-out at off-screen ends
        let scale = 0.9;
        if (u < 0.1) {
          scale *= u / 0.1;
        } else if (u > 0.9) {
          scale *= (1.0 - u) / 0.1;
        }
        bot.group.scale.set(scale, scale, scale);

        // Cute energetic scan reaction when passing through scanner gate (u around 0.45 - 0.55)
        const distFromScanner = Math.abs(u - 0.5);
        if (distFromScanner < 0.06) {
          bot.leftTip.material.color.setHex(0x38bdf8);
          bot.rightTip.material.color.setHex(0x38bdf8);
        } else {
          bot.leftTip.material.color.setHex(0xd978fc);
          bot.rightTip.material.color.setHex(0xd978fc);
        }

        // Cute eye blink
        const botBlink = (elapsedTime + bot.offset * 1.5) % 3.6;
        if (botBlink > 3.45 && botBlink < 3.58) {
          bot.leftEye.scale.y = 0.15;
          bot.rightEye.scale.y = 0.15;
        } else {
          bot.leftEye.scale.y = 1.0;
          bot.rightEye.scale.y = 1.0;
        }
      });

      renderer.render(scene, camera);
    };

    animate();

    // Resize handler
    const handleResize = () => {
      if (!container) return;
      const newW = container.clientWidth || 550;
      const newH = container.clientHeight || 520;
      camera.aspect = newW / newH;
      camera.updateProjectionMatrix();
      renderer.setSize(newW, newH);
    };
    window.addEventListener("resize", handleResize, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
      if (animId) cancelAnimationFrame(animId);
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
      trackTexture.dispose();
      shadowTexture.dispose();
      particleTexture.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      style={{
        WebkitMaskImage:
          "linear-gradient(to bottom, transparent 0%, black 7%, black 93%, transparent 100%), linear-gradient(to right, transparent 0%, black 9%, black 100%)",
        maskImage:
          "linear-gradient(to bottom, transparent 0%, black 7%, black 93%, transparent 100%), linear-gradient(to right, transparent 0%, black 9%, black 100%)",
        WebkitMaskComposite: "source-in",
        maskComposite: "intersect",
      }}
      className={`w-full h-full select-none pointer-events-none overflow-visible ${className}`}
    />
  );
}
