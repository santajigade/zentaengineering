---
title: "Orthographic Projection: First and Third Angle Views"
description: "Orthographic projection for beginners: draw the front, top and side views of one stepped block in first and third angle layout, with hidden and centre lines."
pubDate: 2026-12-29
reviewedDate: 2026-12-29
discipline: mechanical-engineering
series: engineering-drawing
order: 1
difficulty: beginner
focusKeyword: "orthographic projection"
image: { src: /images/featured/orthographic-projection-basics.webp, alt: "Orthographic Projection: First and Third Angle Views: featured diagram" }
tags: [orthographic-projection, first-angle-projection, third-angle-projection, engineering-drawing, multiview-drawing, technical-drawing]
references:
  - text: "IS 15021 (Part 2):2001 Technical Drawings, Projection Methods, Part 2: Orthographic Representations (identical with ISO 5456-2:1996), Bureau of Indian Standards"
    url: "https://law.resource.org/pub/in/bis/S01/is.15021.2.2001.pdf"
  - text: "McGill University, Engineering Design: Multiview projection, first and third angle"
    url: "https://mcgill.ca/engineeringdesign/node/637"
  - text: "McGraw-Hill Higher Education, sample Chapter 5: Multiviews and Visualization"
    url: "https://highered.mheducation.com/sites/dl/free/0072864583/132264/sample_5.pdf"
---

Orthographic projection is how a 3D part becomes a set of flat views that a machinist can read without guessing. You look at the part straight on from one direction at a time, draw only what you see from there, and line the views up on the sheet by a fixed rule.

The rule is the part to get right. There are two common layouts, first angle and third angle, and they put the same views in different places. In this lesson you will draw one small stepped block both ways, so the difference sticks.

<div class="key key-sa"><b class="key-t">Short answer</b>

Orthographic projection draws a part as separate 2D views, each seen at right angles to one face, placed in line with the front view.

- First angle: the view from above goes under the front view.
- Third angle: the view from above goes over it.
- Hidden edges are dashed lines.
- A truncated cone symbol says which method the sheet uses.

</div>

## The block you will draw

Every view in this lesson is of one part: a block 60 mm wide, 40 mm deep and 40 mm high. The right half is cut down to a 20 mm high step, and a 12 mm hole runs vertically through the step.

<figure>
<svg width="820" height="380" viewBox="0 0 820 380" fill="none" role="img" aria-label="Pictorial view of the stepped practice block used in this lesson: a block 60 mm wide, 40 mm deep and 40 mm high with a 20 mm high step on its right half and a 12 mm vertical through hole in the step. Four teal arrows mark the viewing directions: A at the front face, B looking down from above, C from the left and D from the right." font-family="'Open Sans Variable', 'Open Sans', Arial, sans-serif">
<defs><marker id="opa" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#13a89e"/></marker></defs>
<polygon points="250.0,140.0 327.9,185.0 431.9,125.0 353.9,80.0" fill="#e8f4fb" stroke="#0e3a5c" stroke-width="2" stroke-linejoin="round"/>
<polygon points="327.9,245.0 431.9,185.0 431.9,125.0 327.9,185.0" fill="#cfe7f5" stroke="#0e3a5c" stroke-width="2" stroke-linejoin="round"/>
<polygon points="327.9,245.0 405.9,290.0 509.8,230.0 431.9,185.0" fill="#e8f4fb" stroke="#0e3a5c" stroke-width="2" stroke-linejoin="round"/>
<polygon points="434.5,246.5 436.4,245.2 438.0,243.9 439.2,242.4 440.2,240.8 440.7,239.2 440.9,237.5 440.7,235.8 440.2,234.2 439.2,232.6 438.0,231.1 436.4,229.8 434.5,228.5 432.3,227.4 429.9,226.5 427.3,225.7 424.6,225.2 421.8,224.9 418.9,224.8 416.0,224.9 413.2,225.2 410.4,225.7 407.9,226.5 405.5,227.4 403.3,228.5 401.4,229.8 399.8,231.1 398.5,232.6 397.6,234.2 397.0,235.8 396.8,237.5 397.0,239.2 397.6,240.8 398.5,242.4 399.8,243.9 401.4,245.2 403.3,246.5 405.5,247.6 407.9,248.5 410.4,249.3 413.2,249.8 416.0,250.1 418.9,250.2 421.8,250.1 424.6,249.8 427.3,249.3 429.9,248.5 432.3,247.6" fill="#0e3a5c" fill-opacity="0.75" stroke="#0e3a5c" stroke-width="1.5"/>
<polygon points="405.9,350.0 509.8,290.0 509.8,230.0 405.9,290.0" fill="#cfe7f5" stroke="#0e3a5c" stroke-width="2" stroke-linejoin="round"/>
<polygon points="250.0,260.0 405.9,350.0 405.9,290.0 327.9,245.0 327.9,185.0 250.0,140.0" fill="#ffffff" stroke="#0e3a5c" stroke-width="2" stroke-linejoin="round"/>
<line x1="216.3" y1="294.5" x2="289.0" y2="252.5" stroke="#13a89e" stroke-width="3" marker-end="url(#opa)"/><circle cx="205.3" cy="301.5" r="13" fill="#13a89e"/><text x="205.3" y="306.5" text-anchor="middle" font-size="15" font-weight="700" fill="#ffffff">A</text>
<line x1="340.9" y1="57.5" x2="340.9" y2="132.5" stroke="#13a89e" stroke-width="3" marker-end="url(#opa)"/><circle cx="340.9" cy="43.5" r="13" fill="#13a89e"/><text x="340.9" y="48.5" text-anchor="middle" font-size="15" font-weight="700" fill="#ffffff">B</text>
<line x1="185.1" y1="162.5" x2="250.0" y2="200.0" stroke="#13a89e" stroke-width="3" marker-end="url(#opa)"/><circle cx="174.1" cy="155.5" r="13" fill="#13a89e"/><text x="174.1" y="160.5" text-anchor="middle" font-size="15" font-weight="700" fill="#ffffff">C</text>
<line x1="522.8" y1="327.5" x2="457.8" y2="290.0" stroke="#13a89e" stroke-width="3" marker-end="url(#opa)"/><circle cx="533.8" cy="334.5" r="13" fill="#13a89e"/><text x="533.8" y="339.5" text-anchor="middle" font-size="15" font-weight="700" fill="#ffffff">D</text>
<text x="575" y="110" font-size="14" fill="#0e3a5c" font-weight="700">A: front view</text>
<text x="575" y="138" font-size="14" fill="#0e3a5c" font-weight="700">B: view from above (plan)</text>
<text x="575" y="166" font-size="14" fill="#0e3a5c" font-weight="700">C: view from the left</text>
<text x="575" y="194" font-size="14" fill="#0e3a5c" font-weight="700">D: view from the right</text>
<text x="575" y="222" font-size="14" fill="#0e3a5c">Block 60 x 40 x 40 mm high</text>
<text x="575" y="250" font-size="14" fill="#0e3a5c">Step 20 mm high, right half</text>
<text x="575" y="278" font-size="14" fill="#0e3a5c">Hole 12 mm, through the step</text>
</svg>
<figcaption>The practice block and the four viewing directions used in this lesson. The letters A to D follow the view names of IS 15021 (Part 2).</figcaption>
</figure>

Imagine the block sitting inside a glass box, as the McGill engineering design notes put it. Each face of the box is a picture plane, and each view is what you see looking perpendicularly at one face. A box has six faces, so there are six principal views: front, top, bottom, left side, right side and rear.

You rarely need all six. For this block three are enough, because the bottom and rear add nothing new. The top view is often called the plan, and the front and side views are called elevations.

Each view shows two of the three overall sizes:

| View | Shows | For our block |
| --- | --- | --- |
| Front (A) | width and height | 60 x 40 mm |
| From above (B) | width and depth | 60 x 40 mm |
| From the side (C or D) | depth and height | 40 x 40 mm |

## Where the views go: the two methods

IS 15021 (Part 2):2001, which is identical with ISO 5456-2:1996, sets out both methods. The front view is A. The view from above is B, from the left is C, from the right is D, from below is E and from the rear is F.

| View | First angle (clause 5.1) | Third angle (clause 5.2) |
| --- | --- | --- |
| B, from above | under A | above A |
| E, from below | above A | under A |
| C, from the left | on the right of A | on the left of A |
| D, from the right | on the left of A | on the right of A |
| F, from the rear | left or right, as convenient | left or right, as convenient |

The difference comes from where the object sits. In first angle the object lies between you and the picture plane, so each view lands on the far side of the object. In third angle the object is behind the plane, and each view is drawn on the side you looked from.

The McGill notes say first angle is used in Europe, while Canada and the United States use third angle. The McGraw-Hill chapter labels its two layouts "ISO Standard First Angle Projection" and "U.S. Standard Third Angle Projection".

<figure>
<svg width="820" height="290" viewBox="0 0 820 290" fill="none" role="img" aria-label="The stepped practice block drawn in first angle and third angle projection. Left panel, first angle: front view A at top left, the view from above B placed underneath it, and the view from the left C placed on the right of the front view. Right panel, third angle: the view from above B placed above the front view, and the view from the right D placed on the right of the front view. The 12 mm hole shows as a circle in the views from above and as dashed hidden lines with a chain centre line in the front and side views. In the view from the left the top edge of the step, 20 mm up, is hidden and drawn dashed; in the view from the right it is a visible line." font-family="'Open Sans Variable', 'Open Sans', Arial, sans-serif">
<line x1="180" y1="50" x2="230" y2="50" stroke="#b9c7d3" stroke-width="1" stroke-dasharray="2 4"/>
<line x1="180" y1="130" x2="230" y2="130" stroke="#b9c7d3" stroke-width="1" stroke-dasharray="2 4"/>
<polygon points="60,130 180,130 180,90 120,90 120,50 60,50" fill="#ffffff" stroke="#0e3a5c" stroke-width="2"/>
<line x1="138" y1="130" x2="138" y2="90" stroke="#0e3a5c" stroke-width="1.5" stroke-dasharray="6 4"/>
<line x1="162" y1="130" x2="162" y2="90" stroke="#0e3a5c" stroke-width="1.5" stroke-dasharray="6 4"/>
<line x1="150" y1="136" x2="150" y2="84" stroke="#13a89e" stroke-width="1.2" stroke-dasharray="14 3 3 3"/>
<rect x="230" y="50" width="80" height="80" fill="#ffffff" stroke="#0e3a5c" stroke-width="2"/>
<line x1="230" y1="90" x2="310" y2="90" stroke="#0e3a5c" stroke-width="1.5" stroke-dasharray="6 4"/>
<line x1="258" y1="130" x2="258" y2="90" stroke="#0e3a5c" stroke-width="1.5" stroke-dasharray="6 4"/>
<line x1="282" y1="130" x2="282" y2="90" stroke="#0e3a5c" stroke-width="1.5" stroke-dasharray="6 4"/>
<line x1="270" y1="136" x2="270" y2="84" stroke="#13a89e" stroke-width="1.2" stroke-dasharray="14 3 3 3"/>
<rect x="60" y="170" width="120" height="80" fill="#ffffff" stroke="#0e3a5c" stroke-width="2"/>
<line x1="120" y1="170" x2="120" y2="250" stroke="#0e3a5c" stroke-width="2"/>
<circle cx="150" cy="210" r="12" fill="none" stroke="#0e3a5c" stroke-width="2"/>
<line x1="132" y1="210" x2="168" y2="210" stroke="#13a89e" stroke-width="1.2" stroke-dasharray="14 3 3 3"/>
<line x1="150" y1="192" x2="150" y2="228" stroke="#13a89e" stroke-width="1.2" stroke-dasharray="14 3 3 3"/>
<text x="120" y="150" text-anchor="middle" font-size="13" font-weight="700" fill="#0e3a5c">FRONT (A)</text>
<text x="270" y="150" text-anchor="middle" font-size="13" font-weight="700" fill="#0e3a5c">FROM LEFT (C)</text>
<text x="120" y="270" text-anchor="middle" font-size="13" font-weight="700" fill="#0e3a5c">FROM ABOVE (B)</text>
<text x="20" y="26" text-anchor="start" font-size="16" font-weight="700" fill="#0e3a5c">First angle method (Europe)</text>
<line x1="410" y1="10" x2="410" y2="280" stroke="#d5dee6" stroke-width="1.5"/>
<line x1="580" y1="170" x2="630" y2="170" stroke="#b9c7d3" stroke-width="1" stroke-dasharray="2 4"/>
<line x1="580" y1="250" x2="630" y2="250" stroke="#b9c7d3" stroke-width="1" stroke-dasharray="2 4"/>
<rect x="460" y="50" width="120" height="80" fill="#ffffff" stroke="#0e3a5c" stroke-width="2"/>
<line x1="520" y1="50" x2="520" y2="130" stroke="#0e3a5c" stroke-width="2"/>
<circle cx="550" cy="90" r="12" fill="none" stroke="#0e3a5c" stroke-width="2"/>
<line x1="532" y1="90" x2="568" y2="90" stroke="#13a89e" stroke-width="1.2" stroke-dasharray="14 3 3 3"/>
<line x1="550" y1="72" x2="550" y2="108" stroke="#13a89e" stroke-width="1.2" stroke-dasharray="14 3 3 3"/>
<polygon points="460,250 580,250 580,210 520,210 520,170 460,170" fill="#ffffff" stroke="#0e3a5c" stroke-width="2"/>
<line x1="538" y1="250" x2="538" y2="210" stroke="#0e3a5c" stroke-width="1.5" stroke-dasharray="6 4"/>
<line x1="562" y1="250" x2="562" y2="210" stroke="#0e3a5c" stroke-width="1.5" stroke-dasharray="6 4"/>
<line x1="550" y1="256" x2="550" y2="204" stroke="#13a89e" stroke-width="1.2" stroke-dasharray="14 3 3 3"/>
<rect x="630" y="170" width="80" height="80" fill="#ffffff" stroke="#0e3a5c" stroke-width="2"/>
<line x1="630" y1="210" x2="710" y2="210" stroke="#0e3a5c" stroke-width="2"/>
<line x1="658" y1="250" x2="658" y2="210" stroke="#0e3a5c" stroke-width="1.5" stroke-dasharray="6 4"/>
<line x1="682" y1="250" x2="682" y2="210" stroke="#0e3a5c" stroke-width="1.5" stroke-dasharray="6 4"/>
<line x1="670" y1="256" x2="670" y2="204" stroke="#13a89e" stroke-width="1.2" stroke-dasharray="14 3 3 3"/>
<text x="520" y="148" text-anchor="middle" font-size="13" font-weight="700" fill="#0e3a5c">FROM ABOVE (B)</text>
<text x="520" y="270" text-anchor="middle" font-size="13" font-weight="700" fill="#0e3a5c">FRONT (A)</text>
<text x="670" y="270" text-anchor="middle" font-size="13" font-weight="700" fill="#0e3a5c">FROM RIGHT (D)</text>
<text x="430" y="26" text-anchor="start" font-size="16" font-weight="700" fill="#0e3a5c">Third angle method (USA, Canada)</text>
</svg>
<figcaption>The same block in both layouts. The front view does not change, but the plan moves from below to above, and the slot on the right holds the view from the left in one method and the view from the right in the other.</figcaption>
</figure>

<details class="zmore"><summary>Why does the view on the right change between the two methods?</summary><div class="zmore-b">

In first angle the view from the left (C) lands on the far side of the object, which is the right of the front view. In third angle that slot holds the view from the right (D).

For our block that matters. From the left, the tall part hides the top edge of the step, so C shows it as a dashed line at 20 mm. From the right that edge is in plain sight, so D shows it as a solid line.

</div></details>

## Drawing the three views, step by step

The McGraw-Hill chapter gives two alignment rules. Every point in one view lies on a projector line with the same point in the next view. And a distance between two points measures the same in every related view.

<div class="zsteps">

1. **Block in the front view:** a 60 x 40 mm rectangle, drawn light, with the bottom edge on a horizontal base line.

2. **Cut the step:** bring the right 30 mm of the front view down to 20 mm high, which gives the L outline.

3. **Project the plan:** carry vertical projectors down from the front view (first angle) or up from it (third angle), and draw a 60 x 40 mm rectangle. Add the edge of the step 30 mm from the left.

4. **Project the side view:** carry horizontal projectors across and draw a 40 x 40 mm square. Add the step edge at 20 mm: solid in view D, dashed in view C.

5. **Transfer depth:** use a 45 degree mitre line between the plan and the side view so the 40 mm depth matches exactly.

6. **Draw the hole:** a 12 mm circle in the plan, centred 15 mm from the right edge and 20 mm from the front. In the front and side views it becomes two dashed lines 12 mm apart and 20 mm tall.

7. **Add centre lines and darken:** centre lines through the hole in every view, then go over the visible outlines in thick lines.

</div>

These are the four stages the McGraw-Hill chapter uses for any three view sketch: overall sizes, major features, depth transfer with the mitre line, then the final lines with hidden and centre lines.

<details class="zmore"><summary>Why does the hole show as dashed lines in the front view?</summary><div class="zmore-b">

From the front you are looking at the solid face of the step. The hole is inside it, so its two sides are edges you cannot see. Hidden edges are drawn as dashed lines.

From above nothing covers the hole, so it shows as a full circle.

</div></details>

## Lines that carry meaning

| Line | Looks like | Used for |
| --- | --- | --- |
| Visible | thick, continuous | edges you can see |
| Hidden | dashed | edges behind material, such as hole sides |
| Centre | thin, alternating long and short dashes | axes of holes and symmetry |
| Projector | thin, light | construction only, kept faint or removed |

The McGraw-Hill chapter adds two habits for centre lines. A centre line should not stop on another line or run across between views. It should run a little past the feature, by 8 mm (3/8 in) in its figure.

## Saying which method you used

Two drawings of the same part can look alike but mean opposite things. That is why the method has to be stated on the sheet.

The McGill notes call it mandatory to show the ISO projection symbol, a truncated cone, in the lower right corner of the drawing, in or next to the title block. IS 15021 (Part 2) sizes the symbol from the lettering height h used on the drawing, with h values from 3.5 to 20 mm in its table.

Copy the symbol for your method from the standard or your college drawing book rather than from memory. The two versions are mirror images, and a mirrored symbol flips the meaning of every view.

<details class="zmore"><summary>What if a view will not fit in its proper place?</summary><div class="zmore-b">

IS 15021 (Part 2) also describes a reference arrow method in clause 5.3. Each view is marked with an arrow and a letter, so views can be placed freely on the sheet.

The McGill notes add one more case: a rear view can sit at the far left or far right, and if that is not practical it must be labelled "REAR VIEW REMOVED".

</div></details>

## Practice task

Use the block and the figures above. Write your answers before you open the fold-out.

1. On a first angle sheet, where does the view from the right (D) go?
2. On a third angle sheet, where does the view from below (E) go?
3. A drawing shows the plan directly underneath the front view. Which method was used?
4. In the view from the left (C), why is the line at 20 mm dashed?
5. Which length in the side view must match the depth of the plan, and what is it for this block?
6. How far from the left edge is the hole centre in the plan?

<details class="zmore"><summary>Show the answers</summary><div class="zmore-b">

1. On the left of the front view (clause 5.1).
2. Under the front view (clause 5.2).
3. First angle, because only first angle puts B under A.
4. From the left you see the face of the tall part, which covers the whole 40 x 40 mm outline. The top edge of the step is behind it, so it is a hidden edge.
5. The horizontal width of the side view, 40 mm. That is alignment rule 2: the same distance in every related view.
6. 45 mm. The step starts 30 mm from the left, and the hole sits in the middle of the 30 mm wide step.

</div></details>

### Before you submit the sheet

- [ ] **Method stated:** the projection symbol is in or next to the title block.
- [ ] **Views in line:** the plan is directly above or below the front view, and the side view is level with it.
- [ ] **Depth matches:** plan depth equals side view width, checked with the mitre line.
- [ ] **Hidden edges dashed:** both sides of the hole, and the step edge in view C.
- [ ] **Centre lines:** through the hole in every view, not running between views.

## Where to go next

The next lessons in this series add sectional views, dimensions and tolerances. When you reach tolerances, the [GD&T basics article](/mechanical-engineering/gdt-basics/) shows how geometric tolerances sit on top of the views you drew here.
