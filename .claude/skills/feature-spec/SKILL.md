---
name: feature-spec
description: Start the next phase of specs/roadmap.md - make a git branch and write the feature spec (plan.md, requirements.md, validation.md) after asking the user questions. Use when the user says "next phase", "spec the next feature" or "/feature-spec".
---

# Feature spec

1. Read `specs/mission.md`, `specs/tech-stack.md`, `specs/roadmap.md` and the
   design in `docs/` (wireframes, class diagram, sequence diagram).
2. Find the first phase in `specs/roadmap.md` that is not marked ✅.
3. Make a git branch for it from `main`: `phase-<number>-<short-name>`.
4. Ask the user questions about this feature, grouped under three headings:
   **plan.md**, **requirements.md**, **validation.md**. Do not write anything
   to disk before the answers.
5. Create `specs/YYYY-MM-DD-<feature-name>/` (today's date) with:
   - `plan.md`: numbered task groups, each with numbered small tasks; the last
     group is always "Check" (`npx tsc --noEmit`, then `validation.md`).
   - `requirements.md`: Scope, Decisions (every answer of the user), Context
     (stakeholders, wireframes and UML that this feature follows).
   - `validation.md`: a checklist of things the user can actually check in the
     app, with concrete values (dates, prices, table numbers), ending with
     "The phase can be merged when every item holds".
6. Show the three files to the user and stop. Do not write code until the user
   approves the spec.
