from style import *
D = {}
D["history-1"] = ("#EFCF95",
  f'''<circle cx="300" cy="88" r="30" fill="{RED}" opacity="0.85"/>
  <path d="M-20 222 Q90 206 200 220 T420 214 V320 H-20 Z" fill="{SAND}"/>
  <path d="M-20 258 Q120 244 250 260 T420 254 V320 H-20 Z" fill="{OCHRE}" opacity="0.7"/>
  <path d="M62 226 L152 98 L240 224 Z" fill="{OCHRE}"/><path d="M152 98 L240 224 L196 226 Z" fill="{BROWN}" opacity="0.75"/>
  <path d="M214 228 L272 150 L330 226 Z" fill="{SAND}"/><path d="M272 150 L330 226 L302 227 Z" fill="{BROWN}" opacity="0.6"/>''',
  f'''<path d="M60 226 L151 97 L242 225"/><path d="M152 99 L197 226"/>
  <path d="M212 229 L272 149 L331 227"/><path d="M272 151 L301 227"/>
  <path d="M-5 223 Q90 207 200 221 T405 214"/>
  <path d="M95 182 L205 182" stroke-width="1.2"/><path d="M116 152 L184 153" stroke-width="1.2"/><path d="M80 206 L222 205" stroke-width="1.2"/>
  <g stroke-width="1.2">{hatch(162, 128, 176, 128, 9, 4, 10)}</g>
  <path d="M58 248 q4 -12 16 -10 q10 -10 18 0 q8 -2 10 6 l6 -14 l6 2 M70 248 v10 M96 248 v10 M64 248 v9 M90 248 v10"/>
  <path d="M330 56 q5 -5 10 0 q5 -5 10 0"/><path d="M348 40 q4 -4 8 0 q4 -4 8 0"/>''', 11)

D["technology-2"] = ("#DCE3EA",
  f'''<path d="M-20 262 Q100 236 220 256 T420 246 V320 H-20 Z" fill="{BLUE}" opacity="0.35"/>
  <rect x="110" y="70" width="96" height="180" rx="16" fill="{NAVY}"/>
  <rect x="120" y="88" width="76" height="142" rx="5" fill="{CREAM}"/>
  <path d="M158 118 c-14 0 -22 11 -22 22 c0 17 22 40 22 40 s22 -23 22 -40 c0 -11 -8 -22 -22 -22 z" fill="{RED}"/>
  <g transform="translate(300 74) rotate(-18)"><rect x="-44" y="-9" width="30" height="18" fill="{BLUE}"/><rect x="14" y="-9" width="30" height="18" fill="{BLUE}"/><rect x="-13" y="-13" width="26" height="26" rx="4" fill="{OCHRE}"/></g>''',
  f'''<rect x="110" y="70" width="96" height="180" rx="16"/><rect x="120" y="88" width="76" height="142" rx="5"/>
  <path d="M148 78 h20"/><path d="M158 118 c-14 0 -22 11 -22 22 c0 17 22 40 22 40 s22 -23 22 -40 c0 -11 -8 -22 -22 -22 z"/>
  <circle cx="158" cy="140" r="7"/>
  <path d="M132 200 h50 M132 212 h34" stroke-width="1.6"/>
  <g transform="translate(300 74) rotate(-18)"><rect x="-44" y="-9" width="30" height="18"/><rect x="14" y="-9" width="30" height="18"/><rect x="-13" y="-13" width="26" height="26" rx="4"/>
   <path d="M-34 -9 v18 M-24 -9 v18 M24 -9 v18 M34 -9 v18" stroke-width="1"/><path d="M0 13 v12"/><circle cx="0" cy="28" r="3"/></g>
  <path d="M222 150 a30 30 0 0 1 30 -30"/><path d="M210 152 a44 44 0 0 1 44 -44" stroke-dasharray="6 7"/>
  <path d="M40 60 l6 0 M43 57 l0 6 M360 190 l6 0 M363 187 l0 6" stroke-width="1.5"/>''', 21)

D["human-psychology"] = ("#DDE5D3",
  f'''<rect x="-20" y="232" width="440" height="90" fill="{SAND}"/>
  <path d="M120 250 L150 150 Q160 130 180 132 L258 140 Q272 142 270 160 L262 250 Z" fill="{TEAL}"/>
  <rect x="112" y="196" width="170" height="42" rx="14" fill="{TEAL}" opacity="0.9"/>
  <path d="M150 196 q40 -14 90 0" fill="{CREAM}"/>
  <path d="M40 232 l-6 -40 h40 l-6 40 z" fill="{RED}" opacity="0.85"/>
  <path d="M54 192 q-30 -40 -10 -90 q14 40 10 90 M56 192 q10 -60 50 -80 q-10 50 -50 80 M52 192 q-40 -20 -50 -60 q40 10 50 60" fill="{GREEN}"/>
  <path d="M330 232 l-5 -30 h34 l-5 30 z" fill="{OCHRE}"/>
  <path d="M342 202 q-20 -30 0 -70 q20 40 0 70 M342 202 q20 -20 40 -20 q-10 20 -40 20" fill="{GREEN}" opacity="0.85"/>
  <rect x="300" y="190" width="22" height="14" fill="{CREAM}"/>''',
  f'''<path d="M-5 232 H405"/>
  <path d="M122 250 L150 152 Q160 131 181 133 L257 140 Q273 143 270 161 L262 250"/>
  <path d="M112 236 q0 -38 18 -40 h134 q18 2 18 40 Z"/>
  <path d="M130 250 v14 M264 250 v14"/>
  <path d="M152 196 q40 -16 88 -1 M196 188 l-2 -10"/><g stroke-width="1">{hatch(160, 190, 186, 186, 3, 0, 4)}{hatch(204, 186, 232, 190, 3, 0, 4)}</g>
  <g stroke-width="1" opacity="0.7">{hatch(238, 150, 232, 190, 4, 7, 0)}</g>
  <path d="M40 232 l-6 -40 h40 l-6 40 z"/><path d="M54 192 q-30 -40 -10 -90 q14 40 10 90 M56 192 q10 -60 50 -80 q-10 50 -50 80 M52 192 q-40 -20 -50 -60 q40 10 50 60"/>
  <path d="M330 232 l-5 -30 h34 l-5 30 z"/><path d="M342 202 q-20 -30 0 -70 q20 40 0 70 M342 202 q20 -20 40 -20 q-10 20 -40 20"/>
  <path d="M300 204 v-14 h22 v14 M322 194 q8 0 8 5 q0 5 -8 5"/><path d="M306 184 q-4 -6 0 -12 M314 184 q-4 -6 0 -12" stroke-width="1.3"/>
  <path d="M0 40 L400 20 M0 110 L400 95 M90 -5 L110 232 M300 -5 L290 232" stroke-width="1.2" opacity="0.5"/>''', 31)
