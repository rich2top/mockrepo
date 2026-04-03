# Mock Google Sheet Setup

This mock app uses the same spreadsheet as the main quiz, but it writes to separate
tabs so the real quiz data stays untouched.

## Create the Mock Apps Script

1. Open `https://script.new` while signed into the same Google account.
2. Create a brand-new standalone Apps Script project.
3. Replace the default contents of `Code.gs` with
   [Code.gs](/home/rich2top/projects/MOTHerRePO/RCCG QUIZ PROJECT/2026/Mock Quiz/google-apps-script/Code.gs).
4. Save the project.
5. Click `Deploy > New deployment`.
6. Choose `Web app`.
7. Set:
   - `Execute as`: `Me`
   - `Who has access`: `Anyone`
8. Deploy and copy the `/exec` web app URL.

## Connect the Mock App

Create `.env.local` inside the `Mock Quiz` folder with:

```bash
GOOGLE_APPS_SCRIPT_URL=PASTE_YOUR_MOCK_WEB_APP_URL_HERE
```

Then restart the mock Next.js app.

## What This Creates

- `Mock Attempts`
- `Mock Leaderboard`

These tabs live in the same spreadsheet as the main quiz, but they do not share
rows or overwrite the main `Attempts` and `Leaderboard` sheets.

## Ranking Rule

This mock app keeps your requested custom tie rule:

- `1, 1, 1, 3`
