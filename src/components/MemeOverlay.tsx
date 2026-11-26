import { motion } from 'framer-motion'
import type { MovieMeme } from '../data'
import { SmartImage } from './TiltCard'

export function MemeReactionCard({ meme }: { meme: MovieMeme }) {
  return (
    <motion.div
      initial={{ scale: 0.65, rotate: -6, opacity: 0 }}
      animate={{ scale: 1, rotate: [0, -3, 3, 0], opacity: 1 }}
      exit={{ scale: 0.8, opacity: 0 }}
      transition={{ type: 'spring', stiffness: 320, damping: 22 }}
      className="relative w-full max-w-md overflow-hidden rounded-3xl border-2 bg-slate-950 shadow-2xl"
      style={{
        borderColor: meme.accent,
        boxShadow: `0 0 60px ${meme.accent}55`,
      }}
    >
      {/* Top Cinema Strip */}
      <div className="flex items-center justify-between bg-black/80 px-4 py-2.5 text-[11px] font-black tracking-widest uppercase">
        <span style={{ color: meme.accent }}>🎬 {meme.movie}</span>
        <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-white">{meme.character}</span>
      </div>

      {/* Photo + Floating Sticker */}
      <div className="relative h-48 w-full overflow-hidden">
        <SmartImage
          src={meme.img}
          alt={meme.movie}
          fallbackGradient={`linear-gradient(135deg, ${meme.accent}, #0f172a)`}
          className="h-full w-full object-cover brightness-75 contrast-125"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent" />

        {/* Bouncing Sticker Badge */}
        <motion.div
          animate={{ rotate: [-8, 8, -8], scale: [1, 1.15, 1] }}
          transition={{ repeat: Infinity, duration: 1.1 }}
          className="absolute right-4 top-3 rounded-2xl border border-white/20 bg-black/75 px-3 py-1.5 text-3xl shadow-xl backdrop-blur-md"
        >
          {meme.sticker}
        </motion.div>

        {/* Subtitle Bar */}
        <div className="absolute bottom-3 left-4 right-4">
          <span
            className="inline-block rounded-md px-2 py-0.5 text-[10px] font-black tracking-wider text-slate-950 uppercase"
            style={{ backgroundColor: meme.accent }}
          >
            {meme.subtext}
          </span>
        </div>
      </div>

      {/* Iconic Movie Dialogue */}
      <div className="p-5 text-center">
        <p className="font-serif text-lg font-extrabold italic leading-snug text-white sm:text-xl">
          {meme.dialogue}
        </p>
      </div>
    </motion.div>
  )
}