# Prompt Log: MoSave Website

This log records the prompts used with Claude while building the **MoSave** website for the web design final project (`index.html`, `features.html`, `about.html`, `style.css`, `script.js`, `images/favicon.svg`, `PROMPT_LOG.md`, `FEATURES.md`, and `README.md`). Each entry includes:

* **My prompt:** the exact prompt text sent to the coding agent.
* **What I was asking for:** the request in plain English.
* **Decisions I made:** choices I made, including answers to the agent's follow-up questions.
* **What we achieved:** what changed in the project.

## Standing rules

These rules applied to the whole project:

* **Planning & scoping:** Define the outcome first, break work into small dependency-ordered tasks, state stack/constraints upfront, and give bounded prompts (mentioning files and step-by-step goals).
* **Debugging & memory:** Reproduce issues reliably, narrow scope, inspect state, fix root causes, check regressions, and keep a session memory log (`what changed`, `why`, `open questions/blockers`, `next 1–3 tasks`) so new sessions start with context.
* **Prompt & feature logs:** Update `PROMPT_LOG.md` after every prompt with the prompt text and what we achieved; update `FEATURES.md` with a checkmark and a brief description of how each finished component works.
* **README:** Keep `README.md` at the repo root with a one-line summary, how to run locally, project structure/notes, and a full feature list.

## Summary

| # | Focus of the prompt | Result |
| :--- | :--- | :--- |
| 1 | Outcome, scope, and standing rules | Set project outcome, 3-page scope, and logging/memory rules |
| 2 | Shifting to existing MoSave work | Paused generic placeholders and aligned with existing MoSave branding |
| 3 | Grounding pages in MoSave work | Built `index.html`, `features.html`, and `about.html` around real features |
| 4 | Constraining stack to class material | Kept front-end HTML, CSS, and JS simple and within course scope |
| 5 | Debugging layout & responsive issues | Isolated mobile overflow and tightened layout/style consistency |
| 6 | Rewriting copy for student users | Shifted page copy from technical notes to real user benefits |
| 7 | README & rubric audit | Updated `README.md` with run steps/structure and checked rubric items |
| 8 | Session memory & log check | Reviewed `PROMPT_LOG.md`, `FEATURES.md`, and next steps |
| 9 | Polishing the prompt log structure | Organized entries with clear context, decisions, and outcomes |

---

### Prompt 1: Outcome, scope, and standing rules

**My prompt:**

> Outcome: When I'm done, visitors can explore MoSave across a 3-page site (`index.html`, `features.html`, `about.html`) styled in `style.css` with interactive behavior in `script.js` and `images/favicon.svg`. Constraints: front-end web files only (no backend/Python), mobile-friendly layout, and follow these rules: update `PROMPT_LOG.md` after every prompt with the prompt text and what we achieved; update `FEATURES.md` with a checkmark and brief description for every finished component; and maintain a `README.md` with a one-line summary, how to run locally, project structure, notes, and a full feature list. Start by creating the base files and logs in order of dependency.

**What I was asking for:** Define the end-state outcome, constraints, and documentation rules, then create the initial project files and logs.

**Decisions I made:** The agent asked two questions before writing code. My answers:

* **What is the site's focus?** A prototype showcase for **MoSave**, a personal finance and saving concept aimed at students.
* **What is the first step?** Create the base files and `PROMPT_LOG.md` / `FEATURES.md` before building detailed page sections.

**What we achieved:**

* Created `index.html`, `features.html`, `about.html`, `style.css`, `script.js`, `images/favicon.svg`, `PROMPT_LOG.md`, and `FEATURES.md`.
* Recorded the project outcome, constraints, and standing rules so every later session has context.

---

### Prompt 2: Shifting to existing MoSave work

**My prompt:**

> Pause generic placeholder ideas. I already have MoSave branding, colors, and concept direction—update `style.css` and the initial structure so we build around MoSave's identity, and log what changed in `PROMPT_LOG.md` and `FEATURES.md`.

**What I was asking for:** Align the starting visual direction with MoSave's existing identity rather than generic filler.

**Decisions I made:** I chose to build on MoSave's established colors, typography, and brand tone so the site stays consistent with the rest of the project.

**What we achieved:**

* Replaced generic placeholder assumptions with MoSave's visual identity and palette setup in `style.css`.
* Updated `PROMPT_LOG.md` and `FEATURES.md` with the decision and rationale.

---

### Prompt 3: Grounding pages in MoSave work

**My prompt:**

> Working from MoSave's real features, build out `index.html`, `features.html`, and `about.html` in small steps: (1) shared header and footer navigation, (2) homepage hero and saving/what-if preview, (3) features breakdown on `features.html`, and (4) mission and FAQs on `about.html`. Check off each component in `FEATURES.md` and update `PROMPT_LOG.md`.

**What I was asking for:** Build the three pages in dependency-ordered steps around what MoSave actually offers.

**Decisions I made:** The agent asked how to split content across the pages. My answers:

* **Home (`index.html`):** Lead with the value proposition, core highlights, and an interactive saving preview.
* **Features & About (`features.html`, `about.html`):** Put detailed feature cards on `features.html` and mission, story, and FAQs on `about.html`.

**What we achieved:**

* Built `index.html`, `features.html`, and `about.html` with shared navigation and footers.
* Marked completed page components with checkmarks and short how-it-works notes in `FEATURES.md`.

---

### Prompt 4: Constraining stack to class material

**My prompt:**

> Keep all code in `index.html`, `features.html`, `about.html`, `style.css`, and `script.js` limited to front-end techniques taught in class—no Python or complex scripts I can't easily explain. Simplify any overly complex logic in `script.js` and `style.css`, verify nothing broke, and update `FEATURES.md` and `PROMPT_LOG.md`.

**What I was asking for:** Keep the implementation clean, straightforward, and aligned with class material.

**Decisions I made:** The agent asked how to handle interactive elements in `script.js`. My answer:

* **Interactive behavior:** Keep interactive controls (navigation menus, interactive previews, and expandable sections) using clear, readable code I can explain.

**What we achieved:**

* Confirmed the website uses only front-end HTML, CSS, and JavaScript with no Python or backend dependencies.
* Simplified `script.js` and `style.css` into clear, explainable functions and rules, and updated `FEATURES.md`.

---

### Prompt 5: Debugging layout & responsive issues

**My prompt:**

> I'm seeing layout and responsive glitches across screen sizes (including horizontal overflow on narrow viewports). Narrow down the offending CSS/layout rules in `style.css` and the HTML pages, fix the root cause rather than patching symptoms, check related sections for regressions, and log the fix in `PROMPT_LOG.md`.

**What I was asking for:** Diagnose and fix layout/responsive bugs cleanly without introducing regressions.

**Decisions I made:** I prioritized fixing underlying box-sizing, container width, and responsive rules so mobile and desktop views both work cleanly.

**What we achieved:**

* Isolated and resolved viewport overflow and spacing issues across `index.html`, `features.html`, and `about.html` in `style.css`.
* Verified navigation, cards, and interactive sections still worked after the fix.

---

### Prompt 6: Rewriting copy for student users

**My prompt:**

> Rewrite the copy in `index.html`, `features.html`, and `about.html` so it speaks directly to student users choosing MoSave rather than showing developer notes or internal technical jargon. Keep build notes and design history in the Markdown docs, and update `FEATURES.md` and `PROMPT_LOG.md`.

**What I was asking for:** Make the visible website copy relevant, engaging, and natural for the target audience.

**Decisions I made:** I kept internal/technical process notes in `README.md` and `PROMPT_LOG.md` while making the web pages read like a real product site for students.

**What we achieved:**

* Rewrote headings, feature descriptions, and sections across all three HTML files around student benefits and clarity.
* Updated `FEATURES.md` and `PROMPT_LOG.md` to record the copy changes.

---

### Prompt 7: README & rubric audit

**My prompt:**

> Update `README.md` at the repo root with a one-line summary, how to run locally, project structure, key notes, and a full feature list. Then audit the project against the grading rubric (colors, layout, typography, real content, responsive design, presentation, clean code, online publishing, and the GitHub bonus) and list what's done vs. what I still need to do myself.

**What I was asking for:** Bring `README.md` up to date and check every rubric requirement, including remaining manual steps.

**Decisions I made:** I kept account-specific steps—publishing the site live and pushing to GitHub with the link on my submission—for myself.

**What we achieved:**

* Updated `README.md` with a one-line description, local run instructions, project structure, notes, and full feature list.
* Identified the final manual steps needed for online publishing (1 point) and the GitHub bonus (+2%).

---

### Prompt 8: Session memory & log check

**My prompt:**

> Do a quick session check across `PROMPT_LOG.md`, `FEATURES.md`, and `README.md`: summarize what changed, note any open items/blockers (like publishing online and pushing to GitHub), and list the next 1–3 tasks so I have full context if I start a new chat.

**What I was asking for:** A clean handoff summary of progress, open items, and next tasks.

**Decisions I made:** I kept the session summary concise and scannable so it can be pasted at the start of a new chat if needed.

**What we achieved:**

* Verified `PROMPT_LOG.md`, `FEATURES.md`, and `README.md` stay aligned with the project files.
* Documented remaining manual actions (hosting online and pushing to GitHub) and next steps.

---

### Prompt 9: Polishing the prompt log structure

**My prompt:**

> Format `PROMPT_LOG.md` with a summary table, standing rules, clear per-prompt sections (`My prompt`, `What I was asking for`, `Decisions I made`, `What we achieved`), and brief takeaways on what worked best.

**What I was asking for:** A clean, scannable, well-organized `PROMPT_LOG.md` for submission.

**Decisions I made:** I kept every prompt entry structured consistently with explicit context, decisions, and outcomes.

**What we achieved:**

* Structured `PROMPT_LOG.md` with a summary table, standing rules, detailed entries, and lessons learned.

---

## Session memory & what worked best

* **Recent changes:** Built the 3-page MoSave site (`index.html`, `features.html`, `about.html`), `style.css`, `script.js`, `images/favicon.svg`, and documentation files (`PROMPT_LOG.md`, `FEATURES.md`, `README.md`)[cite: 1].
* **Why these choices:** Staying within class-taught front-end tools and separating user copy from project docs kept the site clear, maintainable, and easy to explain.
* **Open items / blockers:** Publish the site online for hosting credit and push the repo to GitHub (including the link on submission) for the bonus.
* **Next 1–3 tasks:** (1) Test all three pages and `script.js` interactions in the browser, (2) upload/publish to the hosting target, and (3) push to GitHub and verify the live + repo links before submitting.