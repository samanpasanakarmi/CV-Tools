# Modern workspace — phase 1

This milestone improves screen utilization and consistency, inspired by common modern CV builders. It retains CV Studio's blue/teal theme and existing database, API, templates and export behavior.

- Full-width Overview, My CVs and Account; recent CV cards in a responsive grid.
- Collapsible desktop navigation; horizontal navigation on smaller screens.
- Independent editor/preview scroll areas on desktop, with completion above preview.
- Preview-only mode on desktop/tablet; Edit / Preview switch on phones.
- Content and Design modes in tailored CVs, with existing template/color/photo controls in Design.
- Preview width control changes screen display only, not the exported document; on very narrow screens a minimum width preserves readability.
- Save status remains visible in preview-only mode; navigation stays accessible during mobile/tablet scrolling.

## Manual acceptance

Test 1440×900, 1280×720, tablet and phone sizes. Verify navigation, keyboard focus, sidebar expand/collapse, independent scrolling, both editor modes, live completion, preview-only view, preview width, autosave, all nine templates and A4 printing from both view modes. Confirm no horizontal overflow at 320px and no personal data in screenshots.

## Next phase

Expandable form sections, richer template previews, actual zoom (not width adjustment), font and spacing controls, and drag/drop ordering require separate implementation and testing. This is not a published release or a claim of browser acceptance.
