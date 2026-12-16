"use client";
import * as React from "react";

export function useScroll(threshold: number) {
  // Always initialize false to match SSR HTML and avoid React hydration
  // mismatches when reloading mid-page; sync actual scrollY after mount.
  const [scrolled, setScrolled] = React.useState(false);

  const onScroll = React.useCallback(() => {
    setScrolled(window.scrollY > threshold);
  }, [threshold]);

  React.useEffect(() => {
    const raf = window.requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, [onScroll]);

  return scrolled;
}
