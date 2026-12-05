# Feature Plan: Link Refine AI (`feat/refine-ai-link`)

## Scope
Activate the **Refine** project card in the Sabi Ecosystem Launchpad and link it to `https://studio--prompt-polish-pv3vc.us-central1.hosted.app/library`, keeping the displayed `domain` label as `refine.sabiai.work`.

## Affected Files
- `src/repositories/projects.ts` — Add `url: 'https://studio--prompt-polish-pv3vc.us-central1.hosted.app/library'` and set `active: true` on the `refine` entry (keep `domain: 'refine.sabiai.work'`).
- `src/repositories/projects.test.ts` — Update active project count assertion from `7` to `8` and verify `refine` is active with the expected HTTPS URL.
- `README.md` — Link `Refine` in the Logic & Productivity list to `https://studio--prompt-polish-pv3vc.us-central1.hosted.app/library` (Documentation Sync).
- `decision.md` — Prepend `[05.12.2026]` ADR entry (if required by repository ADR check).

## Key Trade-Offs & Edge Cases
- **UI & SEO Auto-Sync:** Both `src/app/page.tsx` (card link with `target="_blank" rel="noopener noreferrer"` and `LIVE` badge) and `src/app/layout.tsx` (JSON-LD `ItemList`) consume `ProjectsRepository` directly, so no UI component edits are required.
- **Uncommitted Local Change:** `ai-rules.json` is currently deleted in the working tree; it will remain unstaged and excluded from this branch's commits.
- **Verification Environment:** `node_modules` is not currently installed in this workspace (`tsc` and `tsx` are missing). We can run `npm ci` (existing locked dependencies only) if approved, or run verification once dependencies are present.

## Verification Commands
- `npm test` (`npx tsx --test src/repositories/*.test.ts`)
- `npm run typecheck` (`tsc --noEmit`)
- `npm run lint` (`next lint`)
- `npm run build` (`NODE_ENV=production next build`)
- `aos-check-for-security-issues` scan on modified files
