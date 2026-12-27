---
"@hubpav/hwio-brand": minor
"@hubpav/hwio-ui": minor
"@hubpav/hwio-web-runtime": minor
---

The parts the sites had copied come home, and the measures of buttons, forms and frames are exact.

- **Block diagram.** `HWioBlockDiagram`, until now two copies that had drifted apart (www and the `.report` sites). In a row every box and every wire stands on one axis; before, the ones inside the gradient frame hung 10 px lower than the ones outside. A node can be someone else's part (`external`, a dashed frame).
- **Isometric scenes.** `HWioIsoScene` turns the Blue process paths Sky in the dark theme, can keep its drawing in a file that is fetched from 1 024 px only (`file`), and stands on a Panel section (`ground="panel"`). `hwioIsoDarkCss()` in `@hubpav/hwio-ui/html` writes the rules of a scene whose objects change colour. A scene already in view at load now really builds itself: its later parts were never hidden first.
- **Arrow.** `HWioArrow`, the bold arrow www and Studio drew by hand; `HWioButton` uses it instead of a long thin one.
- **Scroll reveal.** The HARDWARIO themes reveal in 300 ms over 16 px, the values every site had set for itself (`--hwio-motion-reveal`, `--hwio-motion-reveal-travel`).
- **Buttons.** Small ones are 40 px high and large ones 48 px, whole pixels as the web layer asks (38.4 and 57.6 px before, with soft edges on an ordinary screen).
- **Forms.** A form fills its card, and the message field takes the free height instead of an empty strip under the button. A checkbox is a square with a 4 px corner, no longer a circle that reads as a radio button.
- **Card frames** are a Hairline; on a Panel section the frame was invisible.
- **Header.** A mega item can mark the section the page belongs to (`current`), and the current item answers the pointer like its neighbours.
- **Fingers.** On a phone the theme toggle and each site name of the closing bar take a touch 44 px high or more.
- **Links.** A link that ends with the arrow (`.hwio-arrow`) takes a touch 44 px high on a phone, too. `.hwio-link-cover` stretches one link over its card.
- **Form fields.** `HWioFormField` and the fields of `HWioHubSpotForm` take a `hint` under the label (read with the field) and a `maxlength`.
- **Text.** `HWioNobr` keeps "NB-IoT" and other short hyphenated terms on one line; two sites each had their own. The labels of `HWioBlockDiagram` use it.
- **Contact section.** The left column is a flex column from 1 024 px, so a drawing in the `aside` slot stands at its foot (`lg:mt-auto`).
- **Scroll lock.** `@hubpav/hwio-web-runtime/lock` is exported for a site's own dialog.
