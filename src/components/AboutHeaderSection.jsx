import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

const SERIF_FONT = "'Instrument Serif', Georgia, serif"

export default function AboutHeaderSection() {
  const [activeTab, setActiveTab] = useState('detailed') // 'corporate' | 'detailed'

  const portraits = [
    { src: '/kid-portrait.png', alt: 'Humanshu archive 01' },
    { src: '/kid-portrait-2.png', alt: 'Humanshu archive 02' },
    { src: '/kid-portrait-3.png', alt: 'Humanshu archive 03' },
    { src: '/kid-portrait-4.png', alt: 'Humanshu archive 04' },
    { src: '/kid-portrait-5.png', alt: 'Humanshu archive 05' },
    { src: '/glasses-portrait.png', alt: 'Humanshu archive 06' },
    { src: '/toy-camera-portrait.jpg', alt: 'Humanshu archive 07' },
  ]

  const duplicatedPortraits = [...portraits, ...portraits]

  return (
    <section className="w-full bg-[#050505] text-[#F5F5F5] py-10 sm:py-16 px-6 sm:px-12 lg:px-16 relative overflow-hidden">
      <div className="max-w-7xl mx-auto space-y-14 sm:space-y-20">
        {/* TOP ROW: Editorial Masthead + Monochrome Contact-Sheet Strip */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          {/* Top Left: Resume + Editorial Headline */}
          <div className="lg:col-span-5 space-y-5">
            <div className="flex items-center justify-between sm:justify-start sm:gap-6">
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-500">
                REEL 01 · ARCHIVE
              </span>
              <a
                href="/Humanshu-Araspure-Resume.pdf"
                download="Humanshu-Araspure-Resume.pdf"
                className="group inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-300 hover:text-white border-b border-white/20 hover:border-white pb-0.5 transition-colors duration-200 cursor-pointer"
              >
                <span>Download Resume</span>
                <ArrowUpRight className="w-3 h-3 text-neutral-400 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
              </a>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-[44px] font-light tracking-[-0.025em] leading-[1.08] text-neutral-300">
              Do you{' '}
              <span
                className="italic font-normal text-white text-[1.12em] tracking-normal"
                style={{ fontFamily: SERIF_FONT }}
              >
                really
              </span>{' '}
              want to
              <br />
              know the person{' '}
              <span
                className="italic font-normal text-white text-[1.12em] tracking-normal"
                style={{ fontFamily: SERIF_FONT }}
              >
                behind
              </span>{' '}
              the work?
            </h1>
          </div>

          {/* Top Right: Seamless Contact-Sheet Filmstrip */}
          <div className="lg:col-span-7 overflow-hidden relative">
            <div className="absolute left-0 top-0 bottom-0 w-10 bg-gradient-to-r from-[#050505] to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-10 bg-gradient-to-l from-[#050505] to-transparent z-10 pointer-events-none" />

            <motion.div
              className="flex items-center gap-3 w-max py-1"
              animate={{ x: ['0%', '-50%'] }}
              transition={{
                x: {
                  repeat: Infinity,
                  repeatType: 'loop',
                  duration: 28,
                  ease: 'linear',
                },
              }}
            >
              {duplicatedPortraits.map((item, idx) => (
                <div
                  key={idx}
                  className="group relative flex-shrink-0 w-24 h-32 sm:w-28 sm:h-40 overflow-hidden border border-white/10 hover:border-white/30 bg-[#0a0a0c] transition-colors duration-300"
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    className="w-full h-full object-cover grayscale contrast-125 group-hover:grayscale-0 group-hover:contrast-100 group-hover:scale-[1.04] transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent opacity-60 pointer-events-none" />
                  <span className="absolute bottom-1.5 left-2 font-mono text-[9px] tracking-[0.16em] text-white/50">
                    {String((idx % portraits.length) + 1).padStart(2, '0')}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Hairline Divider */}
        <div className="w-full border-t border-white/[0.08]" />

        {/* BOTTOM ROW: Editorial Story Switcher (Left) + Featured Portrait (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start pt-2">
          {/* Bottom Left: Two Option Buttons (Horizontal Side-by-Side) & Chat Bubbles */}
          <div className="lg:col-span-6 space-y-5 pt-2">
            <div className="flex flex-row items-center justify-between gap-8 sm:gap-12 lg:gap-16 font-sans text-xs sm:text-sm">
              <button
                onClick={() => setActiveTab('corporate')}
                onMouseEnter={() => setActiveTab('corporate')}
                className={`text-left font-medium uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                  activeTab === 'corporate'
                    ? 'text-neutral-100 font-semibold'
                    : 'text-neutral-500 hover:text-neutral-300'
                }`}
              >
                [NOPE, KEEP IT SHORT AND CORPORATE]
              </button>

              <button
                onClick={() => setActiveTab('detailed')}
                onMouseEnter={() => setActiveTab('detailed')}
                className={`text-right font-medium uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                  activeTab === 'detailed'
                    ? 'text-neutral-100 font-semibold'
                    : 'text-neutral-500 hover:text-neutral-300'
                }`}
              >
                [YES, THATS WHY I CLICKED THE &apos;ABOUT ME&apos; SECTION]
              </button>
            </div>

            {/* Dynamic Chat Bubbles based on active mode */}
            <div className="pt-2 w-full flex flex-col">
              {activeTab === 'corporate' ? (
                <motion.div
                  key="corporate"
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-3 flex flex-col items-start max-w-md mr-auto"
                >
                  {/* Left Question Bubble */}
                  <div className="self-start max-w-[85%] bg-[#27272a] text-neutral-200 font-sans font-semibold text-xs sm:text-sm px-4 py-2.5 rounded-2xl rounded-tl-sm shadow-xl">
                    What&apos;s your quick corporate summary?
                  </div>

                  {/* Right Answer Bubble */}
                  <div className="self-end max-w-[90%] bg-[#18181b] text-neutral-300 font-sans font-medium text-xs sm:text-sm leading-relaxed px-4 py-3 rounded-2xl rounded-tr-sm shadow-xl">
                    UI/UX Architect &amp; Product Designer specializing in scalable design systems, intuitive user journeys, and high-fidelity React apps.
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="detailed"
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-3 flex flex-col items-end max-w-md ml-auto"
                >
                  {/* Question Bubble */}
                  <div className="self-start max-w-[85%] bg-[#27272a] text-neutral-200 font-sans font-semibold text-xs sm:text-sm px-4 py-2.5 rounded-2xl rounded-tl-sm shadow-xl">
                    How did you get into design?
                  </div>

                  {/* Answer Bubble */}
                  <div className="self-end max-w-[95%] bg-[#18181b] text-neutral-300 font-sans font-medium text-xs sm:text-sm leading-relaxed px-4 py-3 rounded-2xl rounded-tr-sm shadow-xl">
                    Creativity has always come naturally to me. Ever since I was a kid, I loved sketching, experimenting with visuals, and noticing how everyday things are put together. Over time, that curiosity grew into a passion for crafting clean, meaningful digital experiences.
                  </div>
                </motion.div>
              )}
            </div>
          </div>

          {/* Bottom Right: Full Uncropped Vintage Portrait with Contact-Sheet Metadata */}
          <div className="lg:col-span-6 flex justify-start lg:justify-end">
            <figure className="w-full max-w-xl space-y-2.5">
              <div className="relative w-full overflow-hidden border border-white/10 bg-[#0a0a0c] shadow-2xl">
                <img
                  src="/toy-camera-portrait.jpg"
                  alt="Humanshu portrait with vintage camera"
                  className="w-full h-auto object-contain block"
                />
              </div>
              <figcaption className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-600">
                <span>FRAME 07 · 35MM</span>
                <span>HUMANSHU ARASPURE</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  )
}
