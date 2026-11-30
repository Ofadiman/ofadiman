# Tooling

Run every `node` and `pnpm` command through `mise exec --`, for example `mise exec -- pnpm run build:pdf`. Agent shells don't activate mise, so a bare `pnpm` or `node` resolves to the user's global versions instead of the ones pinned in `mise.toml`.

Keep `.npmrc`; it pins the public npm registry.

`build:pdf` runs `src/pdf/generate.ts` through `tsx`. Use erasable TypeScript syntax. `erasableSyntaxOnly` in `tsconfig.json` enforces this.

Before finishing a change, run the `typescript:check` and `prettier:check` scripts. `.tmp/` holds the user's scratch files and is excluded from Prettier; leave it alone.

# README.md

GitHub shows `README.md` on the public profile at https://github.com/Ofadiman. The PDF build reads `src/resume.ts`. Update both files when changing resume content.

Every number in the README must be measured, not estimated. Ask the user for numbers you can't measure.

Write straight quotes and apostrophes in the README and resume source. The markdown-it typographer handles punctuation in the PDF's Markdown blocks.

# PDF layout

`src/pdf/components/ResumeDocument.tsx` assembles the resume. Each component defines its own styles, and `src/pdf/theme.ts` provides shared styles, colors, and font subsets. `src/pdf/components/Markdown.tsx` renders the AI section and job highlights from Markdown. Keep text in reading order in the component tree so applicant tracking systems can extract it correctly.

`src/pdf/generate.ts` registers the static Roboto Latin and Latin Extended font subsets. Both are needed for the resume's English and Polish text.

React-pdf sizes the page height to the content and uses a fixed width of 210 mm. Inspect `dist/resume.pdf` visually and confirm `LC_ALL=C grep --text --only-matching '/MediaBox *\[[^]]*\]' dist/resume.pdf` prints exactly one line. When changing the layout, also verify text extraction order and link targets. `dist/` is git-ignored. Never commit the PDF.

# Git hooks

Lefthook runs Prettier and the type check on every commit. The hook commands go through `mise exec --` so they use the pinned tools even when the committing shell doesn't activate mise. If `.git/hooks/pre-commit` is missing, run `mise exec -- lefthook install`. Never bypass the hooks with `--no-verify`; fix what they report.
