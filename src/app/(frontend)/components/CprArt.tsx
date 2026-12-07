// Simple, schematic drawings for the CPR and choking guide. They use no words, only
// numbered markers, so the captions under each drawing can be translated.
// Colors: body = light gray-blue (a CPR manikin), rescuer = teal, targets = red.

import type { ReactNode } from 'react'

export type ArtKind =
  | 'check'
  | 'call'
  | 'position'
  | 'hands'
  | 'depth'
  | 'airway'
  | 'breaths'
  | 'aed'
  | 'continue'
  | 'recovery'
  | 'back-blows'
  | 'abdominal-thrusts'
  | 'infant-back-blows'
  | 'infant-chest-thrusts'
export type ArtAge = 'adult' | 'child' | 'baby'

const BODY = '#dce8eb'
const LINE = '#8aa5ae'
const RESCUER = '#5b9c9b'
const RESCUER_DARK = '#2e6e6d'
const TARGET = '#b33a3a'

function Badge({ x, y, n }: { x: number; y: number; n: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={11} fill={TARGET} stroke="white" strokeWidth={2.5} />
      <text x={x} y={y + 4.5} fill="white" fontSize={13} fontWeight={700} textAnchor="middle" fontFamily="inherit">
        {n}
      </text>
    </g>
  )
}

function Arrow({ d, color = TARGET, width = 3 }: { d: string; color?: string; width?: number }) {
  return <path d={d} fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" markerEnd="url(#cpr-arrow)" />
}

const scaleFor: Record<ArtAge, number> = { adult: 1, child: 0.82, baby: 0.62 }

/** Front (or back) view of the upper body, drawn around x = 0, top at y = 0. */
function TopBody({ back = false, legs = false }: { back?: boolean; legs?: boolean }) {
  return (
    <g stroke={LINE} strokeWidth={2} fill={BODY}>
      {legs && (
        <>
          <rect x={-44} y={190} width={34} height={80} rx={16} />
          <rect x={10} y={190} width={34} height={80} rx={16} />
        </>
      )}
      <rect x={-104} y={78} width={22} height={124} rx={11} />
      <rect x={82} y={78} width={22} height={124} rx={11} />
      <path d="M-70 68 Q-84 70 -86 92 L-78 210 L78 210 L86 92 Q84 70 70 68 Z" />
      <rect x={-10} y={50} width={20} height={22} rx={6} />
      <circle cx={0} cy={32} r={23} />
      {back ? (
        <>
          <line x1={0} y1={76} x2={0} y2={196} strokeDasharray="4 5" />
          <path d="M-52 86 Q-34 112 -18 92" fill="none" />
          <path d="M52 86 Q34 112 18 92" fill="none" />
        </>
      ) : (
        <>
          <line x1={0} y1={78} x2={0} y2={150} strokeDasharray="4 5" />
          <line x1={-46} y1={108} x2={46} y2={108} strokeDasharray="2 5" />
          <circle cx={-30} cy={108} r={3} fill={LINE} />
          <circle cx={30} cy={108} r={3} fill={LINE} />
        </>
      )}
    </g>
  )
}

function Hand({ x, y, rotate = 0, flat = false }: { x: number; y: number; rotate?: number; flat?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate})`} fill={RESCUER} stroke={RESCUER_DARK} strokeWidth={2}>
      {!flat &&
        [-10, -3, 4, 11].map((offset) => <rect key={offset} x={10} y={offset - 3.5} width={24} height={7} rx={3.5} />)}
      <rect x={-18} y={-16} width={34} height={32} rx={13} />
      <ellipse cx={-6} cy={-17} rx={9} ry={5} transform="rotate(-25 -6 -17)" />
    </g>
  )
}

function Fist({ x, y }: { x: number; y: number }) {
  return (
    <g fill={RESCUER} stroke={RESCUER_DARK} strokeWidth={2}>
      <rect x={x - 15} y={y - 13} width={30} height={26} rx={9} />
      <line x1={x - 5} y1={y - 12} x2={x - 5} y2={y + 2} />
      <line x1={x + 5} y1={y - 12} x2={x + 5} y2={y + 2} />
    </g>
  )
}

function Frame({ children, label }: { children: ReactNode; label: string }) {
  return (
    <svg className="cpr-art" viewBox="0 0 320 200" role="img" aria-label={label}>
      <defs>
        <marker id="cpr-arrow" viewBox="0 0 10 10" refX={6} refY={5} markerWidth={5} markerHeight={5} orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill={TARGET} />
        </marker>
        <clipPath id="cpr-clip">
          <rect width={320} height={200} rx={14} />
        </clipPath>
      </defs>
      <rect width={320} height={200} rx={14} fill="#f3f8f9" />
      <g clipPath="url(#cpr-clip)">{children}</g>
    </svg>
  )
}

/** Puts the front view body on the canvas for an age and returns where a body point lands. */
function place(age: ArtAge, x = 160) {
  const s = scaleFor[age]
  const ty = age === 'baby' ? 22 : age === 'child' ? 12 : 4
  return {
    transform: `translate(${x} ${ty}) scale(${s})`,
    at: (px: number, py: number) => ({ x: x + px * s, y: ty + py * s }),
  }
}

/** Where the hands go on the chest, in body coordinates. */
const chestTarget: Record<ArtAge, number> = { adult: 128, child: 126, baby: 116 }

function HandsArt({ age }: { age: ArtAge }) {
  const p = place(age)
  const target = p.at(0, chestTarget[age])
  return (
    <>
      <g transform={p.transform}>
        <TopBody />
        <circle cx={0} cy={chestTarget[age]} r={age === 'baby' ? 16 : 22} fill="none" stroke={TARGET} strokeWidth={3} strokeDasharray="5 4" />
        {age === 'adult' && (
          <>
            <Hand x={-4} y={chestTarget.adult + 2} rotate={12} />
            <Hand x={0} y={chestTarget.adult - 4} rotate={-6} />
          </>
        )}
        {age === 'child' && <Hand x={0} y={chestTarget.child} rotate={-4} />}
        {age === 'baby' && (
          <g stroke={RESCUER_DARK} strokeWidth={2.5}>
            {/* fingers wrap around the back (seen through the body), thumbs side by side on the breastbone */}
            <path d="M-86 98 Q-112 124 -86 150" fill="none" stroke={RESCUER} strokeWidth={22} strokeLinecap="round" />
            <path d="M86 98 Q112 124 86 150" fill="none" stroke={RESCUER} strokeWidth={22} strokeLinecap="round" />
            <path d="M-80 110 Q-40 118 -12 116" fill="none" stroke={RESCUER} strokeWidth={10} strokeLinecap="round" opacity={0.45} />
            <path d="M80 110 Q40 118 12 116" fill="none" stroke={RESCUER} strokeWidth={10} strokeLinecap="round" opacity={0.45} />
            <ellipse cx={-7} cy={118} rx={7} ry={13} fill={RESCUER} />
            <ellipse cx={7} cy={118} rx={7} ry={13} fill={RESCUER} />
          </g>
        )}
      </g>
      <Badge x={target.x + (age === 'baby' ? 34 : 46)} y={target.y - 34} n={1} />
      {age !== 'baby' && <Badge x={p.at(0, 108).x - (age === 'adult' ? 64 : 54)} y={p.at(0, 108).y} n={2} />}
      {age === 'baby' && <Badge x={p.at(0, 108).x - 66} y={p.at(0, 108).y - 30} n={2} />}
    </>
  )
}

function CheckArt({ age }: { age: ArtAge }) {
  const p = place(age)
  if (age === 'baby') {
    const foot = p.at(-27, 270)
    return (
      <>
        <g transform={p.transform}>
          <TopBody legs />
        </g>
        <g transform={`translate(${foot.x + 30} ${foot.y - 6}) rotate(200)`}>
          <Hand x={0} y={0} flat />
        </g>
        <Sound x={p.at(0, 32).x + 26} y={p.at(0, 32).y - 10} />
        <Badge x={foot.x + 64} y={foot.y - 26} n={1} />
        <Badge x={p.at(0, 108).x + 60} y={p.at(0, 108).y} n={2} />
      </>
    )
  }
  return (
    <>
      <g transform={p.transform}>
        <TopBody />
        <Hand x={-66} y={84} rotate={200} flat />
        <Hand x={66} y={84} rotate={-20} flat />
      </g>
      <Sound x={p.at(0, 32).x + 34} y={p.at(0, 32).y - 14} />
      <Badge x={p.at(-66, 84).x - 30} y={p.at(-66, 84).y - 26} n={1} />
      <Badge x={p.at(0, 120).x + 52} y={p.at(0, 120).y + 30} n={2} />
    </>
  )
}

function Sound({ x, y }: { x: number; y: number }) {
  return (
    <g fill="none" stroke={TARGET} strokeWidth={2.5} strokeLinecap="round">
      <path d={`M${x} ${y - 8} q6 8 0 16`} />
      <path d={`M${x + 8} ${y - 14} q10 14 0 28`} />
    </g>
  )
}

function CallArt() {
  return (
    <>
      <g transform="translate(70 30)">
        <rect width={76} height={140} rx={14} fill="white" stroke={LINE} strokeWidth={3} />
        <rect x={10} y={16} width={56} height={98} rx={6} fill="#e9f2f4" />
        <text x={38} y={66} fontSize={22} fontWeight={700} fill={TARGET} textAnchor="middle" fontFamily="inherit">
          911
        </text>
        <circle cx={38} cy={126} r={5} fill={LINE} />
        <g fill="none" stroke={TARGET} strokeWidth={3} strokeLinecap="round">
          <path d="M88 52 q10 12 0 24" />
          <path d="M98 44 q16 20 0 40" />
        </g>
      </g>
      <g transform="translate(188 52)">
        <rect width={88} height={100} rx={14} fill={RESCUER} stroke={RESCUER_DARK} strokeWidth={3} />
        <rect x={10} y={10} width={68} height={44} rx={8} fill="white" />
        <path d="M44 20 l-12 18 h12 l-6 14 l18 -22 h-12 l6 -10 z" fill={TARGET} />
        <circle cx={44} cy={76} r={11} fill="white" />
        <rect x={30} y={-14} width={28} height={16} rx={7} fill="none" stroke={RESCUER_DARK} strokeWidth={4} />
      </g>
      <Badge x={70} y={30} n={1} />
      <Badge x={276} y={52} n={2} />
    </>
  )
}

/** Side view: a person lying on their back with straight arms pushing on the chest. */
function DepthArt({ age, showPosture = false }: { age: ArtAge; showPosture?: boolean }) {
  const s = age === 'adult' ? 1 : age === 'child' ? 0.85 : 0.68
  const depth = age === 'baby' ? 18 : 24
  const top = 108
  const chestX = 150
  return (
    <>
      <line x1={0} y1={178} x2={320} y2={178} stroke={LINE} strokeWidth={3} />
      <g transform={`translate(${chestX} 178) scale(${s}) translate(${-chestX} -178)`}>
        <path
          d={`M28 178 L28 150 Q34 126 70 122 Q110 ${top} ${chestX} ${top} Q200 ${top} 232 128 Q250 138 252 152 L252 178 Z`}
          fill={BODY}
          stroke={LINE}
          strokeWidth={2}
        />
        <path
          d={`M70 122 Q110 ${top + depth} ${chestX} ${top + depth} Q200 ${top + depth} 232 128`}
          fill="none"
          stroke={TARGET}
          strokeWidth={2.5}
          strokeDasharray="6 5"
        />
        <circle cx={282} cy={150} r={26} fill={BODY} stroke={LINE} strokeWidth={2} />
        <path d="M254 150 L262 150" stroke={LINE} strokeWidth={8} />
      </g>
      {/* Rescuer: straight arms, shoulders right above the hands. */}
      {showPosture && <circle cx={chestX} cy={-6} r={30} fill={RESCUER} stroke={RESCUER_DARK} strokeWidth={2} />}
      <rect x={chestX - 19} y={showPosture ? 10 : 0} width={16} height={178 - top * s - 8 - (showPosture ? 10 : 0)} rx={8} fill={RESCUER} stroke={RESCUER_DARK} strokeWidth={2} transform={`translate(0 ${-((178 - top) * s - (178 - top)) * 0})`} />
      <rect x={chestX + 3} y={showPosture ? 10 : 0} width={16} height={178 - (178 - top) * s - 8 - (showPosture ? 10 : 0)} rx={8} fill={RESCUER} stroke={RESCUER_DARK} strokeWidth={2} />
      <rect x={chestX - 24} y={178 - (178 - top) * s - 12} width={48} height={14} rx={7} fill={RESCUER_DARK} />
      {!showPosture && (
        <>
          <Arrow d={`M${chestX + 70} ${178 - (178 - top) * s - 26} L${chestX + 70} ${178 - (178 - top) * s + depth * s + 2}`} />
          <line x1={chestX + 60} y1={178 - (178 - top) * s} x2={chestX + 80} y2={178 - (178 - top) * s} stroke={TARGET} strokeWidth={2} />
          <line x1={chestX + 60} y1={178 - (178 - top) * s + depth * s} x2={chestX + 80} y2={178 - (178 - top) * s + depth * s} stroke={TARGET} strokeWidth={2} />
          <text x={chestX + 70} y={178 - (178 - top) * s - 34} fontSize={15} fontWeight={700} fill={TARGET} textAnchor="middle" fontFamily="inherit">
            {age === 'baby' ? '4 cm · 1½ in' : '5 cm · 2 in'}
          </text>
        </>
      )}
      {showPosture ? (
        <>
          <Badge x={chestX + 46} y={30} n={1} />
          <Badge x={chestX - 52} y={178 - (178 - top) * s - 4} n={2} />
        </>
      ) : (
        <>
          <Badge x={chestX - 46} y={40} n={1} />
          <Badge x={chestX + 116} y={178 - (178 - top) * s + depth * s - 4} n={2} />
        </>
      )}
    </>
  )
}

/** Side view of a head lying face up, nose pointing to the top. */
function Head({ x, y, r, tilt }: { x: number; y: number; r: number; tilt: number }) {
  return (
    <g transform={`rotate(${tilt} ${x} ${y})`} fill={BODY} stroke={LINE} strokeWidth={2}>
      <rect x={x + r * 0.6} y={y + r * 0.1} width={r * 1.6} height={r * 0.9} rx={r * 0.3} />
      <circle cx={x} cy={y} r={r} />
      <path d={`M${x - r * 0.15} ${y - r} l${r * 0.12} ${-r * 0.28} l${r * 0.16} ${r * 0.26}`} />
      <path d={`M${x + r * 0.62} ${y - r * 0.72} q${r * 0.28} ${r * 0.1} ${r * 0.34} ${r * 0.42}`} fill="none" />
    </g>
  )
}

function AirwayArt({ age }: { age: ArtAge }) {
  const r = age === 'baby' ? 34 : 46
  const tilt = age === 'baby' ? 0 : age === 'child' ? -10 : -20
  const x = 140
  const y = 120
  return (
    <>
      <line x1={0} y1={178} x2={320} y2={178} stroke={LINE} strokeWidth={3} />
      <Head x={x} y={y} r={r} tilt={tilt} />
      <g transform={`rotate(${tilt} ${x} ${y})`}>
        <Hand x={x - r * 0.55} y={y - r * 0.95} rotate={170} flat />
        <g fill={RESCUER} stroke={RESCUER_DARK} strokeWidth={2}>
          <rect x={x + r * 0.7} y={y - r * 0.55} width={12} height={28} rx={6} />
          <rect x={x + r * 0.7 + 13} y={y - r * 0.48} width={12} height={26} rx={6} />
        </g>
      </g>
      {age === 'baby' ? (
        <line x1={40} y1={y} x2={290} y2={y} stroke={TARGET} strokeWidth={2.5} strokeDasharray="7 6" />
      ) : (
        <Arrow d={`M${x - r - 8} ${y - 30} q-14 30 4 56`} />
      )}
      <Arrow d={`M${x + r + 26} ${y + 10} l0 -36`} />
      <Badge x={x - r - 26} y={y - 50} n={1} />
      <Badge x={x + r + 50} y={y - 30} n={2} />
    </>
  )
}

function BreathsArt({ age }: { age: ArtAge }) {
  const r = age === 'baby' ? 32 : 44
  const tilt = age === 'baby' ? 0 : -16
  const x = 168
  const y = 128
  return (
    <>
      <line x1={0} y1={184} x2={320} y2={184} stroke={LINE} strokeWidth={3} />
      <Head x={x} y={y} r={r} tilt={tilt} />
      {/* Rescuer's head coming down to make a seal. */}
      <g transform={`translate(${x - (age === 'baby' ? 6 : 14)} ${y - r - (age === 'baby' ? 42 : 52)})`}>
        <circle cx={-28} cy={-14} r={34} fill={RESCUER} stroke={RESCUER_DARK} strokeWidth={2} />
        <ellipse cx={age === 'baby' ? 4 : 2} cy={18} rx={age === 'baby' ? 20 : 12} ry={9} fill={RESCUER_DARK} />
      </g>
      {age !== 'baby' && <Hand x={x - r * 0.1} y={y - r - 26} rotate={140} flat />}
      <g fill="none" stroke={TARGET} strokeWidth={2.5} strokeLinecap="round" strokeDasharray="4 5">
        <path d={`M${x + 34} ${y - 20} q30 10 60 30`} />
      </g>
      <Arrow d={`M${x + 110} ${y + 26} l0 -26`} />
      <Badge x={x - 92} y={y - r - 40} n={1} />
      {age !== 'baby' && <Badge x={x + 30} y={y - r - 46} n={2} />}
      <Badge x={x + 132} y={y} n={age === 'baby' ? 2 : 3} />
    </>
  )
}

function Pad({ x, y, rotate = 0 }: { x: number; y: number; rotate?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate})`}>
      <rect x={-22} y={-16} width={44} height={32} rx={6} fill="white" stroke={TARGET} strokeWidth={3} />
      <path d="M2 -10 l-8 11 h7 l-4 9 l11 -13 h-7 l4 -7 z" fill={TARGET} />
    </g>
  )
}

function AedArt({ age }: { age: ArtAge }) {
  if (age === 'adult') {
    const p = place('adult')
    return (
      <>
        <g transform={p.transform}>
          <TopBody />
          <Pad x={-40} y={92} rotate={-8} />
          <Pad x={58} y={160} rotate={-60} />
        </g>
        <Badge x={p.at(-40, 92).x - 38} y={p.at(-40, 92).y - 18} n={1} />
        <Badge x={p.at(58, 160).x + 42} y={p.at(58, 160).y - 12} n={2} />
      </>
    )
  }
  const s = age === 'child' ? 0.6 : 0.52
  return (
    <>
      <g transform={`translate(88 ${age === 'child' ? 46 : 58}) scale(${s})`}>
        <TopBody />
        <Pad x={0} y={118} />
      </g>
      <g transform={`translate(232 ${age === 'child' ? 46 : 58}) scale(${s})`}>
        <TopBody back />
        <Pad x={0} y={112} />
      </g>
      <Badge x={88 + 46} y={(age === 'child' ? 46 : 58) + 118 * s - 26} n={1} />
      <Badge x={232 + 46} y={(age === 'child' ? 46 : 58) + 112 * s - 26} n={2} />
    </>
  )
}

function ContinueArt() {
  return (
    <>
      <g transform="translate(160 100)">
        <circle r={62} fill="white" stroke={LINE} strokeWidth={3} />
        <text y={10} fontSize={30} fontWeight={700} fill="#183747" textAnchor="middle" fontFamily="inherit">
          2:00
        </text>
        <Arrow d="M-74 -18 A76 76 0 0 1 40 -66" color={RESCUER_DARK} width={4} />
        <Arrow d="M74 18 A76 76 0 0 1 -40 66" color={RESCUER_DARK} width={4} />
      </g>
      <g transform="translate(46 132)">
        <circle cx={0} cy={-26} r={16} fill={RESCUER} stroke={RESCUER_DARK} strokeWidth={2} />
        <rect x={-20} y={-8} width={40} height={50} rx={16} fill={RESCUER} stroke={RESCUER_DARK} strokeWidth={2} />
      </g>
      <g transform="translate(274 132)">
        <circle cx={0} cy={-26} r={16} fill="#a9cfcd" stroke={RESCUER_DARK} strokeWidth={2} />
        <rect x={-20} y={-8} width={40} height={50} rx={16} fill="#a9cfcd" stroke={RESCUER_DARK} strokeWidth={2} />
      </g>
      <Badge x={160} y={22} n={1} />
    </>
  )
}

function RecoveryArt() {
  return (
    <>
      <line x1={0} y1={176} x2={320} y2={176} stroke={LINE} strokeWidth={3} />
      <g fill={BODY} stroke={LINE} strokeWidth={2} strokeLinejoin="round">
        {/* bottom leg straight, top leg bent forward */}
        <rect x={196} y={150} width={104} height={22} rx={11} />
        <path d="M200 142 L246 128 L252 168 L236 172 L232 148 L206 158 Z" />
        {/* body on its side */}
        <rect x={84} y={118} width={128} height={50} rx={24} />
        {/* bottom arm out in front */}
        <rect x={40} y={160} width={70} height={14} rx={7} />
        {/* head */}
        <circle cx={66} cy={132} r={24} />
        {/* top arm, hand under the cheek */}
        <path d="M118 124 Q96 150 70 152" fill="none" strokeWidth={14} stroke={BODY} strokeLinecap="round" />
        <path d="M118 124 Q96 150 70 152" fill="none" strokeWidth={2} stroke={LINE} />
        <circle cx={64} cy={154} r={9} />
      </g>
      <Arrow d="M50 104 q-20 10 -20 34" />
      <Badge x={70} y={88} n={1} />
      <Badge x={240} y={108} n={2} />
      <Badge x={34} y={176 - 14} n={3} />
    </>
  )
}

function BackBlowsArt() {
  const p = place('adult')
  return (
    <>
      <g transform={p.transform}>
        <TopBody back />
        <Hand x={0} y={100} rotate={-90} flat />
      </g>
      <g fill="none" stroke={TARGET} strokeWidth={2.5} strokeLinecap="round">
        <path d="M206 82 l18 -8" />
        <path d="M208 100 l22 0" />
        <path d="M206 118 l18 8" />
      </g>
      <Badge x={p.at(0, 100).x + 70} y={p.at(0, 100).y - 40} n={1} />
    </>
  )
}

function AbdominalArt() {
  const p = place('adult')
  return (
    <>
      <g transform={p.transform}>
        <TopBody />
        <circle cx={0} cy={170} r={4} fill={LINE} stroke="none" />
      </g>
      <Fist x={160} y={p.at(0, 150).y} />
      <Arrow d={`M${204} ${p.at(0, 168).y} q-18 -4 -24 -26`} />
      <Badge x={112} y={p.at(0, 150).y} n={1} />
      <Badge x={136} y={p.at(0, 170).y + 4} n={2} />
    </>
  )
}

function InfantBackBlowsArt() {
  return (
    <>
      {/* rescuer forearm, sloping down toward the baby's head */}
      <rect x={40} y={128} width={250} height={34} rx={17} fill={RESCUER} stroke={RESCUER_DARK} strokeWidth={2} transform="rotate(-10 165 145)" />
      <g transform="rotate(-10 165 120)" fill={BODY} stroke={LINE} strokeWidth={2}>
        <rect x={110} y={92} width={110} height={40} rx={18} />
        <line x1={128} y1={112} x2={208} y2={112} strokeDasharray="4 5" />
        <circle cx={92} cy={114} r={22} />
        <rect x={216} y={100} width={44} height={12} rx={6} />
        <rect x={216} y={116} width={44} height={12} rx={6} />
      </g>
      <Hand x={150} y={74} rotate={90} flat />
      <g fill="none" stroke={TARGET} strokeWidth={2.5} strokeLinecap="round">
        <path d="M128 52 l-8 -10" />
        <path d="M150 46 l0 -14" />
        <path d="M172 52 l8 -10" />
      </g>
      <Badge x={92} y={74} n={1} />
      <Badge x={210} y={58} n={2} />
    </>
  )
}

function InfantChestArt() {
  const p = place('baby')
  return (
    <>
      <g transform={p.transform}>
        <TopBody />
        <circle cx={0} cy={chestTarget.baby} r={16} fill="none" stroke={TARGET} strokeWidth={3} strokeDasharray="5 4" />
        <Hand x={0} y={chestTarget.baby} rotate={-4} />
      </g>
      <Badge x={p.at(0, chestTarget.baby).x + 50} y={p.at(0, chestTarget.baby).y - 30} n={1} />
    </>
  )
}

export function CprArt({ kind, age, label }: { kind: ArtKind; age: ArtAge; label: string }) {
  let art: ReactNode
  switch (kind) {
    case 'check':
      art = <CheckArt age={age} />
      break
    case 'call':
      art = <CallArt />
      break
    case 'position':
      art = <DepthArt age={age} showPosture />
      break
    case 'hands':
      art = <HandsArt age={age} />
      break
    case 'depth':
      art = <DepthArt age={age} />
      break
    case 'airway':
      art = <AirwayArt age={age} />
      break
    case 'breaths':
      art = <BreathsArt age={age} />
      break
    case 'aed':
      art = <AedArt age={age} />
      break
    case 'continue':
      art = <ContinueArt />
      break
    case 'recovery':
      art = <RecoveryArt />
      break
    case 'back-blows':
      art = <BackBlowsArt />
      break
    case 'abdominal-thrusts':
      art = <AbdominalArt />
      break
    case 'infant-back-blows':
      art = <InfantBackBlowsArt />
      break
    case 'infant-chest-thrusts':
      art = <InfantChestArt />
      break
  }
  return <Frame label={label}>{art}</Frame>
}
