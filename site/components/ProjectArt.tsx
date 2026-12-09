type Art = "watch" | "price" | "traffic" | "research";

export default function ProjectArt({ kind }: { kind: Art }) {
  return (
    <div className={`work-art work-art--${kind}`} aria-hidden="true">
      <span className="work-art-caption">Project illustration</span>
      <svg viewBox="0 0 440 246" fill="none" focusable="false">
        {kind === "watch" && <g stroke="currentColor" strokeWidth="2">
          <rect x="54" y="36" width="332" height="166" rx="13" fill="#0a1020"/>
          <rect x="70" y="53" width="29" height="133" rx="5" fill="currentColor" fillOpacity=".16" stroke="none"/>
          <path d="M79 69h11m-11 13h11m-11 13h11" opacity=".75" strokeLinecap="round"/>
          <rect x="111" y="54" width="256" height="68" rx="6" fill="currentColor" fillOpacity=".19" stroke="none"/>
          <path d="m229 72 25 16-25 16z" fill="currentColor" stroke="none"/>
          <rect x="111" y="135" width="77" height="45" rx="5" fill="currentColor" fillOpacity=".34"/>
          <rect x="200" y="135" width="77" height="45" rx="5" opacity=".35"/>
          <rect x="289" y="135" width="78" height="45" rx="5" opacity=".35"/>
          <path d="M198 202v13m44-13v13m-69 0h94" strokeLinecap="round"/>
        </g>}
        {kind === "price" && <g stroke="currentColor" strokeWidth="2">
          <rect x="158" y="26" width="124" height="196" rx="21" fill="#111c1a"/>
          <path d="M207 39h26m-25 171h24" strokeLinecap="round" opacity=".6"/>
          <rect x="173" y="56" width="94" height="91" rx="9" fill="currentColor" fillOpacity=".13" stroke="none"/>
          <path d="M184 82V68h14m58 14V68h-14m-58 53v14h14m58-14v14h-14" strokeLinecap="round"/>
          <path d="m202 92 18-10 18 10v20l-18 10-18-10zm0 0 18 10 18-10m-18 10v20" opacity=".8"/>
          <path d="M177 165h60m-60 13h41m-41 13h69" strokeLinecap="round" opacity=".55"/>
          <path d="M112 125h25m166 0h25" opacity=".45" strokeDasharray="4 5"/>
          <circle cx="105" cy="125" r="4" fill="currentColor"/><circle cx="335" cy="125" r="4" fill="currentColor"/>
        </g>}
        {kind === "traffic" && <g stroke="currentColor" strokeWidth="2">
          <path d="m72 55 97-22 101 23 98-22v158l-98 22-101-22-97 22z" fill="#241b14"/>
          <path d="M169 33v159M270 56v158" opacity=".45"/>
          <path d="M90 164c44-22 42-85 88-90s58 73 94 59 45-60 76-63m-252 43c68 20 91 54 130 54s60-24 118-11" opacity=".55" strokeDasharray="5 5"/>
          <path d="M136 187c29-34 65-15 86-55s60-31 103-37" strokeWidth="3" strokeLinecap="round"/>
          {[ [136,187],[221,132],[324,95] ].map(([cx,cy]) => <g key={cx}><circle cx={cx} cy={cy} r="11" fill="#241b14"/><circle cx={cx} cy={cy} r="4" fill="currentColor" stroke="none"/></g>)}
        </g>}
        {kind === "research" && <g stroke="currentColor" strokeWidth="2">
          <rect x="67" y="45" width="74" height="61" rx="8" fill="#1d172a"/>
          <rect x="67" y="139" width="74" height="61" rx="8" fill="#1d172a"/>
          <path d="M83 64h43m-43 12h32m-32 12h41M82 182l14-16 11 10 10-14 10 14m-38-19h.1" opacity=".68" strokeLinecap="round"/>
          <path d="M141 75h34l37 47m-71 48h34l37-48m26 0h55" strokeDasharray="4 5"/>
          <circle cx="220" cy="122" r="22" fill="#1d172a"/><path d="M220 110v24m-12-12h24"/>
          <rect x="291" y="88" width="86" height="69" rx="8" fill="#1d172a"/>
          <path d="M308 106h52m-52 13h36m-36 13h46" opacity=".68" strokeLinecap="round"/>
        </g>}
      </svg>
    </div>
  );
}
