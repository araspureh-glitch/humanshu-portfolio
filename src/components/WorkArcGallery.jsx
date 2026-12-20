import { useEffect, useMemo } from "react";
import { ArrowDown } from "lucide-react";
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

export default function WorkArcGallery() {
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

  const scrollToArchive = () => {
    const el = document.getElementById("work");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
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
        cursor={
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#f2f2f2] text-[12px] font-semibold text-[#111111] shadow-[0_16px_36px_-12px_rgba(0,0,0,0.7)]">
            View
          </span>
        }
      >
        <div className="absolute inset-x-0 bottom-6 z-20 flex justify-center pointer-events-none">
          <button
            type="button"
            onPointerDown={(e) => e.stopPropagation()}
            onClick={scrollToArchive}
            className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/60 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-neutral-300 backdrop-blur-md transition-colors hover:border-white/35 hover:text-white cursor-pointer"
          >
            <span>All Case Studies</span>
            <ArrowDown className="h-3.5 w-3.5" />
          </button>
        </div>
      </ArcGallery>
    </div>
  );
}
