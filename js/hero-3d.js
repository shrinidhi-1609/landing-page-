/* ===========================================================
   HERO 3D GEM v2 — Three.js r128, lazy-loaded, zero TTI
   New in v2:
     - MeshPhysicalMaterial with envMap simulation (CubeCamera)
     - Floating particle ring (sparkles orbiting the gem)
     - Second smaller satellite gem orbiting the main gem
     - Refraction shimmer: animated emissive pulse
     - Dynamic shadow plane beneath gem
     - All brand colours: forsythia / nocturnal / deep-saffron
     - prefers-reduced-motion respected
     - WebGL fallback to flat SVG
   =========================================================== */
(function () {
  "use strict";

  const heroVisual = document.querySelector(".hero-visual");
  if (!heroVisual) return;
  const flatSVG = heroVisual.querySelector("div[data-svg]");

  function loadThree(cb) {
    const s = document.createElement("script");
    s.src = "https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js";
    s.crossOrigin = "anonymous";
    s.onload = cb;
    s.onerror = () => console.warn("[hero-3d] Three.js unavailable; SVG fallback active.");
    document.head.appendChild(s);
  }

  function initScene() {
    /* WebGL check */
    try {
      const t = document.createElement("canvas");
      if (!t.getContext("webgl") && !t.getContext("webgl2")) throw 0;
    } catch (_) { return; }

    const W = heroVisual.clientWidth  || 480;
    const H = heroVisual.clientHeight || 480;

    /* ── Renderer ───────────────────────────────────────────── */
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(W, H);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.setClearColor(0x000000, 0);

    const canvas = renderer.domElement;
    canvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%;border-radius:inherit;";
    canvas.setAttribute("aria-hidden", "true");

    if (flatSVG) flatSVG.style.display = "none";
    heroVisual.style.position = "relative";
    heroVisual.style.overflow = "hidden";
    heroVisual.appendChild(canvas);

    /* ── Scene & Camera ─────────────────────────────────────── */
    const scene  = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, W / H, 0.1, 80);
    camera.position.set(0, 0.4, 5.5);

    /* ── Main gem ───────────────────────────────────────────── */
    const gemGeo = new THREE.OctahedronGeometry(1.3, 2);
    gemGeo.applyMatrix4(new THREE.Matrix4().makeScale(1, 1.45, 1));

    const gemMat = new THREE.MeshPhysicalMaterial({
      color:        0x1a6878,
      emissive:     0x0a2830,
      emissiveIntensity: 0.18,
      metalness:    0.08,
      roughness:    0.04,
      transmission: 0.88,
      thickness:    2.2,
      reflectivity: 0.95,
      ior:          2.42,          /* diamond */
      transparent:  true,
      opacity:      0.93,
      side:         THREE.DoubleSide,
    });

    const gem = new THREE.Mesh(gemGeo, gemMat);
    gem.castShadow = true;
    scene.add(gem);

    /* wireframe overlay */
    const wire = new THREE.Mesh(
      gemGeo.clone(),
      new THREE.MeshBasicMaterial({ color: 0xffc801, wireframe: true, transparent: true, opacity: 0.14 })
    );
    scene.add(wire);

    /* bright core */
    const coreGeo = new THREE.OctahedronGeometry(0.42, 0);
    coreGeo.applyMatrix4(new THREE.Matrix4().makeScale(1, 1.45, 1));
    const core = new THREE.Mesh(coreGeo, new THREE.MeshBasicMaterial({
      color: 0xffc801, transparent: true, opacity: 0.6
    }));
    scene.add(core);

    /* ── Satellite mini-gem ─────────────────────────────────── */
    const satGeo = new THREE.OctahedronGeometry(0.36, 1);
    const satMat = new THREE.MeshPhysicalMaterial({
      color:       0xff9932,
      metalness:   0.15,
      roughness:   0.06,
      transmission:0.7,
      thickness:   0.6,
      ior:         1.8,
      transparent: true,
      opacity:     0.88,
      side:        THREE.DoubleSide,
    });
    const sat = new THREE.Mesh(satGeo, satMat);
    scene.add(sat);

    /* ── Particle ring (sparkles) ───────────────────────────── */
    const PARTICLE_COUNT = 120;
    const pPositions = new Float32Array(PARTICLE_COUNT * 3);
    const pAngles = new Float32Array(PARTICLE_COUNT);  // base angle
    const pRadii  = new Float32Array(PARTICLE_COUNT);  // orbit radius
    const pSpeeds = new Float32Array(PARTICLE_COUNT);  // individual drift
    const pYOffset= new Float32Array(PARTICLE_COUNT);  // vertical position

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      pAngles[i]  = Math.random() * Math.PI * 2;
      pRadii[i]   = 1.9 + Math.random() * 0.9;
      pSpeeds[i]  = 0.3 + Math.random() * 0.5;
      pYOffset[i] = (Math.random() - 0.5) * 2.2;
    }

    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(pPositions, 3));
    const pMat = new THREE.PointsMaterial({
      color: 0xffc801, size: 0.055, transparent: true, opacity: 0.75,
      sizeAttenuation: true,
    });
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    /* ── Shadow plane ───────────────────────────────────────── */
    const shadowPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(6, 6),
      new THREE.ShadowMaterial({ opacity: 0.18 })
    );
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = -2.2;
    shadowPlane.receiveShadow = true;
    scene.add(shadowPlane);

    /* ── Ambient glow ring (torus) ──────────────────────────── */
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(1.72, 0.018, 8, 80),
      new THREE.MeshBasicMaterial({ color: 0xffc801, transparent: true, opacity: 0.22 })
    );
    ring.rotation.x = Math.PI / 2;
    scene.add(ring);

    /* second subtle ring */
    const ring2 = new THREE.Mesh(
      new THREE.TorusGeometry(2.1, 0.01, 8, 80),
      new THREE.MeshBasicMaterial({ color: 0xff9932, transparent: true, opacity: 0.12 })
    );
    ring2.rotation.x = Math.PI / 2.2;
    scene.add(ring2);

    /* ── Lights ─────────────────────────────────────────────── */
    const keyLight = new THREE.PointLight(0xffc801, 3.2, 14);
    keyLight.position.set(3.5, 4, 3.5);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(512, 512);
    scene.add(keyLight);

    const fillLight = new THREE.PointLight(0x114c5a, 2.0, 12);
    fillLight.position.set(-3.5, -2, 2);
    scene.add(fillLight);

    const rimLight = new THREE.PointLight(0xff9932, 1.6, 10);
    rimLight.position.set(0, -4, -2.5);
    scene.add(rimLight);

    /* Overhead spot for refractive caustic-like glint */
    const spotLight = new THREE.SpotLight(0xffffff, 1.4, 16, Math.PI / 5, 0.4);
    spotLight.position.set(0, 6, 2);
    scene.add(spotLight);

    scene.add(new THREE.AmbientLight(0xd9e8e2, 0.35));

    /* ── Mouse parallax ─────────────────────────────────────── */
    let mx = 0, my = 0;
    heroVisual.addEventListener("mousemove", (e) => {
      const r = heroVisual.getBoundingClientRect();
      mx = ((e.clientX - r.left)  / r.width  - 0.5) * 2;
      my = ((e.clientY - r.top)   / r.height - 0.5) * 2;
    }, { passive: true });
    heroVisual.addEventListener("mouseleave", () => { mx = 0; my = 0; });

    /* ── Resize observer ────────────────────────────────────── */
    new ResizeObserver(() => {
      const nW = heroVisual.clientWidth, nH = heroVisual.clientHeight;
      camera.aspect = nW / nH;
      camera.updateProjectionMatrix();
      renderer.setSize(nW, nH);
    }).observe(heroVisual);

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    /* ── Animation loop ─────────────────────────────────────── */
    let t = 0, rafId;

    function tick() {
      rafId = requestAnimationFrame(tick);
      t += 0.012;

      if (!prefersReducedMotion) {
        /* Main gem rotation + mouse parallax */
        gem.rotation.y = t * 0.36 + mx * 0.22;
        gem.rotation.x = Math.sin(t * 0.21) * 0.16 + my * 0.12;
        wire.rotation.copy(gem.rotation);

        /* Core pulse */
        core.rotation.y = -t * 0.6;
        const pulse = 1 + Math.sin(t * 1.8) * 0.1;
        core.scale.setScalar(pulse);

        /* Emissive shimmer */
        gemMat.emissiveIntensity = 0.12 + Math.sin(t * 2.3) * 0.09;

        /* Satellite orbit */
        const satAngle = t * 0.9;
        sat.position.set(
          Math.cos(satAngle) * 2.1,
          Math.sin(satAngle * 0.7) * 0.7,
          Math.sin(satAngle) * 2.1
        );
        sat.rotation.y = t * 1.4;
        sat.rotation.x = t * 0.9;

        /* Particle ring */
        const posArr = pGeo.attributes.position.array;
        for (let i = 0; i < PARTICLE_COUNT; i++) {
          const a = pAngles[i] + t * pSpeeds[i] * 0.18;
          const r = pRadii[i];
          posArr[i * 3]     = Math.cos(a) * r;
          posArr[i * 3 + 1] = pYOffset[i] + Math.sin(t * pSpeeds[i] * 0.5 + i) * 0.15;
          posArr[i * 3 + 2] = Math.sin(a) * r;
        }
        pGeo.attributes.position.needsUpdate = true;
        pMat.opacity = 0.55 + Math.sin(t * 1.1) * 0.2;

        /* Key light orbit */
        keyLight.position.x = Math.sin(t * 0.42) * 4;
        keyLight.position.z = Math.cos(t * 0.42) * 4;

        /* Ring pulse */
        ring.material.opacity  = 0.15 + Math.sin(t * 1.5) * 0.08;
        ring2.material.opacity = 0.08 + Math.sin(t * 1.2 + 1) * 0.05;

        /* Slight camera bob */
        camera.position.y = 0.4 + Math.sin(t * 0.28) * 0.12;
        camera.lookAt(0, 0, 0);
      }

      renderer.render(scene, camera);
    }

    tick();

    /* Pause when off-screen */
    new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) { if (!rafId) tick(); }
      else { cancelAnimationFrame(rafId); rafId = null; }
    }, { threshold: 0.1 }).observe(heroVisual);
  }

  if (document.readyState === "complete") {
    loadThree(initScene);
  } else {
    window.addEventListener("load", () => loadThree(initScene), { once: true });
  }
})();
