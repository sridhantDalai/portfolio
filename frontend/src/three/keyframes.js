import { Vector3 } from 'three'

/* Camera stop per section: hero, profile, quests, arsenal, vault, party, credits. */
const v = (x, y, z) => new Vector3(x, y, z)

export const KEYFRAMES = [
  { p: v(0, 2.4, 12), l: v(0, 4.5, -40) },
  { p: v(3.2, 3.2, -20), l: v(-3, 3.2, -38) },
  { p: v(0, 3.2, -64), l: v(0, 3, -92) },
  { p: v(0, 5.5, -110), l: v(0, 4.2, -126) },
  { p: v(-1.5, 3.2, -142), l: v(0, 1.6, -158) },
  { p: v(0, 3.6, -178), l: v(0, 3.4, -198) },
  { p: v(0, 14, -196), l: v(0, 22, -420) },
]

export const ANCHORS = {
  phoenixHome: v(-3, 3.4, -36),
  arsenal: v(0, 4.2, -126),
  vault: v(0, 1.4, -158),
  portals: v(0, 3.4, -198),
}
