import { useRef } from "react";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { FaGithub } from "react-icons/fa";
import { FiArrowUpRight, FiCheck } from "react-icons/fi";

const ACCENT = "#8b1e3f";
const SPRING = { stiffness: 120, damping: 20, mass: 0.7 };

/** Small glass label that floats in front of the screenshots. */
const FloatingChip = ({ children, className, z, delay, reduced }) => (
  <motion.div
    aria-hidden
    className={`absolute rounded-xl border border-white/15 bg-black/70 px-3 py-2 text-[11px] font-semibold text-white shadow-2xl backdrop-blur-md sm:text-[12px] ${className}`}
    style={{ z }}
    animate={reduced ? undefined : { y: [0, -10, 0] }}
    transition={{ duration: 4.5, delay, repeat: Infinity, ease: "easeInOut" }}
  >
    {children}
  </motion.div>
);

const FeaturedProject = ({ project, canTilt, reduced, onOpen }) => {
  const stageRef = useRef(null);

  // Scroll: the stage lies back in 3D and stands up as it reaches the middle of the screen
  const { scrollYProgress } = useScroll({ target: stageRef, offset: ["start end", "center center"] });
  const scrollRotate = useTransform(scrollYProgress, [0, 1], [32, 0]);
  const scrollScale = useTransform(scrollYProgress, [0, 1], [0.86, 1]);

  // Mouse: the stage follows the cursor
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const tiltY = useSpring(useTransform(mx, [-0.5, 0.5], [-14, 14]), SPRING);
  const tiltX = useSpring(useTransform(my, [-0.5, 0.5], [10, -10]), SPRING);

  const onPointerMove = (e) => {
    if (!canTilt) return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onPointerLeave = () => {
    mx.set(0);
    my.set(0);
  };

  const reveal = (delay) =>
    reduced
      ? {}
      : {
          initial: { opacity: 0, y: 30 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.4 },
          transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
        };

  return (
    <div className="grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
      {/* ── Text ── */}
      <div className="order-2 lg:order-1">
        <motion.div {...reveal(0)} className="mb-5 flex flex-wrap items-center gap-3">
          <span
            className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[10px] font-semibold uppercase tracking-[3px]"
            style={{ borderColor: `${ACCENT}66`, color: "#f3c4d1", background: `${ACCENT}22` }}
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-75" style={{ background: ACCENT }} />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full" style={{ background: "#e64a75" }} />
            </span>
            Featured project
          </span>
          <span className="text-[12px] text-white/35">
            {project.year} · {project.subtitle}
          </span>
        </motion.div>

        <motion.h3 {...reveal(0.05)} className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
          {project.title}
        </motion.h3>

        <motion.p {...reveal(0.1)} className="mt-5 max-w-xl text-[15px] leading-[1.8] text-white/55 sm:text-base">
          {project.description}
        </motion.p>

        <motion.ul {...reveal(0.15)} className="mt-6 space-y-2.5">
          {project.highlights.map((h) => (
            <li key={h} className="flex items-start gap-3 text-[14px] text-white/75">
              <span
                className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full"
                style={{ background: `${ACCENT}33`, color: "#f3c4d1" }}
              >
                <FiCheck size={12} />
              </span>
              {h}
            </li>
          ))}
        </motion.ul>

        <motion.div {...reveal(0.2)} className="mt-6 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <span key={tech} className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[12px] text-white/65">
              {tech}
            </span>
          ))}
        </motion.div>

        <motion.div {...reveal(0.25)} className="mt-8 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => onOpen(project)}
            className="inline-flex items-center gap-2 rounded-2xl px-6 py-3.5 text-[12px] font-semibold uppercase tracking-wider text-white transition-transform duration-300 hover:-translate-y-0.5"
            style={{ background: `linear-gradient(135deg, ${ACCENT}, #5e1229)`, boxShadow: `0 10px 36px ${ACCENT}55` }}
          >
            Case study <FiArrowUpRight size={15} />
          </button>
          {project.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-2xl border border-white/10 px-5 py-3.5 text-[12px] font-semibold uppercase tracking-wider text-white/70 transition-colors duration-300 hover:border-[#8b1e3f] hover:text-white"
            >
              <FaGithub size={15} /> {link.label}
            </a>
          ))}
        </motion.div>
      </div>

      {/* ── 3D stage ── */}
      <div
        ref={stageRef}
        className="order-1 lg:order-2"
        style={{ perspective: 1400 }}
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
      >
        <motion.div
          style={
            reduced
              ? { transformStyle: "preserve-3d" }
              : { rotateX: scrollRotate, scale: scrollScale, transformStyle: "preserve-3d", transformOrigin: "50% 100%" }
          }
        >
          <motion.div
            className="relative mx-auto aspect-[16/12] w-full max-w-[680px]"
            style={{ rotateX: canTilt ? tiltX : 0, rotateY: canTilt ? tiltY : 0, transformStyle: "preserve-3d" }}
          >
            {/* Glow */}
            <div
              aria-hidden
              className="absolute inset-[12%] rounded-full blur-3xl"
              style={{ background: `${ACCENT}66`, transform: "translateZ(-140px)" }}
            />

            {/* Back screen */}
            <div
              className="absolute right-0 top-0 w-[74%] overflow-hidden rounded-xl border border-white/10 shadow-2xl"
              style={{ transform: "translateZ(-70px)", boxShadow: "0 30px 80px rgba(0,0,0,0.6)" }}
            >
              <img src={project.secondaryImage} alt="" loading="lazy" className="block w-full opacity-80" />
            </div>

            {/* Front screen with browser frame */}
            <div
              className="absolute bottom-0 left-0 w-[86%] overflow-hidden rounded-2xl border border-white/15 bg-[#0f172a]"
              style={{ transform: "translateZ(50px)", boxShadow: `0 40px 100px rgba(0,0,0,0.7), 0 0 0 1px ${ACCENT}33` }}
            >
              <div className="flex items-center gap-1.5 border-b border-white/10 bg-[#0b1120] px-3 py-2">
                <span className="h-2 w-2 rounded-full bg-[#ff5f57]" />
                <span className="h-2 w-2 rounded-full bg-[#febc2e]" />
                <span className="h-2 w-2 rounded-full bg-[#28c840]" />
                <span className="ml-3 truncate rounded-md bg-white/5 px-2 py-0.5 text-[9px] text-white/40 sm:text-[10px]">
                  switchsim / dashboard
                </span>
              </div>
              <img src={project.image} alt={`${project.title} dashboard`} loading="lazy" className="block w-full" />
            </div>

            {/* Floating labels */}
            <FloatingChip className="-left-2 top-[18%] sm:-left-6" z={120} delay={0} reduced={reduced}>
              <span className="text-[#4ade80]">●</span> 0110 · DE 39 = 00
            </FloatingChip>
            <FloatingChip className="-right-2 bottom-[34%] sm:-right-5" z={150} delay={1.2} reduced={reduced}>
              ⚡ 182 ms
            </FloatingChip>
            <FloatingChip className="bottom-[-4%] right-[18%]" z={100} delay={2.2} reduced={reduced}>
              <span style={{ color: "#f3a3b8" }}>TCP :8583</span> · ISO 8583
            </FloatingChip>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default FeaturedProject;
