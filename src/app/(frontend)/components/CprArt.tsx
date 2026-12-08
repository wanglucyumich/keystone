// Clear, simple drawings for the CPR and choking guide.
// Every drawing uses the same colors so it can be read at a glance in an emergency:
//   person who needs help = light gray with a dark outline
//   rescuer (you)         = teal
//   where to act          = red (targets and arrows)
// Drawings contain no words; only numbers (cm, inches) that read the same in every language.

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

const SKIN = '#eef2f3'
const OUTLINE = '#3d5a63'
const SOFT = '#9fb4ba'
const YOU = '#3f8f8c'
const YOU_DARK = '#225e5c'
const RED = '#c62f2f'
const GROUND = '#c9d6da'

const depthLabel: Record<ArtAge, [string, string]> = {
  adult: ['5–6 cm', '2–2.4 in'],
  child: ['5 cm', '2 in'],
  baby: ['4 cm', '1½ in'],
}

function Frame({ children, label }: { children: ReactNode; label: string }) {
  return (
    <svg className="cpr-art" role="img" aria-label={label} viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="cpr-head" markerWidth="18" markerHeight="18" refX="7" refY="9" orient="auto" markerUnits="userSpaceOnUse">
          <path d="M0 0 L18 9 L0 18 Z" fill={RED} />
        </marker>
      </defs>
      {children}
    </svg>
  )
}

function Arrow({ d, width = 5 }: { d: string; width?: number }) {
  return <path d={d} fill="none" stroke={RED} strokeWidth={width} strokeLinecap="round" markerEnd="url(#cpr-head)" />
}

function Label({ x, y, lines, anchor = 'start' }: { x: number; y: number; lines: string[]; anchor?: 'start' | 'middle' | 'end' }) {
  return (
    <text x={x} y={y} fill={RED} fontSize={17} fontWeight={800} textAnchor={anchor} fontFamily="inherit" direction="ltr">
      {lines.map((line, i) => (
        <tspan key={line} x={x} dy={i === 0 ? 0 : 19} fontSize={i === 0 ? 17 : 14} fontWeight={i === 0 ? 800 : 700}>
          {line}
        </tspan>
      ))}
    </text>
  )
}

function Target({ x, y, r = 13 }: { x: number; y: number; r?: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill="none" stroke={RED} strokeWidth={4} />
      <circle cx={x} cy={y} r={r * 0.32} fill={RED} />
    </g>
  )
}

function Ground() {
  return <line x1={8} y1={172} x2={312} y2={172} stroke={GROUND} strokeWidth={4} strokeLinecap="round" />
}

// --- The person lying on their back, seen from the side (head to the right) ---------------

const lyingScale: Record<ArtAge, number> = { adult: 1, child: 0.8, baby: 0.58 }

/** Chest point (center of the chest, top surface) for each age, in frame coordinates. */
function chestPoint(age: ArtAge) {
  const s = lyingScale[age]
  return { x: 214 + (1 - s) * 10, y: 172 - (172 - 124) * s }
}

function LyingPerson({ age, chestDown = 0 }: { age: ArtAge; chestDown?: number }) {
  const s = lyingScale[age]
  return (
    <g transform={`translate(214 172) scale(${s}) translate(-214 -172)`} stroke={OUTLINE} strokeWidth={2.6 / s} strokeLinejoin="round">
      {/* legs */}
      <rect x={24} y={146} width={118} height={24} rx={12} fill={SKIN} />
      {/* torso, top edge dips under the hands when pressed */}
      <path
        d={`M132 171 L132 146 Q132 128 152 126 L196 ${125 + chestDown} Q214 ${126 + chestDown} 232 ${125 + chestDown} Q252 125 254 142 L254 171 Z`}
        fill={SKIN}
      />
      {/* neck and head */}
      <rect x={250} y={143} width={16} height={16} rx={4} fill={SKIN} />
      <circle cx={284} cy={150} r={20} fill={SKIN} />
      {/* nose and chin so you can see the face points up */}
      <path d="M290 130 L294 124 L298 132" fill="none" />
    </g>
  )
}

/** The rescuer kneeling behind the person, arms straight, hands at (hx, hy). */
function KneelingRescuer({ hx, hy, armsBent = false }: { hx: number; hy: number; armsBent?: boolean }) {
  const shoulder = { x: hx - 2, y: hy - 60 }
  const hip = { x: hx - 56, y: hy + 6 }
  return (
    <g stroke={YOU_DARK} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round">
      {/* thigh and shin, mostly hidden behind the person */}
      <path d={`M${hip.x} ${hip.y} L${hip.x + 20} 170 L${hip.x - 40} 170`} fill="none" stroke={YOU} strokeWidth={18} />
      {/* back */}
      <path d={`M${hip.x} ${hip.y} L${shoulder.x - 6} ${shoulder.y + 4}`} stroke={YOU} strokeWidth={26} />
      {/* head, over the hands */}
      <circle cx={shoulder.x + 16} cy={shoulder.y - 20} r={15} fill={YOU} />
      {/* straight arm, shoulder right above the hands */}
      <path
        d={armsBent ? `M${shoulder.x} ${shoulder.y} L${hx + 18} ${hy - 30} L${hx} ${hy - 4}` : `M${shoulder.x} ${shoulder.y} L${hx} ${hy - 4}`}
        fill="none"
        stroke={YOU}
        strokeWidth={13}
      />
      {/* stacked hands */}
      <rect x={hx - 16} y={hy - 9} width={32} height={10} rx={5} fill={YOU_DARK} />
    </g>
  )
}

function PushArt({ age, showDepth }: { age: ArtAge; showDepth: boolean }) {
  const c = chestPoint(age)
  const press = showDepth ? 10 : 0
  const hy = c.y + press * lyingScale[age]
  const [cm, inch] = depthLabel[age]
  return (
    <>
      <Ground />
      {age === 'baby' ? (
        <>
          <LyingPerson age={age} chestDown={press} />
          {/* two thumbs on the chest, hands wrapped around */}
          <g stroke={YOU_DARK} strokeWidth={2.6} strokeLinecap="round">
            <path d={`M${c.x - 70} ${c.y - 70} L${c.x - 4} ${hy - 6}`} stroke={YOU} strokeWidth={13} />
            <ellipse cx={c.x} cy={hy - 3} rx={14} ry={6} fill={YOU_DARK} />
          </g>
        </>
      ) : (
        <>
          <KneelingRescuer hx={c.x} hy={hy} />
          <LyingPerson age={age} chestDown={press} />
          <rect x={c.x - 16} y={hy - 9} width={32} height={10} rx={5} fill={YOU_DARK} />
        </>
      )}
      {showDepth && (
        <>
          <Arrow d={`M${c.x + 42} ${c.y - 84} L${c.x + 42} ${c.y - 30}`} width={6} />
          {/* depth bracket: how far the chest goes down */}
          <g stroke={RED} strokeWidth={3} strokeLinecap="round">
            <line x1={c.x + 26} y1={c.y - 1} x2={c.x + 38} y2={c.y - 1} />
            <line x1={c.x + 26} y1={hy + 2} x2={c.x + 38} y2={hy + 2} />
          </g>
          <Label x={22} y={40} lines={[cm, inch]} />
        </>
      )}
      {!showDepth && <Target x={c.x} y={c.y + 2} r={9} />}
    </>
  )
}

// --- Chest seen from above, to show exactly where the hands go -----------------------------

function ChestFromAbove({ children }: { children?: ReactNode }) {
  return (
    <g>
      <g stroke={OUTLINE} strokeWidth={2.6} fill={SKIN} strokeLinejoin="round">
        <circle cx={160} cy={6} r={30} />
        <rect x={146} y={28} width={28} height={20} rx={6} />
        <path d="M70 62 Q74 44 104 42 L216 42 Q246 44 250 62 L262 200 L58 200 Z" />
      </g>
      {/* breastbone and nipple line */}
      <line x1={160} y1={52} x2={160} y2={150} stroke={SOFT} strokeWidth={3} strokeDasharray="2 6" strokeLinecap="round" />
      <line x1={92} y1={102} x2={228} y2={102} stroke={SOFT} strokeWidth={3} strokeDasharray="2 6" strokeLinecap="round" />
      <circle cx={116} cy={102} r={5} fill={SOFT} />
      <circle cx={204} cy={102} r={5} fill={SOFT} />
      {children}
    </g>
  )
}

/** A flat hand seen from above, heel of the hand at (0,0), fingers pointing left. */
function HandShape({ fill = YOU, opacity = 1 }: { fill?: string; opacity?: number }) {
  return (
    <g fill={fill} stroke={YOU_DARK} strokeWidth={2.4} opacity={opacity} strokeLinejoin="round">
      <rect x={-46} y={-19} width={30} height={9} rx={4.5} />
      <rect x={-50} y={-8} width={34} height={9} rx={4.5} />
      <rect x={-48} y={3} width={32} height={9} rx={4.5} />
      <rect x={-42} y={14} width={26} height={8} rx={4} />
      <rect x={-22} y={-22} width={38} height={46} rx={14} />
      <rect x={-12} y={-36} width={9} height={22} rx={4.5} transform="rotate(-30 -8 -22)" />
    </g>
  )
}

function HandsArt({ age }: { age: ArtAge }) {
  if (age === 'baby') {
    return (
      <ChestFromAbove>
        {/* hands wrap around the sides, thumbs side by side just below the nipple line */}
        <g stroke={YOU_DARK} strokeWidth={2.4} fill={YOU} strokeLinejoin="round">
          <path d="M46 150 Q60 118 96 114 L150 112 Q156 112 156 118 Q156 124 150 124 L104 128 Q76 136 66 168 Z" />
          <path d="M274 150 Q260 118 224 114 L170 112 Q164 112 164 118 Q164 124 170 124 L216 128 Q244 136 254 168 Z" />
        </g>
        <Target x={160} y={118} r={18} />
        <ellipse cx={152} cy={118} rx={7} ry={11} fill={YOU_DARK} stroke="white" strokeWidth={2} />
        <ellipse cx={168} cy={118} rx={7} ry={11} fill={YOU_DARK} stroke="white" strokeWidth={2} />
      </ChestFromAbove>
    )
  }
  return (
    <ChestFromAbove>
      <g transform="translate(176 126)">
        <HandShape />
        {age === 'adult' && (
          <g transform="translate(6 -4)">
            <HandShape fill="#5fa8a5" opacity={0.95} />
          </g>
        )}
      </g>
      <Target x={160} y={126} r={11} />
    </ChestFromAbove>
  )
}

// --- Head close-ups: open the airway and give breaths --------------------------------------

/** A head lying face up, seen from the side. tilt in degrees: 0 = level, 25 = tilted back. */
const NECK = { x: 150, y: 146 }

function HeadProfile({ tilt, children }: { tilt: number; children?: ReactNode }) {
  return (
    <g>
      <line x1={0} y1={172} x2={320} y2={172} stroke={GROUND} strokeWidth={4} strokeLinecap="round" />
      <g stroke={OUTLINE} strokeWidth={2.6} fill={SKIN} strokeLinejoin="round" strokeLinecap="round">
        {/* shoulders and chest */}
        <path d="M0 126 L118 126 Q138 128 140 148 L140 170 L0 170 Z" />
        <g transform={`rotate(${-tilt} ${NECK.x} ${NECK.y})`}>
          <rect x={132} y={132} width={40} height={26} rx={8} />
          {/* skull with the face pointing up: forehead, nose, lips, chin */}
          <path d="M172 164 Q150 160 156 128 Q162 96 190 92 L200 90 L206 82 L214 92 Q222 94 222 98 L220 102 Q228 104 226 110 Q234 116 236 126 Q236 140 226 150 Q206 166 172 164 Z" />
          <path d="M186 104 L194 104" fill="none" />
          {children}
        </g>
      </g>
    </g>
  )
}

function AirwayArt({ age }: { age: ArtAge }) {
  const tilt = age === 'baby' ? 0 : age === 'child' ? 12 : 22
  return (
    <>
      <HeadProfile tilt={tilt}>
        {/* your palm on the forehead, two fingers under the bony part of the chin */}
        <rect x={146} y={86} width={46} height={18} rx={9} fill={YOU} stroke={YOU_DARK} transform="rotate(-38 170 96)" />
        <rect x={232} y={122} width={34} height={11} rx={5.5} fill={YOU} stroke={YOU_DARK} />
      </HeadProfile>
      {tilt > 0 ? <Arrow d="M276 160 Q298 128 278 96" /> : <Arrow d="M276 150 L276 112" />}
    </>
  )
}

function BreathsArt({ age }: { age: ArtAge }) {
  const tilt = age === 'baby' ? 0 : age === 'child' ? 12 : 22
  return (
    <>
      <HeadProfile tilt={tilt}>
        {/* your head, mouth sealed over their mouth (and nose for a baby) */}
        <circle cx={age === 'baby' ? 214 : 224} cy={60} r={30} fill={YOU} stroke={YOU_DARK} />
        <ellipse cx={age === 'baby' ? 212 : 222} cy={92} rx={age === 'baby' ? 16 : 9} ry={6} fill={YOU_DARK} stroke={YOU_DARK} />
        {/* fingers pinching the nose */}
        {age !== 'baby' && <rect x={176} y={70} width={30} height={11} rx={5.5} fill={YOU} stroke={YOU_DARK} />}
      </HeadProfile>
      {/* the chest rises */}
      <Arrow d="M56 118 L56 76" />
      <Arrow d="M96 118 L96 84" />
    </>
  )
}

// --- AED pads -------------------------------------------------------------------------------

function Pad({ x, y, rotate = 0 }: { x: number; y: number; rotate?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate})`}>
      <rect x={-20} y={-14} width={40} height={28} rx={6} fill="white" stroke={RED} strokeWidth={3.5} />
      <path d="M-3 -8 L4 -1 L-2 1 L4 9" fill="none" stroke={RED} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
    </g>
  )
}

function AedArt({ age }: { age: ArtAge }) {
  if (age === 'adult') {
    return (
      <ChestFromAbove>
        {/* upper right chest (their right = your left) and left side below the armpit */}
        <Pad x={116} y={70} />
        <Pad x={234} y={134} rotate={-70} />
      </ChestFromAbove>
    )
  }
  return (
    <>
      {/* front and back pads on a small body, shown from the side */}
      <Ground />
      <g stroke={OUTLINE} strokeWidth={2.6} fill={SKIN} strokeLinejoin="round">
        <rect x={64} y={92} width={150} height={60} rx={26} />
        <circle cx={240} cy={118} r={26} />
      </g>
      <Pad x={140} y={84} />
      <Pad x={140} y={160} />
    </>
  )
}

// --- Other scenes ---------------------------------------------------------------------------

function CallArt() {
  return (
    <>
      <g stroke={OUTLINE} strokeWidth={3} strokeLinejoin="round">
        <rect x={52} y={24} width={88} height={152} rx={16} fill="white" />
        <rect x={64} y={44} width={64} height={104} rx={6} fill="#f3f8f9" />
      </g>
      <text x={96} y={106} fill={RED} fontSize={30} fontWeight={800} textAnchor="middle" fontFamily="inherit" direction="ltr">
        911
      </text>
      <g fill="none" stroke={RED} strokeWidth={4} strokeLinecap="round">
        <path d="M152 82 Q162 96 152 110" />
        <path d="M164 72 Q180 96 164 120" />
      </g>
      <g stroke={YOU_DARK} strokeWidth={3} strokeLinejoin="round">
        <rect x={192} y={60} width={92} height={104} rx={14} fill={YOU} />
        <path d="M222 60 L222 46 L254 46 L254 60" fill="none" />
        <rect x={206} y={76} width={64} height={40} rx={6} fill="white" />
        <circle cx={238} cy={140} r={11} fill="white" />
      </g>
      <path d="M241 82 L230 98 L240 98 L234 112 L248 94 L238 94 Z" fill={RED} />
    </>
  )
}

function CheckArt({ age }: { age: ArtAge }) {
  const k = lyingScale[age]
  const head = { x: 214 + (284 - 214) * k, y: 172 - (172 - 150) * k }
  const shoulder = { x: 214 + (240 - 214) * k, y: 172 - (172 - 128) * k }
  const foot = { x: 214 + (30 - 214) * k, y: 172 - (172 - 158) * k }
  const tap = age === 'baby' ? foot : shoulder
  return (
    <>
      <Ground />
      <LyingPerson age={age} />
      {/* your hand tapping (shoulders, or the bottom of a baby's foot) */}
      <path d={`M${tap.x - 40} ${tap.y - 70} L${tap.x} ${tap.y - 12}`} stroke={YOU} strokeWidth={13} strokeLinecap="round" />
      <ellipse cx={tap.x} cy={tap.y - 8} rx={12} ry={7} fill={YOU_DARK} />
      <Target x={tap.x} y={tap.y + 2} r={8} />
      {/* shout */}
      <g fill="none" stroke={RED} strokeWidth={4} strokeLinecap="round">
        <path d={`M${head.x - 8} ${head.y - 34} Q${head.x} ${head.y - 46} ${head.x + 8} ${head.y - 34}`} />
        <path d={`M${head.x - 18} ${head.y - 48} Q${head.x} ${head.y - 66} ${head.x + 18} ${head.y - 48}`} />
      </g>
    </>
  )
}

function ContinueArt() {
  return (
    <>
      <circle cx={160} cy={100} r={64} fill="white" stroke={OUTLINE} strokeWidth={3} />
      <path d="M160 100 L160 54" stroke={OUTLINE} strokeWidth={5} strokeLinecap="round" />
      <path d="M160 100 L188 118" stroke={OUTLINE} strokeWidth={5} strokeLinecap="round" />
      <path d="M160 36 A64 64 0 0 1 222 84" fill="none" stroke={RED} strokeWidth={8} strokeLinecap="round" />
      <text x={160} y={154} fill={RED} fontSize={18} fontWeight={800} textAnchor="middle" fontFamily="inherit" direction="ltr">
        2 min
      </text>
      <circle cx={52} cy={100} r={22} fill={YOU} stroke={YOU_DARK} strokeWidth={2.6} />
      <circle cx={268} cy={100} r={22} fill="#5fa8a5" stroke={YOU_DARK} strokeWidth={2.6} />
      <Arrow d="M240 134 Q160 196 80 134" width={4} />
      <Arrow d="M80 66 Q160 4 240 66" width={4} />
    </>
  )
}

function RecoveryArt() {
  return (
    <>
      <Ground />
      <g stroke={OUTLINE} strokeWidth={2.6} fill={SKIN} strokeLinejoin="round" strokeLinecap="round">
        {/* bottom leg straight, top leg bent forward */}
        <rect x={28} y={148} width={110} height={20} rx={10} />
        <path d="M120 140 L80 112 L46 136" fill="none" stroke={OUTLINE} strokeWidth={22} />
        <path d="M120 140 L80 112 L46 136" fill="none" stroke={SKIN} strokeWidth={17} />
        {/* body on its side */}
        <rect x={118} y={118} width={120} height={50} rx={22} />
        {/* head tilted back, hand under the cheek */}
        <circle cx={262} cy={128} r={22} />
        <rect x={238} y={146} width={44} height={13} rx={6.5} fill={YOU} stroke={YOU_DARK} />
      </g>
      <Arrow d="M276 96 Q300 112 296 140" width={4} />
      <Target x={80} y={112} r={11} />
    </>
  )
}

function StandingVictim({ lean = 0 }: { lean?: number }) {
  return (
    <g transform={`rotate(${lean} 190 150)`} stroke={OUTLINE} strokeWidth={2.6} fill={SKIN} strokeLinejoin="round">
      <rect x={176} y={140} width={30} height={60} rx={12} />
      <rect x={170} y={58} width={44} height={92} rx={18} />
      <circle cx={210} cy={38} r={20} />
    </g>
  )
}

function BackBlowsArt() {
  return (
    <>
      <StandingVictim lean={30} />
      <g stroke={YOU_DARK} strokeWidth={2.6} strokeLinejoin="round" strokeLinecap="round">
        <rect x={84} y={60} width={44} height={140} rx={18} fill={YOU} />
        <circle cx={104} cy={38} r={20} fill={YOU} />
        <path d="M122 76 L176 74" stroke={YOU} strokeWidth={13} />
        <rect x={170} y={66} width={18} height={18} rx={6} fill={YOU_DARK} />
      </g>
      <Target x={190} y={84} r={12} />
      <Arrow d="M148 46 L176 66" />
    </>
  )
}

function AbdominalArt() {
  return (
    <>
      <StandingVictim />
      <g stroke={YOU_DARK} strokeWidth={2.6} strokeLinejoin="round" strokeLinecap="round">
        <rect x={110} y={56} width={46} height={144} rx={18} fill={YOU} />
        <circle cx={128} cy={34} r={20} fill={YOU} />
        <path d="M150 84 L206 112" stroke={YOU} strokeWidth={13} />
        <circle cx={212} cy={114} r={12} fill={YOU_DARK} />
      </g>
      <Target x={212} y={114} r={17} />
      <Arrow d="M246 132 Q262 112 246 90" />
    </>
  )
}

function ForearmBaby({ faceDown }: { faceDown: boolean }) {
  return (
    <g>
      {/* your forearm and thigh supporting the baby, head lower than the chest */}
      <path d="M20 150 L290 112" stroke={YOU} strokeWidth={26} strokeLinecap="round" />
      <path d="M20 150 L290 112" stroke={YOU_DARK} strokeWidth={2.6} fill="none" strokeLinecap="round" opacity={0} />
      <g transform="rotate(-8 160 100)" stroke={OUTLINE} strokeWidth={2.6} fill={SKIN} strokeLinejoin="round">
        <rect x={100} y={82} width={110} height={40} rx={18} />
        <rect x={194} y={86} width={70} height={18} rx={9} />
        <circle cx={86} cy={108} r={22} />
        {!faceDown && <path d="M78 86 L74 78 L84 82" fill={SKIN} />}
      </g>
    </g>
  )
}

function InfantBackBlowsArt() {
  return (
    <>
      <ForearmBaby faceDown />
      <Target x={142} y={88} r={12} />
      <rect x={128} y={28} width={30} height={22} rx={8} fill={YOU} stroke={YOU_DARK} strokeWidth={2.6} />
      <Arrow d="M143 52 L143 70" />
    </>
  )
}

function InfantChestArt() {
  return (
    <>
      <ForearmBaby faceDown={false} />
      <Target x={142} y={88} r={12} />
      <rect x={128} y={28} width={30} height={22} rx={8} fill={YOU} stroke={YOU_DARK} strokeWidth={2.6} />
      <Arrow d="M143 52 L143 70" />
      <Label x={176} y={44} lines={['4 cm', '1½ in']} />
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
      art = <PushArt age={age} showDepth={false} />
      break
    case 'hands':
      art = <HandsArt age={age} />
      break
    case 'depth':
      art = <PushArt age={age} showDepth />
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
