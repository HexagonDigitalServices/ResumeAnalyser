# Resume Analyser

This React and Vite app reads PDF, DOCX, and TXT resumes in the browser, then
sends the extracted text directly to Google Gemini for an ATS review.

## Run locally

1. Add your Google AI Studio key as `GEMINI_API_KEY` in `.env`.
2. Run `npm run dev`.

The default model is `gemini-4-hydrogen`; set `GEMINI_MODEL` to use another
model available to your key.

Gemini infers a specific role and seniority from the resume evidence. If it
cannot verify the suggested role against the resume, the report asks for review
instead of substituting a generic software-engineering title.

## API key and usage limit

This is a frontend-only app, so the Gemini key is included in browser requests
and is visible to users. Restrict the key in Google AI Studio/Google Cloud to
the Generative Language API and your site's referrers. Do not use a key that
must remain private.

The app stores a limit of 10 successful analyses per key in this browser's
local storage. This is a convenience limit, not a secure global quota: users
can clear browser storage or use another browser. A strict limit across all
users requires a backend.

Identical resume text and job description reuse the saved report, keeping the
score consistent and avoiding another Gemini request. The report is cached in
this browser's local storage.

## Resume privacy

Resume text and the API key are sent directly from the browser to Google
Gemini. Google's Gemini API free-tier terms may allow submitted content to be
used to improve Google products; avoid submitting sensitive information unless
you accept Google's current data-use terms.
