"use client";

import { useCallback, useState } from "react";
import { animate } from "framer-motion";

export function useFlyToCart() {
  const [flying, setFlying] = useState(false);

  const fly = useCallback((buttonEl: HTMLElement, image: string, onDone: () => void) => {
    const cart = document.getElementById("cart-icon");
    if (!cart) {
      onDone();
      return;
    }

    const from = buttonEl.getBoundingClientRect();
    const to = cart.getBoundingClientRect();
    const startX = from.left + from.width / 2 - 24;
    const startY = from.top + from.height / 2 - 24;
    const endX = to.left + to.width / 2 - 24;
    const endY = to.top + to.height / 2 - 24;

    const dx = endX - startX;
    const dy = endY - startY;
    const dist = Math.hypot(dx, dy) || 1;
    const px = -dy / dist;
    const py = dx / dist;
    const bulge = Math.min(56, dist * 0.14);
    const midX = (startX + endX) / 2 + px * bulge;
    const midY = (startY + endY) / 2 + py * bulge;

    const wrap = document.createElement("div");
    wrap.style.cssText = `
      position:fixed;z-index:9999;width:48px;height:48px;
      pointer-events:none;left:${startX}px;top:${startY}px;
    `;

    const trail = document.createElement("div");
    trail.style.cssText = `
      position:absolute;inset:0;border-radius:9999px;
      background:radial-gradient(circle, rgba(5,102,141,0.18) 0%, rgba(5,102,141,0) 72%);
      transform:scale(1.1);
    `;

    const el = document.createElement("img");
    el.src = image;
    el.style.cssText = `
      position:absolute;inset:0;width:48px;height:48px;border-radius:9999px;
      object-fit:cover;box-shadow:0 10px 24px rgba(0,0,0,0.2);
      border:2px solid rgba(255,255,255,0.92);
    `;

    wrap.appendChild(trail);
    wrap.appendChild(el);
    document.body.appendChild(wrap);
    setFlying(true);

    animate(
      wrap,
      {
        left: [startX, midX, endX],
        top: [startY, midY, endY],
        scale: [0.92, 1.02, 0.32],
        rotate: [0, 5, 0],
        opacity: [1, 1, 0],
      },
      {
        type: "tween",
        duration: 1.05,
        times: [0, 0.48, 1],
        ease: [0.22, 0.61, 0.36, 1],
        onComplete: () => {
          wrap.remove();
          setFlying(false);
          animate(
            cart,
            { scale: [1, 1.14, 1], rotate: [0, -6, 0] },
            {
              type: "tween",
              duration: 0.42,
              times: [0, 0.45, 1],
              ease: [0.34, 1.56, 0.64, 1],
            },
          );
          const burst = document.createElement("div");
          burst.style.cssText = `
          position:fixed;z-index:9998;pointer-events:none;
          width:16px;height:16px;border-radius:9999px;background:#bfd200;
          left:${to.left + to.width / 2 - 8}px;top:${to.top + to.height / 2 - 8}px;
          box-shadow:0 0 0 0 rgba(191,210,0,0.5);
        `;
          document.body.appendChild(burst);
          animate(
            burst,
            {
              scale: [0.4, 1.6],
              opacity: [0.9, 0],
              boxShadow: [
                "0 0 0 0 rgba(191,210,0,0.55)",
                "0 0 0 22px rgba(191,210,0,0)",
              ],
            },
            {
              duration: 0.4,
              ease: "easeOut",
              onComplete: () => burst.remove(),
            },
          );
          onDone();
        },
      },
    );
  }, []);

  return { fly, flying };
}
