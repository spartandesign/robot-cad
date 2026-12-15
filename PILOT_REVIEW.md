# Robot CAD Module 2 pilot — reviewer notes

## Ready for review
- Deliverable-first layout, 8 dated meetings, 7 build steps, rubric, individual sentence frames, calculator and quiz.
- Nine original SVG engineering schematics. These are illustrations, not measured CAD or real Onshape screen captures.
- Calendar Module 2 checkpoint updates and corrections to CNC-only Delrin/POM and polycarbonate policy.

## Course-wide build standard
- Default structure is 1 × 2 × 1 aluminum C-channel; other widths are permitted when required by the robot design.
- Updated the introductory pages, V5 quick facts, Modules 1, 2, 4 and 7. The older Module 1 frame screencast still demonstrates the 1 × 5 × 1 channel; its caption tells students to select 1 × 2 × 1 instead. Preserve the original transcript for accessibility; replace the screencast in the media production pass.

## [CHECK] Before production
- Canvas assignment URL, official deadline, value and team milestones; 8 rubric points and Feb 5 are provisional.
- Confirm the 47/81-minute Monday/Wednesday/Friday instructional schedule and January/February event conflicts.
- Verify DUSD access to original lesson documents. Use dusd.onshape.com for student work.
- Existing Module 2 source transcript was about printed parts, and Module 3's was about gears. Module 2 retains original audio/video only under an explicit coach-review accordion; verify actual spoken and visual content, replace with correct synchronized VTT and descriptive transcript. Module 3 and 6 media/transcripts also need an audit.
- Verify the current Override manual before manufacturing or inspection. Teacher operates all laser/CNC equipment.

## Authentic teacher CAD captures (added)
- Onshape teacher-owned demo uses V5 12T and 60T gears, a fixed 1 × 2 × 1 × 10 aluminum C-channel (5 in long, 276-2289), two revolute mates and a 5:1 reduction relation. Two gear axes are spaced three mounting-hole intervals apart in the staggered center row (1.5 in). The previous 1 × 5 × 1 rail was replaced, both revolute mates reassigned, and motion retested. Two actual 2-inch standard square shafts (276-1149) are fastened to the gears; two flat bearings (276-1209) are fastened inside the stationary channel between its flanges. Per coach preference, both gears are on the flat outside face. Both revolute axes have been flipped and offsets adjusted to 0.375 in for this demonstration. No mounting screws, shaft collars or spacers are modeled, and exact clearance has not been verified. This is not a production-ready assembly or a complete student deliverable.
- Confirmed by Animate mate: driver-first selection needs a relation value of 0.2 for this pair, and Reverse direction is unchecked for the new flipped connector orientations. It must be tested for each design. A 30° input visibly produced approximately 6° in the opposite direction. No physical test or exact metrology claimed.
- Eight authentic screenshots updated in Module 2: outside isometric example, outside gear-side view, revolute settings, corrected gear relation, animation, inside bearing view, angled bearing detail and refreshed four-view assembly drawing start. Cropped to omit account header; all have descriptive nearby captions and alt text. Full-size image links are available. No private teacher document URL published.
- An ANSI A four-view drawing has been created and refreshed for the new mounting arrangement, but it is not yet dimensioned. Remaining: capture insert workflow, exact clearance check and dimensioned drawing, mounting/retention hardware and coach physical example. Silent captioned clips and narration still pending.

## Media production manifest (remaining items and captured references)
Capture actual teacher-made school Onshape screens. Keep personal details out of captures. Do not simulate the Onshape UI.

| Asset basename | Actual shot | Caption and descriptive text |
|---|---|---|
| rc2-example.jpg / rc2-top.jpg | Captured actual center-mounted model | Teacher example: two gears, square shafts, flat bearings and mounting metal. Retention hardware still needed. |
| rc2-step-1-insert | V5 library and inserted gears/shafts | 1. Insert the two chosen gears, shafts and mounting metal. |
| rc2-step-2-position | Actual shaft centers aligned to mounting holes | 2. Position the shafts on valid hole centers. |
| rc2-revolute.jpg (captured) | Actual revolute dialog, mate connectors and offset | 3. Apply a revolute mate to each rotating assembly. Verify rotation. |
| rc2-relation.jpg / rc2-motion.jpg (captured) | Corrected actual relation settings and motion test | 4. Select both revolute mates. Verify direction and relative speed. |
| rc2-hardware-side.jpg (captured) | Inside view showing both fixed bearings centered between the channel flanges | Check each shaft passes through its bearing and is retained appropriately. |
| rc2-bearing-detail.jpg (captured) | Angled crop of both inside bearings and shafts | Gear faces belong on the flat outside face in this example. |
| rc2-step-5-mesh | Top view, center measurement and tooth engagement | 5. Measure the shaft centers and check the mesh and clearance. |
| rc2-step-6-drawing | Real Onshape assembly drawing with dimensions; undimensioned drawing start captured as rc2-drawing.jpg | 6. Label the shaft center distance and critical mounting dimensions. |
| rc2-step-7-validation | Teacher actual physical gear setup (photo or real test clip) | 7. Compare your prediction with real hardware and record actual observations. |

For every video: 30–120 seconds, MP4, poster JPG, timed WebVTT (for narrated media), and descriptive step-by-step transcript. Silent visuals require equivalent text. Do not invent observations or fill student notebook entries. The existing figure.rc-slot can surface a verified rc2-onshape-gears.mp4 when it exists.

Narration source for deliverable: see the pilot's written overview. Build-step voiceover: A gear relation connects the movement of two rotating parts. Before adding it, check that both gears already have working revolute mates. Open the gear relation tool and select both mates. Use the chosen tooth counts to set the relationship. Watch the preview. When one external gear turns, the other should turn in the opposite direction, and the gear with more teeth should turn more slowly. Test the relationship by rotating one gear. If it does not match your prediction, check the selected mates, ratio and direction settings. Remember that a relation controls motion. You must still check that the gears physically fit.

## Validation limits
Static checks: nine main sections, eight meetings, seven build steps, four original quiz questions, internal section anchors and diagram references, and JS syntax. Browser preview was attempted but local server was inaccessible in the in-app browser; desktop/iPad and keyboard/screen-reader testing remain pending. No claim of formal WCAG conformance. No edits to Canvas or main branch.
