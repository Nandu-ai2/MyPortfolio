import React, { useEffect, useRef } from "react";
export function Motion() {
  const cursor = useRef(),
    progress = useRef();
  useEffect(() => {
    const media = matchMedia(
      "(prefers-reduced-motion: no-preference) and (pointer:fine)",
    );
    const ring = cursor.current;
    let x = 0,
      y = 0,
      cx = 0,
      cy = 0,
      frame,
      previous,
      visible = false;
    function follow() {
      cx += (x - cx) * 0.39;
      cy += (y - cy) * 0.39;
      ring.style.transform =
        "translate3d(" + cx + "px," + cy + "px,0) translate(-50%,-50%)";
      frame =
        Math.abs(cx - x) + Math.abs(cy - y) > 0.25
          ? requestAnimationFrame(follow)
          : 0;
    }
    function release() {
      if (previous) {
        previous.style.removeProperty("--rx");
        previous.style.removeProperty("--ry");
        previous = null;
      }
    }
    function clear() {
      release();
      visible = false;
      ring.className = "";
      cancelAnimationFrame(frame);
      frame = 0;
    }
    function move(e) {
      if (
        !media.matches ||
        e.pointerType === "touch" ||
        e.target.closest("dialog,input,textarea,select")
      )
        return clear();
      x = e.clientX;
      y = e.clientY;
      if (!visible) {
        cx = x;
        cy = y;
        visible = true;
      }
      const el = e.target.closest("button,a,summary,canvas");
      if (previous !== el) release();
      previous = el;
      const mode = el?.matches(".preview")
        ? "view"
        : el?.matches("canvas")
          ? "pulse"
          : el
            ? "hover"
            : "";
      ring.className = "on " + mode;
      if (el) {
        const r = el.getBoundingClientRect();
        const dx = (x - r.left) / r.width - 0.5,
          dy = (y - r.top) / r.height - 0.5;
        el.style.setProperty("--rx", dx);
        el.style.setProperty("--ry", dy);
      }
      if (!frame) frame = requestAnimationFrame(follow);
    }
    function scroll() {
      progress.current.style.transform =
        "scaleX(" +
        scrollY /
          Math.max(1, document.documentElement.scrollHeight - innerHeight) +
        ")";
      clear();
    }
    scroll();
    document.addEventListener("pointermove", move);
    document.documentElement.addEventListener("pointerleave", clear);
    window.addEventListener("scroll", scroll, { passive: true });
    window.addEventListener("blur", clear);
    media.addEventListener("change", clear);
    return () => {
      clear();
      document.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", clear);
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("blur", clear);
      media.removeEventListener("change", clear);
    };
  }, []);
  return (
    <>
      <div id="reading" ref={progress} aria-hidden="true" />
      <div id="pointer" ref={cursor} aria-hidden="true">
        <span>View ↗</span>
        <b>+</b>
      </div>
    </>
  );
}
