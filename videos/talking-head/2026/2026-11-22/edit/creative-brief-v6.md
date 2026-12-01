# Body — paper-remocn-v6-body

Scope: shared body of talking-head/2026/2026-11-22, plus removal of dark outlines from hook 1 as requested. Recorded speech, caption timing and speaker placement are preserved.

Art direction: borderless ivory paper, soft shadows, ink type and terracotta accent. Transparent 840 × 473 stage at (80, 160), native 1280 × 720. Local Inter/Playfair Display and Font Awesome. No new assets or dependencies.

| Body time | Graphic | Action and result |
| --- | --- | --- |
| 0–4.40s | PaperSearchRank | Website moves into the first result slot; ordinal rank, no measured claim. |
| 4.40–9.86s | PaperSearchRead | Query types, pointer selects, page unfolds, answer reveals. |
| 9.86–12.20s | PaperBehaviorShift | Result strips gather behind one direct answer. |
| 12.20–18.24s | AiAnswerSources | Retain the suitable remocn source-synthesis scene. |
| 18.24–24.56s | PaperBrandCitation | Brand underline, [1] citation, source tether, recommendation. |
| 24.56–28.02s | PaperVisibilityMeasure | Rank ruler opens a companion leaf for AI presence. |
| 28.02–33.42s | PaperAnswerAudit | Loupe locates the brand in a conceptual answer. |
| 33.42–38.67s | PaperConnectedGoals | Ranking and AI recommendation meet on a shared base. |

Actions derive from scene frames with the existing GSAP easing helper. Actors settle after motion. No idle float or CSS animation. The unrelated dashboard, extension, wireframe and CRM filter workflows are replaced. Short labels identify objects; rules represent prose.

Chart primitives under src/remotion were considered. This script contains no comparative measurements or time series, so an analytics chart would introduce unsupported data. Rank marks represent ordinal positions only.

QA: qa/body-v6.json records cue math, local font metrics and icon lookup. TypeScript/ESLint check the edited modules. Audio inherits previous measurements with unchanged descriptors/gain. Composition pixels, playback and listening are pending; no media opened or composition rendered.
