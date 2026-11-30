"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Premium floating label-stack 3D scene.
 * Fills parent; soft fallback if WebGL fails or is loading.
 */
export default function Hero3D() {
  const mountRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    let disposed = false;
    let raf = 0;
    let renderer: any;
    let scene: any;
    let camera: any;
    let root: any;
    let shadow: any;
    const cleanups: (() => void)[] = [];

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    (async () => {
      try {
        const THREE = await import("three");
        if (disposed) return;

        renderer = new THREE.WebGLRenderer({
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        });
        renderer.setClearColor(0x000000, 0);
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.1;
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
        renderer.domElement.style.position = "absolute";
        renderer.domElement.style.inset = "0";
        renderer.domElement.style.width = "100%";
        renderer.domElement.style.height = "100%";
        mount.appendChild(renderer.domElement);

        scene = new THREE.Scene();

        const key = new THREE.DirectionalLight(0xffffff, 1.7);
        key.position.set(-3.5, 6, 5);
        scene.add(key);

        const rim = new THREE.DirectionalLight(0xffffff, 0.9);
        rim.position.set(5, 2, -4);
        scene.add(rim);

        const fill = new THREE.DirectionalLight(0xffffff, 0.35);
        fill.position.set(0, -3, 4);
        scene.add(fill);

        scene.add(new THREE.HemisphereLight(0xffffff, 0xf0ebe3, 0.45));

        camera = new THREE.PerspectiveCamera(28, 1, 0.1, 100);
        camera.position.set(0, 0.6, 9.5);

        root = new THREE.Group();
        scene.add(root);

        const ivory = 0xf4f2ee;
        const brass = 0xc8a27a;
        const soft = 0xe8e4dc;

        function roundedRect(w: number, h: number, r: number) {
          const s = new THREE.Shape();
          const x = -w / 2;
          const y = -h / 2;
          s.moveTo(x + r, y);
          s.lineTo(x + w - r, y);
          s.quadraticCurveTo(x + w, y, x + w, y + r);
          s.lineTo(x + w, y + h - r);
          s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
          s.lineTo(x + r, y + h);
          s.quadraticCurveTo(x, y + h, x, y + h - r);
          s.lineTo(x, y + r);
          s.quadraticCurveTo(x, y, x + r, y);
          return s;
        }

        function makeSheet(
          w: number,
          h: number,
          d: number,
          color: number,
          metalness = 0.15,
          roughness = 0.55
        ) {
          const geo = new THREE.ExtrudeGeometry(roundedRect(w, h, 0.08), {
            depth: d,
            bevelEnabled: true,
            bevelThickness: 0.012,
            bevelSize: 0.012,
            bevelSegments: 2,
            curveSegments: 10,
          });
          geo.translate(0, 0, -d / 2);
          const mat = new THREE.MeshStandardMaterial({
            color,
            metalness,
            roughness,
          });
          return new THREE.Mesh(geo, mat);
        }

        const main = makeSheet(2.6, 3.4, 0.04, ivory, 0.08, 0.6);
        root.add(main);

        const die = makeSheet(1.7, 2.1, 0.03, soft, 0.1, 0.5);
        die.position.set(0.15, 0.15, 0.035);
        root.add(die);

        const accent = makeSheet(0.9, 0.28, 0.025, brass, 0.45, 0.35);
        accent.position.set(-0.55, 1.15, 0.04);
        root.add(accent);

        const stackColors = [0xe8e4dc, 0xf0ebe3, 0xe4dfd6];
        for (let i = 0; i < 3; i++) {
          const s = makeSheet(
            2.55 - i * 0.06,
            3.35 - i * 0.05,
            0.028,
            stackColors[i],
            0.06,
            0.65
          );
          s.position.set(0.04 * (i + 1), -0.03 * (i + 1), -0.05 - i * 0.045);
          s.rotation.z = (i + 1) * 0.015;
          root.add(s);
        }

        const stickers = [
          { x: 1.5, y: 0.9, z: 0.5, s: 0.55, rot: 0.3 },
          { x: -1.55, y: -0.7, z: 0.35, s: 0.42, rot: -0.4 },
          { x: 1.2, y: -1.1, z: 0.6, s: 0.38, rot: 0.6 },
        ];
        stickers.forEach((st, i) => {
          const m = makeSheet(
            st.s,
            st.s * 1.15,
            0.02,
            i === 1 ? brass : ivory,
            0.2,
            0.45
          );
          m.position.set(st.x, st.y, st.z);
          m.rotation.z = st.rot;
          root.add(m);
        });

        const shCanvas = document.createElement("canvas");
        shCanvas.width = 256;
        shCanvas.height = 256;
        const ctx = shCanvas.getContext("2d")!;
        const g = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
        g.addColorStop(0, "rgba(11,28,44,0.22)");
        g.addColorStop(0.5, "rgba(11,28,44,0.07)");
        g.addColorStop(1, "rgba(11,28,44,0)");
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, 256, 256);
        const shTex = new THREE.CanvasTexture(shCanvas);
        shadow = new THREE.Mesh(
          new THREE.PlaneGeometry(5.5, 5.5),
          new THREE.MeshBasicMaterial({
            map: shTex,
            transparent: true,
            depthWrite: false,
          })
        );
        shadow.rotation.x = -Math.PI / 2;
        shadow.position.y = -2.1;
        scene.add(shadow);

        let dragX = 0;
        let dragY = 0;
        let velX = 0;
        let velY = 0;
        let hovX = 0;
        let hovY = 0;
        let pointerDown: {
          x: number;
          y: number;
          lx: number;
          ly: number;
          t: number;
        } | null = null;
        let lastInteract = 0;

        const onPointerDown = (e: PointerEvent) => {
          pointerDown = {
            x: e.clientX,
            y: e.clientY,
            lx: e.clientX,
            ly: e.clientY,
            t: performance.now(),
          };
          velX = velY = 0;
          try {
            (e.target as Element).setPointerCapture?.(e.pointerId);
          } catch {}
        };

        const onPointerMove = (e: PointerEvent) => {
          if (pointerDown) {
            const now = performance.now();
            const dt = Math.max(8, now - pointerDown.t) / 1000;
            const dx = e.clientX - pointerDown.lx;
            const dy = e.clientY - pointerDown.ly;
            const k = 0.006;
            dragX += dx * k;
            dragY = Math.max(-0.9, Math.min(0.9, dragY + dy * k * 0.7));
            velX = velX * 0.4 + ((dx * k) / dt) * 0.6;
            velY = velY * 0.4 + ((dy * k * 0.7) / dt) * 0.6;
            pointerDown.lx = e.clientX;
            pointerDown.ly = e.clientY;
            pointerDown.t = now;
            lastInteract = now;
            return;
          }
          if (e.pointerType !== "mouse") return;
          const r = mount.getBoundingClientRect();
          hovX = (e.clientX - r.left) / r.width - 0.5;
          hovY = (e.clientY - r.top) / r.height - 0.5;
        };

        const onPointerUp = () => {
          pointerDown = null;
          lastInteract = performance.now();
        };

        const onLeave = () => {
          hovX = 0;
          hovY = 0;
        };

        mount.addEventListener("pointerdown", onPointerDown);
        mount.addEventListener("pointermove", onPointerMove);
        mount.addEventListener("pointerup", onPointerUp);
        mount.addEventListener("pointercancel", onPointerUp);
        mount.addEventListener("pointerleave", onLeave);
        cleanups.push(() => {
          mount.removeEventListener("pointerdown", onPointerDown);
          mount.removeEventListener("pointermove", onPointerMove);
          mount.removeEventListener("pointerup", onPointerUp);
          mount.removeEventListener("pointercancel", onPointerUp);
          mount.removeEventListener("pointerleave", onLeave);
        });

        const resize = () => {
          const w = mount.clientWidth;
          const h = mount.clientHeight;
          if (!w || !h || !renderer) return;
          renderer.setSize(w, h, false);
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
        };
        resize();
        const ro = new ResizeObserver(resize);
        ro.observe(mount);
        cleanups.push(() => ro.disconnect());

        let t0 = 0;
        let last = performance.now();
        let visible = true;

        const io = new IntersectionObserver(
          (entries) => {
            visible = entries[0]?.isIntersecting ?? true;
          },
          { rootMargin: "80px" }
        );
        io.observe(mount);
        cleanups.push(() => io.disconnect());

        const frame = (now: number) => {
          raf = requestAnimationFrame(frame);
          if (!visible || document.hidden) {
            last = now;
            return;
          }
          const dt = Math.min(0.05, (now - last) / 1000);
          last = now;
          t0 += dt;

          if (!pointerDown) {
            dragX += velX * dt;
            dragY = Math.max(-0.9, Math.min(0.9, dragY + velY * dt));
            velX *= Math.exp(-dt * 2.4);
            velY *= Math.exp(-dt * 2.8);
            if (now - lastInteract > 2800) {
              dragX *= Math.exp(-dt * 0.85);
              dragY *= Math.exp(-dt * 0.9);
            }
          }

          const idleYaw = prefersReduced ? 0 : Math.sin(t0 * 0.38) * 0.18;
          const idlePitch = prefersReduced
            ? 0
            : Math.sin(t0 * 0.29 + 1) * 0.06;
          const bob = prefersReduced ? 0 : Math.sin(t0 * 0.7) * 0.04;

          root.rotation.y = dragX + idleYaw + hovX * 0.45;
          root.rotation.x = dragY + idlePitch + hovY * 0.28;
          root.position.y = bob;

          shadow.position.y = -2.1 + bob * 0.3;
          shadow.material.opacity = 0.85 - Math.abs(root.rotation.x) * 0.15;

          camera.position.x = hovX * 0.25;
          camera.position.y = 0.55 + hovY * -0.15;
          camera.lookAt(0, 0, 0);

          renderer.render(scene, camera);
        };
        raf = requestAnimationFrame(frame);
        setReady(true);
      } catch (err) {
        console.warn("Hero3D failed to init", err);
      }
    })();

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      cleanups.forEach((fn) => fn());
      if (renderer) {
        renderer.dispose();
        if (renderer.domElement?.parentNode) {
          renderer.domElement.parentNode.removeChild(renderer.domElement);
        }
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="relative h-full w-full touch-none overflow-hidden"
      aria-hidden
    >
      {/* Soft fallback so the box never looks pure empty white */}
      {!ready && (
        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#F4F2EE] via-white to-[#EDE9E2]">
          <div className="h-24 w-20 rounded-xl bg-white shadow-md sm:h-32 sm:w-28" />
        </div>
      )}
    </div>
  );
}
