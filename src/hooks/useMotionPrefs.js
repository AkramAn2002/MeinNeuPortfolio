import { useEffect, useState } from "react";

/**
 * `canTilt`: the device has a precise pointer (mouse / trackpad) and the user
 * has not asked for reduced motion. Touch screens get the scroll animations
 * only, never the mouse-follow tilt.
 * `reduced`: the user prefers reduced motion.
 */
export function useMotionPrefs() {
  const [prefs, setPrefs] = useState({ canTilt: false, reduced: false });

  useEffect(() => {
    const hover = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () =>
      setPrefs({ canTilt: hover.matches && !reduce.matches, reduced: reduce.matches });

    update();
    hover.addEventListener("change", update);
    reduce.addEventListener("change", update);
    return () => {
      hover.removeEventListener("change", update);
      reduce.removeEventListener("change", update);
    };
  }, []);

  return prefs;
}
