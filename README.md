# RCCG Region 46 Mock Quiz

This is a separate mock-quiz app cloned from the main project so participants can
practice before the real session.

## Mock Quiz Rules

- same interface and flow as the main quiz
- 30-minute timer
- 25 randomly selected Adult questions from the 100-question Adult pool
- 25 randomly selected YAYA questions from the 100-question YAYA pool
- separate Google Sheet tabs for mock results

## Local Development

```bash
npm run dev
```

## Deployment

1. Deploy this `Mock Quiz` folder as a separate Vercel project or set it as a separate root directory.
2. Add `GOOGLE_APPS_SCRIPT_URL` for the mock Apps Script deployment.
3. Redeploy after adding the environment variable.

## Google Sheets Integration

See [google-apps-script/README.md](/home/rich2top/projects/MOTHerRePO/RCCG QUIZ PROJECT/2026/Mock Quiz/google-apps-script/README.md).
