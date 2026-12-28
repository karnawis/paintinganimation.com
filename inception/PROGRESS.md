# Inception: progress

The experience is `index.html`. The order, gestures and lengths are in `scenes.js`.

| Segment | Photos |
|---|---|
| Bean | `paintings/bean/` |
| Tunnel | `paintings/tunnel/` (background only) |
| Egg | `paintings/egg/` |
| Ear | `paintings/ear/` |
| Hand | `paintings/hand/` |
| Eye | `paintings/eye/` |

**Move an object:** change `objectX` and `objectY` in `scenes.js`.
**Change one photo:** edit it as a PNG, then `python inception/tools/add_sequence.py "my-edit.png" bean/object/07 --replace`
**Change a whole segment:** `python inception/tools/add_sequence.py "path/to/scans" bean/object --replace`

_Last updated: 2026-12-27_

## Sequences

| Sequence | Painted | In the demo | Notes |
|---|---|---|---|
| Bean and roots | Yes | Scene 1 | On the March 20 dark cosmic background |
| Tunnel | Yes | Scene 2 | One flat layer; the sperm is painted into it |
| Egg dividing | Yes | Scene 3 | |
| Fetus to ear to fetus | Yes | Scene 4 | |
| Fetus to hand | Yes | Scene 5 | |
| Bean to eye to bean | Yes | Scene 6 | |
| Heart | Check | No | Journal mentions a 3D heart and fetus-to-heart, February and March 2025. Frames not found in the website repo |
| Sperm (jellyfish) | Check | No | Journal, 2025-07-20 |
| Fetus turning, upside down | No | No | |
| Birth | No | No | |
| Four worlds | Concept | No | Mark's concepts, September 2025 |

## Next

- [ ] Play the demo through and note what feels wrong
- [ ] Find the heart frames and decide whether the heart joins the minute
- [ ] Decide the ending: back to the bean (now) or the worlds
- [ ] Clean the white edges left around some cut-outs (bean, ear)
- [ ] Add sound: ambient, heartbeat, off until the visitor turns it on
- [ ] Test on real phones and with a few visitors
- [ ] Remove the `noindex` line in `index.html` when it should appear in search engines
- [ ] When finished, delete `dev-label.js` and its line at the end of `index.html`
- [ ] Merge it so it goes live on paintinganimation.com

## Open decisions

| Question | What the notes say |
|---|---|
| Unity or web? | The design document says Unity. This demo is web |
| Frame speed | The design document says 8 per second. The demo uses 12 so it responds faster |
| Ending | One of four at random, or four worlds shown at once |

## Decided

| Date | Decision |
|---|---|
| 2024-12-31 | Two colours, or two shades, in a transformation |
| 2025-02-11 | Two or three colours, focus on shape, keep light and dark steady |
| 2025-05-14 | Dragonframe is the capture software |
| 2025-07-07 | Split the work into a first version and a polished version |
| 2025-08-05 | Paint all the backgrounds first, then decide the top layer |
| 2025-08-14 | The experience doesn't move unless the visitor affects it |
| 2026-12-27 | One minute, six sequences |
