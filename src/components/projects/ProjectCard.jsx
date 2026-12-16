import { motion } from "framer-motion";
import { FaGithub } from "react-icons/fa";
import { FiArrowUpRight } from "react-icons/fi";
import TiltCard from "../TiltCard";

const ACCENT = "#8b1e3f";
const MAX_CHIPS = 4;

const ProjectCard = ({ project, index, canTilt, reduced, onOpen }) => {
  const extra = project.stack.length - MAX_CHIPS;

  return (
    <motion.article
      layout
      initial={reduced ? false : { opacity: 0, y: 70, rotateX: -28 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      exit={{ opacity: 0, scale: 0.92, transition: { duration: 0.25 } }}
      transition={{ duration: 0.85, delay: (index % 3) * 0.1, ease: [0.22, 1, 0.36, 1] }}
      style={{ perspective: 1100, transformOrigin: "50% 100%" }}
      className="h-full"
    >
      <TiltCard enabled={canTilt} max={9} className="group h-full rounded-[26px]">
        {/* Hover glow, pushed behind the card */}
        <div
          aria-hidden
          className="pointer-events-none absolute -inset-3 rounded-[32px] opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
          style={{ background: `${ACCENT}33`, transform: "translateZ(-40px)" }}
        />
        {/* Card surface */}
        <div
          aria-hidden
          className="absolute inset-0 rounded-[26px] border border-white/[0.07] bg-[#111111] transition-colors duration-500 group-hover:border-[#8b1e3f]/60"
        />

        <div className="relative flex h-full flex-col p-4 sm:p-5" style={{ transformStyle: "preserve-3d" }}>
          {/* Image — floats above the card */}
          <button
            type="button"
            onClick={() => onOpen(project)}
            className="relative block aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/[0.06] text-left"
            style={{ transform: "translateZ(45px)" }}
            aria-label={`Open ${project.title} details`}
          >
            <img
              src={project.image}
              alt={`${project.title} screenshot`}
              loading="lazy"
              className="h-full w-full object-cover object-top transition-transform duration-[900ms] ease-out group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
            <span className="absolute right-3 top-3 flex items-center gap-1.5">
              {project.status && (
                <span className="flex items-center gap-1.5 rounded-full bg-amber-400 px-2.5 py-1 text-[10px] font-bold tracking-wider text-black shadow-lg">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-black/70" />
                  {project.status}
                </span>
              )}
              <span className="rounded-full border border-white/15 bg-black/70 px-2.5 py-1 text-[10px] font-semibold tracking-wider text-white/90 backdrop-blur">
                {project.year}
              </span>
            </span>
            <span className="absolute bottom-3 left-3 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[3px] text-white/0 transition-all duration-500 group-hover:text-white/90">
              View project <FiArrowUpRight />
            </span>
          </button>

          {/* Text — floats a little less */}
          <div className="mt-5 flex flex-1 flex-col" style={{ transform: "translateZ(28px)" }}>
            <p className="text-[10px] font-semibold uppercase tracking-[3px]" style={{ color: ACCENT }}>
              {project.categories.join(" · ")}
            </p>
            <h3 className="mt-2 text-xl font-bold text-white sm:text-2xl">{project.title}</h3>
            <p className="mt-1 text-[13px] text-white/40">{project.subtitle}</p>
            <p className="mt-3 line-clamp-3 text-[14px] leading-relaxed text-white/55">{project.description}</p>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {project.stack.slice(0, MAX_CHIPS).map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-[11px] text-white/60"
                >
                  {tech}
                </span>
              ))}
              {extra > 0 && (
                <span className="rounded-full px-2 py-1 text-[11px] text-white/35">+{extra}</span>
              )}
            </div>

            <div className="mt-auto flex items-center gap-3 pt-6">
              <button
                type="button"
                onClick={() => onOpen(project)}
                className="flex-1 rounded-xl px-4 py-2.5 text-[12px] font-semibold uppercase tracking-wider text-white transition-transform duration-300 hover:-translate-y-0.5"
                style={{ background: `linear-gradient(135deg, ${ACCENT}, #5e1229)` }}
              >
                Details
              </button>
              {project.links.slice(0, 1).map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${project.title} on GitHub`}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 text-white/60 transition-colors duration-300 hover:border-[#8b1e3f] hover:text-white"
                >
                  <FaGithub size={16} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </TiltCard>
    </motion.article>
  );
};

export default ProjectCard;
