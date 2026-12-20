import { useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { ArcGallery } from "@/components/ui/arc-gallery";
import { projects } from "../data/projectsData";

const AVAILABLE_WORK_IMAGES = new Set([
  "/flexstep-cover.png",
  "/ecogrid-cover.png",
  "/beheal-cover.jpg",
  "/seed-to-soul-cover.svg",
  "/careloop-cover.png",
  "/buildr-cover.jpg",
]);

export default function HomeWorkGallery() {
  useEffect(() => {
    if (typeof document !== "undefined" && !document.getElementById("arc-gallery-fonts")) {
      const style = document.createElement("style");
      style.id = "arc-gallery-fonts";
      style.textContent =
        "@import url('https://fonts.googleapis.com/css2?family=Host+Grotesk:wght@300..800&display=swap'); .rh-host-grotesk { font-family: 'Host Grotesk', 'Plus Jakarta Sans', sans-serif; }";
      document.head.appendChild(style);
    }
  }, []);

  const items = useMemo(
    () =>
      projects
        .filter((project) => AVAILABLE_WORK_IMAGES.has(project.coverImage))
        .map((project) => ({
          image: project.coverImage,
          title: project.name,
          caption: project.subtitle,
          href: project.useInternalCaseStudy
            ? `/project/${project.slug}`
            : project.behanceUrl || `/project/${project.slug}`,
        })),
    [],
  );

  return (
    <section
      id="selected-work"
      className="w-full bg-[#050505] text-[#F5F5F5] pt-16 sm:pt-24 pb-8 border-t border-white/[0.08] overflow-hidden"
    >
      {/* Editorial Heading & Subtext */}
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 pb-6 sm:pb-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-3 max-w-2xl">
          <div className="inline-flex items-center gap-2.5 font-sans text-[11px] text-neutral-400 uppercase tracking-[0.18em] font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-white/80" />
            <span>02 / SELECTED WORK</span>
          </div>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-light tracking-tight leading-[1.06] text-white">
            Selected Work
          </h2>

          <p className="text-sm sm:text-base font-light text-neutral-400 leading-relaxed max-w-xl">
            Recent product interfaces, dashboards, and mobile experiences. Drag
            across the strip or click any project to view the full case study.
          </p>
        </div>

        <Link
          to="/work"
          className="group inline-flex items-center gap-2 self-start md:self-end rounded-full border border-white/15 px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.18em] text-neutral-300 hover:border-white/40 hover:text-white transition-colors duration-200"
        >
          <span>All Case Studies</span>
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </div>

      {/* Interactive WebGL Arc Gallery */}
      <div className="rh-host-grotesk relative w-full bg-[#050505] text-[#f2f2f2]">
        <ArcGallery
          items={items}
          curve={1}
          split={1}
          parallax={0.6}
          ratio={1.58}
          accent="#f2f2f2"
          ink="rgba(242,242,242,0.66)"
          titleWeight={400}
          captionWeight={300}
          captureVerticalWheel={false}
          panelClassName="h-[460px] sm:h-[540px] lg:h-[600px]"
          cursor={
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#f2f2f2] text-[12px] font-semibold text-[#111111] shadow-[0_16px_36px_-12px_rgba(0,0,0,0.7)]">
              View
            </span>
          }
        />

        {/* Smooth black fade gradients on both edges */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-20 w-20 sm:w-36 lg:w-52 bg-gradient-to-r from-[#050505] via-[#050505]/70 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-20 w-20 sm:w-36 lg:w-52 bg-gradient-to-l from-[#050505] via-[#050505]/70 to-transparent"
        />
      </div>
    </section>
  );
}
