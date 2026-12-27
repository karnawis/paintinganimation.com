/* THE SEGMENTS, in playing order. Move a whole { ... } block to change the order.

   Photos live in paintings/<segment>/background and paintings/<segment>/object,
   named 01.webp, 02.webp, 03.webp ...

   TO CHANGE PHOTOS
     One frame:       save over the file with the same name, e.g. paintings/bean/object/07.webp
     Whole segment:   python inception/tools/add_sequence.py "path/to/scans" bean/object --replace
                      (this also corrects the count below)

   objectSize   how large the object is, as a share of the screen
   seconds      how long the segment lasts while the visitor is moving
   gesture      "slide"   left and right turns the frames
                "travel"  any movement pushes forward, frames loop
                "tap"     each tap moves a fifth of the way through
                "hold"    press and hold plays forward, letting go drifts back
                "circle"  moving around the centre turns the frames, frames loop
                "beat"    each tap plays the frames there and back once (ready for the heart) */

const SCENES = [

  // ---------- BEAN ----------
  { name: "Bean", gesture: "slide", seconds: 9, hint: "Move across to grow the roots",
    background: { folder: "bean/background", count: 20 },
    object:     { folder: "bean/object", count: 20 }, objectSize: 0.8 },

  // ---------- TUNNEL ----------
  { name: "Tunnel", gesture: "travel", seconds: 9, hint: "Keep moving to travel",
    background: { folder: "tunnel/background", count: 12 } },

  // ---------- EGG ----------
  { name: "Egg", gesture: "tap", seconds: 9, hint: "Tap to divide the cells",
    background: { folder: "egg/background", count: 12 },
    object:     { folder: "egg/object", count: 21 }, objectSize: 0.6 },

  // ---------- EAR ----------
  { name: "Ear", gesture: "circle", seconds: 9, hint: "Circle around the centre",
    background: { folder: "ear/background", count: 16 },
    object:     { folder: "ear/object", count: 38 }, objectSize: 0.75 },

  // ---------- HAND ----------
  { name: "Hand", gesture: "slide", seconds: 9, hint: "Move slowly, left and right",
    background: { folder: "hand/background", count: 14 },
    object:     { folder: "hand/object", count: 17 }, objectSize: 0.55 },

  // ---------- EYE ----------
  { name: "Eye", gesture: "hold", seconds: 9, hint: "Press and hold to open the eye",
    background: { folder: "eye/background", count: 31 },
    object:     { folder: "eye/object", count: 27 }, objectSize: 0.7 },
];

const SETTINGS = {
  framesPerSecond: 12,     // fastest the paintings change; every frame is shown, none skipped
  transitionSeconds: 1.2,  // 6 segments x 9s + 5 transitions x 1.2s = 60s
  idleSeconds: 1.2,        // stop moving for this long and time stops too
  backgroundWidth: 0.96,   // how much of the screen width the background fills (1 = all of it)
  backgroundVisible: 0.72, // always show at least this much of each painting (higher = narrower)
  vignette: "#06143a",     // dark phthalo blue around the edges. For phthalo green try "#06261f"
  depth: 0.012,            // how far the object floats above the background (0 = flat)
};
