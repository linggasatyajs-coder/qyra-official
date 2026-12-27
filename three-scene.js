/**
 * Corner Co. × QYRA — Interactive 3D Scenes (Three.js + GSAP ScrollTrigger)
 * 1) Hero Molecular Liquid 3D Canvas (inspired by Corner logo + liquid auto care)
 * 2) Custom Quality Procedural 3D Bottle Viewer (360° interactive + ScrollTrigger)
 */
(function () {
  if (typeof window === "undefined") return;
  const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function boot() {
    if (window.gsap && window.ScrollTrigger) {
      window.gsap.registerPlugin(window.ScrollTrigger);
    }
    initCustomBottle3D();
    initGsapScrollPolish();
  }

  /* ------------------------------------------------
     1) Hero Right Blue Panel — 3D Molecular / Liquid
     ------------------------------------------------ */
  function initHeroMolecular3D() {
    const host = document.querySelector(".hero-right");
    if (!host) return;

    const canvas = document.createElement("canvas");
    canvas.id = "hero-three-canvas";
    canvas.className = "hero-three-canvas";
    canvas.setAttribute("aria-hidden", "true");
    host.insertBefore(canvas, host.firstChild);

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    } catch {
      canvas.remove();
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.set(0, 0, 10.5);

    const resize = () => {
      const w = host.clientWidth || 600;
      const h = host.clientHeight || 600;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    resize();
    window.addEventListener("resize", resize);

    // Studio Lighting
    scene.add(new THREE.AmbientLight(0xdbeafe, 0.9));
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.4);
    keyLight.position.set(6, 8, 8);
    scene.add(keyLight);
    const rimLight = new THREE.PointLight(0x38bdf8, 1.8, 30);
    rimLight.position.set(-5, -3, 5);
    scene.add(rimLight);

    const group = new THREE.Group();
    scene.add(group);

    // Sculpted 3D CORNER Logo Molecule (exact 3-node arch + detached droplet dot)
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xe0f2fe,
      roughness: 0.1,
      metalness: 0.08,
      transparent: true,
      opacity: 0.34,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
    });
    const bridgeMat = new THREE.MeshPhysicalMaterial({
      color: 0xbae6fd,
      roughness: 0.14,
      metalness: 0.08,
      transparent: true,
      opacity: 0.28,
      clearcoat: 0.9,
    });

    function buildCornerLogo3D(scale = 1, mat = glassMat, bMat = bridgeMat) {
      const logo = new THREE.Group();
      // Exact positions matching the CORNER logo silhouette
      const pTop = new THREE.Vector3(0, 1.35, 0);
      const pLeft = new THREE.Vector3(-1.35, -0.05, 0);
      const pRight = new THREE.Vector3(1.35, -0.05, 0);
      const pDot = new THREE.Vector3(-2.35, -1.25, 0);

      const nodeGeo = new THREE.SphereGeometry(0.68, 40, 40);
      [pTop, pLeft, pRight].forEach((p) => {
        const s = new THREE.Mesh(nodeGeo, mat);
        s.position.copy(p);
        logo.add(s);
      });

      // Detached bottom-left droplet dot (smaller)
      const dotMesh = new THREE.Mesh(new THREE.SphereGeometry(0.54, 40, 40), mat);
      dotMesh.position.copy(pDot);
      logo.add(dotMesh);

      // Smooth rounded 3D tubular bridges connecting top -> left and top -> right
      const addBridge = (a, b) => {
        const dir = new THREE.Vector3().subVectors(b, a);
        const len = dir.length();
        const mid = new THREE.Vector3().addVectors(a, b).multiplyScalar(0.5);
        const cyl = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, len, 32), bMat);
        cyl.position.copy(mid);
        cyl.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
        logo.add(cyl);
      };
      addBridge(pTop, pLeft);
      addBridge(pTop, pRight);

      logo.scale.setScalar(scale);
      return logo;
    }

    // Main sculpted 3D CORNER logo floating behind the product stage
    const mainLogo3D = buildCornerLogo3D(1.55);
    mainLogo3D.position.set(-0.3, 0.9, -1.6);
    mainLogo3D.rotation.set(0.18, -0.28, -0.08);
    group.add(mainLogo3D);

    // Secondary smaller floating 3D CORNER logo echoing in the distance for depth
    const echoLogo3D = buildCornerLogo3D(0.72);
    echoLogo3D.position.set(2.9, 2.5, -3.4);
    echoLogo3D.rotation.set(-0.22, 0.4, 0.14);
    group.add(echoLogo3D);

    // Third faint tiny 3D CORNER logo at lower-left depth
    const miniLogo3D = buildCornerLogo3D(0.52);
    miniLogo3D.position.set(-3.1, -2.1, -2.8);
    miniLogo3D.rotation.set(0.12, 0.32, -0.18);
    group.add(miniLogo3D);

    const orbs = [mainLogo3D, echoLogo3D, miniLogo3D].map((m, idx) => {
      m.userData = { baseY: m.position.y, phase: idx * 2.1, speed: 0.75 + idx * 0.2 };
      return m;
    });

    // Subtle glowing liquid droplets drifting around the logo
    const dropGeo = new THREE.SphereGeometry(0.18, 24, 24);
    const droplets = [
      [-1.8, 2.4, -0.8],
      [2.1, 1.1, -1.4],
      [-0.6, -1.8, -0.6],
      [1.4, -2.6, -1.8],
      [0.9, 3.2, -2.2],
    ].map((pos, i) => {
      const d = new THREE.Mesh(dropGeo, glassMat);
      d.position.set(...pos);
      d.scale.setScalar(0.75 + (i % 3) * 0.35);
      d.userData = { baseY: pos[1], phase: i * 1.4, speed: 1.0 + i * 0.15 };
      group.add(d);
      return d;
    });
    const floaters = [...orbs, ...droplets];

    // Mouse parallax tilt
    let targetRX = 0;
    let targetRY = 0;
    host.addEventListener("pointermove", (e) => {
      const r = host.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      targetRY = nx * 0.65;
      targetRX = ny * 0.42;
    });
    host.addEventListener("pointerleave", () => {
      targetRX = 0;
      targetRY = 0;
    });

    // GSAP ScrollTrigger scrub on the 3D CORNER logos
    if (window.gsap && window.ScrollTrigger && !reduceMotion) {
      window.gsap.to(mainLogo3D.rotation, {
        y: Math.PI * 0.55,
        z: 0.18,
        ease: "none",
        scrollTrigger: {
          trigger: ".split-hero",
          start: "top top",
          end: "bottom top",
          scrub: 1.1,
        },
      });
      window.gsap.to(echoLogo3D.rotation, {
        y: -Math.PI * 0.7,
        x: 0.35,
        ease: "none",
        scrollTrigger: {
          trigger: ".split-hero",
          start: "top top",
          end: "bottom top",
          scrub: 1.1,
        },
      });
      window.gsap.to(camera.position, {
        z: 7.8,
        ease: "none",
        scrollTrigger: {
          trigger: ".split-hero",
          start: "top top",
          end: "bottom top",
          scrub: 1.1,
        },
      });
    }

    const clock = new THREE.Clock();
    function animate() {
      requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      if (!reduceMotion) {
        floaters.forEach((o) => {
          o.position.y = o.userData.baseY + Math.sin(t * o.userData.speed + o.userData.phase) * 0.22;
        });
        mainLogo3D.rotation.y += 0.0022;
        echoLogo3D.rotation.z = 0.14 + Math.sin(t * 0.5) * 0.12;
        miniLogo3D.rotation.y = 0.32 + Math.cos(t * 0.45) * 0.18;
        group.rotation.x += (targetRX - group.rotation.x) * 0.06;
        group.rotation.y += (targetRY - group.rotation.y) * 0.04;
      }
      renderer.render(scene, camera);
    }
    animate();
  }

  /* ------------------------------------------------
     2) Custom Quality — Realistic 3D Interactive Real-Product Viewer
        (Uses UNALTERED real studio product photos with real 3D tilt,
         dynamic studio specular glare, floating shadow, & drag-to-orbit)
     ------------------------------------------------ */
  function initCustomBottle3D() {
    const visualBox = document.querySelector(".custom-visual");
    if (!visualBox) return;

    const showcaseItems = [
      { label: "Silicon Eco + Pad", src: "assets/cutouts/pkg-eco-pad.png", color: "#94a3b8" },
      { label: "Shampoo Wax + Pad", src: "assets/cutouts/pkg-shampoo-pad.png", color: "#0066cc" },
      { label: "Super Premium + Pad", src: "assets/cutouts/pkg-premium-pad.png", color: "#334155" },
      { label: "Detergent Tuti Fruty", src: "assets/cutouts/pkg-dc-tuty.png", color: "#0ea5e9" },
      { label: "Detergent Melon", src: "assets/cutouts/pkg-dc-melon.png", color: "#16a34a" },
      { label: "Detergent Sakura", src: "assets/cutouts/pkg-dc-sakura.png", color: "#ec4899" },
    ];

    const wrap = document.createElement("div");
    wrap.className = "real-3d-viewer";
    wrap.innerHTML = `
      <div class="real-3d-scene" id="real-3d-scene">
        <div class="real-3d-object" id="real-3d-object">
          <img id="real-3d-img" src="${showcaseItems[0].src}" alt="${showcaseItems[0].label}" draggable="false" />
          <div class="real-3d-sheen" id="real-3d-sheen" aria-hidden="true"></div>
        </div>
        <div class="real-3d-shadow" id="real-3d-shadow" aria-hidden="true"></div>
      </div>
      <div class="bottle-3d-badge">3D Realistis · Geser untuk putar</div>
      <div class="bottle-3d-swatches" aria-label="Pilih produk asli">
        ${showcaseItems
          .map(
            (it, i) =>
              `<button type="button" class="swatch ${i === 0 ? "active" : ""}" data-idx="${i}" title="${it.label}" aria-label="${it.label}"></button>`
          )
          .join("")}
      </div>
    `;
    visualBox.appendChild(wrap);

    const sceneEl = wrap.querySelector("#real-3d-scene");
    const objEl = wrap.querySelector("#real-3d-object");
    const imgEl = wrap.querySelector("#real-3d-img");
    const sheenEl = wrap.querySelector("#real-3d-sheen");
    const shadowEl = wrap.querySelector("#real-3d-shadow");

    let curRX = 0, curRY = 0, targetRX = 0, targetRY = 0;
    let dragging = false, startX = 0, startY = 0, baseRY = 0, baseRX = 0;

    // Mouse / Touch hover & drag 3D orbit
    sceneEl.addEventListener("pointerdown", (e) => {
      dragging = true;
      startX = e.clientX;
      startY = e.clientY;
      baseRY = targetRY;
      baseRX = targetRX;
      sceneEl.setPointerCapture(e.pointerId);
    });

    sceneEl.addEventListener("pointermove", (e) => {
      const r = sceneEl.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width;
      const ny = (e.clientY - r.top) / r.height;

      if (dragging) {
        targetRY = Math.max(-34, Math.min(34, baseRY + (e.clientX - startX) * 0.25));
        targetRX = Math.max(-18, Math.min(18, baseRX - (e.clientY - startY) * 0.18));
      } else {
        targetRY = (nx - 0.5) * 26;
        targetRX = (0.5 - ny) * 16;
      }

      if (sheenEl) {
        sheenEl.style.background = `radial-gradient(circle at ${(nx * 100).toFixed(1)}% ${(ny * 100).toFixed(1)}%, rgba(255,255,255,0.42) 0%, rgba(255,255,255,0) 58%)`;
        sheenEl.style.opacity = "1";
      }
    });

    const resetTilt = () => {
      dragging = false;
      targetRX = 0;
      targetRY = 0;
      if (sheenEl) sheenEl.style.opacity = "0";
    };
    sceneEl.addEventListener("pointerup", () => { dragging = false; });
    sceneEl.addEventListener("pointercancel", resetTilt);
    sceneEl.addEventListener("pointerleave", resetTilt);

    // Switch REAL unaltered product photo smoothly with GSAP
    wrap.querySelectorAll(".swatch").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-idx") || 0);
        const item = showcaseItems[idx];
        if (!item) return;
        wrap.querySelectorAll(".swatch").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        if (window.gsap) {
          window.gsap.to(imgEl, {
            opacity: 0,
            scale: 0.9,
            rotateY: -18,
            duration: 0.22,
            ease: "power2.in",
            onComplete: () => {
              imgEl.src = item.src;
              imgEl.alt = item.label;
              window.gsap.fromTo(
                imgEl,
                { opacity: 0, scale: 0.92, rotateY: 18 },
                { opacity: 1, scale: 1, rotateY: 0, duration: 0.42, ease: "back.out(1.4)" }
              );
            },
          });
        } else {
          imgEl.src = item.src;
          imgEl.alt = item.label;
        }
      });
    });

    function animate() {
      requestAnimationFrame(animate);
      curRX += (targetRX - curRX) * 0.1;
      curRY += (targetRY - curRY) * 0.1;
      if (!reduceMotion) {
        objEl.style.transform = `perspective(1000px) rotateX(${curRX.toFixed(2)}deg) rotateY(${curRY.toFixed(2)}deg) translateZ(24px)`;
        if (shadowEl) {
          shadowEl.style.transform = `translate3d(${(-curRY * 1.1).toFixed(1)}px, 0, 0) scaleX(${(1 + Math.abs(curRY) * 0.008).toFixed(3)})`;
        }
      }
    }
    animate();

    // Attach realistic interactive 3D tilt + specular glare to ALL 22 product cards!
    initProductCards3DTilt();
  }

  function initProductCards3DTilt() {
    if (reduceMotion || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const grid = document.getElementById("product-grid");
    if (!grid) return;

    grid.addEventListener("pointermove", (e) => {
      const card = e.target.closest(".product-card");
      if (!card) return;
      const r = card.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width;
      const ny = (e.clientY - r.top) / r.height;
      const ry = (nx - 0.5) * 4;
      const rx = (0.5 - ny) * 4;
      card.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-5px)`;
      card.style.setProperty("--glare-x", `${(nx * 100).toFixed(1)}%`);
      card.style.setProperty("--glare-y", `${(ny * 100).toFixed(1)}%`);
      card.classList.add("is-tilting");
    });

    grid.addEventListener(
      "pointerleave",
      () => {
        grid.querySelectorAll(".product-card.is-tilting").forEach((c) => {
          c.style.transform = "";
          c.classList.remove("is-tilting");
        });
      },
      true
    );

    grid.addEventListener("pointerout", (e) => {
      const card = e.target.closest(".product-card");
      if (card && !card.contains(e.relatedTarget)) {
        card.style.transform = "";
        card.classList.remove("is-tilting");
      }
    });
  }

  /* ------------------------------------------------
     3) GSAP ScrollTrigger — True Scroll-Driven Fade-In After Header
     ------------------------------------------------ */
  function initGsapScrollPolish() {
    if (!window.gsap || !window.ScrollTrigger || reduceMotion) return;

    // Keep the header sharp at every scroll position, including restored pages.
    const hero = document.querySelector(".split-hero");
    if (hero) {
      window.gsap.set(hero, { clearProps: "filter,opacity,transform" });
      window.addEventListener("pageshow", () => {
        window.gsap.set(hero, { clearProps: "filter,opacity,transform" });
      });
    }

    // Continuous scroll-driven fade-in for every section after the header
    const sectionsAfterHeader = ["#custom", "#faq"];
    sectionsAfterHeader.forEach((sel) => {
      const el = document.querySelector(sel);
      if (!el) return;
      window.gsap.fromTo(
        el,
        { opacity: 0.12, y: 42 },
        {
          opacity: 1,
          y: 0,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 92%",
            end: "top 48%",
            scrub: 0.7,
          },
        }
      );
    });

  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
