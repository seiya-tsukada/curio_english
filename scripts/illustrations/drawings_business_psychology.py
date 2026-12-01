from style import *
D = {}
coin = lambda x, y, r: f'<circle cx="{x}" cy="{y}" r="{r}" fill="{OCHRE}"/>'
coin_ink = lambda x, y, r: f'<circle cx="{x}" cy="{y}" r="{r}"/><circle cx="{x}" cy="{y}" r="{r*0.65:.1f}" stroke-width="1.2"/>'

D["business-economy"] = ("#7A5638",
  f'''<path d="M40 40 L360 30 L366 250 L34 262 Z" fill="{SAND}"/>
  <path d="M80 110 q30 -30 70 -10 q20 30 -10 50 q-40 20 -60 -10 Z M210 80 q50 -14 90 10 q10 40 -30 50 q-50 4 -60 -20 Z M230 170 q30 -10 40 20 q-10 30 -40 20 Z" fill="{GREEN}" opacity="0.7"/>
  <path d="M120 40 h20 l-10 -6 Z" fill="{RED}"/>
  <circle cx="150" cy="222" r="38" fill="{OCHRE}"/><circle cx="150" cy="222" r="30" fill="{CREAM}"/>
  <path d="M300 280 q-40 -10 -30 -50 q30 -14 60 4 q10 40 -30 46 Z" fill="{BROWN}"/>''',
  f'''<path d="M40 40 L360 30 L366 250 L34 262 Z"/>
  <path d="M80 110 q30 -30 70 -10 q20 30 -10 50 q-40 20 -60 -10 Z M210 80 q50 -14 90 10 q10 40 -30 50 q-50 4 -60 -20 Z M230 170 q30 -10 40 20 q-10 30 -40 20 Z" stroke-width="1.5"/>
  <path d="M150 130 q50 -40 80 -40 q30 20 40 80" stroke-dasharray="5 6" stroke-width="1.6"/>
  <path d="M100 74 h46 l-6 10 h-34 z M122 74 v-34 l20 30 M122 44 l-16 26" />
  <circle cx="150" cy="222" r="38"/><circle cx="150" cy="222" r="30"/><path d="M150 222 L160 196 L150 222 L140 248" stroke="{RED}" stroke-width="2.6"/><circle cx="150" cy="222" r="3" fill="{INK}"/>
  {"".join(f'<ellipse cx="{x}" cy="{y}" rx="7" ry="5" fill="{BROWN}" transform="rotate(30 {x} {y})"/><path d="M{x-4} {y} q4 -2 8 0" stroke-width="1"/>' for x, y in [(300,240),(318,252),(286,256),(330,234),(312,268)])}''', 181)

D["business-economy-1"] = ("#F1EBDD",
  f'''<rect x="70" y="180" width="44" height="50" fill="{SAND}"/><rect x="134" y="150" width="44" height="80" fill="{OCHRE}"/>
  <rect x="198" y="120" width="44" height="110" fill="{TEAL}"/><rect x="262" y="76" width="44" height="154" fill="{NAVY}"/>
  {coin(338, 248, 20)}{coin(44, 256, 16)}''',
  f'''<path d="M40 230 H360" stroke-width="3"/><path d="M40 80 h320 M40 130 h320 M40 180 h320" stroke-width="1" opacity="0.4"/>
  <rect x="70" y="180" width="44" height="50"/><rect x="134" y="150" width="44" height="80"/><rect x="198" y="120" width="44" height="110"/><rect x="262" y="76" width="44" height="154"/>
  <g stroke-width="1" opacity="0.6">{hatch(268, 84, 300, 84, 14, 0, 10)}</g>
  <path d="M80 164 L150 132 L216 102 L298 50" stroke="{RED}" stroke-width="3"/><path d="M298 50 h-20 M298 50 l-4 18" stroke="{RED}" stroke-width="3"/>
  {coin_ink(338, 248, 20)}{coin_ink(44, 256, 16)}''', 191)

D["business-economy-2"] = ("#F6EBDA",
  f'''<rect x="-50" y="250" width="500" height="150" fill="{SAND}"/>
  <rect x="60" y="96" width="280" height="154" fill="{CREAM}"/>
  <path d="M46 60 H354 L366 104 H34 Z" fill="{RED}"/>
  {"".join(f'<path d="M{x} 60 H{x+38} L{x+44} 104 H{x-6} Z" fill="{CREAM}"/>' for x in (86, 172, 258))}
  <rect x="90" y="140" width="100" height="70" fill="{BLUE}" opacity="0.4"/>
  {"".join(f'<circle cx="{x}" cy="{y}" r="9" fill="{c}"/>' for x, y, c in [(112,192,OCHRE),(132,192,RED),(152,192,GREEN),(122,176,OCHRE),(142,176,RED)])}
  <rect x="220" y="140" width="80" height="110" fill="{TEAL}"/>''',
  f'''<path d="M-5 250 H405"/><path d="M60 250 V104 M340 250 V104"/>
  <path d="M46 60 H354 L366 104 H34 Z"/>{"".join(f'<path d="M{x} 60 L{x-6} 104"/>' for x in (86, 124, 172, 210, 258, 296))}
  <path d="M34 104 {" ".join(f"q{11} 14 {22} 0" for _ in range(15))}"/>
  <rect x="90" y="140" width="100" height="70"/><path d="M90 200 h100" stroke-width="1.3"/>
  {"".join(f'<circle cx="{x}" cy="{y}" r="9" stroke-width="1.4"/>' for x, y in [(112,192),(132,192),(152,192),(122,176),(142,176)])}
  <rect x="220" y="140" width="80" height="110"/><circle cx="286" cy="196" r="3" fill="{INK}"/>
  <path d="M232 118 h56 v16 h-56 z M240 126 h40" stroke-width="1.5"/>
  <path d="M310 212 h10 l8 30 h32 l6 -22 h-40" /><circle cx="334" cy="250" r="4"/><circle cx="356" cy="250" r="4"/>''', 201)

D["business-economy-3"] = ("#E3EBDD",
  f'''<ellipse cx="200" cy="176" rx="90" ry="64" fill="{PINK}"/>
  <path d="M160 116 L170 86 L190 112 Z M220 110 L236 84 L248 116 Z" fill="{PINK}"/>
  <ellipse cx="112" cy="172" rx="18" ry="22" fill="{RED}" opacity="0.5"/>
  {coin(202, 58, 20)}{coin(60, 252, 15)}{coin(340, 244, 13)}''',
  f'''<ellipse cx="200" cy="176" rx="90" ry="64"/><ellipse cx="112" cy="172" rx="18" ry="22"/><circle cx="106" cy="166" r="3" fill="{INK}"/><circle cx="106" cy="180" r="3" fill="{INK}"/>
  <path d="M160 116 L170 86 L190 112 M220 110 L236 84 L248 116"/>
  <circle cx="148" cy="156" r="4" fill="{INK}"/><path d="M182 112 h40" stroke-width="4"/>
  <path d="M150 228 v24 h16 v-20 M232 232 v20 h16 v-24"/><path d="M290 170 q20 -6 14 -24 q-10 0 -6 10"/>
  <g stroke-width="1" opacity="0.6">{hatch(200, 222, 260, 200, 4, 8, 4)}</g>
  {coin_ink(202, 58, 20)}<path d="M196 50 l6 8 l6 -8 M202 58 v10 M196 62 h12" stroke-width="1.5"/>
  <path d="M202 84 v8 M202 98 v6" stroke-width="1.6"/>
  {coin_ink(60, 252, 15)}{coin_ink(340, 244, 13)}''', 211)

head = "M130 272 V222 Q80 212 86 162 Q70 152 84 138 Q76 72 150 46 Q230 22 274 82 Q300 122 280 162 Q270 192 250 202 V272"
D["human-psychology-1"] = ("#EAE1EE",
  f'''<path d="{head} Z" fill="{NAVY}" opacity="0.85"/>
  <path d="M140 120 Q130 80 170 70 Q190 50 214 68 Q250 66 248 106 Q264 130 240 150 Q230 174 200 166 Q180 180 160 162 Q130 160 140 120 Z" fill="{PINK}"/>''',
  f'''<path d="{head}"/>
  <path d="M140 120 Q130 80 170 70 Q190 50 214 68 Q250 66 248 106 Q264 130 240 150 Q230 174 200 166 Q180 180 160 162 Q130 160 140 120 Z"/>
  <path d="M190 72 Q184 110 194 160 M154 100 q14 6 18 -6 M152 136 q14 -6 22 8 M210 90 q10 12 24 4 M208 130 q14 -6 26 6 M178 86 q6 10 -2 20" stroke-width="1.6"/>
  <path d="M310 56 l5 12 l12 5 l-12 5 l-5 12 l-5 -12 l-12 -5 l12 -5 Z M60 90 l3 8 l8 3 l-8 3 l-3 8 l-3 -8 l-8 -3 l8 -3 Z M330 180 l3 8 l8 3 l-8 3 l-3 8 l-3 -8 l-8 -3 l8 -3 Z" fill="{OCHRE}"/>''', 221)

D["human-psychology-2"] = ("#F5E6D3",
  f'''<circle cx="110" cy="260" r="130" fill="{OCHRE}" opacity="0.35"/>
  <path d="M40 310 V256 Q40 214 90 204 Q70 184 72 154 Q74 104 120 100 Q170 96 172 150 Q174 184 150 204 Q200 214 200 256 V310 Z" fill="{TEAL}"/>
  <ellipse cx="276" cy="92" rx="80" ry="52" fill="{CREAM}"/>''',
  f'''<path d="M40 305 V256 Q40 214 90 204 Q70 184 72 154 Q74 104 120 100 Q170 96 172 150 Q174 184 150 204 Q200 214 200 256 V305"/>
  <path d="M90 204 q30 10 60 0" stroke-width="1.5"/>
  <ellipse cx="276" cy="92" rx="80" ry="52"/><circle cx="204" cy="162" r="10"/><circle cx="186" cy="184" r="6"/>
  <path d="M226 74 q0 -18 18 -18 q18 0 18 16 q0 12 -14 18 v12" stroke="{RED}" stroke-width="5"/><circle cx="248" cy="120" r="3" fill="{RED}" stroke="{RED}"/>
  <circle cx="306" cy="88" r="16"/><path d="M300 104 v10 h12 v-10 M306 60 v-8 M284 70 l-6 -6 M328 70 l6 -6"/>''', 231)

D["human-psychology-3"] = (NAVY,
  f'''<path d="M310 40 a40 40 0 1 0 30 66 a32 32 0 1 1 -30 -66 Z" fill="{OCHRE}"/>
  <path d="M50 190 Q40 150 80 146 Q90 112 130 118 Q160 96 190 126 Q230 122 232 160 Q262 170 250 194 Z" fill="{CREAM}"/>
  <path d="M-50 252 Q100 232 200 252 T450 246 V400 H-50 Z" fill="{BLUE}" opacity="0.6"/>
  <ellipse cx="100" cy="176" rx="9" ry="5" fill="{PINK}"/><ellipse cx="190" cy="176" rx="9" ry="5" fill="{PINK}"/>''',
  f'''<path d="M310 40 a40 40 0 1 0 30 66 a32 32 0 1 1 -30 -66 Z" stroke="{CREAM}"/>
  <path d="M50 190 Q40 150 80 146 Q90 112 130 118 Q160 96 190 126 Q230 122 232 160 Q262 170 250 194 Z"/>
  <path d="M104 162 q10 8 20 0 M162 162 q10 8 20 0 M136 184 q6 4 12 0" stroke-width="2"/>
  <g stroke="{CREAM}" stroke-width="2"><path d="M222 118 h16 l-16 18 h16 M248 94 h12 l-12 14 h12 M266 76 h8 l-8 10 h8"/>
  <path d="M-5 252 Q100 232 200 252 T405 246" />
  <path d="M40 40 h4 M120 26 h4 M200 60 h4 M360 150 h4 M30 110 h4" stroke-width="2.4"/></g>''', 241)
