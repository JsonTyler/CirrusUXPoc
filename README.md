# Cirrus UX POC

Static prototype and companion deck for exploring a scoped Cirrus UX modernization path.

The POC is not a production implementation. It is a demo artifact for showing how Payroll navigation, dashboard surfaces, density tokens, contextual AI, and high-value split-pane workflows could reduce day-to-day user friction without forcing a broad product rewrite.

## What This Demonstrates

- **Navigation simplification:** Payroll moves from a long sitemap-style side nav to a smaller set of top-level work areas.
- **Payroll Home as a work launcher:** Daily work, active batches, common reports, shortcuts, recent activity, and AI suggestions are brought into one starting surface.
- **Recent as a recovery path:** Recent work is promoted to a first-class destination, with clear controls so users can remove pages they no longer want displayed.
- **Searchable/grouped work areas:** Low-frequency pages can move into hubs instead of competing in the primary nav.
- **Tokenized density:** Font size, spacing, row height, toolbar sizing, panel treatment, and compact layout behavior are shown as reusable design decisions.
- **Employee Search pilot:** Employee Search demonstrates the highest-value page-specific pattern: a split pane that keeps the result grid and employee detail visible together.
- **Ask Cirrus side sheet:** A contextual assistant sheet opens with current module, page, layout, and selected employee context.

## Technologies

HTML, CSS, and JavaScript. The prototype runs entirely in the browser.

## Portfolio context

This artifact demonstrates UX exploration, interaction design, and a proposed incremental rollout. The before/after interactions illustrate design intent; they do not establish measured usability gains or production delivery.

## Files

- `index.html` - static app shell
- `script.js` - local mock data, interactions, demo routing, Ask Cirrus behavior
- `styles.css` - visual system, compact density rules, page layouts
- `webfonts/` - bundled icon fonts used by the prototype
- `UX_Presentation.pptx` - companion presentation for the POC story and rollout strategy

## Open Locally

Open `index.html` directly in a browser.

No build step, package install, backend, auth, routing metadata, permissions, or Cirrus deployment is required.

## Suggested Demo Flow

1. Start in **Before** to show the current long-navigation pattern.
2. Switch to **After** to show Payroll Home as the daily work launcher.
3. Open **Recent** to show resume behavior and clear/remove controls.
4. Open **Employee Search** and select a row to show the split-pane workflow.
5. Click **Ask Cirrus** to show page-aware context in the side sheet.

## What Is Fake

All data, counts, employee records, navigation destinations, AI responses, tabs, modals, side-sheet answers, and clear/remove behavior are local mock interactions.

## Implementation Notes

This POC intentionally lives outside `ssi-sprbrk-core`. It is meant to communicate UX direction and rollout strategy, not to establish production architecture.

The safest production path would separate the work into:

- Design Library tokens and wrappers
- Cirrus shell/theme updates
- Payroll Home and navigation changes
- Employee Search split-pane pilot
- Ask Cirrus contextual side sheet behavior

