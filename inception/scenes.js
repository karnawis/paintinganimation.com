/* The six scenes, in order. This is the only file to edit when a painting changes.

   background / object   folder inside paintings/, and how many frames it holds
                         (01.webp, 02.webp ...). object is optional.
   objectSize            how large the object is, as a share of the screen
   seconds               how long the scene lasts while the visitor is moving
   gesture
     "slide"    left and right turns the frames
     "travel"   any movement pushes forward, frames loop
     "tap"      each tap moves a fifth of the way through
     "hold"     press and hold plays forward, letting go drifts back
     "circle"   moving around the centre turns the frames, frames loop
     "beat"     each tap plays the frames there and back once (ready for the heart) */

const SCENES = [
  { name: "Bean", gesture: "slide", seconds: 9, hint: "Move across to grow the roots",
    background: { folder: "01-bean/background", count: 20 },
    object:     { folder: "01-bean/object",     count: 20 }, objectSize: 0.8 },

  { name: "Tunnel", gesture: "travel", seconds: 9, hint: "Keep moving to travel",
    background: { folder: "02-tunnel/background", count: 12 } },

  { name: "Egg", gesture: "tap", seconds: 9, hint: "Tap to divide the cells",
    background: { folder: "03-egg/background", count: 12 },
    object:     { folder: "03-egg/object",     count: 21 }, objectSize: 0.6 },

  { name: "Ear", gesture: "circle", seconds: 9, hint: "Circle around the centre",
    background: { folder: "04-ear/background", count: 16 },
    object:     { folder: "04-ear/object",     count: 38 }, objectSize: 0.75 },

  { name: "Hand", gesture: "slide", seconds: 9, hint: "Move slowly, left and right",
    background: { folder: "05-hand/background", count: 14 },
    object:     { folder: "05-hand/object",     count: 17 }, objectSize: 0.55 },

  { name: "Eye", gesture: "hold", seconds: 9, hint: "Press and hold to open the eye",
    background: { folder: "06-eye/background", count: 31 },
    object:     { folder: "06-eye/object",     count: 27 }, objectSize: 0.7 },
];

const SETTINGS = {
  framesPerSecond: 12,     // fastest the paintings change; every frame is shown, none skipped
  transitionSeconds: 1.2,  // 6 scenes x 9s + 5 transitions x 1.2s = 60s
  idleSeconds: 1.2,        // stop moving for this long and time stops too
  depth: 0.012,            // how far the object floats above the background (0 = flat)
};
