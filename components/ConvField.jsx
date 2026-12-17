"use client";
import { useEffect, useRef } from "react";

function hash(x, y) {
  let h = (Math.imul(x, 374761393) + Math.imul(y, 668265263)) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
}

function field(x, y, t) {
  const a =
    Math.sin(x * 0.13 + t * 0.35) +
    Math.sin(y * 0.17 - t * 0.27) +
    Math.sin((x + y) * 0.09 + t * 0.2);
  return ((a / 3 + 1) / 2) * 0.75 + hash(x, y) * 0.25;
}

/**
 * Grille de pixels balayée par un noyau de convolution 3×3.
 * Le noyau suit le doigt ou le curseur ; l'animation s'arrête quand l'en-tête n'est plus visible.
 */
export default function ConvField() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const host = canvas.closest("[data-field-host]") || canvas.parentElement;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let w = 0, h = 0, cols = 0, rows = 0, cell = 22;
    let levels = [], kernelRgb = "255,194,74";
    const pointer = { x: 0, y: 0, time: -1e9 };
    let raf = 0, last = 0, visible = true;
    const start = performance.now();

    function readColors() {
      const cs = getComputedStyle(document.documentElement);
      const accent = cs.getPropertyValue("--accent-rgb").trim() || "42,63,255";
      kernelRgb = cs.getPropertyValue("--kernel-rgb").trim() || "255,194,74";
      levels = Array.from({ length: 16 }, (_, i) =>
        `rgba(${accent},${(0.05 + 0.3 * Math.pow(i / 15, 2)).toFixed(3)})`
      );
    }

    function resize() {
      const rect = host.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width; h = rect.height;
      cell = w < 640 ? 18 : 22; // pixels plus petits sur téléphone
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(w / cell);
      rows = Math.ceil(h / cell);
      if (reduced) draw(2);
    }

    function draw(t) {
      ctx.clearRect(0, 0, w, h);

      // 1. la grille de pixels
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const v = field(x, y, t);
          ctx.fillStyle = levels[Math.min(15, Math.floor(v * 16))];
          ctx.fillRect(x * cell + 1, y * cell + 1, cell - 2, cell - 2);
        }
      }

      // 2. position du noyau : le doigt / curseur, sinon une trajectoire douce
      let kx, ky;
      if (!reduced && performance.now() - pointer.time < 1800) {
        kx = pointer.x; ky = pointer.y;
      } else {
        // En arabe (droite-à-gauche), la grille est visible à gauche
        const bias = document.documentElement.dir === "rtl" ? 0.36 : 0.64;
        kx = Math.round(cols * (bias + 0.28 * Math.sin(t * 0.21)));
        ky = Math.round(rows * (0.5 + 0.36 * Math.sin(t * 0.33 + 1.3)));
      }
      kx = Math.max(1, Math.min(cols - 2, kx));
      ky = Math.max(1, Math.min(rows - 2, ky));

      // 3. le noyau 3×3
      for (let dy = -1; dy <= 1; dy++) {
        for (let dx = -1; dx <= 1; dx++) {
          const v = field(kx + dx, ky + dy, t);
          ctx.fillStyle = `rgba(${kernelRgb},${(0.3 + 0.6 * v).toFixed(2)})`;
          ctx.fillRect((kx + dx) * cell + 1, (ky + dy) * cell + 1, cell - 2, cell - 2);
        }
      }
      ctx.strokeStyle = `rgba(${kernelRgb},0.95)`;
      ctx.lineWidth = 1.5;
      ctx.strokeRect((kx - 1) * cell + 0.5, (ky - 1) * cell + 0.5, cell * 3 - 1, cell * 3 - 1);
    }

    function frame(now) {
      if (!visible) { raf = 0; return; } // hors écran : on économise la batterie
      raf = requestAnimationFrame(frame);
      if (now - last < 33) return; // ~30 images/s
      last = now;
      draw((now - start) / 1000);
    }

    function startLoop() {
      if (!reduced && !raf) raf = requestAnimationFrame(frame);
    }

    function onMove(e) {
      const rect = canvas.getBoundingClientRect();
      pointer.x = Math.floor((e.clientX - rect.left) / cell);
      pointer.y = Math.floor((e.clientY - rect.top) / cell);
      pointer.time = performance.now();
    }

    readColors();
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(host);
    const mo = new MutationObserver(() => { readColors(); if (reduced) draw(2); });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) startLoop();
    });
    io.observe(host);
    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerdown", onMove);
    startLoop();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      mo.disconnect();
      io.disconnect();
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerdown", onMove);
    };
  }, []);

  return (
    <div className="absolute inset-0 -z-10" aria-hidden="true">
      <div className="field-x">
        <div className="field-y">
          <canvas ref={ref} className="block h-full w-full" />
        </div>
      </div>
    </div>
  );
}
