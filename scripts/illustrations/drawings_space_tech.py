from style import *
D = {}
stars = lambda pts, c=CREAM: "".join(f'<path d="M{x-3} {y} h6 M{x} {y-3} v6" stroke="{c}" stroke-width="1.4"/>' for x, y in pts)

D["space-science"] = (NAVY,
  f'''<rect x="-50" y="180" width="500" height="200" fill="{TEAL}" opacity="0.8"/>
  <circle cx="262" cy="88" r="32" fill="{OCHRE}"/>
  <path d="M150 210 Q150 172 182 172 Q214 172 214 210 Q198 204 182 210 Q166 204 150 210 Z" fill="{PINK}"/>''',
  f'''<g stroke="{CREAM}"><circle cx="262" cy="88" r="32"/><ellipse cx="262" cy="92" rx="62" ry="13" transform="rotate(-14 262 92)"/>
  <path d="M236 80 q26 -8 52 0" stroke-width="1.2"/><path d="M-5 181 Q100 176 200 182 T405 180"/>
  <path d="M150 210 Q150 172 182 172 Q214 172 214 210 Q198 204 182 210 Q166 204 150 210 Z"/>
  <path d="M158 210 q-6 22 4 40 q8 14 0 30 M172 210 q4 24 -4 44 M188 210 q-4 26 8 46 M204 210 q8 20 -2 38 q-6 12 2 26" stroke-width="1.6"/>
  <path d="M60 210 q20 4 40 0 M290 230 q24 4 50 0 M120 260 q14 3 30 0" stroke-width="1.2" opacity="0.7"/></g>
  {stars([(40,40),(110,70),(170,30),(350,40),(380,130),(60,130),(330,160)])}''', 41)

D["space-science-1"] = (NAVY,
  f'''<circle cx="300" cy="86" r="40" fill="{CREAM}"/>
  <path d="M-50 232 Q100 192 200 222 T450 210 V400 H-50 Z" fill="{GREEN}" opacity="0.75"/>
  <path d="M-50 262 Q120 236 240 256 T450 250 V400 H-50 Z" fill="{TEAL}" opacity="0.8"/>
  <g transform="translate(120 208) rotate(-32)"><rect x="-8" y="-9" width="70" height="18" rx="3" fill="{OCHRE}"/></g>''',
  f'''<g stroke="{CREAM}"><circle cx="300" cy="86" r="40"/><circle cx="288" cy="74" r="7" stroke-width="1.4"/><circle cx="312" cy="100" r="9" stroke-width="1.4"/><circle cx="314" cy="68" r="3.5" stroke-width="1.2"/>
  <path d="M-5 230 Q100 192 200 222 T405 211"/>
  <g transform="translate(120 208) rotate(-32)"><rect x="-8" y="-9" width="70" height="18" rx="3"/><path d="M50 -11 v22 M-14 -6 v12 h6 v-12 z"/></g>
  <path d="M122 214 L104 252 M122 214 L140 252 M122 214 L122 254"/>
  <path d="M58 56 l40 18" stroke-width="1.4"/></g>
  {stars([(40,40),(150,30),(210,70),(250,25),(360,150),(70,120),(190,120)])}''', 51)

D["space-science-2"] = ("#E3ECD9",
  f'''<rect x="-50" y="244" width="500" height="160" fill="{SAND}"/>
  <path d="M166 186 H234 L252 236 Q254 244 246 244 H154 Q146 244 148 236 Z" fill="{TEAL}"/>
  <circle cx="78" cy="122" r="7" fill="{OCHRE}"/>
  <circle cx="300" cy="196" r="11" fill="{NAVY}"/><circle cx="332" cy="174" r="8" fill="{RED}"/><circle cx="332" cy="218" r="8" fill="{RED}"/>''',
  f'''<path d="M-5 244 H405"/>
  <path d="M182 70 H218 V124 L256 236 Q260 248 246 248 H154 Q140 248 144 236 L182 124 Z"/><path d="M176 66 h48 M176 76 h48" stroke-width="2.6"/>
  <path d="M166 186 q34 8 68 0" stroke-width="1.6"/>
  <circle cx="186" cy="222" r="5" stroke-width="1.4"/><circle cx="208" cy="208" r="3.5" stroke-width="1.4"/><circle cx="200" cy="164" r="4" stroke-width="1.4"/><circle cx="196" cy="140" r="3" stroke-width="1.3"/><circle cx="206" cy="112" r="2.5" stroke-width="1.2"/>
  <g transform="translate(78 122)"><ellipse rx="36" ry="12"/><ellipse rx="36" ry="12" transform="rotate(60)"/><ellipse rx="36" ry="12" transform="rotate(120)"/><circle r="7"/></g>
  <path d="M300 196 L332 174 M300 196 L332 218"/><circle cx="300" cy="196" r="11"/><circle cx="332" cy="174" r="8"/><circle cx="332" cy="218" r="8"/>
  <path d="M276 72 q8 -10 18 -2 M300 60 l4 -6 M318 72 l6 -2" stroke-width="1.4"/>''', 61)

D["space-science-3"] = ("#4F8C93",
  f'''<path d="M-50 274 Q60 252 120 268 T260 262 T450 266 V400 H-50 Z" fill="{SAND}"/>
  <path d="M168 150 Q164 94 204 92 Q244 94 240 150 Z" fill="{RED}"/>
  <path d="M70 120 q14 -12 28 0 q-14 12 -28 0 Z M98 120 l10 -8 v16 Z" fill="{OCHRE}"/>
  <path d="M306 88 q12 -10 24 0 q-12 10 -24 0 Z M330 88 l8 -7 v14 Z" fill="{CREAM}"/>
  <path d="M60 104 L104 -20 L150 -20 L110 104 Z M240 90 L262 -20 L300 -20 L274 90 Z" fill="{CREAM}" opacity="0.18"/>''',
  f'''<path d="M-5 272 Q60 252 120 268 T260 262 T405 266"/>
  <path d="M168 150 Q164 94 204 92 Q244 94 240 150"/>
  <path d="M172 148 q-18 30 -40 34 M184 150 q-8 40 -22 58 M198 150 q0 40 -8 64 M212 150 q4 40 12 64 M226 150 q8 38 22 56 M238 148 q16 30 38 32" stroke="{RED}" stroke-width="7"/>
  <path d="M172 148 q-18 30 -40 34 M184 150 q-8 40 -22 58 M198 150 q0 40 -8 64 M212 150 q4 40 12 64 M226 150 q8 38 22 56 M238 148 q16 30 38 32" stroke-width="1.4"/>
  <circle cx="190" cy="124" r="5" fill="{CREAM}"/><circle cx="218" cy="124" r="5" fill="{CREAM}"/><circle cx="191" cy="125" r="2" fill="{INK}"/><circle cx="219" cy="125" r="2" fill="{INK}"/>
  <path d="M70 120 q14 -12 28 0 q-14 12 -28 0 Z M98 120 l10 -8 v16 Z"/><path d="M306 88 q12 -10 24 0 q-12 10 -24 0 Z M330 88 l8 -7 v14 Z"/>
  <path d="M340 270 q-8 -40 6 -72 M352 272 q6 -30 -4 -58 M40 272 q6 -26 -6 -48" stroke="{GREEN}" stroke-width="3"/>
  <circle cx="252" cy="70" r="4" stroke="{CREAM}" stroke-width="1.3"/><circle cx="258" cy="50" r="3" stroke="{CREAM}" stroke-width="1.3"/><circle cx="252" cy="34" r="2" stroke="{CREAM}" stroke-width="1.2"/>''', 71)

gear = lambda x, y, r, c: f'<circle cx="{x}" cy="{y}" r="{r}" fill="none" stroke="{c}" stroke-width="{r*0.42:.1f}" stroke-dasharray="{r*0.38:.1f} {r*0.3:.1f}"/><circle cx="{x}" cy="{y}" r="{r*0.8:.1f}" fill="{c}"/>'
gear_ink = lambda x, y, r: f'<circle cx="{x}" cy="{y}" r="{r*0.8:.1f}"/><circle cx="{x}" cy="{y}" r="{r*0.25:.1f}"/>'
D["technology"] = ("#E4E0D4",
  f'''<rect x="-50" y="210" width="500" height="200" fill="{SAND}"/>
  {gear(150, 160, 44, OCHRE)}{gear(214, 128, 28, BROWN)}{gear(206, 194, 22, TEAL)}
  <path d="M262 206 L306 120 L346 206 Z" fill="{BLUE}" opacity="0.55"/>
  <path d="M306 120 L346 206 L318 206 Z" fill="{CREAM}" opacity="0.7"/>''',
  f'''<path d="M-5 210 H405"/>
  {gear_ink(150, 160, 44)}{gear_ink(214, 128, 28)}{gear_ink(206, 194, 22)}
  <path d="M262 206 L306 120 L346 206 Z"/><path d="M306 120 L318 206"/>
  <path d="M40 150 q40 -30 66 -6" stroke="{BLUE}" stroke-width="2"/><path d="M344 178 l40 -12 M346 188 l44 0 M344 198 l40 12" stroke="{RED}" stroke-width="2"/>
  <path d="M60 234 h40 M240 248 h70" stroke-width="1.2" opacity="0.6"/>''', 81)

D["technology-1"] = ("#E1E6EC",
  f'''<rect x="140" y="62" width="120" height="176" rx="12" fill="{NAVY}"/>
  <rect x="172" y="114" width="56" height="56" rx="6" fill="{OCHRE}"/>''',
  f'''<path d="M-5 60 H80 L110 90 H138 M-5 150 H138 M-5 240 H90 L120 210 H138 M262 90 H300 L330 60 H405 M262 150 H405 M262 210 H290 L320 240 H405 M170 -5 V60 M230 -5 V40 L210 60 M170 240 V305 M230 240 V262 L250 282 V305" stroke="{BLUE}" stroke-width="2"/>
  <circle cx="80" cy="60" r="4" fill="{BLUE}" stroke="{BLUE}"/><circle cx="90" cy="240" r="4" fill="{BLUE}" stroke="{BLUE}"/><circle cx="330" cy="60" r="4" fill="{BLUE}" stroke="{BLUE}"/><circle cx="290" cy="210" r="4" fill="{BLUE}" stroke="{BLUE}"/>
  <rect x="140" y="62" width="120" height="176" rx="12"/><rect x="172" y="114" width="56" height="56" rx="6"/>
  {"".join(f'<path d="M128 {y} h12 M260 {y} h12"/>' for y in range(84, 230, 24))}
  <g stroke-width="1.1">{hatch(180, 122, 180, 162, 6, 8, 0)}</g>
  <circle cx="160" cy="82" r="4" stroke="{CREAM}"/>''', 91)

D["technology-3"] = ("#EFE6D6",
  f'''<rect x="-50" y="232" width="500" height="160" fill="{SAND}"/>
  <rect x="100" y="92" width="190" height="124" rx="8" fill="{NAVY}"/>
  <path d="M80 216 H310 L322 232 H68 Z" fill="{BLUE}"/>
  <circle cx="60" cy="150" r="22" fill="{OCHRE}" opacity="0.8"/>
  <rect x="330" y="190" width="30" height="40" rx="4" fill="{RED}"/>
  <rect x="282" y="40" width="78" height="96" fill="{CREAM}"/>''',
  f'''<path d="M-5 232 H405"/>
  <rect x="100" y="92" width="190" height="124" rx="8"/><path d="M80 216 H310 L322 232 H68 Z"/>
  <g stroke-width="3"><path d="M124 116 h38" stroke="{TEAL}"/><path d="M170 116 h36" stroke="{OCHRE}"/><path d="M136 134 h62" stroke="{CREAM}"/><path d="M136 152 h42" stroke="{RED}"/><path d="M186 152 h50" stroke="{CREAM}"/><path d="M124 170 h26" stroke="{TEAL}"/><path d="M136 188 h80" stroke="{CREAM}"/></g>
  <circle cx="60" cy="150" r="22"/><path d="M52 172 v12 h16 v-12 M54 190 h12"/><path d="M60 114 v-10 M30 128 l-8 -6 M90 128 l8 -6"/>
  <rect x="330" y="190" width="30" height="40" rx="4"/><path d="M360 198 q12 0 12 10 q0 10 -12 10"/><path d="M340 182 q-4 -6 0 -12 M350 182 q-4 -6 0 -12" stroke-width="1.3"/>
  <rect x="282" y="40" width="78" height="96"/><path d="M292 120 L310 96 L326 108 L348 70" stroke="{BLUE}" stroke-width="2.6"/>''', 101)
