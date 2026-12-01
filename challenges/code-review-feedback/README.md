# Code Review Feedback (challenge solution)

Solution for the "Code Review Feedback" React challenge.

Two files to copy into the challenge project's `src/components/`:

1. `CodeReviewFeedback.js` — paste over the file of the same name.
2. `CodeReviewFeedback.css` — new file, holds the requirement-7 animation.

Layout classes (`card`, `flex`, `pa-10`, …) still come from the
challenge's read-only `src/index.css`; the new CSS file only adds the
`crf-pop` keyframes.

## Requirements covered

| # | Requirement | How |
|---|-------------|-----|
| 1 | Five aspects | `ASPECTS` array mapped to cards |
| 2 | Upvote / Downvote buttons per aspect | preserved `data-testid="upvote-btn-{i}"` / `downvote-btn-{i}` |
| 3 | Counts start at zero | `createInitialVotes()` |
| 4 | Upvote increments by 1 | `handleVote(i, "upvotes")` |
| 5 | Downvote increments by 1 | `handleVote(i, "downvotes")` |
| 6 | UI updates immediately | React state, functional updater |
| 7 | Subtle animation on update | `crf-pop` keyframes in `CodeReviewFeedback.css`; the `<strong>` is keyed by its count so the animation replays on every change |

Markup, class names and test IDs from the starter file are unchanged —
only the hardcoded single card became a mapped list with state.
