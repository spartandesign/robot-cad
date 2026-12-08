# Robot CAD: Onshape screencast recording scripts

One follow-along screencast per module, the same style as the Model & Make screencasts: real Onshape, a step badge, and on-screen captions. Modules 1, 3 and 5 are done (`docs/media/rc1-onshape-frame.mp4`, `rc3-onshape-bracket.mp4`, `rc5-onshape-plate.mp4`). Their exact captions are in `screencasts/m1.json`, `m3.json` and `m5.json`. Modules 2, 4, 6 and 7 have an empty slot on their page that appears as soon as the file is in `docs/media/` with the name below.

## How to record

1. **Window:** browser at 1280 × 720 (or full screen on a 1080p display), page zoom 100%, bookmarks bar hidden.
2. **Document:** make a fresh demo document named like `Robot CAD M2 - Gear Train - Demo`, so student work never shows on screen.
3. **Pace:** do one step per caption line, then pause about 2 seconds so students can find it on their own screen.
4. **Captions:** paste the narration lines into a `.vtt` file with the same name as the video (see `docs/media/rc1-onshape-frame.vtt` for the format). The page adds it as captions automatically.
5. **Export:** MP4 (H.264). Aim for under 3 minutes and under 5 MB.
6. **Drop in:** copy `rcN-….mp4`, plus an optional `rcN-…-poster.jpg` and `rcN-….vtt`, into `docs/media/`. Commit. The video appears on the module page.

**Or build it from screenshots**, the way Module 1 was made: capture one screenshot per caption, list them in a spec like `screencasts/m1.json`, and run:

```
python3 screencasts/build_screencast.py screencasts/m2.json docs/media
```

It adds the orange click rings, step badges and captions, and writes the `.mp4`, `.vtt`, poster and transcript. It needs Python with Pillow, ffmpeg, and the Inter font.

Badges below are the step names students see. Narration is what to say, and it doubles as the caption text.

---

## Module 1: Build a drivetrain frame (done)

**File:** `rc1-onshape-frame.mp4` · 1:35 · recorded from `Robot CAD M1 - Drivetrain Frame - Demo`

| Badge | Show | Narration / caption |
|---|---|---|
| 1 · New document | Create menu | In Onshape, click Create → Document. |
| 1 · New document | New document dialog | Type a name. Yours is Team2822 plus your squad letter, like Team2822X_Drivetrain-Frame. Then click Create. |
| 1 · New document | Assembly tab | Open the Assembly tab at the bottom. Library parts go together here. |
| 2 · Insert the rails | Insert dialog | Click Insert, then the Other documents tab. |
| 2 · Insert the rails | VEX V5 – Structure list | Open VEX V5 – Structure from your VEX V5 Parts label. Find C-Channel (Configurable). |
| 2 · Insert the rails | Configuration: Length | Click the configure icon and type the length. 25 holes × 0.5 in = 12.5 in. |
| 2 · Insert the rails | Generated part | Click Generate. The name shows the size in holes: 1 × 5 × 1 × 25. |
| 2 · Insert the rails | Instances list | Click it once for each channel you need, then the green check. Both channels are in the Instances list. |
| 3 · Fix and fasten | Right-click menu | Right-click the first rail and choose Fix. Now the frame has something to hold on to. |
| 3 · Fix and fasten | Fastened mate, hole center | Press M for a Fastened mate. Hover a square hole until its center point appears, then click. |
| 3 · Fix and fasten | Two mate connectors | Click a hole center on the second channel. Both mate connectors are listed, and the part jumps into place. |
| 3 · Fix and fasten | Reorient secondary axis | Wrong direction? Click Reorient secondary axis to turn it 90° into a cross member. Then click the green check. |
| 4 · Check it | Isometric view | Fastened on hole centers. Try to drag the cross member: nothing moves. |
| 4 · Check it | Same | Repeat for the other rail and cross member. Then use the Measure tool: if both diagonals match, the frame is square. |

**Not shown yet:** the Measure tool readout. The step links Onshape’s Measure tool Tech Tip instead. If you re-record, add a shot that selects two hole edges and reads the distance at the bottom right.

---

## Module 2: Model a gear train

**Still to record.** A demo document (`Robot CAD M2 - Gear Train - Demo`) already has a fixed 10-hole C-channel and the 12T and 60T gears from VEX V5 – Gears (V11). Tip: in a Revolute mate, hover the gear's hub edge until the center connector shows, then click; for the channel, hover a square hole's edge in an angled view.

**File:** `rc2-onshape-gears.mp4` · about 2 min · start from a copy of the Module 1 frame document, in a new Assembly tab named Gear Train.

| Badge | Show | Narration / caption |
|---|---|---|
| 1 · Insert gears and shafts | Insert → Other documents | Click Insert, then Other documents. Open VEX V5 – Gears from your VEX V5 Parts label. |
| 1 · Insert gears and shafts | Gear list | Insert the two gears in your notebook. This demo uses 12 teeth and 60 teeth. |
| 1 · Insert gears and shafts | Shafts and channel in place | Insert two shafts and the C-channel they pass through. Fix the channel. |
| 2 · Revolute mates | Revolute mate dialog | Open the Revolute mate. Click the center of the gear’s bore, then the hole center on the channel. |
| 2 · Revolute mates | Dragging a gear | Green check. Drag the gear: it spins on its own shaft. Do the same for the second gear. |
| 3 · Gear relation | Relations menu → Gear | Open the Relations menu and choose Gear. Select the first revolute mate, then the second. |
| 3 · Gear relation | Ratio field | Type the ratio. 60 ÷ 12 = 5. |
| 3 · Gear relation | Dragging the small gear | Turn the small gear. The big one turns slower, the opposite way. If it turns the same way, check Reverse direction. |
| 4 · Check the mesh | Top view, zoomed on teeth | Press Shift+5 for the top view and zoom in on the teeth. They should touch without overlapping. |
| 4 · Check the mesh | Both shafts through holes | Both shafts must pass through real holes. If they don’t, try a different gear pair. |
| 4 · Check it | Right-click mate → Animate | Right-click a revolute mate and choose Animate. Screenshot it for your notebook. |

---

## Module 3: Build a bracket with variables (done)

**File:** `rc3-onshape-bracket.mp4` · 1:49 · recorded from `Robot CAD M3 - Bracket - Demo`. The final captions are in `screencasts/m3.json`; the table below is the original plan.

| Badge | Show | Narration / caption |
|---|---|---|
| 1 · Make variables | Variable tool | Click the Variable tool. Name it pitch and set it to 0.5 in. Green check. |
| 1 · Make variables | Second variable | Add one more: hole, 0.180 in. Both variables now sit at the top of the feature list. |
| 2 · Sketch on the pattern | Sketch on Top plane | Click the Top plane, then Sketch. Press G and draw a corner rectangle for the plate. |
| 2 · Sketch on the pattern | Dimension with #pitch | Press D to dimension the plate. Type 4*#pitch and 2*#pitch instead of numbers. |
| 2 · Sketch on the pattern | Circle at a hole center | Press C and place a circle. Dimension its center from the corner with #pitch or 2*#pitch. |
| 2 · Sketch on the pattern | Diameter = #hole | Dimension the circle’s diameter as #hole. Repeat for every hole from the bracket designer. |
| 3 · Extrude | Shift+E on the plate region | Finish the sketch. Press Shift+E and click the plate, not the circles. The circles stay open as holes. |
| 3 · Extrude | Depth field | Set the depth to your plate thickness and click the green check. |
| 3 · Change one number | Edit the hole variable | Now double-click the hole variable and change it to 0.190 in. Every hole grows at once. |
| 3 · Change one number | Back to the coupon size | Change it back to the size that fit your real #8-32 screw. |
| 4 · Check and export | Right-click part → Export | Right-click the part and choose Export. Pick STL, and set Units to Millimeter. |
| 4 · Check and export | File name | Name it with your team and part, like Team2822X_Bracket. Submit it. |

---

## Module 4: Model a four-bar lift

**File:** `rc4-onshape-lift.mp4` · about 2 min 30 s · start from a copy of the Module 1 frame assembly.

| Badge | Show | Narration / caption |
|---|---|---|
| 1 · Tower and arms | Insert C-channels | Insert a tower channel on each side, and two arms with the same number of holes. |
| 1 · Tower and arms | Fasten the towers | Fasten the towers to the frame on hole centers, the same way as Module 1. |
| 2 · Pivots | Revolute mate on a pivot | Open the Revolute mate. Click a hole center on the tower, then the matching hole on the arm. |
| 2 · Pivots | Four pivots in the list | Do all four pivots. The Mate features list shows four revolute mates. |
| 2 · Pivots | Dragging an arm | Drag an arm. The whole four-bar moves together and the top stays level. |
| 3 · Limits | Edit the bottom mate | Double-click the bottom pivot’s mate. Check Limits. |
| 3 · Limits | Min and max angle | Set the lowest and highest angle your lift can reach. Green check. |
| 3 · Limits | Dragging past the top | Drag it. It stops at the top and the bottom. |
| 4 · Animate and check | Right-click → Animate | Right-click the bottom mate and choose Animate. |
| 4 · Animate and check | Paused bottom, middle, top | Pause at the bottom, middle, and top. Look for parts passing through each other. |
| 4 · Animate and check | Measure readout | Use the Measure tool for the highest reach. Write it in your notebook. |

---

## Module 5: Model and export a cut plate (done)

**File:** `rc5-onshape-plate.mp4` · 1:21 · recorded from `Robot CAD M5 - Cut Plate - Demo`. The final captions are in `screencasts/m5.json`; the table below is the original plan.

| Badge | Show | Narration / caption |
|---|---|---|
| 1 · True thickness | Caliper reading (camera or still) | Caliper the sheet in three spots. Use the average, to three decimals. |
| 1 · True thickness | Variable tool | Add a variable named thick with your measured value. Add pitch = 0.5 in too. |
| 2 · Sketch the plate | Rectangle on Top plane | Sketch on the Top plane. Press G for the outline, and dimension it with #pitch. |
| 2 · Sketch the plate | Circles on the pattern | Put hole centers on #pitch. Size each circle to the drawn size from the hole calculator. |
| 3 · Extrude | Shift+E, depth #thick | Press Shift+E, click the plate, and type #thick for the depth. |
| 4 · Export: Ador | Right-click the flat face | For the Ador: right-click the flat face and choose Export as DXF/DWG. Pick DXF. |
| 4 · Export: LC40 | Create Drawing, scale 1:1 | For the LC40: right-click the Part Studio tab → Create drawing. Scale 1:1, no border or title block. |
| 4 · Export: LC40 | Export PDF | Then export the drawing as PDF. Name the file with your team and part. |

---

## Module 6: An exact-size plate in TinkerCAD

**File:** `rc6-tinkercad-plate.mp4` · about 2 min · TinkerCAD, a new design, units set to millimeters.

| Badge | Show | Narration / caption |
|---|---|---|
| 1 · Size a box | Box on the workplane | Drag a Box onto the workplane. Click a size handle and type 76.2 by 50.8, and 3 tall. |
| 2 · Hole cylinders | Cylinder set to Hole | Drag in a Cylinder and set it to Hole. Size it to your drawn hole. Make it taller than the plate. |
| 3 · Place them exactly | Ruler on the workplane | Drop the Ruler on a corner. Type each hole center’s X and Y, 12.7 mm apart. |
| 3 · Place them exactly | Align, then Group | Select everything. Align, then Group with Ctrl+G. Now the holes go all the way through. |
| 4 · Drop it down | Press D | Select the part and press D. It sits on the workplane. |
| 5 · Export the SVG | Export dialog, SVG | Click Export. Under For Laser Cutting, choose SVG. Name it like Team2822X_PitSign.svg. |
| 6 · Check the size | Beam Studio import | In Beam Studio, import the SVG as a Single Layer and check that it measures what you made. |

---

## Module 7: Branches, merge, and versions

**File:** `rc7-onshape-branches.mp4` · about 2 min · use a squad’s subsystem demo document.

| Badge | Show | Narration / caption |
|---|---|---|
| 1 · Make a branch | Versions and history panel | Open Versions and history. This is the graph of your document’s saved versions. |
| 1 · Make a branch | Create version, then Branch | Save a version of Main. Right-click it and choose Branch to create workspace. Name it with your part, like Intake-Alex. |
| 2 · Work on your branch | Workspace name at top | The top bar shows your branch. Model here without changing anyone else’s work. |
| 3 · Merge | Switch to Main | When your part is checked, switch back to Main. |
| 3 · Merge | Merge into current workspace | Right-click your branch’s latest version and choose Merge into current workspace. |
| 4 · Design review | Comment pinned on a face | Reviewers select a face and add a comment. It stays pinned to the model. |
| 4 · Design review | Create version named v2 | After you fix what they found, click Create version and name it v2 – after review. |
