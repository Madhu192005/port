/** Coordinates match the original cutout. Its alpha channel masks the grip. */
export function ThunderHammer() {
  return (
    <svg
      className="thunder-hammer"
      viewBox="0 0 1024 1536"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="hammer-steel" x2=".3" y2="1">
          <stop stopColor="#f5f5ef" />
          <stop offset=".27" stopColor="#8999ac" />
          <stop offset=".48" stopColor="#364258" />
          <stop offset=".82" stopColor="#151e2e" />
          <stop offset="1" stopColor="#788497" />
        </linearGradient>
        <linearGradient id="hammer-gold">
          <stop stopColor="#885321" />
          <stop offset=".22" stopColor="#fff4af" />
          <stop offset=".5" stopColor="#d39530" />
          <stop offset=".73" stopColor="#fff6ae" />
          <stop offset="1" stopColor="#995622" />
        </linearGradient>
        <radialGradient id="hammer-aura">
          <stop stopColor="#fff76e" stopOpacity=".92" />
          <stop offset=".44" stopColor="#ffce00" stopOpacity=".45" />
          <stop offset="1" stopColor="#ff9400" stopOpacity="0" />
        </radialGradient>
        <path
          id="hammer-spark"
          d="M0-25Q2-3 16 0Q2 3 0 25Q-2 3-16 0Q-2-3 0-25"
        />
        <path
          id="hammer-arc"
          d="M-149 332l-48-50 17-18-34-52 41 32-6-34 97 66-25-49 67-21-26-38 43-23 19-74 32-17 5-56 49-41M-179 244l-32 16-43-12M-66 168l-31-46-34-7-12-39M23 179l53 42-8 30 55-19 35 46 41-52-8-21 45-47M152 434l32 39-13 12 43 32M-131 438l13 37-53 26 5 19-57 52"
        />
      </defs>
      <g transform="translate(887 565) rotate(19)">
        <g className="hammer-pulse">
          <ellipse cy="344" rx="328" ry="303" fill="url(#hammer-aura)" />
          <ellipse cy="62" rx="118" ry="180" fill="url(#hammer-aura)" />
        </g>
        <g stroke="#251a12" strokeWidth="4">
          <rect x="-23" y="-36" width="46" height="307" rx="9" fill="#50271b" />
          {Array.from({ length: 11 }, (_, i) => (
            <path
              key={i}
              transform={`translate(0 ${i * 21})`}
              d="M-23 0L23-13V1L-23 14Z"
              fill="url(#hammer-gold)"
            />
          ))}
          <path
            d="M-31-23L0-47 31-23 24 3H-24ZM-24 214H24L49 263H-49Z"
            fill="url(#hammer-gold)"
          />
        </g>
        <path
          d="M-168 288L-128 247H143L178 280V404L137 449H-133L-168 415Z"
          fill="url(#hammer-steel)"
          stroke="#ffe894"
          strokeWidth="5"
        />
        <path d="M-168 288L-128 247H143L111 288Z" fill="#e6ebed" />
        <path
          d="M111 288L143 247 178 280V404L137 449 111 420Z"
          fill="url(#hammer-steel)"
        />
        <path
          d="M-142 299H99V412H-142Z"
          fill="url(#hammer-steel)"
          stroke="#dba647"
          strokeWidth="5"
        />
        <g transform="translate(-22 355)">
          {[-1, 1].map((side) => (
            <g key={side} transform={`scale(${side} 1)`}>
              <path
                d="M99-84L73-57V57L99 87H117L93 57V-57L119-84Z"
                fill="url(#hammer-gold)"
              />
              <path
                d="M74-41L34 0 74 41M72-14L59 0 72 14"
                fill="none"
                stroke="#ffdc75"
                strokeWidth="6"
              />
            </g>
          ))}
          <path
            d="M0-78L60 0 0 78-60 0Z"
            fill="#152134"
            stroke="url(#hammer-gold)"
            strokeWidth="10"
          />
          <circle r="66" fill="url(#hammer-aura)" />
          <path
            d="M17-52L-29 7H-4L-16 51 30-9H6Z"
            fill="#fffed3"
            stroke="#ffde23"
            strokeWidth="4"
          />
        </g>
        <g className="hammer-arc" fill="none" strokeLinejoin="round">
          <use
            href="#hammer-arc"
            stroke="#ffbd00"
            strokeWidth="15"
            opacity=".45"
          />
          <use href="#hammer-arc" stroke="#ffed32" strokeWidth="7" />
          <use href="#hammer-arc" stroke="#ffffd5" strokeWidth="3" />
        </g>
        {Array.from({ length: 32 }, (_, i) => {
          const angle = i * 2.4;
          const radius = 193 + ((i * 47) % 109);
          const x = Math.sin(angle) * radius;
          const y = 310 + Math.cos(angle) * (radius + 68);
          return (
            <g key={i} transform={`translate(${x} ${y})`}>
              <g
                className="hammer-ember"
                style={{ animationDelay: `-${i * 0.41}s` }}
              >
                {i % 3 === 0 ? (
                  <>
                    <circle r="44" fill="url(#hammer-aura)" />
                    <use href="#hammer-spark" fill="#ffffad" />
                  </>
                ) : (
                  <circle r={4 + (i % 5)} fill="#ffdf24" />
                )}
              </g>
            </g>
          );
        })}
      </g>
    </svg>
  );
}
