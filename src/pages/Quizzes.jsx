import { useState } from 'react'
import CustomCursor from '../components/CustomCursor'
import Navigation from '../components/Navigation'
import Footer from '../components/Footer'
import { SlidingPuzzleGallery } from '@/components/ui/sliding-puzzle-gallery'

const PUZZLE_ITEMS = [
  {
    src: '/quiz-unicorn.jpg',
    alt: 'Hamster riding a unicorn under a rainbow',
    title: 'Rainbow Ride',
    caption: 'Pure joy, zero thoughts, maximum rainbow.',
  },
  {
    src: '/quiz-chill-guy.jpg',
    alt: 'Chill guy standing in a sunset field',
    title: 'Just a Chill Guy',
    caption: 'Lowkey not even stressing about this puzzle.',
  },
  {
    src: '/quiz-spongebob.jpg',
    alt: 'SpongeBob in a dark hoodie sitting by a rainy window',
    title: 'Late Night Thoughts',
    caption: 'When the last two tiles refuse to line up.',
  },
  {
    src: '/quiz-shrek.jpg',
    alt: 'Shrek smirking closely',
    title: 'Ogre Mode',
    caption: 'Layers. Like an onion. Or a 4×4 sliding grid.',
  },
  {
    src: '/quiz-rabbit.jpg',
    alt: 'White rabbit pointing at a pocket watch',
    title: 'Tick Tock',
    caption: 'All roads lead to solving the final tile.',
  },
  {
    src: '/quiz-dafoe.jpg',
    alt: 'Man looking upward in disbelief',
    title: 'Looking Up',
    caption: 'Me staring at the 5×5 scramble.',
  },
]

export default function Quizzes() {
  const [gridSize, setGridSize] = useState(4)
  const [showNumbers, setShowNumbers] = useState(false)

  return (
    <div
      className="font-sans antialiased selection:bg-[#EA5211] selection:text-white min-h-screen pt-20 flex flex-col justify-between"
      style={{ background: 'var(--bg-primary)', color: 'var(--text-primary)' }}
    >
      <CustomCursor />
      <Navigation />

      <main className="flex-1 w-full bg-[#050505] text-[#F5F5F5] py-12 sm:py-20 px-6 sm:px-12 lg:px-16">
        <div className="max-w-5xl mx-auto space-y-12">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-white/10">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-400">
                <span className="w-1.5 h-1.5 rounded-full bg-[#EA5211]" />
                <span>Interactive Playground</span>
              </div>
              <h1 className="text-4xl sm:text-6xl font-light tracking-tight leading-[1.05] text-white">
                Visual Quizzes
              </h1>
              <p className="text-sm sm:text-base font-light text-neutral-400 max-w-xl leading-relaxed">
                Slide tiles with a click or your arrow keys to solve each frame.
              </p>
            </div>

            {/* Minimal Controls */}
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-wider">
              {[3, 4, 5].map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setGridSize(n)}
                  className={`px-3 py-1.5 rounded-full border transition-colors cursor-pointer ${
                    gridSize === n
                      ? 'border-white bg-white text-[#050505] font-semibold'
                      : 'border-white/15 text-neutral-400 hover:border-white/40 hover:text-white'
                  }`}
                >
                  {n}×{n}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setShowNumbers((v) => !v)}
                className={`px-3 py-1.5 rounded-full border transition-colors cursor-pointer ${
                  showNumbers
                    ? 'border-white/60 bg-white/10 text-white'
                    : 'border-white/15 text-neutral-400 hover:border-white/40 hover:text-white'
                }`}
              >
                Numbers: {showNumbers ? 'ON' : 'OFF'}
              </button>
            </div>
          </div>

          {/* Sliding Puzzle Gallery */}
          <div className="pt-2">
            <SlidingPuzzleGallery
              items={PUZZLE_ITEMS}
              size={gridSize}
              autoplay={false}
              hold={2400}
              moveDuration={150}
              shuffleMoves={gridSize === 3 ? 12 : gridSize === 5 ? 22 : 16}
              playable
              numbers={showNumbers}
              gap={4}
              className="max-w-4xl mx-auto"
            />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
