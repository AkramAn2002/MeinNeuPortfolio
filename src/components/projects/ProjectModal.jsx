import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FaGithub } from "react-icons/fa";
import { FiCheck, FiX } from "react-icons/fi";

const ACCENT = "#8b1e3f";

const ProjectModal = ({ project, onClose }) => {
  useEffect(() => {
    if (!project) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="backdrop"
          className="fixed inset-0 z-[100] flex items-end justify-center bg-black/75 backdrop-blur-md sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          style={{ perspective: 1400 }}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={project.title}
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, y: 80, rotateX: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
            exit={{ opacity: 0, y: 60, rotateX: 10, scale: 0.97 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-t-[28px] border border-white/10 bg-[#111111] sm:rounded-[28px]"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/60 text-white/70 backdrop-blur transition-colors hover:text-white"
            >
              <FiX size={18} />
            </button>

            <div className="relative aspect-[16/9] overflow-hidden">
              <img src={project.image} alt={`${project.title} screenshot`} className="h-full w-full object-cover object-top" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-transparent" />
            </div>

            <div className="relative px-5 pb-8 pt-6 sm:px-10 sm:pb-10">
              <p className="text-[10px] font-semibold uppercase tracking-[3px]" style={{ color: ACCENT }}>
                {project.categories.join(" · ")} · {project.year}
                {project.status && <span className="ml-2 rounded-full bg-amber-400 px-2 py-0.5 text-black">{project.status}</span>}
              </p>
              <h3 className="mt-2 text-3xl font-bold text-white sm:text-4xl">{project.title}</h3>
              <p className="mt-1 text-[14px] text-white/45">{project.subtitle}</p>

              <p className="mt-6 text-[15px] leading-[1.85] text-white/70">{project.moreDetails}</p>

              {project.highlights?.length > 0 && (
                <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                  {project.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5 text-[14px] text-white/75">
                      <FiCheck className="mt-1 flex-shrink-0" style={{ color: "#e64a75" }} />
                      {h}
                    </li>
                  ))}
                </ul>
              )}

              <div className="mt-7 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span key={tech} className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[12px] text-white/65">
                    {tech}
                  </span>
                ))}
              </div>

              {project.secondaryImage && (
                <img
                  src={project.secondaryImage}
                  alt={`${project.title} detail screen`}
                  loading="lazy"
                  className="mt-8 w-full rounded-2xl border border-white/10"
                />
              )}

              {project.links.length === 0 && (
                <p className="mt-8 text-[13px] text-white/45">Source code will be published on GitHub when the first version is ready.</p>
              )}
              <div className="mt-8 flex flex-wrap gap-3">
                {project.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-2xl px-5 py-3 text-[12px] font-semibold uppercase tracking-wider text-white"
                    style={{ background: `linear-gradient(135deg, ${ACCENT}, #5e1229)` }}
                  >
                    <FaGithub size={15} /> {link.label}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ProjectModal;
