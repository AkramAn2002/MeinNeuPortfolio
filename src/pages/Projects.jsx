import { useCallback, useMemo, useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { FaGithub } from "react-icons/fa";
import { projects } from "../data/projectsdata";
import { useMotionPrefs } from "../hooks/useMotionPrefs";
import FeaturedProject from "../components/projects/FeaturedProject";
import ProjectCard from "../components/projects/ProjectCard";
import ProjectModal from "../components/projects/ProjectModal";

const ACCENT = "#8b1e3f";
const ALL = "All";

const Projects = () => {
  const { canTilt, reduced } = useMotionPrefs();
  const [filter, setFilter] = useState(ALL);
  const [opened, setOpened] = useState(null);
  const close = useCallback(() => setOpened(null), []);

  const categories = useMemo(
    () => [ALL, ...new Set(projects.flatMap((p) => p.categories))],
    [],
  );
  const matches = (p) => filter === ALL || p.categories.includes(filter);
  const featured = projects.find((p) => p.featured);
  const showFeatured = featured && matches(featured);
  const others = projects.filter((p) => !p.featured && matches(p));

  return (
    <section id="projects" className="relative w-full overflow-hidden px-5 py-20 sm:px-8 sm:py-28 lg:px-20 lg:py-32">
      {/* ── Background: glow + moving 3D grid floor ── */}
      <div aria-hidden className="pointer-events-none absolute inset-0 z-0">
        <div
          className="absolute left-1/2 top-[8%] h-[min(720px,150vw)] w-[min(720px,150vw)] -translate-x-1/2 rounded-full blur-[120px]"
          style={{ background: `${ACCENT}22` }}
        />
        <div className="projects-floor absolute inset-x-0 bottom-0 h-[55%]">
          <div className="projects-floor-grid" />
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* ── Header ── */}
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.25, 1, 0.3, 1] }}
          className="mb-12 flex flex-col gap-8 sm:mb-16 lg:mb-20 lg:flex-row lg:items-end lg:justify-between"
        >
          <div>
            <div className="mb-4 flex items-center gap-3">
              <div className="h-px w-8 sm:w-10" style={{ background: ACCENT }} />
              <span className="text-[10px] font-semibold uppercase tracking-[4px] sm:text-[11px] sm:tracking-[5px]" style={{ color: ACCENT }}>
                Selected work · {String(projects.length).padStart(2, "0")}
              </span>
            </div>
            <h2
              className="leading-none"
              style={{ fontSize: "clamp(2.75rem, 10vw, 6rem)", fontWeight: 300, letterSpacing: "-0.04em" }}
            >
              <span className="block text-white/95">My</span>
              <span
                className="mt-1 block"
                style={{ color: "transparent", WebkitTextStroke: "1px rgba(139,30,63,0.9)", fontWeight: 500, letterSpacing: "-0.02em" }}
              >
                PROJECTS
              </span>
            </h2>
          </div>

          {/* Filters */}
          <LayoutGroup id="project-filters">
            <div className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0" role="tablist" aria-label="Filter projects">
              {categories.map((cat) => {
                const active = cat === filter;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(cat)}
                    className={`relative flex-shrink-0 rounded-full px-4 py-2 text-[12px] font-semibold tracking-wide transition-colors duration-300 ${
                      active ? "text-white" : "text-white/45 hover:text-white/80"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="filter-pill"
                        className="absolute inset-0 rounded-full"
                        style={{ background: `linear-gradient(135deg, ${ACCENT}, #5e1229)`, boxShadow: `0 6px 24px ${ACCENT}55` }}
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                    {!active && <span className="absolute inset-0 rounded-full border border-white/10" />}
                    <span className="relative">{cat}</span>
                  </button>
                );
              })}
            </div>
          </LayoutGroup>
        </motion.div>

        {/* ── Featured ── */}
        <AnimatePresence mode="wait">
          {showFeatured && (
            <motion.div
              key="featured"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.2 } }}
              className="mb-20 sm:mb-28"
            >
              <FeaturedProject project={featured} canTilt={canTilt} reduced={reduced} onOpen={setOpened} />
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── Grid ── */}
        {others.length > 0 && (
          <motion.div layout className={`grid gap-6 sm:grid-cols-2 lg:gap-7 ${others.length % 2 === 0 ? "lg:grid-cols-2" : "lg:grid-cols-3"}`}>
            <AnimatePresence mode="popLayout">
              {others.map((project, i) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={i}
                  canTilt={canTilt}
                  reduced={reduced}
                  onOpen={setOpened}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        )}

        {/* ── More on GitHub ── */}
        <div className="mt-14 flex justify-center sm:mt-20">
          <a
            href="https://github.com/AkramAn2002"
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.02] px-6 py-3 text-[13px] font-medium text-white/60 transition-all duration-300 hover:border-[#8b1e3f] hover:text-white"
          >
            <FaGithub size={16} />
            More projects on GitHub
            <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </a>
        </div>
      </div>

      <ProjectModal project={opened} onClose={close} />
    </section>
  );
};

export default Projects;
