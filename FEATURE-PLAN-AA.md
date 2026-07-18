# Monchibis AA Feature Plan

## Goal

Move the existing content-rich prototype to a cohesive AA browser game: deeper decisions, stronger creature attachment, authored progression, premium feedback, accessible controls, durable saves, and production observability. “AA” here means high consistency and finish—not uncontrolled feature count.

## Quality bars

- **Feel:** every input receives visual and audio feedback within 100 ms; battle state is understandable in under three seconds.
- **Performance:** stable 60 fps target; <2.5 s LCP on broadband desktop and <4 s on mid-range mobile; no layout shift during battle.
- **Reliability:** versioned saves, migration tests, recovery snapshots, deterministic reward simulation, and no progress-loss defects at release.
- **Accessibility:** WCAG 2.2 AA, keyboard/touch/controller parity, reduced motion, captions, independent music/SFX volume, color-independent states.
- **Content:** every creature has a gameplay identity, personality beat, habitat behavior, evolution moment, and field-note arc.

## Phase 0 — Foundation and measurement (2–3 weeks)

**Ship:** versioned save schema; import/export and three rotating recovery snapshots; deterministic simulation seed; performance budgets; error boundary and recovery screen; event taxonomy; automated smoke journey; accessibility baseline; asset manifest and preload policy.

**Done when:** old saves migrate in tests, corrupted saves recover without a blank state, the full beginner loop runs in CI, and baseline funnel/performance numbers can be measured without collecting sensitive content.

## Phase 1 — Combat clarity and buildcraft (4–6 weeks)

**Ship:** readable attack cadence and intent tells; health/status presentation; five elemental interactions; three trait choices per family; duo synergy bonuses; limited-use tactical “Call” ability; battle summary; training grove; compact build comparison; balance simulator.

**Design rule:** active input improves outcomes by roughly 15–30%, never by orders of magnitude. Auto-battle remains a valid play style.

**Done when:** first-time observers can explain why a team won, at least 30 duo configurations clear benchmark encounters within a healthy range, and no trait dominates above 60% selection in internal playtests.

## Phase 2 — Bonds, personality, and Homebase (4–6 weeks)

**Ship:** bond levels earned through varied care; favorite snack/activity signals; short creature reactions; habitat placements; ambient creature interactions; Homebase room upgrades with visible utility; rotating requests; photo mode; named team presets.

**Avoid:** energy chores, decay, streak punishment, or repetitive petting meters. Bond grows through shared play and discovery.

**Done when:** players can identify three owned creatures by behavior alone and Homebase visits produce a meaningful action without becoming daily maintenance.

## Phase 3 — Authored campaign and encounters (6–8 weeks)

**Ship:** five chapters aligned to elemental regions; map with branching short routes; encounter modifiers; guardian battles with multi-phase patterns; field-guide clues; lightweight dialogue scenes; chapter goals; finale; postgame challenge grove. Reuse existing families through novel team demands rather than raw stat inflation.

**Done when:** a fresh player reaches the first guardian in 30–45 minutes, each chapter teaches one strategic concept, the finale checks learned mechanics, and the critical path lasts 8–12 hours without grind gates.

## Phase 4 — Evolution and fusion spectacle (3–4 weeks)

**Ship:** bespoke evolution staging by element; first-seen and quick versions; lineage discovery clues; fusion preview language without full spoilers; parent-history keepsakes; fusion-specific traits; reveal gallery; duplicate-proof rewards.

**Done when:** evolution is emotionally readable with sound off, fusion outcomes feel inferable but surprising, all reveals are skippable after first view, and no sequence blocks navigation or save completion.

## Phase 5 — Account, social-safe sharing, and live readiness (4–6 weeks)

**Ship:** optional account and encrypted cloud sync; conflict resolution; device transfer; shareable photo cards and team codes; privacy controls; moderation-free asynchronous “visitor postcards”; content manifest; remote configuration; rollback plan; support diagnostics.

No competitive PvP, global chat, trading economy, or guild system in the first AA release. Those multiply balance, moderation, fraud, safety, and operations scope before the solo game proves retention.

**Done when:** offline and multi-device conflicts are recoverable, child-safety/privacy review passes, shared content cannot contain free text by default, and a bad content/config push can be rolled back quickly.

## Phase 6 — Final polish and release candidate (4 weeks)

**Ship:** complete animation and audio pass; haptics where available; settings and remapping; localization-ready layouts; tutorial skip/replay; difficulty assists; loading/offline/error states; low-power mode; browser/device matrix; credits/licenses; release trailer and store/landing assets.

**Done when:** zero known progress-loss or blocker bugs, crash-free sessions exceed 99.5%, p95 interaction latency meets budget, the game is completable with keyboard only and screen-reader landmarks, and two external playtest cohorts complete onboarding above 75%.

## Update model after release

Use 8–10 week “Hollow Chapters,” each adding one small region, one guardian remix, one original family, one fusion lineage, Homebase decorations, and a permanent field-note story. Events should become archived routes rather than disappearing content. Publish balance rationale and preserve player investment when tuning.

## Prioritization rules

1. Fix progress loss, accessibility blockers, and unreadable combat before content.
2. Deepen an existing loop before adding a parallel system.
3. Every new currency must replace complexity elsewhere; default answer is no.
4. Every feature needs a return-session purpose and a clean stopping point.
5. New content must reuse the same save, balance, accessibility, and telemetry contracts.

## Suggested team shape

One game/product lead; two gameplay/front-end engineers; one platform/back-end engineer from Phase 5; one systems/content designer; one UI/UX artist; two character/environment artists with animation support; one audio designer/composer part-time; QA/accessibility support throughout. A focused 7–10 person team can target 7–10 months depending on authored art and audio volume.

## Release decision dashboard

Track onboarding completion, first-session length, first evolution, day-1/day-7 return, team diversity, cheer usage, guardian retries, save recovery, errors, LCP/INP, accessibility defects, and opt-out rates. Metrics diagnose friction; they do not justify pressure mechanics.

