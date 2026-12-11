# Experience-first homepage (2026-12-11)

User asked to bring the site in line with his application essays.

- Hero title is now SHEHAO LI, with a one-line description and a pinned "Now" note.
  The scene, snake and controls are unchanged.
- New Experience section (src/FieldNotes.jsx, src/fieldNotes.js) between the
  hero and the projects: the lab, DMYH (three stories), Intalight and CSE 3,
  plus the follow-up memory study marked as in progress, with no results yet.
  The same facts are on /about/ and /resume/.
- Clinic Inbox Checks taken off the homepage, Projects page, About and resume
  at the user's request; its case study pages are drafts (data/projects.json
  `not_on_site`).
- Removed wording about who or what wrote code, React, and the 2026
  restructuring of Auto-Load-off-Test; Auto-Load-off-Test links to tag v0.1.0.
- Intalight title: Software Engineering Intern (user's word, 2026-11-20).
- Pre-change commit: d65177f.

# Clinic Inbox Checks (2026-10-22)

User asked to publish the clinic inbox project alongside his applications.

- New case study at `/projects/clinic-inbox-checks/` (English and Chinese)
  with the 20-second demo video at the top; listed first on the projects page.
- Homepage gallery: Clinic Inbox Checks is room 01 (video, three features,
  repository link). The gallery test now counts rooms from `galleryProjects`.
- Resume page: the project is the first entry under 项目经历, matching the
  application resume entry.
- Numbers on the page (60 runs, 10 of 10 lost saves caught, 6 flags from 2
  wrong checks, 54 of 60 agreement) come from the repository's
  `results/pilot-2026-10/`.

# Motion refresh — 2026-10-19

User asked for better motion on the homepage, approved the recorded preview,
and asked for it to be published.

- Hero: when the scene is ready, one wave runs through the POCKET PLANET
  letters. The title stays readable throughout (no hidden-then-shown text).
- Hero to work: boot prints appear on the rising ground and lead to a
  SELECTED WORK chapter title, which exits with the same blur-and-lift as the
  hero title. This replaces the previously empty full-screen ground.
- Rooms: each room enters once when 30% of it is visible: the heading rule
  wipes in, the film card lifts off the page, the title rises, the three steps
  fill in order, then links and notes. Room 01 uses the hero paper texture so
  the hand-off has no seam. Hover: film card lifts, link underline thickens.
- About: "Curious," wobbles in; "concrete." lands letter by letter (Chinese
  copy gets the same treatment).
- Rules kept from the migration: no scroll interception, no animation
  library, no idle loop. Entrances are one-shot CSS keyframes triggered by
  IntersectionObserver (`src/reveal.js`). Content is hidden only after
  `data-reveal="ready"` is set, which never happens under reduced motion or
  without IntersectionObserver; focus inside a room reveals it immediately.
- Removed the old unused `[data-reveal]` / `[data-visible]` rule in
  `daybook.css`; it hid whole sections once the new attribute appeared.
- Evidence: 29 Node tests pass (3 new for reveal). Recorded desktop and mobile
  previews in headless Chromium with software WebGL; real-GPU smoothness and
  Safari/Firefox rendering were not checked.

# Gallery homepage migration — 2026-09-20

User requested replacement of the GitHub Pages resume-site homepage with the
current Pocket Planet prototype, removal of hover explanations and the blue
personal-interest section, and one cohesive color/gallery per project.

## Content

- Public: Tiny Stories / RPG Demo; Auto Load-Off Test.
- Keep hidden: GitHub Issues to DingTalk, Email to DingTalk To-Dos, MultiTimer.
  Their source frontmatter explicitly says draft / hideFromProjects.
- Expanded homepage summaries come from the existing public case studies.
  No new impact numbers or employment claims were added.
- Checked `static/resume/index.html`: its two project narratives remain
  consistent with the migrated qualitative summaries; no resume rewrite needed.
- Existing `/projects/`, `/zh/projects/`, `/about/`, `/resume/` and verification
  files remain untouched. English and Chinese home entrypoints use the new app.

## Motion

Each project has a single opaque room color, framed film, workflow labels and
expandable technical notes. During the final portion of its scroll hold, the
exhibit recedes by 3.5% / 28px; the next opaque room rises naturally with scrolling.
No scroll interception, extra animation engine or idle animation loop. Mobile,
short windows and reduced-motion use normal flowing sections. Films only play
after user interaction and pause when their room leaves the viewport.

## Evidence and limits

- Production build and 11 Node tests passed (including bilingual SSR markup,
  removed-content checks, asset existence, clock, exact picking, mask lifecycle).
- npm audit after pruning unused dependencies and patching build tools: zero
  reported vulnerabilities at this release.
- Browser control was denied because the admin-policy check was unavailable.
  No bypass attempted. Actual IAB rendering, mouse interaction, mobile gestures,
  flicker and Inspector performance are NOT accepted by these tests.
- Pre-migration commit: `401a766a634b974b80dc9a4d2ddc6b9a10a53189`.
  Migration commits remain reversible; preserve later work when reverting.
