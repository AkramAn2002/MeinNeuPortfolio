import { useState } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";

const SPRING = { stiffness: 180, damping: 18, mass: 0.6 };

/**
 * 3D card that tilts toward the cursor, with a soft light reflection.
 * Children can use `style={{ transform: "translateZ(40px)" }}` to float above it.
 * Pass `enabled={false}` on touch screens: the card then stays flat.
 */
const TiltCard = ({ children, enabled = true, max = 10, glare = true, className = "", style, ...rest }) => {
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);
  const [hovered, setHovered] = useState(false);

  const rotateX = useSpring(useTransform(y, [0, 1], [max, -max]), SPRING);
  const rotateY = useSpring(useTransform(x, [0, 1], [-max, max]), SPRING);
  const glareX = useTransform(x, (v) => `${v * 100}%`);
  const glareY = useTransform(y, (v) => `${v * 100}%`);
  const glareBg = useMotionTemplate`radial-gradient(520px circle at ${glareX} ${glareY}, rgba(255,255,255,0.13), transparent 45%)`;

  const onPointerMove = (e) => {
    if (!enabled) return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - r.left) / r.width);
    y.set((e.clientY - r.top) / r.height);
  };

  const onPointerLeave = () => {
    x.set(0.5);
    y.set(0.5);
    setHovered(false);
  };

  return (
    <motion.div
      {...rest}
      onPointerMove={onPointerMove}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={onPointerLeave}
      className={`relative ${className}`}
      style={{
        rotateX: enabled ? rotateX : 0,
        rotateY: enabled ? rotateY : 0,
        transformStyle: "preserve-3d",
        ...style,
      }}
    >
      {children}
      {glare && enabled && (
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
          style={{ background: glareBg, opacity: hovered ? 1 : 0, z: 60 }}
        />
      )}
    </motion.div>
  );
};

export default TiltCard;
