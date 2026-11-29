# Handoff: packaging the Diik video pipeline as a client service

Paste this into a new chat. The Diik.app chat stays for Diik work only.

## Goal
Offer the content pipeline built for Diik.app as a service to clients: they give a URL or brief, and get researched scripts, AI voiceover, animated video, thumbnails, SEO metadata and scheduled posting on their social channels.

## What exists (built for Diik, 29 Nov 2026)
- **Repo:** public GitHub repo DiikApp/diik-videos (main). Buffer and vidIQ fetch media from raw.githubusercontent.com URLs. 100 MB per-file limit (the first long-form video is 77 MB).
- **Runbook:** OPERATIONS.md (Shorts nightly run), STATUS.md, topics.json, docs/caption-examples.md, docs/long-form-ab-testing.md. OPERATIONS.md has not yet been updated for long-form.
- **Shorts (9:16, 1080x1920, 30 fps):** 3 a day. One nightly scheduled task (01:23 London) researches a topic, writes the script, narrates it, renders it, uploads it and schedules it on 4 channels at the same time (08:30, 13:00, 19:30).
- **Long-form (16:9, 1920x1080, ~8 min):** script in scripts/long/, clip list in scripts/long/ed-clips.json, scenes in render/Long.jsx, config generator tools/make_long_cfg.js, renderer render/render_long.js. Thumbnails: render/Thumb.jsx and render/thumb.js. Per-video metadata in meta/.
- **Render pipeline:** React JSX, then esbuild, renderToStaticMarkup per frame, Playwright Chromium screenshots, ffmpeg (libx264, narration timed with adelay, royalty-free music at low volume, AAC). About 25 minutes for an 8-minute video, run in the background and polled.

## Tool chain
1. **Research and scripting:** web search and fetch, vidIQ keyword data. Every number must come from a source opened in that run, with a source list.
2. **Voiceover:** ElevenLabs (voice Julia, model eleven_v4). One speech call per clip, one generation each, never retry (a retry charges twice). About 1 character per credit.
3. **Video:** own React/ffmpeg renderer with characters, scenes and captions.
4. **Hosting:** GitHub raw URLs.
5. **Posting:** Buffer. Shorts go to Instagram, YouTube, X and TikTok with one shared due time. Long-form goes to YouTube as a private upload.
6. **YouTube optimisation:** vidIQ. Sets title, description with chapters, tags, thumbnail and publishAt (UTC). Scores titles and thumbnails. It cannot start YouTube's Test & compare; the owner starts that in Studio.
7. **Automation:** a nightly scheduled task with push notifications.

## Costs and limits seen so far
- ElevenLabs Starter: 37,387 characters a month. A Short is about 650; a long video about 6,700. One long video a day needs roughly 200k a month, far above Starter.
- vidIQ: 2,000 credits a month. Thumbnail scoring and metadata updates are 5 each; AI thumbnails 22.
- The shell can only reach GitHub, raw.githubusercontent.com, ElevenLabs and a few asset hosts. YouTube is not reachable from it.
- vidIQ's scoring gave the first "exciting" long-form thumbnail 33/100, so thumbnails need iteration and real A/B data.

## What must change for clients
- Separate accounts per client (Buffer, vidIQ, ElevenLabs, GitHub), or an agency setup that keeps each client's channels apart.
- Per-client brand kit: colours, characters, voice, tone, content rules. The Diik rules (non-explicit, no brand names, no dosing, no cure claims, sourced numbers, a "not medical advice" line) are specific to a health app.
- Private repos or other hosting for client media; the public repo suits Diik only.
- Pricing that covers voice characters, vidIQ credits and render time.
- A human review step before publishing, plus monitoring and failure handling.

## Risks to settle
- Accuracy and liability for health, finance and legal clients.
- YouTube's rules on disclosing realistic synthetic content, and each tool's terms on commercial use and resale.
- Who owns scripts, voices, videos and the account logins.

## Open questions for the new chat
- Which clients and niches first?
- A fixed package (videos a week) or per-video pricing?
- Do clients connect their own accounts, or does this run through an agency account?
- How much human review, and who does it?
