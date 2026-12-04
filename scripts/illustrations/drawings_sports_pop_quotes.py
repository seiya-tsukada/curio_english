import math

from style import *
D = {}
sparkle = lambda x, y, s=1, c=OCHRE: (f'<path d="M{x} {y-12*s} l{3*s} {9*s} l{9*s} {3*s} l{-9*s} {3*s} l{-3*s} {9*s} '
                                      f'l{-3*s} {-9*s} l{-9*s} {-3*s} l{9*s} {-3*s} Z" fill="{c}"/>')
dots = lambda x0, y0, cols, rows, gap=8, r=1.8: "".join(
    f'<circle cx="{x0 + i*gap + (j % 2) * gap / 2}" cy="{y0 + j*gap}" r="{r}" fill="{INK}" stroke="none"/>'
    for i in range(cols) for j in range(rows))

# ---------- Sports ----------
ball = "M200 112 m-58 0 a58 58 0 1 0 116 0 a58 58 0 1 0 -116 0"
pent = "M200 86 L224 104 L215 132 L185 132 L176 104 Z"
D["sports"] = ("#CFE0B8",
  f'''<rect x="-50" y="196" width="500" height="200" fill="{GREEN}" opacity="0.8"/>
  {"".join(f'<rect x="{x}" y="196" width="50" height="200" fill="{CREAM}" opacity="0.12"/>' for x in (-20, 80, 180, 280, 380))}
  <path d="{ball}" fill="{CREAM}"/><path d="{pent}" fill="{INK}"/>
  <ellipse cx="200" cy="238" rx="70" ry="10" fill="{INK}" opacity="0.18"/>
  <rect x="300" y="56" width="70" height="140" fill="{CREAM}" opacity="0.5"/>''',
  f'''<path d="M-5 196 H405"/>
  <path d="M300 196 V56 H370 V196" stroke-width="3"/><g stroke-width="1" opacity="0.7">{hatch(300, 76, 370, 76, 7, 0, 18)}{hatch(310, 56, 310, 196, 6, 12, 0)}</g>
  <path d="{ball}"/><path d="{pent}"/>
  <path d="M200 86 V56 M224 104 L252 94 M215 132 L232 158 M185 132 L168 158 M176 104 L148 94" stroke-width="1.8"/>
  <path d="M60 230 q30 -6 60 0 M280 250 q30 -6 70 0" stroke-width="1.2" opacity="0.6"/>
  <path d="M40 120 q16 -4 30 4 M30 140 q20 -4 40 6" stroke-width="1.4" opacity="0.7"/>''', 301)

lanes = lambda r: f"M-10 {300 - r * 0.2} Q120 {300 - r} 410 {300 - r * 0.9}"
D["sports-1"] = ("#E9D6C4",
  f'''<path d="M-50 400 V180 Q120 110 450 130 V400 Z" fill="{RED}" opacity="0.75"/>
  <circle cx="300" cy="96" r="44" fill="{CREAM}"/><rect x="292" y="40" width="16" height="12" fill="{OCHRE}"/>
  <path d="M300 96 L300 66 A30 30 0 0 1 326 82 Z" fill="{OCHRE}" opacity="0.7"/>''',
  f'''<path d="M-5 182 Q120 110 405 130"/>
  {"".join(f'<path d="{lanes(r)}" stroke="{CREAM}" stroke-width="2"/>' for r in (150, 115, 80))}
  <path d="M90 300 L130 150" stroke="{CREAM}" stroke-width="5"/>
  <circle cx="300" cy="96" r="44"/><circle cx="300" cy="96" r="36" stroke-width="1.2"/>
  <path d="M292 52 v-12 h16 v12 M300 40 v-6 M286 34 h28"/><path d="M300 96 V66 M300 96 l16 10" stroke-width="2.6"/>
  <path d="M340 54 l8 -8 M258 54 l-8 -8"/>
  <path d="M30 70 h40 M20 86 h44 M36 102 h30" stroke-width="1.6" opacity="0.7"/>''', 311)

D["sports-2"] = ("#E1E7EE",
  f'''<rect x="-50" y="226" width="500" height="200" fill="{SAND}"/>
  <path d="M110 250 L300 70 Q314 58 324 70 Q334 82 320 94 L136 268 Z" fill="{OCHRE}"/>
  <path d="M90 232 q-6 40 30 52 q50 10 70 -30 q10 -30 -20 -50 q-40 -16 -80 28 Z" fill="{BROWN}"/>
  <circle cx="86" cy="96" r="30" fill="{CREAM}"/>''',
  f'''<path d="M-5 226 H405"/>
  <path d="M110 250 L300 70 Q314 58 324 70 Q334 82 320 94 L136 268 Z"/><path d="M104 244 l38 30" stroke-width="3"/>
  <path d="M90 232 q-6 40 30 52 q50 10 70 -30 q10 -30 -20 -50 q-40 -16 -80 28 Z"/><path d="M110 240 q20 -16 46 -10 M118 258 q24 -10 46 -4" stroke-width="1.5"/>
  <circle cx="86" cy="96" r="30"/>
  <path d="M66 74 q12 22 0 44 M106 74 q-12 22 0 44" stroke="{RED}" stroke-width="1.8"/>
  <g stroke="{RED}" stroke-width="1.2">{hatch(62, 82, 70, 80, 4, 1, 9)}{hatch(102, 80, 110, 82, 4, -1, 9)}</g>
  <path d="M130 70 q20 -2 34 8 M126 88 q24 0 40 10" stroke-width="1.4" opacity="0.7"/>''', 321)

D["sports-3"] = ("#F3DCC2",
  f'''<rect x="-50" y="250" width="500" height="150" fill="{TEAL}" opacity="0.5"/>
  <rect x="100" y="40" width="200" height="120" fill="{CREAM}"/>
  <circle cx="232" cy="210" r="40" fill="{OCHRE}"/>''',
  f'''<path d="M-5 250 H405"/>
  <rect x="100" y="40" width="200" height="120"/><rect x="164" y="96" width="72" height="50"/>
  <path d="M200 160 V250" stroke-width="5"/>
  <path d="M168 146 h64" stroke="{RED}" stroke-width="3"/>
  <path d="M168 146 l8 40 h48 l8 -40 M180 146 l6 40 M200 146 v40 M220 146 l-6 40 M170 160 h60 M174 174 h52" stroke-width="1.3"/>
  <circle cx="232" cy="210" r="40"/><path d="M196 196 q36 8 72 0 M232 170 q-10 40 0 80 M206 236 q26 -10 52 0" stroke-width="1.6"/>
  <path d="M290 222 q10 -6 18 2 M300 238 q10 -4 16 4" stroke-width="1.4" opacity="0.7"/>''', 331)

# ---------- Manga ----------
D["manga"] = ("#E6E2DA",
  f'''<path d="M60 70 Q130 54 200 76 Q270 54 340 70 V250 Q270 236 200 256 Q130 236 60 250 Z" fill="{CREAM}"/>
  <rect x="78" y="88" width="104" height="70" fill="{SAND}"/><rect x="218" y="88" width="104" height="146" fill="{PINK}" opacity="0.7"/>
  <ellipse cx="290" cy="46" rx="56" ry="28" fill="{CREAM}"/>''',
  f'''<path d="M60 70 Q130 54 200 76 Q270 54 340 70 V250 Q270 236 200 256 Q130 236 60 250 Z"/><path d="M200 76 V256"/>
  <rect x="78" y="88" width="104" height="70"/><rect x="78" y="168" width="48" height="66"/><rect x="134" y="168" width="48" height="66"/>
  <rect x="218" y="88" width="104" height="146"/>
  <g stroke-width="1">{"".join(f'<path d="M270 160 L{270 + 60 * math.cos(a / 10)} {160 + 60 * math.sin(a / 10)}"/>' for a in range(0, 63, 3))}</g>
  <circle cx="270" cy="160" r="20" fill="{CREAM}"/><path d="M262 156 v4 M278 156 v4 M262 170 q8 6 16 0" stroke-width="2"/>
  {dots(90, 100, 10, 4)}
  <path d="M100 210 q8 -20 18 0 M142 196 h28 M142 206 h22" stroke-width="1.6"/>
  <ellipse cx="290" cy="46" rx="56" ry="28"/><path d="M262 68 l-10 18 l24 -14"/><path d="M270 40 h40 M270 52 h28" stroke-width="2"/>''', 401)

D["manga-1"] = ("#F2E6C9",
  f'''<rect x="40" y="30" width="320" height="240" fill="{CREAM}"/>
  <rect x="56" y="46" width="140" height="100" fill="{BLUE}" opacity="0.35"/>
  <rect x="210" y="46" width="134" height="210" fill="{RED}" opacity="0.25"/>''',
  f'''<rect x="40" y="30" width="320" height="240" stroke-width="3"/>
  <rect x="56" y="46" width="140" height="100"/><rect x="56" y="158" width="140" height="98"/><rect x="210" y="46" width="134" height="210"/>
  <path d="M90 120 q36 -60 72 0" /><path d="M110 92 l6 6 M136 92 l-6 6" stroke-width="1.6"/>
  <g stroke-width="1.1">{hatch(56, 170, 196, 170, 10, 0, 8)}</g>
  <path d="M84 206 h86 v36 h-86 Z" fill="{CREAM}"/><path d="M96 218 h50 M96 230 h36" stroke-width="1.6"/>
  <path d="M277 90 L290 120 L322 112 L300 138 L322 166 L288 160 L278 194 L264 162 L230 170 L252 140 L232 112 L264 120 Z" fill="{CREAM}"/>
  <path d="M276 116 v28 M276 156 v4" stroke="{RED}" stroke-width="5"/>
  <path d="M220 230 l40 -10 M300 236 l34 4 M226 66 l30 14" stroke-width="1.4"/>''', 411)

D["manga-2"] = ("#DCE5E3",
  f'''<rect x="-50" y="232" width="500" height="160" fill="{SAND}"/>
  <path d="M210 230 Q206 180 230 170 H290 Q314 180 310 230 Z" fill="{NAVY}"/>
  <rect x="236" y="144" width="48" height="26" fill="{INK}" opacity="0.8"/>
  <g transform="rotate(-38 140 150)"><rect x="128" y="40" width="24" height="130" fill="{TEAL}"/><path d="M128 170 h24 l-6 30 l-6 26 l-6 -26 Z" fill="{SAND}"/></g>''',
  f'''<path d="M-5 232 H405"/>
  <path d="M210 230 Q206 180 230 170 H290 Q314 180 310 230 Z"/><rect x="236" y="144" width="48" height="26"/>
  <path d="M226 196 q34 10 68 0" stroke="{CREAM}" stroke-width="1.6"/>
  <g transform="rotate(-38 140 150)"><rect x="128" y="40" width="24" height="130"/><path d="M128 170 h24 l-6 30 l-6 26 l-6 -26 Z"/><path d="M140 200 v26 M136 196 a4 4 0 1 0 8 0 a4 4 0 1 0 -8 0" stroke-width="1.4"/></g>
  <path d="M40 270 q40 -26 90 -8 q30 10 60 -6" stroke-width="3"/>
  {dots(40, 40, 12, 6, 9, 2.2)}''', 421)

D["manga-3"] = ("#EADCEB",
  f'''<rect x="-50" y="250" width="500" height="150" fill="{SAND}"/>
  {"".join(f'<rect x="{x}" y="{y}" width="34" height="{250 - y}" fill="{c}"/>' for x, y, c in [(96, 96, RED), (130, 110, OCHRE), (164, 90, TEAL), (198, 104, BLUE), (232, 100, PINK)])}
  <g transform="rotate(16 300 200)"><rect x="276" y="110" width="34" height="140" fill="{GREEN}"/></g>''',
  f'''<path d="M-5 250 H405"/>
  {"".join(f'<rect x="{x}" y="{y}" width="34" height="{250 - y}"/><path d="M{x + 6} {y + 16} h22 M{x + 6} {y + 24} h16" stroke-width="1.4"/><circle cx="{x + 17}" cy="{238}" r="4" stroke-width="1.3"/>' for x, y in [(96, 96), (130, 110), (164, 90), (198, 104), (232, 100)])}
  <g transform="rotate(16 300 200)"><rect x="276" y="110" width="34" height="140"/><path d="M282 126 h22 M282 134 h16" stroke-width="1.4"/></g>
  <path d="M60 70 l4 10 l10 4 l-10 4 l-4 10 l-4 -10 l-10 -4 l10 -4 Z M340 60 l3 8 l8 3 l-8 3 l-3 8 l-3 -8 l-8 -3 l8 -3 Z" fill="{OCHRE}"/>''', 431)

# ---------- Anime ----------
D["anime"] = ("#2F3E5C",
  f'''<rect x="80" y="60" width="240" height="160" rx="18" fill="{CREAM}"/>
  <rect x="96" y="76" width="208" height="128" rx="8" fill="{PINK}"/>
  <path d="M96 170 Q160 140 210 166 T304 156 V204 H96 Z" fill="{TEAL}"/>
  <circle cx="250" cy="112" r="20" fill="{OCHRE}"/>
  {sparkle(60, 60, 1.2, OCHRE)}{sparkle(350, 250, 1, PINK)}''',
  f'''<g stroke="{CREAM}"><rect x="80" y="60" width="240" height="160" rx="18"/><rect x="96" y="76" width="208" height="128" rx="8" stroke="{INK}"/>
  <path d="M150 220 l-20 34 M250 220 l20 34 M120 254 h160"/><path d="M180 60 l-30 -34 M220 60 l30 -34"/>
  <path d="M40 120 l6 0 M43 117 l0 6 M360 70 l6 0 M363 67 l0 6 M50 230 l6 0 M53 227 l0 6" stroke-width="1.5"/></g>
  <path d="M96 170 Q160 140 210 166 T304 156"/><circle cx="250" cy="112" r="20"/>
  <path d="M130 104 l12 -18 l12 18 M140 96 v40 M126 136 h28" stroke-width="1.6"/>''', 501)

D["anime-1"] = ("#F2E2CF",
  f'''<rect x="-50" y="80" width="500" height="140" fill="{INK}" opacity="0.85"/>
  {"".join(f'<rect x="{x}" y="100" width="80" height="100" fill="{CREAM}"/>' for x in (14, 110, 206, 302))}
  {"".join(f'<circle cx="{x}" cy="{y}" r="16" fill="{RED}"/>' for x, y in [(54, 128), (150, 168), (246, 136), (342, 172)])}''',
  f'''<path d="M-5 80 H405 M-5 220 H405"/>
  {"".join(f'<rect x="{x}" y="100" width="80" height="100"/><path d="M{x + 6} 192 h68" stroke-width="1.2"/>' for x in (14, 110, 206, 302))}
  {"".join(f'<rect x="{x}" y="86" width="10" height="8" stroke="{CREAM}" stroke-width="1.4"/><rect x="{x}" y="206" width="10" height="8" stroke="{CREAM}" stroke-width="1.4"/>' for x in range(4, 400, 28))}
  {"".join(f'<circle cx="{x}" cy="{y}" r="16"/>' for x, y in [(54, 128), (150, 168), (246, 136), (342, 172)])}
  <ellipse cx="150" cy="186" rx="20" ry="3" stroke-width="1.4"/><path d="M28 120 q10 -2 14 6 M126 160 q-6 -6 -2 -14" stroke-width="1.3"/>
  <path d="M60 256 q60 20 120 0 q60 -20 120 0" stroke-width="1.6"/><path d="M60 40 q60 -20 120 0 q60 20 120 0" stroke-width="1.6"/>''', 511)

D["anime-2"] = ("#DDE3D5",
  f'''<rect x="-50" y="244" width="500" height="160" fill="{SAND}"/>
  <rect x="120" y="60" width="64" height="100" rx="32" fill="{NAVY}"/>
  <rect x="236" y="150" width="120" height="84" fill="{INK}" opacity="0.85"/>
  <g transform="rotate(-14 236 150)"><rect x="236" y="126" width="120" height="24" fill="{CREAM}"/></g>''',
  f'''<path d="M-5 244 H405"/>
  <rect x="120" y="60" width="64" height="100" rx="32"/><g stroke-width="1.2">{hatch(128, 84, 176, 84, 6, 0, 10)}</g>
  <path d="M104 120 q0 64 48 64 q48 0 48 -64 M152 184 v40 M120 244 l32 -20 l32 20"/>
  <rect x="236" y="150" width="120" height="84" stroke="{CREAM}"/>
  <g transform="rotate(-14 236 150)"><rect x="236" y="126" width="120" height="24"/>{"".join(f'<path d="M{x} 126 l12 24" stroke-width="3"/>' for x in (248, 276, 304, 332))}</g>
  <path d="M250 176 h60 M250 194 h80 M250 212 h44" stroke="{CREAM}" stroke-width="1.6"/>
  <path d="M220 80 q14 14 0 28 M236 70 q24 24 0 48" stroke-width="1.8"/>''', 521)

D["anime-3"] = ("#2F3E5C",
  f'''<circle cx="80" cy="70" r="26" fill="{CREAM}"/>
  <path d="M370 30 L150 150 L160 160 Z" fill="{OCHRE}" opacity="0.45"/><circle cx="158" cy="154" r="9" fill="{CREAM}"/>
  <path d="M-50 400 V230 L20 230 L20 190 L70 190 L70 214 L120 214 L120 170 L176 170 L176 222 L230 222 L230 196 L290 196 L290 160 L330 160 L330 210 L450 210 V400 Z" fill="{TEAL}"/>''',
  f'''<g stroke="{CREAM}"><circle cx="80" cy="70" r="26"/><path d="M370 30 L158 154" stroke-width="1.6"/><path d="M350 46 L168 150" stroke-width="1" opacity="0.6"/>
  <path d="M-5 230 L20 230 L20 190 L70 190 L70 214 L120 214 L120 170 L176 170 L176 222 L230 222 L230 196 L290 196 L290 160 L330 160 L330 210 L405 210"/>
  {"".join(f'<rect x="{x}" y="{y}" width="8" height="10" fill="{OCHRE}"/>' for x, y in [(32, 204), (50, 204), (132, 186), (152, 186), (132, 206), (242, 210), (300, 176), (310, 196), (84, 228)])}
  <path d="M240 40 l6 0 M243 37 l0 6 M300 100 l6 0 M303 97 l0 6 M40 140 l6 0 M43 137 l0 6 M200 80 l4 0 M202 78 l0 4" stroke-width="1.5"/></g>''', 531)

# ---------- Famous quotes ----------
quote = lambda x, y, s=1: (f'M{x} {y} q{-18*s} {4*s} {-18*s} {24*s} q0 {14*s} {12*s} {14*s} q{12*s} 0 {12*s} {-12*s} '
                           f'q0 {-12*s} {-12*s} {-12*s} q{2*s} {-10*s} {8*s} {-12*s} Z')
D["famous-quotes"] = ("#D8E6DF",
  f'''<path d="M70 120 L320 108 L330 260 L80 270 Z" fill="{CREAM}"/>
  <path d="{quote(110, 40)} {quote(150, 40)}" fill="{RED}"/>
  <path d="M300 40 Q360 30 340 90 L250 220 L240 214 L300 100 Q270 70 300 40 Z" fill="{SAND}"/>''',
  f'''<path d="M70 120 L320 108 L330 260 L80 270 Z"/><path d="M70 120 q-14 6 -6 18 M80 270 q-14 -4 -8 -16" stroke-width="1.6"/>
  <path d="{quote(110, 40)} {quote(150, 40)}"/>
  <path d="M100 160 h130 M104 186 h170 M108 212 h120 M112 238 h90" stroke-width="1.8"/>
  <path d="M300 40 Q360 30 340 90 L250 220 L240 214 L300 100 Q270 70 300 40 Z"/><path d="M320 52 L262 190 M244 216 l-8 18" stroke-width="1.4"/>
  <path d="M310 70 l18 6 M302 90 l20 6 M296 110 l16 6" stroke-width="1.1"/>''', 601)

D["famous-quotes-1"] = ("#EADFCB",
  f'''<rect x="140" y="214" width="120" height="60" fill="{SAND}"/>
  <path d="M150 214 Q150 176 200 172 Q250 176 250 214 Z" fill="{CREAM}"/>
  <path d="M170 150 Q160 70 200 62 Q244 66 236 120 Q234 150 214 160 Q200 168 186 160 Z" fill="{CREAM}"/>
  <circle cx="320" cy="80" r="30" fill="{OCHRE}" opacity="0.6"/>''',
  f'''<path d="M120 274 H280"/><rect x="140" y="214" width="120" height="60"/><path d="M150 230 h100" stroke-width="1.4"/>
  <path d="M150 214 Q150 176 200 172 Q250 176 250 214 Z"/><path d="M186 160 Q180 172 176 176 M214 160 q4 10 10 16" />
  <path d="M170 150 Q160 70 200 62 Q244 66 236 120 Q234 150 214 160 Q200 168 186 160 Z"/>
  <path d="M206 100 q8 14 2 24 h-8 M196 136 q8 4 16 0 M190 104 h10 M214 102 h10" stroke-width="1.6"/>
  <path d="M168 110 q-8 -50 34 -52 q40 0 38 44" stroke="{GREEN}" stroke-width="2"/>
  {"".join(f'<ellipse cx="{x}" cy="{y}" rx="8" ry="4" fill="{GREEN}" transform="rotate({r} {x} {y})"/>' for x, y, r in [(170, 92, -60), (178, 74, -40), (192, 62, -15), (212, 62, 15), (228, 72, 40), (236, 90, 60)])}
  <circle cx="320" cy="80" r="30"/>''', 611)

D["famous-quotes-2"] = ("#3A3358",
  f'''<path d="M60 200 Q130 180 200 204 Q270 180 340 200 V250 Q270 234 200 256 Q130 234 60 250 Z" fill="{CREAM}"/>
  <rect x="290" y="110" width="26" height="76" fill="{CREAM}"/>
  <path d="M303 70 q-14 18 0 34 q14 -16 0 -34 Z" fill="{OCHRE}"/>
  <circle cx="303" cy="96" r="60" fill="{OCHRE}" opacity="0.18"/>''',
  f'''<path d="M60 200 Q130 180 200 204 Q270 180 340 200 V250 Q270 234 200 256 Q130 234 60 250 Z"/><path d="M200 204 V256"/>
  <path d="M84 210 q50 -12 100 2 M84 224 q50 -12 100 2 M216 212 q50 -14 100 -2 M216 226 q50 -14 100 -2" stroke-width="1.3"/>
  <rect x="290" y="110" width="26" height="76" stroke="{CREAM}"/><path d="M303 110 v-8" stroke="{CREAM}"/>
  <path d="M303 70 q-14 18 0 34 q14 -16 0 -34 Z"/><path d="M280 186 h46" stroke="{CREAM}" stroke-width="3"/>
  <g stroke="{CREAM}" stroke-width="1.5"><path d="M60 60 l6 0 M63 57 l0 6 M150 40 l6 0 M153 37 l0 6 M120 120 l4 0 M122 118 l0 4"/></g>''', 621)

D["famous-quotes-3"] = ("#F1E4D2",
  f'''<rect x="-50" y="250" width="500" height="150" fill="{SAND}"/>
  <path d="M140 160 H260 L248 250 H152 Z" fill="{BROWN}"/>
  <rect x="190" y="70" width="22" height="40" rx="11" fill="{NAVY}"/>
  {"".join(f'<rect x="{x}" y="40" width="16" height="10" fill="{c}"/>' for x, c in [(60, RED), (330, BLUE)])}''',
  f'''<path d="M-5 250 H405"/>
  <path d="M140 160 H260 L248 250 H152 Z"/><path d="M134 160 h132" stroke-width="3"/><circle cx="200" cy="204" r="16" stroke-width="1.6"/>
  <rect x="190" y="70" width="22" height="40" rx="11"/><path d="M201 110 V160 M190 128 q11 10 22 0"/>
  <path d="M236 80 q16 12 0 30 M254 70 q28 22 0 50 M166 80 q-16 12 0 30 M148 70 q-28 22 0 50" stroke-width="1.8"/>
  <path d="M68 50 V250 M338 50 V250" stroke-width="1.6"/>
  {"".join(f'<rect x="{x}" y="40" width="16" height="10"/>' for x in (60, 330))}
  {"".join(f'<circle cx="{x}" cy="276" r="7"/><path d="M{x - 9} 300 q9 -18 18 0"/>' for x in (60, 100, 300, 340))}''', 631)
