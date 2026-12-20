import { useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { projects } from '../data/projectsData'
import { WarpGrid } from '@/components/ui/warp-grid'

const AVAILABLE_WORK_IMAGES = new Set([
  '/flexstep-cover.png',
  '/ecogrid-cover.png',
  '/beheal-cover.jpg',
  '/seed-to-soul-cover.svg',
  '/careloop-cover.png',
  '/buildr-cover.jpg',
])

export default function SelectedWorkSection() {
  const navigate = useNavigate()

  const warpItems = useMemo(
    () =>
      projects
        .filter((project) => AVAILABLE_WORK_IMAGES.has(project.coverImage))
        .map((project) => ({
          src: project.coverImage,
          alt: `${project.name} — ${project.category}`,
          title: project.name,
          meta: `${project.category} · ${project.year}`,
          href: project.useInternalCaseStudy
            ? `/project/${project.slug}`
            : project.behanceUrl || `/project/${project.slug}`,
          slug: project.slug,
        })),
    [],
  )

  const handleItemClick = (item) => {
    if (item.slug) {
      navigate(`/project/${item.slug}`)
    }
  }

  return (
    <section
      id="work"
      className="relative z-10 w-full py-20 px-6 sm:px-12 lg:px-16 border-t"
      style={{
        background: 'var(--bg-primary)',
        color: 'var(--text-primary)',
        borderColor: 'var(--border-primary)',
      }}
    >
      <div className="max-w-7xl mx-auto space-y-14">
        {/* Section Header */}
        <div
          className="relative z-10 flex flex-col sm:flex-row sm:items-end justify-between pb-10 border-b gap-6"
          style={{ borderColor: 'var(--border-primary)' }}
        >
          <div>
            <div
              className="flex items-center gap-2.5 font-sans text-[11px] uppercase tracking-[0.18em] font-medium"
              style={{ color: 'var(--text-secondary)' }}
            >
              <span
                className="w-1.5 h-1.5 rounded-full animate-ping"
                style={{ background: 'var(--text-primary)' }}
              />
              <span>01 / FEATURED CASE STUDIES</span>
            </div>
            <h2
              className="text-4xl sm:text-6xl lg:text-7xl font-light tracking-tight mt-3 font-sans"
              style={{ color: 'var(--text-primary)' }}
            >
              Selected work
            </h2>
          </div>
          <p
            className="text-xs font-sans uppercase tracking-[0.18em] font-medium max-w-xs sm:text-right"
            style={{ color: 'var(--text-secondary)' }}
          >
            UI/UX · Graphic Design · Research
            <span
              className="block font-medium mt-1"
              style={{ color: 'var(--text-primary)' }}
            >
              2024 – 2026 ARCHIVE
            </span>
          </p>
        </div>

        {/* WebGL WarpGrid Animated Case Studies */}
        <WarpGrid
          items={warpItems}
          warp={1}
          aspect={16 / 10}
          onItemClick={handleItemClick}
        />
      </div>
    </section>
  )
}
