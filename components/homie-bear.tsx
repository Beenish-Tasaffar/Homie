"use client"

interface HomieBearProps {
  className?: string
}

/**
 * HomieBear — cute chibi-style bear illustration in light pink,
 * original design: thick outline, big lash eyes, blush cheeks,
 * visible paws.
 */
export function HomieBear({ className = "" }: HomieBearProps) {
  return (
    <div className={className}>
      <svg
        viewBox="0 0 400 460"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
      >
        {/* Body */}
        <path
          d="M100 460
             C 85 390, 90 340, 120 320
             L 280 320
             C 310 340, 315 390, 300 460
             Z"
          fill="#FFE3EE"
          stroke="#7A5560"
          strokeWidth="6"
        />

        {/* Paws */}
        <ellipse cx="160" cy="420" rx="24" ry="30" fill="#FFE3EE" stroke="#7A5560" strokeWidth="5" />
        <ellipse cx="240" cy="420" rx="24" ry="30" fill="#FFE3EE" stroke="#7A5560" strokeWidth="5" />
        <path d="M140 380 Q200 400 260 380" stroke="#7A5560" strokeWidth="5" fill="none" strokeLinecap="round" />

        {/* Neck line separating head/body */}
        <path d="M110 322 Q200 350 290 322" fill="#FFE3EE" stroke="#7A5560" strokeWidth="6" />

        {/* Ears (solid, dark like reference-inspired style but pink) */}
        <circle cx="95" cy="55" r="42" fill="#F49CC4" stroke="#7A5560" strokeWidth="6" />
        <circle cx="305" cy="55" r="42" fill="#F49CC4" stroke="#7A5560" strokeWidth="6" />

        {/* Head */}
        <path
          d="M70 90
             C 40 140, 40 230, 80 290
             C 120 335, 280 335, 320 290
             C 360 230, 360 140, 330 90
             C 300 40, 100 40, 70 90 Z"
          fill="#FFE3EE"
          stroke="#7A5560"
          strokeWidth="6"
        />

        {/* Cheeks */}
        <ellipse cx="118" cy="245" rx="34" ry="26" fill="#FFC2D6" />
        <ellipse cx="282" cy="245" rx="34" ry="26" fill="#FFC2D6" />

        {/* Left eye group */}
        <g>
          <line x1="140" y1="165" x2="128" y2="150" stroke="#7A5560" strokeWidth="5" strokeLinecap="round" />
          <line x1="152" y1="160" x2="146" y2="142" stroke="#7A5560" strokeWidth="5" strokeLinecap="round" />
          <line x1="165" y1="162" x2="166" y2="144" stroke="#7A5560" strokeWidth="5" strokeLinecap="round" />
          <circle cx="152" cy="195" r="30" fill="#7A5560" />
          <circle cx="160" cy="186" r="9" fill="#FFFFFF" />
          <circle cx="144" cy="205" r="5" fill="#FFFFFF" />
        </g>

        {/* Right eye group */}
        <g>
          <line x1="260" y1="165" x2="272" y2="150" stroke="#7A5560" strokeWidth="5" strokeLinecap="round" />
          <line x1="248" y1="160" x2="254" y2="142" stroke="#7A5560" strokeWidth="5" strokeLinecap="round" />
          <line x1="235" y1="162" x2="234" y2="144" stroke="#7A5560" strokeWidth="5" strokeLinecap="round" />
          <circle cx="248" cy="195" r="30" fill="#7A5560" />
          <circle cx="256" cy="186" r="9" fill="#FFFFFF" />
          <circle cx="240" cy="205" r="5" fill="#FFFFFF" />
        </g>

        {/* Mouth */}
        <path
          d="M188 262 Q200 274 212 262"
          stroke="#7A5560"
          strokeWidth="5"
          strokeLinecap="round"
          fill="none"
        />
      </svg>
    </div>
  )
}

export default HomieBear
