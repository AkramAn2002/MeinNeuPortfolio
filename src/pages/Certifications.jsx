import { useState } from "react";
import { motion } from "framer-motion";
import { FaJava } from "react-icons/fa";
import { FiAward, FiExternalLink, FiRotateCw } from "react-icons/fi";
import { QRCodeSVG } from "qrcode.react";
import TiltCard from "../components/TiltCard";
import { certifications } from "../data/certificationsdata";
import { useMotionPrefs } from "../hooks/useMotionPrefs";

const ACCENT = "#8b1e3f";
const JAVA = "#f89820";

const face = "absolute inset-0 rounded-[28px] [backface-visibility:hidden] [-webkit-backface-visibility:hidden]";

/** Certificate card: 3D tilt on hover, flips on click or tap to show the details. */
const CertificationCard = ({ cert, index, canTilt, reduced }) => {
  const [flipped, setFlipped] = useState(false);
  const toggle = () => setFlipped((f) => !f);

  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 60, rotateY: index % 2 ? 25 : -25 }}
      whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.9, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
      style={{ perspective: 1200 }}
    >
      <TiltCard enabled={canTilt && !flipped} max={12} glare={false} className="rounded-[28px]">
        <motion.div
          role="button"
          tabIndex={0}
          onClick={toggle}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              toggle();
            }
          }}
          aria-pressed={flipped}
          aria-label={`${cert.subtitle} — ${flipped ? "show front" : "show details"}`}
          className="relative block aspect-[5/4] w-full cursor-pointer text-left outline-none focus-visible:ring-2 focus-visible:ring-[#8b1e3f] rounded-[28px] sm:aspect-[4/3]"
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={{ duration: reduced ? 0 : 0.8, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformStyle: "preserve-3d" }}
        >
          {/* ── Front ── */}
          <div className={`${face} overflow-hidden border border-white/10 bg-[#101010]`}>
            <div className="cert-holo absolute inset-0 opacity-60" />
            <div
              className="absolute -right-16 -top-16 h-56 w-56 rounded-full blur-3xl"
              style={{ background: `${JAVA}33` }}
            />
            <div
              className="absolute -bottom-20 -left-10 h-56 w-56 rounded-full blur-3xl"
              style={{ background: `${ACCENT}44` }}
            />

            <div className="relative flex h-full flex-col justify-between p-6 sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[3px] text-white/45">{cert.issuer}</p>
                  <p className="mt-1 text-[13px] font-semibold uppercase tracking-[2px] text-white/85 sm:text-[14px]">
                    {cert.title}
                  </p>
                </div>
                <div
                  className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl border sm:h-14 sm:w-14"
                  style={{ borderColor: `${JAVA}55`, background: `${JAVA}18`, color: JAVA }}
                >
                  <FaJava size={26} />
                </div>
              </div>

              <div className="flex items-end justify-between gap-4">
              <div className="flex items-end gap-3">
                <span
                  className="leading-none"
                  style={{
                    fontSize: "clamp(4.5rem, 16vw, 8rem)",
                    fontWeight: 700,
                    letterSpacing: "-0.06em",
                    color: "transparent",
                    WebkitTextStroke: `1.5px ${JAVA}`,
                    textShadow: `0 0 40px ${JAVA}33`,
                  }}
                >
                  {cert.version}
                </span>
                <span className="mb-3 text-[13px] font-semibold uppercase tracking-[3px] text-white/50">Java SE</span>
              </div>

              {cert.verifyUrl && (
                <a
                  href={cert.verifyUrl}
                  target="_blank"
                  rel="noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  onKeyDown={(e) => e.stopPropagation()}
                  aria-label={`Verify the ${cert.subtitle} certification on Oracle`}
                  className="group/qr mb-1 flex flex-shrink-0 flex-col items-center gap-1.5"
                  style={{ transform: "translateZ(30px)" }}
                >
                  <span className="rounded-xl bg-white p-1.5 shadow-lg transition-transform duration-300 group-hover/qr:scale-105">
                    <QRCodeSVG value={cert.verifyUrl} size={76} level="M" marginSize={0} className="h-[60px] w-[60px] sm:h-[76px] sm:w-[76px]" />
                  </span>
                  <span className="flex items-center gap-1 text-[9px] font-semibold uppercase tracking-[2px] text-white/50 group-hover/qr:text-white sm:text-[10px]">
                    Verify <FiExternalLink size={10} />
                  </span>
                </a>
              )}
              </div>

              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className="text-lg font-semibold text-white sm:text-xl">{cert.subtitle}</p>
                  <p className="mt-0.5 text-[12px] text-white/45">{cert.date}</p>
                </div>
                <span className="flex flex-shrink-0 items-center gap-1.5 text-[11px] text-white/35">
                  <FiRotateCw size={12} />
                  <span className="sm:hidden">Tap</span>
                  <span className="hidden sm:inline">Click for details</span>
                </span>
              </div>
            </div>
          </div>

          {/* ── Back ── */}
          <div
            className={`${face} flex flex-col justify-between border p-6 sm:p-8`}
            style={{
              transform: "rotateY(180deg)",
              borderColor: `${ACCENT}66`,
              background: `linear-gradient(145deg, #1a0a10 0%, #101010 60%)`,
            }}
          >
            <div>
              <div className="flex items-center gap-2" style={{ color: "#f3a3b8" }}>
                <FiAward size={16} />
                <span className="text-[10px] font-semibold uppercase tracking-[3px]">Certification details</span>
              </div>
              <p className="mt-4 text-xl font-semibold text-white sm:text-2xl">{cert.subtitle}</p>
              <p className="mt-3 text-[14px] leading-relaxed text-white/60">{cert.details}</p>
            </div>

            {cert.verifyUrl && (
              <a
                href={cert.verifyUrl}
                target="_blank"
                rel="noreferrer"
                onClick={(e) => e.stopPropagation()}
                onKeyDown={(e) => e.stopPropagation()}
                className="inline-flex w-fit items-center gap-2 rounded-xl border px-3 py-2 text-[12px] font-semibold text-white/85 transition-colors hover:text-white"
                style={{ borderColor: `${ACCENT}88`, background: `${ACCENT}22` }}
              >
                Verify on Oracle CertView <FiExternalLink size={12} />
              </a>
            )}

            <dl className="grid grid-cols-3 gap-3 border-t border-white/10 pt-5">
              <div>
                <dt className="text-[10px] uppercase tracking-widest text-white/35">Issued</dt>
                <dd className="mt-1 text-[13px] font-semibold text-white/85">{cert.date}</dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase tracking-widest text-white/35">Exam</dt>
                <dd className="mt-1 text-[13px] font-semibold text-white/85">{cert.exam ?? "Java SE " + cert.version}</dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase tracking-widest text-white/35">{cert.score ? "Score" : "Issuer"}</dt>
                <dd className="mt-1 text-[13px] font-semibold" style={{ color: cert.score ? "#4ade80" : "rgba(255,255,255,0.85)" }}>
                  {cert.score ?? cert.issuer}
                </dd>
              </div>
            </dl>
          </div>
        </motion.div>
      </TiltCard>
    </motion.div>
  );
};

const Certifications = () => {
  const { canTilt, reduced } = useMotionPrefs();

  return (
    <section id="certifications" className="relative w-full overflow-hidden px-5 py-20 sm:px-8 sm:py-28 lg:px-20 lg:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-[min(600px,140vw)] w-[min(600px,140vw)] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[130px]"
        style={{ background: `${JAVA}14` }}
      />

      <div className="relative z-10 mx-auto max-w-5xl">
        <div className="mb-14 text-center sm:mb-20">
          <p className="mb-3 text-xs uppercase tracking-[4px] text-[#8b1e3f] sm:mb-4 sm:text-sm sm:tracking-[6px]">Credentials</p>
          <h2 className="text-3xl font-bold sm:text-5xl md:text-6xl">Certifications</h2>
          <p className="mx-auto mt-4 max-w-xl text-sm text-gray-500 sm:text-base">
            Oracle Certified Professional on the two latest Java LTS versions.
          </p>
        </div>

        <div className="grid gap-6 sm:gap-8 md:grid-cols-2">
          {certifications.map((cert, i) => (
            <CertificationCard key={cert.id} cert={cert} index={i} canTilt={canTilt} reduced={reduced} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
