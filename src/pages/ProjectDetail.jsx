import { useParams, Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { projects } from '../data/projectsData'
import CustomCursor from '../components/CustomCursor'
import Navigation from '../components/Navigation'
import ContactSection from '../components/ContactSection'
import Footer from '../components/Footer'

const FEATURED_COVERS = new Set([
  '/flexstep-cover.png',
  '/ecogrid-cover.png',
  '/beheal-cover.jpg',
  '/lynk-sweets-cover.png',
  '/careloop-cover.png',
  '/buildr-cover.jpg',
])

export default function ProjectDetail() {
  const { slug } = useParams()
  const navigate = useNavigate()

  const projectIndex = projects.findIndex((p) => p.slug === slug || p.id === slug)
  const project = projects[projectIndex] || projects[0]

  const visualProjects = projects.filter((p) => FEATURED_COVERS.has(p.coverImage))
  const navPool = visualProjects.some((p) => p.slug === project.slug) ? visualProjects : projects
  const navIdx = navPool.findIndex((p) => p.slug === project.slug)
  const prevProject = navPool[(navIdx - 1 + navPool.length) % navPool.length]
  const nextProject = navPool[(navIdx + 1) % navPool.length]

  const cs = project.caseStudy || {}

  return (
    <div className="bg-[#050505] text-[#F5F5F5] font-sans antialiased selection:bg-[#EA5211] selection:text-white min-h-screen pt-24">
      <CustomCursor />
      <Navigation />

      <main className="max-w-6xl mx-auto px-6 sm:px-12 py-12 space-y-16">
        {/* Back Link & Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-8">
          <button
            onClick={() => navigate(-1)}
            className="group flex items-center gap-2 font-sans text-xs font-medium text-neutral-400 hover:text-white uppercase tracking-[0.2em] transition-colors cursor-pointer"
          >
            <span className="group-hover:-translate-x-1 transition-transform">←</span>
            <span>Back to Work</span>
          </button>
          
          <div className="flex items-center gap-4 font-sans text-xs font-medium text-neutral-400 uppercase tracking-[0.2em]">
            {project.behanceUrl && (
              <a
                href={project.behanceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-white/15 bg-white/[0.03] hover:bg-white/10 text-[10px] text-neutral-200 hover:text-white transition-colors"
              >
                <span>Behance</span>
                <span>↗</span>
              </a>
            )}
            <span className="text-[#EA5211] font-bold">CASE STUDY {project.id}</span>
            <span>/</span>
            <span>{project.year}</span>
          </div>
        </div>

        {project.presentationImage ? (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="w-full rounded-2xl sm:rounded-3xl overflow-hidden border border-white/10 shadow-2xl bg-[#09090b]"
          >
            <img
              src={project.presentationImage}
              alt={`${project.name} Case Study Presentation`}
              className="w-full h-auto block"
              decoding="async"
            />
          </motion.div>
        ) : (
        <>
        {/* Project Main Hero Title */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          <div className="flex flex-wrap items-center gap-3 font-sans text-xs font-medium">
            <span className="px-3.5 py-1 rounded-full bg-[#EA5211]/20 border border-[#EA5211]/40 text-[#EA5211] font-semibold tracking-wider">
              {project.category}
            </span>
            <span className="text-neutral-500">•</span>
            <span className="text-neutral-400">{project.client}</span>
          </div>

          <h1 className="text-4xl sm:text-7xl font-light text-white tracking-tight leading-[1.05]">
            {project.name}
          </h1>

          <p className="text-xl sm:text-2xl text-neutral-300 font-light leading-relaxed max-w-4xl">
            {project.subtitle}
          </p>

          {/* Quick Info Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-8 font-sans text-xs">
            <div className="p-4 rounded-2xl border border-white/10 bg-white/[0.02]">
              <span className="text-neutral-500 block uppercase tracking-wider mb-1 font-medium">Role</span>
              <span className="text-white font-medium">{project.role}</span>
            </div>
            <div className="p-4 rounded-2xl border border-white/10 bg-white/[0.02]">
              <span className="text-neutral-500 block uppercase tracking-wider mb-1 font-medium">Timeline</span>
              <span className="text-white font-medium">{project.timeline}</span>
            </div>
            <div className="p-4 rounded-2xl border border-white/10 bg-white/[0.02]">
              <span className="text-neutral-500 block uppercase tracking-wider mb-1 font-medium">Client</span>
              <span className="text-white font-medium">{project.client}</span>
            </div>
            <div className="p-4 rounded-2xl border border-white/10 bg-white/[0.02]">
              <span className="text-neutral-500 block uppercase tracking-wider mb-1 font-medium">Tools</span>
              <span className="text-white font-medium">{project.tools ? project.tools.join(', ') : 'Figma, Motion'}</span>
            </div>
          </div>
        </motion.div>

        {/* Cover Image or Interactive UI Preview */}
        {project.coverImage ? (
          <div className="w-full rounded-3xl overflow-hidden border border-white/10 shadow-2xl bg-neutral-900">
            <img 
              src={project.coverImage} 
              alt={project.name} 
              className="w-full h-auto object-cover max-h-[600px]"
            />
          </div>
        ) : (
          <div className={`w-full h-96 rounded-3xl border border-white/10 bg-gradient-to-br ${project.imageBg || 'from-neutral-900 to-black'} p-12 flex flex-col justify-center items-center text-center space-y-4 shadow-2xl relative overflow-hidden`}>
            <div className="w-20 h-20 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center text-2xl font-bold font-sans text-[#EA5211] shadow-xl">
              {project.id}
            </div>
            <h3 className="text-3xl font-light text-white">{project.name} Digital Prototype</h3>
            <p className="text-xs font-sans text-neutral-400 uppercase tracking-[0.2em] font-medium max-w-md">
              High-fidelity UI/UX design system & spatial interaction architecture
            </p>
          </div>
        )}

        {/* Deep Dive Case Study Content */}
        <div className="space-y-16 pt-8 border-t border-white/10">
          
          {/* Executive Overview */}
          {cs.overview && (
            <section className="space-y-4">
              <span className="font-sans text-xs text-[#EA5211] uppercase tracking-[0.2em] block font-semibold">
                01 // EXECUTIVE OVERVIEW
              </span>
              <h2 className="text-2xl sm:text-4xl font-light text-white">The Challenge & Vision</h2>
              <p className="text-lg text-neutral-300 font-light leading-relaxed">
                {cs.overview}
              </p>
            </section>
          )}

          {/* Problem & Solution Grid */}
          {cs.problem && (
            <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="p-8 rounded-3xl border border-red-500/20 bg-red-500/[0.02] space-y-4">
                <span className="font-sans text-xs text-red-400 uppercase tracking-[0.2em] block font-semibold">
                  THE PROBLEM
                </span>
                <p className="text-neutral-300 text-sm sm:text-base leading-relaxed font-light">
                  {cs.problem}
                </p>
              </div>

              {cs.finalOutcome && (
                <div className="p-8 rounded-3xl border border-emerald-500/20 bg-emerald-500/[0.02] space-y-4">
                  <span className="font-sans text-xs text-emerald-400 uppercase tracking-[0.2em] block font-semibold">
                    THE OUTCOME
                  </span>
                  <p className="text-neutral-300 text-sm sm:text-base leading-relaxed font-light">
                    {cs.finalOutcome}
                  </p>
                </div>
              )}
            </section>
          )}

          {/* Research & Key Insights */}
          {cs.insights && cs.insights.length > 0 && (
            <section className="space-y-6 p-8 rounded-3xl border border-white/10 bg-white/[0.015]">
              <span className="font-sans text-xs text-[#EA5211] uppercase tracking-[0.2em] block font-semibold">
                02 // RESEARCH & KEY INSIGHTS
              </span>
              {cs.research && (
                <p className="text-neutral-300 text-base font-light leading-relaxed">
                  {cs.research}
                </p>
              )}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
                {cs.insights.map((insight, idx) => (
                  <div key={idx} className="p-5 rounded-2xl border border-white/10 bg-black/40 space-y-2">
                    <span className="font-sans text-xs text-[#EA5211] font-bold">0{idx + 1}</span>
                    <p className="text-sm text-neutral-300 font-light leading-relaxed">{insight}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Process & Execution Steps */}
          <section className="space-y-8">
            <span className="font-sans text-xs text-[#EA5211] uppercase tracking-[0.2em] block font-semibold">
              03 // PROCESS & EXECUTION
            </span>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {cs.userJourney && (
                <div className="p-6 rounded-2xl border border-white/10 bg-white/[0.02] space-y-2">
                  <h4 className="font-sans text-xs text-neutral-400 uppercase tracking-[0.2em] font-medium">User Journey</h4>
                  <p className="text-sm text-neutral-200 font-light leading-relaxed">{cs.userJourney}</p>
                </div>
              )}
              {cs.visualDesign && (
                <div className="p-6 rounded-2xl border border-white/10 bg-white/[0.02] space-y-2">
                  <h4 className="font-sans text-xs text-neutral-400 uppercase tracking-[0.2em] font-medium">Visual Design System</h4>
                  <p className="text-sm text-neutral-200 font-light leading-relaxed">{cs.visualDesign}</p>
                </div>
              )}
              {cs.prototype && (
                <div className="p-6 rounded-2xl border border-white/10 bg-white/[0.02] space-y-2">
                  <h4 className="font-sans text-xs text-neutral-400 uppercase tracking-[0.2em] font-medium">Prototyping</h4>
                  <p className="text-sm text-neutral-200 font-light leading-relaxed">{cs.prototype}</p>
                </div>
              )}
              {cs.reflection && (
                <div className="p-6 rounded-2xl border border-white/10 bg-white/[0.02] space-y-2">
                  <h4 className="font-sans text-xs text-neutral-400 uppercase tracking-[0.2em] font-medium">Reflection</h4>
                  <p className="text-sm text-neutral-200 font-light leading-relaxed">{cs.reflection}</p>
                </div>
              )}
            </div>
          </section>

          {/* Full Case Study Presentation Showcase */}
          {(project.hdPresentationImage || project.fullCaseStudyImage) && (
            <section className="space-y-8 pt-12 border-t border-white/10">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="font-sans text-xs text-[#EA5211] uppercase tracking-[0.2em] font-semibold block mb-1">
                    04 // FULL DESIGN SYSTEM & CASE STUDY PRESENTATION
                  </span>
                  <h3 className="text-2xl font-light text-white font-sans">High-Definition Visual Artifacts</h3>
                </div>
                {project.fullCaseStudyImage && (
                  <a
                    href={project.fullCaseStudyImage}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 text-xs font-sans text-white uppercase tracking-wider transition-colors w-fit"
                  >
                    <span>Open Original Presentation</span>
                    <span>↗</span>
                  </a>
                )}
              </div>

              {/* HD Presentation Banner */}
              {project.hdPresentationImage && (
                <div className="w-full rounded-3xl overflow-hidden border border-white/10 shadow-2xl bg-[#09090b]">
                  <img
                    src={project.hdPresentationImage}
                    alt={`${project.name} HD Design System`}
                    className="w-full h-auto object-cover max-h-[700px] [image-rendering:high-quality]"
                  />
                </div>
              )}

              {/* Vertical Case Study Image (Centered in optimal width to prevent blur/pixelation) */}
              {project.fullCaseStudyImage && (
                <div className="max-w-xl mx-auto rounded-3xl overflow-hidden border border-white/10 shadow-2xl bg-[#09090b] p-2 sm:p-4">
                  <img
                    src={project.fullCaseStudyImage}
                    alt={`${project.name} Full Case Study Presentation`}
                    className="w-full h-auto object-contain rounded-2xl [image-rendering:high-quality]"
                    loading="lazy"
                  />
                </div>
              )}
            </section>
          )}
        </div>
        </>
        )}

        {/* Editorial Prev / Next Case Study Switcher */}
        <section className="pt-16 space-y-5">
          <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-500">
            <span>Continue Exploring</span>
            <Link
              to="/work"
              className="inline-flex items-center gap-1.5 text-neutral-400 hover:text-white transition-colors"
            >
              <span>All Work</span>
              <span>↗</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 border-t border-b border-white/10 divide-y md:divide-y-0 md:divide-x divide-white/10">
            {/* Previous Project */}
            <Link
              to={`/project/${prevProject.slug}`}
              className="group relative overflow-hidden py-8 sm:py-10 md:pr-10 flex flex-col justify-between gap-6 transition-colors"
            >
              {FEATURED_COVERS.has(prevProject.coverImage) && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-700"
                >
                  <img
                    src={prevProject.coverImage}
                    alt=""
                    className="w-full h-full object-cover scale-105 group-hover:scale-100 transition-transform duration-700 blur-[2px]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-[#050505]/70 to-[#050505]" />
                </div>
              )}

              <div className="relative z-10 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-500 group-hover:text-neutral-200 transition-colors">
                <span className="inline-flex items-center gap-2">
                  <span className="inline-block transition-transform duration-300 group-hover:-translate-x-1.5">←</span>
                  <span>Previous</span>
                </span>
                <span>{prevProject.id}</span>
              </div>

              <div className="relative z-10 flex items-center gap-5">
                {FEATURED_COVERS.has(prevProject.coverImage) && (
                  <div className="w-24 h-16 sm:w-32 sm:h-20 shrink-0 overflow-hidden border border-white/10 bg-[#0c0c0e]">
                    <img
                      src={prevProject.coverImage}
                      alt={prevProject.name}
                      className="w-full h-full object-cover grayscale-[40%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                    />
                  </div>
                )}
                <div className="min-w-0 space-y-1">
                  <h4 className="text-2xl sm:text-3xl font-light tracking-[-0.02em] text-neutral-200 group-hover:text-white transition-colors truncate">
                    {prevProject.name}
                  </h4>
                  <p className="text-xs font-light text-neutral-500 group-hover:text-neutral-300 transition-colors truncate">
                    {prevProject.category} · {prevProject.year}
                  </p>
                </div>
              </div>
            </Link>

            {/* Next Project */}
            <Link
              to={`/project/${nextProject.slug}`}
              className="group relative overflow-hidden py-8 sm:py-10 md:pl-10 flex flex-col justify-between gap-6 transition-colors"
            >
              {FEATURED_COVERS.has(nextProject.coverImage) && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-700"
                >
                  <img
                    src={nextProject.coverImage}
                    alt=""
                    className="w-full h-full object-cover scale-105 group-hover:scale-100 transition-transform duration-700 blur-[2px]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-l from-[#050505] via-[#050505]/70 to-[#050505]" />
                </div>
              )}

              <div className="relative z-10 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-500 group-hover:text-neutral-200 transition-colors">
                <span>{nextProject.id}</span>
                <span className="inline-flex items-center gap-2">
                  <span>Next</span>
                  <span className="inline-block transition-transform duration-300 group-hover:translate-x-1.5">→</span>
                </span>
              </div>

              <div className="relative z-10 flex items-center justify-between md:justify-end gap-5">
                <div className="min-w-0 space-y-1 md:text-right order-2 md:order-1">
                  <h4 className="text-2xl sm:text-3xl font-light tracking-[-0.02em] text-neutral-200 group-hover:text-white transition-colors truncate">
                    {nextProject.name}
                  </h4>
                  <p className="text-xs font-light text-neutral-500 group-hover:text-neutral-300 transition-colors truncate">
                    {nextProject.category} · {nextProject.year}
                  </p>
                </div>
                {FEATURED_COVERS.has(nextProject.coverImage) && (
                  <div className="w-24 h-16 sm:w-32 sm:h-20 shrink-0 overflow-hidden border border-white/10 bg-[#0c0c0e] order-1 md:order-2">
                    <img
                      src={nextProject.coverImage}
                      alt={nextProject.name}
                      className="w-full h-full object-cover grayscale-[40%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                    />
                  </div>
                )}
              </div>
            </Link>
          </div>
        </section>
      </main>

      <ContactSection />
      <Footer />
    </div>
  )
}
