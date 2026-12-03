import { useEffect, useState } from 'react';
import {
  Check,
  ChevronLeft,
  MoreHorizontal,
  Pause,
  Play,
  RotateCcw,
} from 'lucide-react';
import { useClinic } from '../../context/ClinicContext';

interface RehabExercise {
  id: string;
  title: string;
  region: string;
  tempo: string;
  repsTarget: number;
  angleLabel: string;
  holdLabel: string;
  durationLabel: string;
}

const REHAB_EXERCISES: RehabExercise[] = [
  {
    id: 'ex-1',
    title: 'Split squat, rear foot raised',
    region: 'Lower Back & Hip • Week 2',
    tempo: '3 sets of 10 • 40 cm bench • 3 s down, 1 s up',
    repsTarget: 10,
    angleLabel: '132°',
    holdLabel: '3 s down',
    durationLabel: '0:42',
  },
  {
    id: 'ex-2',
    title: 'Thoracic extension over roller',
    region: 'Upper Spine • Week 2',
    tempo: '3 sets of 8 • controlled breath • 3 s hold',
    repsTarget: 8,
    angleLabel: '158°',
    holdLabel: '3 s hold',
    durationLabel: '0:36',
  },
  {
    id: 'ex-3',
    title: 'Cat-cow lumbar mobilization',
    region: 'Lumbar Spine • Week 2',
    tempo: '3 sets of 10 • slow pelvic tilt • 2 s pause',
    repsTarget: 10,
    angleLabel: '145°',
    holdLabel: '2 s pause',
    durationLabel: '0:38',
  },
  {
    id: 'ex-4',
    title: 'Single-leg glute bridge',
    region: 'Pelvis & Core • Week 2',
    tempo: '3 sets of 12 • each side • 2 s squeeze',
    repsTarget: 12,
    angleLabel: '165°',
    holdLabel: '2 s hold',
    durationLabel: '0:45',
  },
];

const PAIN_NUMS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

interface ExercisePlayerProps {
  onBack: () => void;
}

export function ExercisePlayer({ onBack }: ExercisePlayerProps) {
  const { openProfileModal } = useClinic();

  const [exerciseIdx, setExerciseIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [currentSet, setCurrentSet] = useState<1 | 2 | 3>(2);
  const [repsDone, setRepsDone] = useState(8);
  const [painDuringSet, setPainDuringSet] = useState(1);
  const [showSetLogged, setShowSetLogged] = useState(false);
  const [restSeconds, setRestSeconds] = useState(88);
  const [timerRunning, setTimerRunning] = useState(false);

  const exercise = REHAB_EXERCISES[exerciseIdx];

  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setRestSeconds((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const rem = secs % 60;
    return `${mins}:${rem.toString().padStart(2, '0')}`;
  };

  const handleFinishSet = () => {
    setShowSetLogged(true);
    setRestSeconds(88);
    setTimerRunning(false);
  };

  const handleNextExercise = () => {
    setShowSetLogged(false);
    setTimerRunning(false);
    setExerciseIdx((prev) => (prev + 1) % REHAB_EXERCISES.length);
    setCurrentSet(2);
    setRepsDone(8);
  };

  return (
    <section className="animate-screen-enter relative min-h-full bg-brand-surface px-4 pb-6 pt-3">
      {/* Top Bar */}
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={onBack}
          aria-label="Back to Today"
          className="flex h-8 w-8 items-center justify-center rounded-full border border-brand-border bg-white text-brand-navy shadow-2xs transition hover:bg-brand-navy hover:text-white"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        <div className="text-center">
          <p className="text-xs font-extrabold text-brand-navy">
            Exercise {exerciseIdx + 1} of {REHAB_EXERCISES.length}
          </p>
          <p className="text-[10px] font-medium text-brand-muted">
            {exercise.region}
          </p>
        </div>

        <button
          type="button"
          onClick={handleNextExercise}
          aria-label="Next exercise"
          className="flex h-8 w-8 items-center justify-center rounded-full border border-brand-border bg-white text-brand-navy shadow-2xs transition hover:border-brand-navy"
        >
          <MoreHorizontal className="h-4 w-4" />
        </button>
      </div>

      {/* Dark Biomechanics Video/Animation Card */}
      <div
        className="relative mt-3 overflow-hidden rounded-3xl p-4 text-white shadow-md"
        style={{
          background: 'linear-gradient(155deg, #252422 0%, #111110 100%)',
        }}
      >
        {/* Top Right Tempo Pill */}
        <div className="flex justify-end">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-black/45 px-2.5 py-1 text-[10px] font-semibold text-zinc-200 ring-1 ring-white/10">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-brand-teal" />
            {exercise.holdLabel}
          </span>
        </div>

        {/* Animated Stick-Figure Biomechanics SVG */}
        <div className="relative flex h-36 items-center justify-center">
          <svg viewBox="0 0 220 120" className="h-full w-full">
            {/* Bench */}
            <rect
              x="148"
              y="88"
              width="44"
              height="24"
              rx="4"
              fill="#3F3F46"
              opacity="0.7"
            />
            {/* Glowing Joint Halo */}
            <circle
              cx="88"
              cy="68"
              r={isPlaying ? '18' : '14'}
              fill="#D84523"
              opacity="0.28"
              className="transition-all duration-700"
            />
            <circle
              cx="88"
              cy="68"
              r="8"
              fill="none"
              stroke="#D84523"
              strokeWidth="2.5"
            />

            {/* Skeleton / Posture Lines */}
            <g
              stroke="#E4E4E7"
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            >
              {/* Torso & Head */}
              <line x1="112" y1="22" x2="106" y2="56" />
              <circle cx="114" cy="14" r="6" fill="#FFFFFF" stroke="none" />
              {/* Front Leg */}
              <polyline points="106,56 88,68 92,106" />
              {/* Rear Leg on Bench */}
              <polyline points="106,56 130,84 166,86" stroke="#A1A1AA" />
            </g>

            {/* Joint Nodes */}
            <circle cx="106" cy="56" r="3.5" fill="#FFFFFF" />
            <circle cx="88" cy="68" r="3.5" fill="#D84523" />
            <circle cx="92" cy="106" r="3.5" fill="#FFFFFF" />
          </svg>

          {/* Angle Badge */}
          <span className="absolute left-7 top-10 rounded-lg bg-zinc-900/90 px-2 py-0.5 text-[10px] font-bold text-white ring-1 ring-white/15">
            {exercise.angleLabel}
          </span>
        </div>

        {/* Bottom Form Video Pill */}
        <button
          type="button"
          onClick={() => setIsPlaying((p) => !p)}
          className="inline-flex items-center gap-2 rounded-full bg-black/50 px-3 py-1.5 text-[10px] font-semibold text-zinc-200 ring-1 ring-white/10 transition hover:bg-black/70"
        >
          <span className="flex h-4 w-4 items-center justify-center rounded-full bg-white text-brand-navy">
            {isPlaying ? (
              <Pause className="h-2.5 w-2.5" />
            ) : (
              <Play className="h-2.5 w-2.5" />
            )}
          </span>
          Dr. Chess shows the form • {exercise.durationLabel}
        </button>
      </div>

      {/* Exercise Title */}
      <div className="mt-3.5">
        <h1 className="text-lg font-extrabold tracking-tight text-brand-navy">
          {exercise.title}
        </h1>
        <p className="mt-0.5 text-[11px] text-brand-muted">{exercise.tempo}</p>
      </div>

      {/* Reps & Sets White Card */}
      <div className="mt-3 grid grid-cols-12 gap-3 rounded-2xl border border-brand-border bg-white p-3.5 shadow-2xs">
        {/* Left: Giant Rep Counter */}
        <div className="col-span-6 border-r border-brand-border pr-2">
          <div className="flex items-baseline justify-between">
            <span className="text-4xl font-extrabold tabular-nums leading-none text-brand-navy">
              {repsDone}
            </span>
            <button
              type="button"
              onClick={() =>
                setRepsDone((r) => (r >= exercise.repsTarget ? 1 : r + 1))
              }
              className="rounded-full bg-brand-surface px-2 py-0.5 text-[10px] font-bold text-brand-navy hover:bg-brand-navy hover:text-white"
            >
              +1 rep
            </button>
          </div>
          <p className="mt-1 text-[11px] text-brand-muted">
            of {exercise.repsTarget} reps
          </p>

          {/* Rep Progress Blocks */}
          <div className="mt-2.5 flex gap-0.5">
            {Array.from({ length: exercise.repsTarget }).map((_, idx) => (
              <span
                key={idx}
                className={`h-1.5 flex-1 rounded-xs transition ${
                  idx < repsDone ? 'bg-brand-teal' : 'bg-brand-border'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Right: Sets List */}
        <div className="col-span-6 space-y-2 text-[11px]">
          <div className="flex items-center gap-2">
            <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-brand-navy text-white">
              <Check className="h-2.5 w-2.5" />
            </span>
            <div>
              <p className="font-bold leading-none text-brand-navy">Set 1</p>
              <p className="text-[9px] text-brand-muted">
                {exercise.repsTarget} reps • pain 1
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full border-2 border-brand-teal">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-teal" />
            </span>
            <div>
              <p className="font-bold leading-none text-brand-navy">
                Set {currentSet}
              </p>
              <p className="text-[9px] text-brand-muted">In progress</p>
            </div>
          </div>

          <div className="flex items-center gap-2 opacity-60">
            <span className="h-4 w-4 shrink-0 rounded-full bg-brand-border" />
            <div>
              <p className="font-bold leading-none text-brand-navy">Set 3</p>
              <p className="text-[9px] text-brand-muted">90 s rest first</p>
            </div>
          </div>
        </div>
      </div>

      {/* Pain During Set (0–10) */}
      <div className="mt-3.5">
        <div className="flex items-center justify-between text-[11px]">
          <span className="font-bold text-brand-navy">
            Pain during the set
          </span>
          <span className="text-[10px] text-brand-muted">0 = none</span>
        </div>

        <div className="mt-2 grid grid-cols-11 gap-0.5 sm:gap-1">
          {PAIN_NUMS.map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => setPainDuringSet(n)}
              className={`rounded-lg py-1.5 text-[10px] font-bold transition ${
                painDuringSet === n
                  ? 'bg-brand-navy text-white'
                  : 'border border-brand-border bg-white text-brand-navy hover:border-zinc-400'
              }`}
            >
              {n}
            </button>
          ))}
        </div>

        <div className="mt-1.5 h-1 w-full overflow-hidden rounded-full bg-brand-border">
          <div
            className="h-full rounded-full transition-all duration-300"
            style={{
              width: `${Math.max(8, painDuringSet * 10)}%`,
              background:
                'linear-gradient(90deg, #16A34A 0%, #EAB308 50%, #D84523 100%)',
            }}
          />
        </div>
      </div>

      {/* Primary Dark Pill CTA */}
      <button
        type="button"
        onClick={handleFinishSet}
        className="mt-4 w-full rounded-full bg-brand-navy py-3 text-xs font-extrabold text-white shadow-sm transition hover:bg-brand-teal active:scale-[0.98]"
      >
        Finish set {currentSet}
      </button>

      <button
        type="button"
        onClick={openProfileModal}
        className="mt-2.5 block w-full text-center text-[11px] font-bold text-brand-teal hover:underline"
      >
        Stop and message Dr. Chess
      </button>

      {/* Screen 3 Style Bottom Sheet: Set Logged + Rest Timer */}
      {showSetLogged && (
        <div className="animate-fade-backdrop absolute inset-0 z-30 flex items-end bg-black/45 backdrop-blur-xs">
          <div className="animate-sheet-up w-full rounded-t-3xl bg-brand-surface p-5 shadow-2xl">
            <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-zinc-300" />
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-navy text-white">
              <Check className="h-4 w-4" />
            </div>

            <h2 className="mt-3 text-lg font-extrabold text-brand-navy">
              Set {currentSet} logged.
            </h2>
            <p className="mt-1 text-xs text-brand-muted">
              {repsDone} reps, pain {painDuringSet} of 10. Dr. Chess reviews
              your progress before your next visit.
            </p>

            {/* Rest Timer Card */}
            <div className="mt-4 flex items-center justify-between rounded-2xl border border-brand-border bg-white p-3.5">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full border-[3px] border-brand-teal text-brand-teal">
                  <RotateCcw className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-base font-extrabold tabular-nums text-brand-navy">
                    {formatTime(restSeconds)}
                  </p>
                  <p className="text-[10px] text-brand-muted">
                    Rest before set 3
                  </p>
                </div>
              </div>

              <div className="text-right">
                <p className="text-[9px] font-semibold uppercase text-brand-muted">
                  Up next
                </p>
                <p className="text-[11px] font-bold text-brand-navy">
                  Set 3 • {exercise.repsTarget} reps
                </p>
              </div>
            </div>

            <div className="mt-4 space-y-2">
              <button
                type="button"
                onClick={() => setTimerRunning((r) => !r)}
                className="w-full rounded-full bg-brand-teal py-3 text-xs font-extrabold text-white shadow-xs transition hover:opacity-90"
              >
                {timerRunning ? 'Pause rest timer' : 'Start rest timer'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowSetLogged(false);
                  setTimerRunning(false);
                  setCurrentSet((s) => (s < 3 ? ((s + 1) as 1 | 2 | 3) : 1));
                }}
                className="w-full py-1.5 text-[11px] font-bold text-brand-muted hover:text-brand-navy"
              >
                Skip rest &amp; continue
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
