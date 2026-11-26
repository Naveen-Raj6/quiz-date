import { useMemo, useState } from 'react'
import { motion, Reorder } from 'framer-motion'
import { GripVertical, RotateCcw, CheckCircle2, Sparkles } from 'lucide-react'
import type { Q } from '../data'
import { sfx } from '../sound'
import { SmartImage } from './TiltCard'

const shuffle = <T,>(arr: T[]) => [...arr].sort(() => Math.random() - 0.5)

type QuizComponentProps = { q: Q; onResult: (ok: boolean) => void }

export function ClueOrMcqGame({ q, onResult }: QuizComponentProps) {
  const opts = useMemo(() => shuffle(q.options!), [q])
  return (
    <div className="space-y-5">
      {q.images && (
        <div className={`grid gap-4 ${q.images.length > 1 ? 'sm:grid-cols-2' : 'grid-cols-1'}`}>
          {q.images.map((im, i) => (
            <div
              key={i}
              className="group relative overflow-hidden rounded-2xl border border-cyan-400/30 bg-slate-950"
            >
              <SmartImage
                src={im.url}
                alt={im.label}
                fallbackGradient={im.fallbackGradient}
                className="h-44 w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent px-3 py-2 text-xs font-extrabold tracking-widest text-cyan-300 uppercase">
                {im.label}
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="grid gap-3">
        {opts.map((opt, idx) => (
          <motion.button
            key={opt}
            whileHover={{ x: 6, scale: 1.01 }}
            whileTap={{ scale: 0.98 }}
            onMouseEnter={() => sfx.play('hover')}
            onClick={() => {
              sfx.play('click')
              onResult(opt === q.answer)
            }}
            className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-left font-semibold text-slate-100 transition hover:border-cyan-400/60 hover:bg-cyan-400/10 hover:shadow-[0_0_25px_rgba(34,211,238,0.2)]"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-cyan-400/40 bg-cyan-500/10 font-mono text-xs font-bold text-cyan-300">
              {String.fromCharCode(65 + idx)}
            </span>
            <span>{opt}</span>
          </motion.button>
        ))}
      </div>
    </div>
  )
}

export function FillBlankGame({ q, onResult }: QuizComponentProps) {
  const [val, setVal] = useState('')
  const submit = () => {
    if (!val.trim()) return
    sfx.play('click')
    const ok = q.answers!.includes(val.trim().toLowerCase())
    if (!ok) setVal('')
    onResult(ok)
  }

  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      <input
        autoFocus
        value={val}
        onChange={(e) => setVal(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && submit()}
        placeholder="Enter decrypted answer..."
        className="min-h-13 flex-1 rounded-2xl border border-fuchsia-400/40 bg-slate-950/90 px-4 text-lg font-medium text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
      />
      <motion.button
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.96 }}
        onClick={submit}
        className="rounded-2xl bg-gradient-to-r from-fuchsia-600 to-cyan-500 px-7 py-3.5 font-extrabold text-white shadow-lg shadow-fuchsia-500/25"
      >
        Unlock
      </motion.button>
    </div>
  )
}

export function ScrambleGame({ q, onResult }: QuizComponentProps) {
  const letters = useMemo(() => shuffle(q.answer!.split('')), [q])
  const [picked, setPicked] = useState<number[]>([])
  const word = picked.map((i) => letters[i]).join('')

  return (
    <div>
      <div className="mb-5 flex min-h-16 items-center justify-center rounded-2xl border border-fuchsia-400/40 bg-slate-950/90 px-4 font-mono text-2xl font-black tracking-[0.35em] text-cyan-300">
        {word || <span className="text-xs font-normal tracking-normal text-slate-500">Tap letter tiles to forge the word</span>}
      </div>

      <div className="mb-6 flex flex-wrap justify-center gap-2.5">
        {letters.map((ch, idx) => {
          const used = picked.includes(idx)
          return (
            <motion.button
              key={idx}
              whileHover={used ? {} : { y: -3, scale: 1.06 }}
              whileTap={used ? {} : { scale: 0.92 }}
              disabled={used}
              onClick={() => {
                sfx.play('click')
                setPicked([...picked, idx])
              }}
              className="h-13 w-13 rounded-xl border border-cyan-400/40 bg-cyan-500/10 font-mono text-xl font-black text-white shadow transition hover:border-fuchsia-400 disabled:opacity-20"
            >
              {ch}
            </motion.button>
          )
        })}
      </div>

      <div className="flex justify-center gap-3">
        <button
          onClick={() => {
            sfx.play('click')
            setPicked(picked.slice(0, -1))
          }}
          className="flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-bold text-slate-300 hover:bg-white/10"
        >
          <RotateCcw size={15} /> Undo
        </button>
        <button
          onClick={() => {
            sfx.play('click')
            const ok = word === q.answer
            if (!ok) setPicked([])
            onResult(ok)
          }}
          className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-lime-500 to-emerald-500 px-6 py-2.5 text-sm font-extrabold text-slate-950 shadow-lg"
        >
          <CheckCircle2 size={16} /> Verify Cipher
        </button>
      </div>
    </div>
  )
}

export function DragOrderGame({ q, onResult }: QuizComponentProps) {
  const initialTokens = useMemo(() => shuffle(q.answer!.split(' ')), [q])
  const [items, setItems] = useState<string[]>(initialTokens)

  return (
    <div>
      <p className="mb-3 text-xs font-semibold text-cyan-300">
        Drag and reorder the blocks from top to bottom to form the secret sentence:
      </p>
      <Reorder.Group axis="y" values={items} onReorder={setItems} className="mb-5 space-y-2.5">
        {items.map((token) => (
          <Reorder.Item
            key={token}
            value={token}
            onDragStart={() => sfx.play('hover')}
            className="flex cursor-grab items-center justify-between rounded-xl border border-fuchsia-400/35 bg-slate-900/90 px-4 py-3 font-mono text-sm font-extrabold tracking-wider text-white shadow active:cursor-grabbing active:border-cyan-400"
          >
            <span>{token}</span>
            <GripVertical size={18} className="text-slate-400" />
          </Reorder.Item>
        ))}
      </Reorder.Group>

      <button
        onClick={() => {
          sfx.play('click')
          onResult(items.join(' ') === q.answer)
        }}
        className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-fuchsia-600 to-cyan-500 py-3.5 font-extrabold text-white shadow-lg"
      >
        <Sparkles size={17} /> Submit Decoded Sequence
      </button>
    </div>
  )
}

export function VisualMatchGame({ q, onResult }: QuizComponentProps) {
  const pairs = q.pairs!
  const rightLabels = useMemo(() => shuffle(pairs.map((p) => p.label)), [q])
  const [selectedLeft, setSelectedLeft] = useState<number | null>(null)
  const [matched, setMatched] = useState<string[]>([])

  const handleRightTap = (label: string) => {
    if (selectedLeft === null || matched.includes(label)) return
    sfx.play('click')
    if (pairs[selectedLeft].label === label) {
      const next = [...matched, label]
      setMatched(next)
      setSelectedLeft(null)
      if (next.length === pairs.length) onResult(true)
    } else {
      setSelectedLeft(null)
      onResult(false)
    }
  }

  return (
    <div className="grid grid-cols-2 gap-4">
      <div className="space-y-3">
        {pairs.map((item, idx) => {
          const isDone = matched.includes(item.label)
          const isSelected = selectedLeft === idx
          return (
            <button
              key={item.label}
              disabled={isDone}
              onClick={() => {
                sfx.play('hover')
                setSelectedLeft(idx)
              }}
              className={`relative h-24 w-full overflow-hidden rounded-2xl border-2 transition ${
                isSelected
                  ? 'scale-[1.03] border-lime-400 shadow-[0_0_25px_rgba(163,230,53,0.5)]'
                  : 'border-white/15'
              } disabled:opacity-25`}
            >
              <SmartImage
                src={item.img}
                alt={item.label}
                fallbackGradient={item.fallbackGradient}
                className="h-full w-full object-cover"
              />
            </button>
          )
        })}
      </div>

      <div className="space-y-3">
        {rightLabels.map((lbl) => {
          const isDone = matched.includes(lbl)
          return (
            <button
              key={lbl}
              disabled={isDone}
              onClick={() => handleRightTap(lbl)}
              className="flex h-24 w-full items-center justify-center rounded-2xl border border-cyan-400/35 bg-cyan-500/10 px-3 text-center text-sm font-extrabold text-cyan-100 transition hover:border-fuchsia-400 hover:bg-fuchsia-500/15 disabled:opacity-25"
            >
              {lbl}
            </button>
          )
        })}
      </div>
    </div>
  )
}