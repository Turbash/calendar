# Premium Calendar

This is my submission for the Frontend Engineering Challenge: Interactive Calendar Component.

Clean UI, smooth month flips, and notes for selected dates/ranges.

## Challenge Submission

This project focuses on delivering an interactive, polished calendar experience with practical planning features.

- Interactive month navigation with smooth animated transitions.
- Calendar grid with clear day states and range selection behavior.
- Contextual notes/journal panel for selected day or date range.
- Persistent client-side state using localStorage.

## What It Does

- Shows a premium-style monthly calendar UI.
- Lets you move month-to-month with animated transitions.
- Supports single-day selection and date-range selection.
- Has a notes panel where you can write for a selected day/range.
- Saves notes in browser localStorage, so refresh does not remove them.
- Uses a dynamic theme color extracted from the month hero image.

## Tech Stack

- React + Vite
- Tailwind CSS
- Framer Motion (animations)
- date-fns (date utilities)
- fast-average-color (theme color extraction)
- lucide-react (icons)

## Run Locally

1. Go inside project:

```bash
cd calendar
```

2. Install dependencies:

```bash
npm install
```

3. Start dev server:

```bash
npm run dev
```

## Notes

- No backend needed for this version.
- No environment variables required.
- Notes are stored locally in the browser under `premium_cal_notes`.

## License

No license for now. Feel free to use and modify.
