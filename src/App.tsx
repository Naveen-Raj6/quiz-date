import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import confetti from 'canvas-confetti'
import {
  Volume2,
  VolumeX,
  Lock,
  Check,
  Timer,
  Copy,
  RotateCcw,
  Sparkles,
  MapPin,
  ShieldAlert,
  ChevronRight,
  Award,
} from 'lucide-react'
import {
  ROUNDS,
  ROUND_TITLES,
  PLACES,
  DECOYS,
  SANKEY,
  MOVIE_MEMES,
  PRANK_MEME,
  CHEERS,
} from './data'
import type { Place } from './data'
import { sfx } from './sound'
import { TiltCard, SmartImage } from './components/TiltCard'
import { MemeReactionCard } from './components/MemeOverlay'
import {
  ClueOrMcqGame,
  FillBlankGame,
  ScrambleGame,
  DragOrderGame,
  VisualMatchGame,
} from './components/MiniGames'

const pick = <T,>(arr: T[]) => arr[Math.floor(Math.random() * arr.length)]
const fmt = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
const STOPS = ['Main Attraction', 'Activity', 'Surprise Stop', 'Lunch', 'Snacks']
const ROUND_MS = 300000

function DestinationCard({
  p,
  onSelect,
  ctaText = 'Select Destination',
}: {
  p: Place
  onSelect: () => void
  ctaText?: string
}) {
  return (
    <TiltCard
      onClick={() => {
        sfx.play('click')
        onSelect()
      }}
      className="group flex h-full flex-col overflow-hidden rounded-3xl border border-white/15 bg-slate-900/95 shadow-2xl hover:border-cyan-400/70 hover:shadow-[0_0_40px_rgba(34,211,238,0.28)]"
    >
      <div className="relative h-48 w-full overflow-hidden">
        <SmartImage
          src={p.img}
          alt={p.name}
          fallbackGradient={p.fallbackGradient}
          className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-black/30" />
        <div className="absolute left-3.5 top-3.5 flex items-center gap-2">
          <span className="rounded-full border border-white/20 bg-black/70 px-3 py-1 text-[10px] font-black tracking-widest text-cyan-300 uppercase backdrop-blur-md">
            {p.tag}
          </span>
        </div>
        <span className="absolute bottom-3 right-3.5 rounded-lg bg-fuchsia-600/90 px-2.5 py-0.5 text-[11px] font-extrabold text-white shadow">
          {p.vibeScore}
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <h3 className="text-lg font-black leading-snug text-white group-hover:text-cyan-200">
            {p.name}
          </h3>
          <p className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-fuchsia-300">
            <MapPin size={13} className="shrink-0" /> {p.loc}
          </p>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-300">{p.desc}</p>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-3 text-xs font-extrabold tracking-wider text-cyan-300 uppercase">
          <span>{ctaText}</span>
          <ChevronRight size={16} className="transition-transform group-hover:translate-x-1" />
        </div>
      </div>
    </TiltCard>
  )
}

export default function App() {
  const [phase, setPhase] = useState<'splash' | 'intro' | 'quiz' | 'reveal' | 'prank' | 'final'>('splash')
  const [r, setR] = useState(0)
  const [q, setQ] = useState(0)
  const [picks, setPicks] = useState<Record<number, Place>>({})
  const [soundOn, setSoundOn] = useState(true)
  const [retries, setRetries] = useState(0)
  const [roundEnd, setRoundEnd] = useState(0)
  const [qEnd, setQEnd] = useState(0)
  const [now, setNow] = useState(Date.now())
  const [activeMeme, setActiveMeme] = useState<{ meme: (typeof MOVIE_MEMES)[number]; key: number } | null>(null)
  const [timeoutKind, setTimeoutKind] = useState<null | 'q' | 'round'>(null)
  const [confirmed, setConfirmed] = useState<{ place: Place; roundIdx: number } | null>(null)
  const [cheer, setCheer] = useState('')
  const [prankStep, setPrankStep] = useState<0 | 1 | 2>(0)
  const [copied, setCopied] = useState(false)

  const lockRef = useRef<number | null>(null)
  const lastTick = useRef(0)

  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 250)
    return () => window.clearInterval(id)
  }, [])

  useEffect(() => {
    return () => {
      if (lockRef.current) window.clearTimeout(lockRef.current)
    }
  }, [])

  const rLeft = Math.max(0, Math.ceil((roundEnd - now) / 1000))
  const qLeft = Math.max(0, Math.ceil((qEnd - now) / 1000))

  useEffect(() => {
    if (phase !== 'quiz' || timeoutKind || confirmed) return
    if (now >= roundEnd) {
      setTimeoutKind('round')
      sfx.play('alarm')
    } else if (now >= qEnd) {
      setTimeoutKind('q')
      sfx.play('alarm')
    } else {
      const s = Math.min(qLeft, rLeft)
      if (s <= 10 && s > 0 && s !== lastTick.current) {
        lastTick.current = s
        sfx.play('tick')
      }
    }
  }, [now, phase, timeoutKind, confirmed, roundEnd, qEnd, qLeft, rLeft])

  const enterSection = (idx: number) => {
    setR(idx)
    setQ(0)
    setTimeoutKind(null)
    sfx.play('round')
    if (idx === 2) {
      setPrankStep(0)
      setPhase('prank')
    } else {
      setPrankStep(0)
      setPhase('intro')
    }
  }

  const startQuiz = () => {
    sfx.play('click')
    const t = Date.now()
    setQ(0)
    setRoundEnd(t + ROUND_MS)
    setQEnd(t + ROUNDS[r][0].t * 1000)
    setPhase('quiz')
  }

  const handleQuizResult = (ok: boolean) => {
    if (!ok) {
      sfx.play('wrong')
      setActiveMeme({ meme: pick(MOVIE_MEMES), key: Date.now() })
      window.setTimeout(() => setActiveMeme(null), 2100)
      return
    }

    sfx.play('correct')
    if (q + 1 < ROUNDS[r].length) {
      const next = q + 1
      setQ(next)
      setQEnd(Date.now() + ROUNDS[r][next].t * 1000)
    } else if (r === 2) {
      setPrankStep(2)
      setPhase('prank')
    } else {
      setPhase('reveal')
    }
  }

  const advanceAfterConfirm = (completedRound: number) => {
    if (lockRef.current) {
      window.clearTimeout(lockRef.current)
      lockRef.current = null
    }
    setConfirmed(null)
    if (completedRound < 4) {
      enterSection(completedRound + 1)
    } else {
      setPhase('final')
      sfx.play('final')
      for (let i = 0; i < 5; i++) {
        window.setTimeout(() => {
          confetti({
            particleCount: 140,
            spread: 120,
            origin: { x: Math.random(), y: Math.random() * 0.5 },
          })
        }, i * 350)
      }
    }
  }

  const lockInChoice = (place: Place) => {
    if (confirmed) return
    const currentRound = r
    setPicks((prev) => ({ ...prev, [currentRound]: place }))
    setConfirmed({ place, roundIdx: currentRound })
    setCheer(pick(CHEERS))
    sfx.play('confirm')
    confetti({ particleCount: 150, spread: 100, origin: { y: 0.6 } })

    if (lockRef.current) window.clearTimeout(lockRef.current)
    lockRef.current = window.setTimeout(() => {
      advanceAfterConfirm(currentRound)
    }, 2000)
  }

  const retryQuestion = () => {
    sfx.play('click')
    setRoundEnd((prev) => prev - 15000)
    setQEnd(Date.now() + ROUNDS[r][q].t * 1000)
    setTimeoutKind(null)
  }

  const retryRound = () => {
    setRetries((x) => x + 1)
    startQuiz()
    setTimeoutKind(null)
  }

  const summary = [0, 1, 2, 3, 4]
    .map((i) => `${STOPS[i]}: ${picks[i]?.name ?? ''} (${picks[i]?.loc ?? ''})`)
    .join('\n')

  const isFinal = phase === 'final'
  const currentRoundPlaces = PLACES[r] ?? []

  return (
    <div
      className={`min-h-screen px-4 py-6 pb-24 transition-colors duration-700 ${
        isFinal
          ? 'bg-gradient-to-br from-amber-50 via-rose-100 to-sky-100 text-slate-900'
          : 'bg-[#04060e] bg-noise text-slate-100'
      }`}
    >
      {!isFinal && (
        <div className="pointer-events-none fixed inset-0 overflow-hidden">
          <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-fuchsia-600/15 blur-[120px]" />
          <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-cyan-500/15 blur-[120px]" />
        </div>
      )}

      <button
        onClick={() => {
          sfx.unlock()
          const next = !soundOn
          sfx.enabled = next
          setSoundOn(next)
          if (next) sfx.play('click')
        }}
        className="fixed right-4 top-4 z-50 flex items-center gap-2 rounded-full border border-white/15 bg-slate-950/85 px-4 py-2 text-xs font-extrabold tracking-wider text-cyan-200 shadow-xl backdrop-blur-md transition hover:border-cyan-400"
      >
        {soundOn ? <Volume2 size={16} className="text-lime-400" /> : <VolumeX size={16} className="text-rose-400" />}
        <span>{soundOn ? 'AUDIO ON' : 'MUTED'}</span>
      </button>

      <div className="relative z-10 mx-auto max-w-5xl">
        {/* Top Progress Bar */}
        {phase !== 'splash' && !isFinal && (
          <div className="glass-panel mb-8 mt-10 rounded-3xl p-4 sm:p-5">
            <div className="grid grid-cols-5 gap-2">
              {STOPS.map((label, idx) => {
                const completed = Boolean(picks[idx])
                const current = idx === r
                return (
                  <div key={label} className="flex flex-col items-center text-center">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-2xl border transition-all ${
                        completed
                          ? 'border-lime-400 bg-lime-400/20 text-lime-300 shadow-[0_0_18px_rgba(163,230,53,0.35)]'
                          : current
                          ? 'border-fuchsia-400 bg-fuchsia-500/20 text-fuchsia-200 shadow-[0_0_20px_rgba(232,121,249,0.45)]'
                          : 'border-white/10 bg-white/[0.03] text-slate-500'
                      }`}
                    >
                      {completed ? (
                        <Check size={18} />
                      ) : current ? (
                        <span className="font-mono text-sm font-black">0{idx + 1}</span>
                      ) : (
                        <Lock size={14} />
                      )}
                    </div>
                    <span className="mt-1.5 line-clamp-1 text-[11px] font-bold text-slate-300">
                      {completed ? picks[idx].name.split('–')[0] : label}
                    </span>
                  </div>
                )
              })}
            </div>

            {phase === 'quiz' && (
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-3.5 text-xs sm:text-sm">
                <div className="flex items-center gap-2 font-bold text-cyan-200">
                  <span className="rounded-md bg-cyan-500/15 px-2 py-0.5 font-mono text-cyan-300">
                    ROUND 0{r + 1}/05
                  </span>
                  <span>
                    Challenge {q + 1} of {ROUNDS[r].length} · Solved {q}
                  </span>
                </div>

                <div className="flex items-center gap-4 font-mono font-bold">
                  <span
                    className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1 ${
                      qLeft <= 10 ? 'animate-pulse bg-rose-500/25 text-rose-300' : 'bg-lime-400/10 text-lime-300'
                    }`}
                  >
                    <Timer size={14} /> {fmt(qLeft)}
                  </span>
                  <span className={rLeft <= 30 ? 'animate-pulse text-rose-400' : 'text-slate-300'}>
                    Round {fmt(rLeft)}
                  </span>
                  <span className="text-slate-500">Retries: {retries}</span>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Main View Container (No mode="wait" lockups) */}
        <div key={`${phase}-${r}-${prankStep}`}>
          {phase === 'splash' && (
            <div className="flex min-h-[82vh] flex-col items-center justify-center text-center">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-400/35 bg-cyan-500/10 px-4 py-1.5 text-xs font-extrabold tracking-widest text-cyan-300 uppercase">
                <Sparkles size={14} /> Interactive Mystery Outing Engine
              </div>
              <h1 className="max-w-3xl bg-gradient-to-r from-white via-cyan-200 to-fuchsia-300 bg-clip-text text-5xl font-black tracking-tight text-transparent sm:text-7xl">
                The Bengaluru Mystery Quest
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg">
                Five encrypted stops. Timed puzzles, visual ciphers, cinema meme roasts, and one unexpected plot twist.
                Zero skips allowed.
              </p>
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => {
                  sfx.unlock()
                  enterSection(0)
                }}
                className="mt-9 rounded-2xl bg-gradient-to-r from-fuchsia-600 via-purple-600 to-cyan-500 px-9 py-4 text-lg font-black tracking-wide text-white shadow-[0_0_40px_rgba(217,70,239,0.45)]"
              >
                Initialize Mission 01
              </motion.button>
            </div>
          )}

          {phase === 'intro' && (
            <div className="glass-panel neon-border-fuchsia mx-auto max-w-xl rounded-3xl p-8 text-center sm:p-10">
              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-fuchsia-400/40 bg-fuchsia-500/15 text-fuchsia-300">
                <Lock size={30} />
              </div>
              <p className="font-mono text-xs font-bold tracking-widest text-cyan-400 uppercase">
                Stop 0{r + 1} of 05 · Destinations Encrypted
              </p>
              <h2 className="mt-2 text-3xl font-black text-white sm:text-4xl">{ROUND_TITLES[r]}</h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                Complete all <span className="font-extrabold text-cyan-300">{ROUNDS[r].length} challenges</span> within
                5 minutes to decrypt this section&apos;s choices.
              </p>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={startQuiz}
                className="mt-8 w-full rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 py-4 text-base font-black tracking-wide text-slate-950 shadow-lg shadow-cyan-500/25"
              >
                Launch Round 0{r + 1}
              </motion.button>
            </div>
          )}

          {phase === 'quiz' && (
            <motion.div
              key={`${r}-${q}-${retries}`}
              animate={activeMeme ? { x: [0, -14, 14, -10, 10, 0] } : {}}
              className="glass-panel neon-border-cyan mx-auto max-w-2xl rounded-3xl p-6 sm:p-8"
            >
              <div className="mb-3 flex items-center justify-between">
                <span className="rounded-lg border border-fuchsia-400/35 bg-fuchsia-500/10 px-3 py-1 font-mono text-xs font-bold text-fuchsia-300 uppercase">
                  {ROUNDS[r][q].categoryLabel}
                </span>
                <span className="font-mono text-xs text-slate-400">
                  {q + 1} / {ROUNDS[r].length}
                </span>
              </div>

              <h2 className="mb-2 text-xl font-black leading-snug text-white sm:text-2xl">
                {ROUNDS[r][q].prompt}
              </h2>
              {ROUNDS[r][q].hint && (
                <p className="mb-6 text-xs font-medium text-cyan-300/80">Hint: {ROUNDS[r][q].hint}</p>
              )}

              {(() => {
                const cur = ROUNDS[r][q]
                const k = `${r}-${q}-${retries}-${qEnd}`
                if (cur.type === 'mcq' || cur.type === 'connect' || cur.type === 'clue') {
                  return <ClueOrMcqGame key={k} q={cur} onResult={handleQuizResult} />
                }
                if (cur.type === 'fill') return <FillBlankGame key={k} q={cur} onResult={handleQuizResult} />
                if (cur.type === 'scramble') return <ScrambleGame key={k} q={cur} onResult={handleQuizResult} />
                if (cur.type === 'order') return <DragOrderGame key={k} q={cur} onResult={handleQuizResult} />
                return <VisualMatchGame key={k} q={cur} onResult={handleQuizResult} />
              })()}
            </motion.div>
          )}

          {phase === 'reveal' && !confirmed && currentRoundPlaces.length > 0 && (
            <div>
              <div className="mb-7 text-center">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-lime-400/40 bg-lime-400/10 px-4 py-1 text-xs font-black tracking-wider text-lime-300 uppercase">
                  <Sparkles size={13} /> Vault Decrypted
                </span>
                <h2 className="mt-2 text-3xl font-black text-white sm:text-4xl">Choose Your Stop 0{r + 1}</h2>
                <p className="mt-1 text-sm text-slate-400">Select one option below to lock it into your itinerary.</p>
              </div>

              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {currentRoundPlaces.map((place) => (
                  <div key={place.id}>
                    <DestinationCard p={place} onSelect={() => lockInChoice(place)} />
                  </div>
                ))}
              </div>
            </div>
          )}

          {phase === 'prank' && !confirmed && (
            <div>
              {prankStep === 0 && (
                <div>
                  <div className="mb-7 text-center">
                    <span className="rounded-full border border-fuchsia-400/40 bg-fuchsia-500/15 px-4 py-1 text-xs font-black tracking-wider text-fuchsia-300 uppercase">
                      Section 03 · Early Preview
                    </span>
                    <h2 className="mt-2 text-3xl font-black text-white sm:text-4xl">
                      Choose Your Scenic Stop 03
                    </h2>
                    <p className="mt-1 text-sm text-slate-400">
                      Two scenic water spots are unlocked early—pick whichever calls to you!
                    </p>
                  </div>
                  <div className="mx-auto grid max-w-3xl gap-6 sm:grid-cols-2">
                    {DECOYS.map((d) => (
                      <DestinationCard
                        key={d.id}
                        p={d}
                        ctaText="Lock In This Spot"
                        onSelect={() => {
                          sfx.play('scratch')
                          setPrankStep(1)
                        }}
                      />
                    ))}
                  </div>
                </div>
              )}

              {prankStep === 1 && (
                <div className="mx-auto flex max-w-lg flex-col items-center text-center">
                  <MemeReactionCard meme={PRANK_MEME} />
                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={startQuiz}
                    className="mt-6 w-full rounded-2xl bg-gradient-to-r from-fuchsia-600 to-cyan-500 py-4 text-base font-black text-white shadow-xl"
                  >
                    Solve Cipher to Reveal Real Stop 03
                  </motion.button>
                </div>
              )}

              {prankStep >= 2 && (
                <div className="mx-auto max-w-md">
                  <div className="mb-5 text-center">
                    <span className="rounded-full border border-cyan-400/50 bg-cyan-400/15 px-4 py-1 text-xs font-black tracking-wider text-cyan-300 uppercase">
                      True Destination Unlocked
                    </span>
                    <h2 className="mt-2 text-3xl font-black text-white">Your Real Stop 03</h2>
                  </div>
                  <DestinationCard
                    p={SANKEY}
                    ctaText="Confirm Night View Stop"
                    onSelect={() => lockInChoice(SANKEY)}
                  />
                </div>
              )}
            </div>
          )}

          {isFinal && (
            <div className="py-6">
              <div className="mb-10 text-center">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-fuchsia-600 px-4 py-1 text-xs font-black tracking-widest text-white uppercase shadow">
                  <Award size={14} /> Mission Complete · 5/5 Unlocked
                </span>
                <h1 className="mt-3 text-4xl font-black tracking-tight text-slate-900 sm:text-5xl">
                  Your Personalized Bengaluru Outing 🎉
                </h1>
                <p className="mt-2 text-sm font-medium text-slate-600">
                  Every puzzle solved, every prank survived—here is your official game plan.
                </p>
              </div>

              {/* Bengaluru itinerary PDF: preview and download after all quiz rounds */}
              <section className="mx-auto mb-10 max-w-4xl overflow-hidden rounded-3xl border border-white/60 bg-white/90 p-4 shadow-xl sm:p-6">
                <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <span className="text-xs font-black uppercase tracking-widest text-fuchsia-600">
                      Your bonus reward
                    </span>
                    <h2 className="mt-1 text-xl font-black text-slate-900 sm:text-2xl">
                      Bengaluru Day Itinerary &amp; Food Budget Guide
                    </h2>
                    <p className="mt-1 text-sm text-slate-600">
                      Preview the guide below or download a copy for your trip.
                    </p>
                  </div>
                  <a
                    href="/Bengaluru_Day_Itinerary_and_Food_Budget_Guide.pdf"
                    download="Bengaluru_Day_Itinerary_and_Food_Budget_Guide.pdf"
                    className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-fuchsia-600 px-5 py-3 text-sm font-extrabold text-white shadow-lg transition hover:bg-fuchsia-500"
                  >
                    Download PDF
                  </a>
                </div>
                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-100">
                  <iframe
                    title="Bengaluru Day Itinerary and Food Budget Guide PDF preview"
                    src="/Bengaluru_Day_Itinerary_and_Food_Budget_Guide.pdf#toolbar=1&navpanes=0&view=FitH"
                    className="h-[650px] w-full sm:h-[780px]"
                  />
                </div>
                <p className="mt-3 text-center text-xs text-slate-500">
                  If the preview does not appear in your browser, use the Download PDF button above.
                </p>
              </section>

              <div className="relative mx-auto max-w-2xl border-l-4 border-fuchsia-500 pl-6">
                {[0, 1, 2, 3, 4].map(
                  (i) =>
                    picks[i] && (
                      <div
                        key={i}
                        className="relative mb-6 overflow-hidden rounded-3xl bg-white shadow-xl"
                      >
                        <span className="absolute -left-[35px] top-7 h-4 w-4 rounded-full border-2 border-white bg-fuchsia-600 shadow" />
                        <div className="flex flex-col sm:flex-row">
                          <SmartImage
                            src={picks[i].img}
                            alt={picks[i].name}
                            fallbackGradient={picks[i].fallbackGradient}
                            className="h-40 w-full shrink-0 object-cover sm:h-auto sm:w-44"
                          />
                          <div className="p-5">
                            <span className="text-[11px] font-black tracking-widest text-fuchsia-600 uppercase">
                              Stop 0{i + 1} · {STOPS[i]}
                            </span>
                            <h3 className="mt-1 text-lg font-black text-slate-900">{picks[i].name}</h3>
                            <p className="mt-1 flex items-center gap-1 text-xs font-bold text-sky-700">
                              <MapPin size={13} /> {picks[i].loc}
                            </p>
                            <p className="mt-2 text-sm leading-relaxed text-slate-600">{picks[i].desc}</p>
                          </div>
                        </div>
                      </div>
                    )
                )}
              </div>

              <div className="mt-9 flex flex-wrap justify-center gap-4">
                <button
                  onClick={() => {
                    sfx.play('click')
                    navigator.clipboard?.writeText(summary)
                    setCopied(true)
                    window.setTimeout(() => setCopied(false), 2000)
                  }}
                  className="flex items-center gap-2 rounded-2xl bg-slate-900 px-6 py-3.5 text-sm font-extrabold text-white shadow-lg transition hover:bg-slate-800"
                >
                  <Copy size={17} /> {copied ? 'Copied to Clipboard!' : 'Copy Full Itinerary'}
                </button>
                <button
                  onClick={() => window.location.reload()}
                  className="flex items-center gap-2 rounded-2xl bg-fuchsia-600 px-6 py-3.5 text-sm font-extrabold text-white shadow-lg transition hover:bg-fuchsia-500"
                >
                  <RotateCcw size={17} /> Replay Mystery
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Overlays */}
      <AnimatePresence>
        {activeMeme && (
          <motion.div
            key={activeMeme.key}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 px-6 backdrop-blur-sm"
          >
            <MemeReactionCard meme={activeMeme.meme} />
          </motion.div>
        )}

        {timeoutKind && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-slate-950/90 px-6 text-center backdrop-blur-md"
          >
            <div className="mb-3 flex h-16 w-16 items-center justify-center rounded-2xl border border-rose-500/40 bg-rose-500/15 text-rose-400">
              <ShieldAlert size={34} />
            </div>
            <h2 className="text-3xl font-black text-rose-400">
              {timeoutKind === 'q' ? 'Challenge Clock Expired!' : 'Round Timer Hit 0:00!'}
            </h2>
            <p className="mt-2 max-w-sm text-sm text-slate-300">
              {timeoutKind === 'q'
                ? 'Answers stay classified! Retry this challenge with a 15-second round penalty.'
                : 'The 5-minute round clock ran out. Restart this round from Challenge 01.'}
            </p>
            <button
              onClick={timeoutKind === 'q' ? retryQuestion : retryRound}
              className="mt-6 rounded-2xl bg-gradient-to-r from-rose-600 to-fuchsia-600 px-8 py-3.5 font-extrabold text-white shadow-lg"
            >
              {timeoutKind === 'q' ? 'Retry Challenge (-15s)' : 'Restart Round'}
            </button>
          </motion.div>
        )}

        {confirmed && (
          <motion.div
            key={confirmed.place.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-slate-950/90 px-6 text-center backdrop-blur-md"
          >
            <span className="mb-3 rounded-full border border-lime-400/40 bg-lime-400/15 px-4 py-1 text-xs font-black tracking-widest text-lime-300 uppercase">
              Stop 0{confirmed.roundIdx + 1} Locked In
            </span>

            <div className="w-80 overflow-hidden rounded-3xl border-2 border-lime-400 bg-slate-900 shadow-[0_0_60px_rgba(163,230,53,0.45)]">
              <SmartImage
                src={confirmed.place.img}
                alt={confirmed.place.name}
                fallbackGradient={confirmed.place.fallbackGradient}
                className="h-44 w-full object-cover"
              />
              <div className="p-4">
                <h3 className="text-base font-black text-white">{confirmed.place.name}</h3>
                <p className="mt-1 text-xs font-semibold text-cyan-300">{confirmed.place.loc}</p>
              </div>
            </div>

            <svg width="64" height="64" viewBox="0 0 52 52" className="mt-4">
              <motion.path
                d="M14 27 L23 36 L39 16"
                fill="none"
                stroke="#a3e635"
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
              />
            </svg>
            <p className="mt-2 max-w-md text-lg font-black text-lime-200">{cheer}</p>

            <button
              onClick={() => advanceAfterConfirm(confirmed.roundIdx)}
              className="mt-5 rounded-xl border border-lime-400/50 bg-lime-400/20 px-6 py-2.5 text-sm font-extrabold text-lime-200 hover:bg-lime-400/30"
            >
              Continue to Next Round →
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}