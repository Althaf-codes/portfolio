// A hand-drawn wireframe of DevMeet: two developers, one call. Deliberately unfinished.
export function DevMeetSketch(){
  return <svg viewBox="0 0 1600 900" role="img" aria-label="Pencil sketch of DevMeet: two video tiles of developers in a call, a match button and a code snippet" style={{width:'100%',height:'100%',background:'var(--card)'}}>
    <g fill="none" stroke="#2b2824" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M60 70 C 500 64, 1100 76, 1540 68"/>
      <path d="M90 40 h12 M118 40 h12 M146 40 h12" strokeWidth="10"/>
      <text x="230" y="50" fill="#2b2824" stroke="none" fontFamily="var(--font-caveat)" fontSize="38">devmeet</text>
      <path d="M120 140 C 118 330, 124 520, 118 700 C 360 706, 520 698, 760 704 C 764 520, 756 320, 762 138 C 540 134, 320 142, 120 140Z"/>
      <path d="M840 136 C 838 330, 846 520, 842 702 C 1080 708, 1260 698, 1482 704 C 1486 520, 1478 320, 1484 134 C 1260 130, 1060 140, 840 136Z"/>
      <circle cx="440" cy="360" r="88"/><path d="M300 610 C 320 500, 560 500, 580 610"/>
      <path d="M404 352 q10 -10 20 0 M458 352 q10 -10 20 0 M420 400 q22 18 42 0"/>
      <circle cx="1162" cy="360" r="88"/><path d="M1022 610 C 1042 500, 1282 500, 1302 610"/>
      <path d="M1124 348 h24 M1178 348 h24 M1140 404 h44"/><path d="M1094 312 C 1130 262, 1210 262, 1240 316"/>
      <path d="M150 660 h140 M870 660 h120" strokeDasharray="10 12"/>
      <path d="M560 790 C 640 784, 960 794, 1040 788 C 1046 812, 1040 836, 1036 852 C 950 858, 650 850, 566 856 C 560 832, 562 810, 560 790Z" strokeWidth="5"/>
      <path d="M150 790 l26 26 l-26 26 M210 850 h60" strokeWidth="5"/>
      <path d="M1220 800 l40 30 l40 -30 M1380 790 v60" />
    </g>
    <text x="800" y="833" textAnchor="middle" fontFamily="var(--font-caveat)" fontSize="44" fontWeight="700" fill="#2b2824">find a dev to talk to →</text>
    <text x="440" y="180" textAnchor="middle" fontFamily="var(--font-caveat)" fontSize="34" fill="#5d584f">you</text>
    <text x="1162" y="180" textAnchor="middle" fontFamily="var(--font-caveat)" fontSize="34" fill="#5d584f">a dev from anywhere</text>
    <g transform="rotate(-12 1290 210)"><rect x="1150" y="160" width="290" height="96" rx="10" fill="none" stroke="#bf3820" strokeWidth="7"/><text x="1295" y="226" textAnchor="middle" fontFamily="var(--font-bricolage)" fontWeight="800" fontSize="46" letterSpacing="4" fill="#bf3820">IN PROGRESS</text></g>
  </svg>;
}
