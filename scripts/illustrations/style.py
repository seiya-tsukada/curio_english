"""Shared hand-drawn look: wobbly ink, misregistered colour fills, paper grain."""
INK = "#2E2A26"
PAPER = "#F3ECDD"
# muted, print-like palette
RED, OCHRE, TEAL, BLUE, GREEN, PINK, CREAM, NAVY, BROWN, SAND = (
    "#C8553D", "#E0A458", "#3E7C7B", "#5B7BA6", "#7A9A5B", "#E3A6A1", "#FBF6EA", "#2F3E5C", "#8A5A3B", "#E8D3A9")


def hatch(x1, y1, x2, y2, n, dx=0, dy=0):
    """n parallel strokes from (x1,y1)-(x2,y2), each shifted by (dx,dy)."""
    return "".join(
        f'<path d="M{x1 + i*dx:.1f} {y1 + i*dy:.1f} L{x2 + i*dx:.1f} {y2 + i*dy:.1f}"/>' for i in range(n))


def svg(bg, fill, ink, seed=3):
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300">
  <defs>
    <filter id="blot" filterUnits="userSpaceOnUse" x="-60" y="-60" width="520" height="420"><feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="3" seed="{seed}"/><feDisplacementMap in="SourceGraphic" scale="8" xChannelSelector="R" yChannelSelector="G"/></filter>
    <filter id="wob" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="2" seed="{seed + 1}"/><feDisplacementMap in="SourceGraphic" scale="3" xChannelSelector="R" yChannelSelector="G"/></filter>
    <filter id="wob2" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="2" seed="{seed + 2}"/><feDisplacementMap in="SourceGraphic" scale="4" xChannelSelector="R" yChannelSelector="G"/></filter>
    <filter id="grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" seed="{seed}" stitchTiles="stitch"/><feColorMatrix type="matrix" values="0 0 0 0 0.3  0 0 0 0 0.25  0 0 0 0 0.2  0.7 0 0 0 -0.27"/></filter>
  </defs>
  <rect width="400" height="300" fill="{PAPER}"/>
  <g filter="url(#blot)" opacity="0.93">
    <rect x="-50" y="-50" width="500" height="400" fill="{bg}"/>
    <g transform="translate(2.5 2)">{fill}</g>
  </g>
  <g filter="url(#wob)" fill="none" stroke="{INK}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">{ink}</g>
  <g filter="url(#wob2)" fill="none" stroke="{INK}" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" opacity="0.3" transform="translate(1.4 -1)">{ink}</g>
  <rect width="400" height="300" filter="url(#grain)"/>
</svg>
'''
