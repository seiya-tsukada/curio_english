from style import *
D = {}
jar = lambda x, y, s, c: f'<path d="M{x-8*s} {y-34*s} h{16*s} l-2 {6*s} q{14*s} {6*s} {12*s} {20*s} q-2 {12*s} -{10*s} {14*s} h-{16*s} q-{8*s} -{2*s} -{10*s} -{14*s} q-{2*s} -{14*s} {12*s} -{20*s} z" fill="{c}"/>'
jar_ink = lambda x, y, s: f'<path d="M{x-8*s} {y-34*s} h{16*s} l-2 {6*s} q{14*s} {6*s} {12*s} {20*s} q-2 {12*s} -{10*s} {14*s} h-{16*s} q-{8*s} -{2*s} -{10*s} -{14*s} q-{2*s} -{14*s} {12*s} -{20*s} z"/>'
D["history"] = ("#E9C38F",
  f'''<rect x="-50" y="236" width="500" height="160" fill="{SAND}"/>
  <path d="M40 236 V120 Q40 70 100 70 Q160 70 160 120 V236 Z M240 236 V120 Q240 70 300 70 Q360 70 360 120 V236 Z" fill="{OCHRE}" opacity="0.65"/>
  <rect x="-10" y="40" width="40" height="200" fill="{CREAM}"/><rect x="170" y="40" width="60" height="200" fill="{CREAM}"/><rect x="370" y="40" width="40" height="200" fill="{CREAM}"/>
  {jar(80, 236, 1.2, RED)}{jar(120, 236, 0.9, BROWN)}{jar(300, 236, 1.1, RED)}
  <rect x="256" y="222" width="24" height="12" rx="6" fill="{CREAM}"/>''',
  f'''<path d="M-5 236 H405"/><path d="M-5 40 H405 M-5 30 H405"/>
  <path d="M30 236 V120 Q30 60 100 60 Q170 60 170 120 V236 M230 236 V120 Q230 60 300 60 Q370 60 370 120 V236"/>
  <path d="M166 104 h68 M166 112 h68 M-5 104 h40 M366 104 h40" stroke-width="1.4"/>
  {jar_ink(80, 236, 1.2)}{jar_ink(120, 236, 0.9)}{jar_ink(300, 236, 1.1)}
  <rect x="256" y="222" width="24" height="12" rx="6"/><rect x="250" y="210" width="24" height="12" rx="6"/>
  <path d="M176 60 q-8 30 4 60 q-14 -10 -18 -30 M224 60 q10 30 -4 56" stroke="{GREEN}" stroke-width="2"/>
  <g stroke-width="1" opacity="0.6">{hatch(180, 130, 180, 230, 5, 9, 0)}</g>
  <path d="M40 260 l40 0 M250 270 l60 0 M140 282 l50 0" stroke-width="1.2" opacity="0.6"/>''', 111)

D["history-2"] = ("#6E4D35",
  f'''<path d="M70 92 Q140 78 200 94 Q260 78 330 92 V230 Q260 216 200 232 Q140 216 70 230 Z" fill="{CREAM}"/>
  <circle cx="266" cy="192" r="12" fill="{RED}"/>
  <rect x="34" y="172" width="20" height="66" fill="{SAND}"/><path d="M44 168 q-6 -10 0 -18 q6 8 0 18" fill="{OCHRE}"/>
  <path d="M308 236 h28 l-4 -30 h-20 z" fill="{INK}"/>''',
  f'''<path d="M-5 70 H405 M-5 150 H405 M-5 236 H405" stroke="#4A3324" stroke-width="2"/>
  <path d="M70 92 Q140 78 200 94 Q260 78 330 92 V230 Q260 216 200 232 Q140 216 70 230 Z"/><path d="M200 94 V232"/>
  <g stroke-width="1.4" stroke="{BROWN}"><path d="M90 116 L180 110 M90 134 L180 128 M90 152 L170 146 M90 170 L180 164 M90 188 L150 184 M220 110 L310 116 M220 128 L300 134 M220 146 L310 152"/></g>
  <circle cx="266" cy="192" r="12"/><circle cx="266" cy="192" r="5"/>
  <rect x="34" y="172" width="20" height="66"/><path d="M44 168 q-6 -10 0 -18 q6 8 0 18"/>
  <path d="M308 236 h28 l-4 -30 h-20 z" stroke="{CREAM}" stroke-width="1.2"/>
  <path d="M322 206 Q342 150 384 104 Q352 154 326 206" fill="{CREAM}" stroke="{CREAM}"/><path d="M322 206 L374 116" stroke="{SAND}" stroke-width="1.2"/>''', 121)

D["history-3"] = ("#E8A87C",
  f'''<rect x="-50" y="-50" width="500" height="130" fill="{PINK}" opacity="0.8"/>
  <rect x="-50" y="212" width="500" height="200" fill="{NAVY}"/>
  <path d="M200 70 L-40 0 L-40 56 Z M200 70 L440 0 L440 50 Z" fill="{CREAM}" opacity="0.6"/>
  <path d="M128 218 Q200 194 272 218 Z" fill="{BROWN}"/>
  <path d="M176 212 L183 110 H217 L224 212 Z" fill="{CREAM}"/><path d="M180 150 H220 V166 H179 Z" fill="{RED}"/>
  <rect x="186" y="74" width="28" height="24" fill="{OCHRE}"/><path d="M180 74 L200 54 L220 74 Z" fill="{RED}"/>
  <path d="M286 204 l18 -30 v30 Z" fill="{CREAM}"/>''',
  f'''<path d="M-5 212 H405"/><path d="M128 218 Q200 194 272 218"/>
  <path d="M176 212 L183 110 H217 L224 212"/><path d="M180 150 H220 M179 166 H221"/>
  <path d="M178 98 H222 V110 H178 Z"/><rect x="186" y="74" width="28" height="24"/><path d="M180 74 L200 54 L220 74 Z"/><circle cx="200" cy="86" r="6"/>
  <path d="M270 204 h40 l-6 10 h-28 z M290 204 v-34 l16 30" />
  <path d="M30 232 h46 M290 248 h60 M120 268 h50 M250 228 h30" stroke="{CREAM}" stroke-width="1.5" opacity="0.8"/>
  <path d="M60 40 h4 M120 26 h4 M330 30 h4" stroke="{CREAM}" stroke-width="2"/>''', 131)

house = lambda x, w, h, c, r: f'<rect x="{x}" y="{236-h}" width="{w}" height="{h}" fill="{c}"/><path d="M{x-4} {236-h} L{x+w/2} {236-h-18} L{x+w+4} {236-h} Z" fill="{r}"/>'
house_ink = lambda x, w, h: f'<rect x="{x}" y="{236-h}" width="{w}" height="{h}"/><path d="M{x-4} {236-h} L{x+w/2} {236-h-18} L{x+w+4} {236-h} Z"/><rect x="{x+w/2-5}" y="{236-h+14}" width="10" height="12" stroke-width="1.4"/>'
D["world-culture"] = ("#F0D9B5",
  f'''<circle cx="300" cy="78" r="26" fill="{OCHRE}"/>
  <rect x="-50" y="110" width="500" height="80" fill="{BLUE}" opacity="0.75"/>
  <path d="M-50 150 Q60 110 140 150 V200 H-50 Z" fill="{GREEN}" opacity="0.7"/>
  {house(10, 46, 70, CREAM, RED)}{house(66, 40, 54, PINK, BROWN)}{house(118, 50, 80, SAND, RED)}{house(184, 44, 60, CREAM, TEAL)}{house(240, 52, 74, OCHRE, RED)}{house(304, 42, 56, CREAM, BROWN)}{house(354, 50, 68, PINK, RED)}
  <rect x="-50" y="236" width="500" height="160" fill="{TEAL}" opacity="0.6"/>''',
  f'''<circle cx="300" cy="78" r="26"/><path d="M-5 112 Q100 108 200 112 T405 110"/>
  <path d="M-5 150 Q60 110 140 150"/>
  {house_ink(10, 46, 70)}{house_ink(66, 40, 54)}{house_ink(118, 50, 80)}{house_ink(184, 44, 60)}{house_ink(240, 52, 74)}{house_ink(304, 42, 56)}{house_ink(354, 50, 68)}
  <path d="M-5 236 H405"/>{"".join(f'<path d="M{x} 236 v60"/>' for x in range(20, 400, 40))}
  <path d="M190 130 q8 -6 14 0 M240 140 l14 -18 v18" stroke-width="1.4"/>
  <path d="M100 236 q-10 -30 10 -50 q6 26 -10 50" fill="{RED}" stroke="{INK}"/>''', 141)

D["world-culture-1"] = ("#F5E3CF",
  f'''<rect x="-50" y="222" width="500" height="180" fill="{RED}" opacity="0.8"/>
  <path d="M100 150 Q96 222 160 224 Q224 222 220 150 Z" fill="{TEAL}"/>
  <path d="M136 150 Q160 124 184 150 Z" fill="{TEAL}"/>
  <path d="M276 172 H324 L318 214 Q300 222 282 214 Z" fill="{CREAM}"/><path d="M280 184 H320 L317 200 H283 Z" fill="{BROWN}" opacity="0.7"/>
  <path d="M60 222 q-20 -30 0 -60 q20 30 0 60 Z M76 224 q-4 -26 22 -44 q4 26 -22 44 Z" fill="{GREEN}"/>''',
  f'''<path d="M-5 222 H405"/><path d="M-5 246 H405 M-5 272 H405" stroke="{CREAM}" stroke-width="1.3" opacity="0.6"/>
  <path d="M100 150 Q96 222 160 224 Q224 222 220 150 Z"/><ellipse cx="160" cy="150" rx="60" ry="9"/>
  <path d="M136 150 Q160 124 184 150"/><circle cx="160" cy="126" r="6"/>
  <path d="M218 170 Q258 160 262 128"/><path d="M102 166 Q70 166 72 190 Q74 210 104 202"/>
  <path d="M120 190 q40 10 80 0" stroke-width="1.4"/><circle cx="130" cy="178" r="3"/><circle cx="160" cy="184" r="3"/><circle cx="190" cy="178" r="3"/>
  <path d="M276 172 H324 L318 214 Q300 222 282 214 Z"/><path d="M290 162 q-6 -12 0 -22 q6 -10 0 -20 M308 162 q-6 -12 0 -22 q6 -10 0 -20" stroke-width="1.5"/>
  <path d="M60 222 q-20 -30 0 -60 q20 30 0 60 Z M60 222 V170 M76 224 q-4 -26 22 -44 q4 26 -22 44 Z"/>''', 151)

lantern = lambda x, y: f'<ellipse cx="{x}" cy="{y+18}" rx="16" ry="20" fill="{RED}"/><rect x="{x-8}" y="{y-2}" width="16" height="5" fill="{OCHRE}"/><rect x="{x-8}" y="{y+35}" width="16" height="5" fill="{OCHRE}"/>'
lantern_ink = lambda x, y: f'<ellipse cx="{x}" cy="{y+18}" rx="16" ry="20"/><path d="M{x} {y-14} V{y-2} M{x-8} {y} h16 M{x-8} {y+37} h16 M{x} {y+40} v12 M{x-7} {y+18} q7 -18 14 0" /><path d="M{x-6} {y+4} q-6 14 0 28 M{x+6} {y+4} q6 14 0 28" stroke-width="1.2"/>'
pts = [(50, 86), (130, 106), (210, 90), (290, 76), (365, 74)]
D["world-culture-2"] = ("#3A3358",
  f'''<g fill="{NAVY}"><rect x="-10" y="170" width="80" height="140"/><path d="M-15 172 L35 140 L75 172 Z"/><rect x="80" y="190" width="90" height="120"/><path d="M72 192 L125 155 L178 192 Z"/><rect x="230" y="180" width="80" height="130"/><path d="M222 182 L270 148 L318 182 Z"/><rect x="320" y="160" width="90" height="150"/><path d="M312 162 L360 130 L408 162 Z"/></g>
  <g fill="{OCHRE}" opacity="0.85"><rect x="20" y="200" width="14" height="18"/><rect x="100" y="215" width="14" height="18"/><rect x="140" y="215" width="14" height="18"/><rect x="250" y="205" width="14" height="18"/><rect x="345" y="190" width="14" height="18"/></g>
  {"".join(lantern(x, y) for x, y in pts)}''',
  f'''<path d="M-5 66 Q100 116 200 86 T405 72"/>
  {"".join(lantern_ink(x, y) for x, y in pts)}
  <g stroke="{SAND}" stroke-width="1.3" opacity="0.7"><path d="M-5 172 L35 140 L75 172 M72 192 L125 155 L178 192 M222 182 L270 148 L318 182 M312 162 L360 130 L408 162"/></g>
  <path d="M-5 272 H405" stroke="{SAND}" stroke-width="1.3"/>''', 161)

D["world-culture-3"] = ("#E3ECEF",
  f'''<circle cx="200" cy="146" r="92" fill="{BLUE}" opacity="0.8"/>
  <path d="M140 90 q30 -20 50 0 q10 20 -10 30 q-10 20 -30 10 q-20 -10 -10 -40 Z M210 80 q30 -6 46 14 q8 20 -12 26 q-20 4 -26 -12 q-14 -14 -8 -28 Z M200 150 q24 -8 36 16 q6 30 -14 50 q-20 12 -26 -12 q-8 -30 4 -54 Z M130 160 q20 -10 30 10 q0 20 -20 24 q-18 -4 -10 -34 Z" fill="{GREEN}"/>
  <rect x="88" y="150" width="40" height="26" fill="{RED}"/><rect x="310" y="156" width="40" height="26" fill="{TEAL}"/><rect x="310" y="165" width="40" height="8" fill="{OCHRE}"/>''',
  f'''<circle cx="200" cy="146" r="92"/><ellipse cx="200" cy="146" rx="92" ry="28" stroke-width="1.2"/><path d="M200 54 V238" stroke-width="1.2"/>
  <path d="M140 90 q30 -20 50 0 q10 20 -10 30 q-10 20 -30 10 q-20 -10 -10 -40 Z M210 80 q30 -6 46 14 q8 20 -12 26 q-20 4 -26 -12 q-14 -14 -8 -28 Z M200 150 q24 -8 36 16 q6 30 -14 50 q-20 12 -26 -12 q-8 -30 4 -54 Z M130 160 q20 -10 30 10 q0 20 -20 24 q-18 -4 -10 -34 Z" stroke-width="1.6"/>
  <path d="M200 238 V262 M160 266 H240" stroke-width="3"/>
  <path d="M88 210 V150 h40 v26 h-40"/><circle cx="108" cy="163" r="6" fill="{CREAM}"/><path d="M310 216 V156 h40 v26 h-40"/>
  <path d="M120 40 q80 -30 160 0" stroke-dasharray="5 7"/><path d="M272 34 l10 6 l-10 4"/>''', 171)
