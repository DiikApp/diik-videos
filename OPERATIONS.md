# Diik daily video runbook

Goal: every run makes **3 new videos**, publishes them to this public repo, and queues each on **4 Buffer channels** (Instagram, YouTube, X, TikTok). Nobody is available to approve anything: decide, act, log. Never stop to ask. If a step fails, log it in STATUS.md, skip what cannot be done, and finish what can.

Product: Diik.app, a discreet, evidence-led men's sexual health app (six stages: 1 lifestyle, 2 nutrition & supplements, 3 mind & relationship, 4 testing, 5 medical treatments, 6 procedures; plus 1:1 coach calls). Brand purple #6a3591, yellow accent. Audience: men with erectile difficulties. The goal is attention-grabbing, slightly provocative hooks that drive comments, but always honest.

## Hard content rules
- The hook scene must SAY and SHOW the words "erectile dysfunction" (narration text and the on-screen `h` lines).
- Evidence-led: every number must come from a source you opened this run (WebSearch/WebFetch). Name the source type on screen (`foot`): study, size, and design ("Observational: a link, not proof", "Small trial of 24 men"). Say "linked to", never "causes", unless a trial shows it. No invented statistics, no rounding up.
- Never give dosing, never name prescription drug brands, never promise cures, never tell people to stop medication. Action scene should point to practical, safe steps or "ask your doctor". Captions end with "General information, not medical advice."
- Tasteful, non-explicit. No graphic anatomy or sexual detail. No images of people.
- Do not claim Diik treats or cures anything. Soft CTA only: "diik.app".

## Run procedure
1. **Setup**: `mcp__claude-code-remote__add_repo` owner DiikApp, repo diik-videos, access push. Run the clone command it returns (into the working directory), then `register_repo_root`. If add_repo is unavailable or the repo is already present, just `git clone https://github.com/DiikApp/diik-videos` (public) or use the existing clone, `git pull --rebase origin main`, and push normally (pushing worked in the 2026-11-29 trial). `cd diik-videos && bash tools/setup.sh` (checks chrome/ffmpeg/fonts and that audio/music.mp3 exists). The music is an original track committed in the repo: do not replace it with third-party music.
2. **State check**: read STATUS.md tail and topics.json. Pick the first 3 topics with status "todo". If a topic's audio folder `audio/<id>/` already has all 5 mp3 files, reuse it (do NOT pay for narration twice). Check Buffer for existing posts for that video URL before posting (list_posts, status scheduled, look for `<id>.mp4`): never double-post.
3. **Queue depth guard**: with Buffer list_posts (get the organization id from get_account: use organizations[0].id, which is NOT the same as the account id), if one channel already has more than 21 scheduled (unsent) posts, make no new videos this run and log it.
4. **ElevenLabs credit check**: `account_get_usage`. Per video ~350-450 characters. Remaining = character_limit - character_count. If remaining < 1,800, make only as many videos as fit; if remaining < 500 make none. Whenever remaining < 6,000, put "ELEVENLABS LOW: <n> characters left, resets <date>" at the top of the final message and in STATUS.md, and send PushNotification if available.
5. **For each topic**:
   a. Research: WebSearch (and WebFetch the study page) for the `check` items. Pick one headline stat with a clear source. Note source URL and caveat.
   b. Write `scripts/<id>.json` (copy `scripts/_template.json`). Narration: five scenes, Julia reads it, about 25-31 s total, 350-450 characters:
      - hook (about 4-5 s): question containing "erectile dysfunction" + a teaser line.
      - mech (4-6 s): one plain-language why-it-works sentence.
      - stat (6-9 s): the sourced headline number, study name/size, honest caveat.
      - action (5-6 s): 3 short practical steps.
      - cta (4-5 s): a comment-driving question (+ "Tell me below.").
      Length control: total narration 330-420 characters (stat scene <= 130 characters, others <= 80); estimate about 15 characters per second, so the video lands at 25-33 s. Count characters BEFORE paying for audio and trim if over. The first trial produced 34-37 s videos from 420-435 characters: trim harder.
      Write numbers as words that read naturally ("41 percent"). Avoid abbreviations Julia may mispronounce; write "E D" only if "ED" misreads (it reads fine as "ED" usually).
   c. Narration audio (costs credits; once per clip, never retry-generate): for each scene call `mcp__ElevenLabs__creative_generate_speech` with flow_id `IS4WG48tUntALko7ZF8Z`, voice_id `Bsa1HP3wF8JGRzGouFEa` (Julia), model_id `eleven_v4`, generations_count 1, prompt = scene text. Wait for completion with `creative_get_flow_run_status` (flow_id + session_ids). Then `creative_get_flow_node` (node_id from the generate result) to get the newest generation_id, then `creative_get_generations` (flow_id, generation_ids) to get `full_res_url`. `curl -sSL -o audio/<id>/<scene>.mp3 "<full_res_url>"` (host elevenlabsusercontent.com is on the allowlist). Scenes are named hook, mech, stat, action, cta. Verify each file with ffprobe (duration 3-10 s). Signed URLs expire in about 2 hours: download right away.
   d. `node tools/build.js scripts/<id>.json` (measures clips, resolves narration-synced timings, writes render/configs/<id>.json).
   e. Layout check (cheap): `PREVIEW=2,7,13,20,26 node render/render.js render/configs/<id>.json` then `tools/contact.sh <id>` then Read the /tmp/contact_<id>.jpg image. Fix any text that wraps badly, overlaps, runs off screen, or shows an overlong number. Re-run build and preview until clean (max 3 passes). Choose preview times inside each scene (the build output prints scene lengths; pick a late time in each scene).
   f. Full render, ONE VIDEO AT A TIME (parallel renders time out), about 1-2 minutes each: `node render/render.js render/configs/<id>.json` -> videos/<id>.mp4. Verify with ffprobe: 1080x1920, duration 25-33 s, audio stream present. Then `rm -rf /tmp/frames_<id>`.
6. **Publish**: `git add -A && git commit -m "Add <ids>" && git push origin main` (end the commit message with the attribution lines from the session's system reminder). Then for each mp4 poll `curl -sI https://raw.githubusercontent.com/DiikApp/diik-videos/main/videos/<id>.mp4` until HTTP 200 (retry for up to 2 minutes).
7. **Queue in Buffer** (organization from get_account; timezone Europe/London). **All 4 channels must post the same video at the SAME time.** Use fixed daily slots 08:30, 13:00 and 19:30 London time. Find the latest scheduled post time (list_posts status scheduled, sort dueAt desc, first 1; scheduled = not yet sent), then give the 3 new videos the next 3 slots after it, in order (08:30 -> 13:00 -> 19:30 -> next day 08:30). Build dueAt with the London UTC offset for that date (+00:00 in winter, +01:00 during British Summer Time, 29 Mar - 25 Oct). Every video: 4 `create_post` calls with the SAME dueAt, mode `customScheduled`, schedulingType `automatic`, assets `[{video:{url:<raw url>}}]`:
   - Instagram 6b0ac39e8541f09ecbd24aba: metadata.instagram {type "reel", shouldShareToFeed true}. Text: caption below, with hashtags.
   - YouTube 6b0afd1d8541f09ecbd533e5: metadata.youtube {type "short", title (hook question, <= 90 chars), categoryId "27", isAiGenerated true}. Text: 1-3 sentences, no hashtags.
   - X 6b0afcde8541f09ecbd52b69: text only <= 280 chars (the video asset is attached too). No hashtags.
   - TikTok 6b0b660c8541f09ecbdb8f6d: metadata.tiktok {title: hook question}. Text: short caption + 3 hashtags.
   Then confirm with `list_posts` (status scheduled, channel ids, dueAt) that all 12 are in with matching times per video. If a post lands as draft, fix it with `edit_post` mode customScheduled + dueAt, saveToDraft false. If a create call errors, retry once, then log it.
   Caption template (Instagram): `<hook question> <teaser>\n\n<one-line sourced finding + study size/design>. <caveat>. <short action>\n\n<comment question>\n\nDiscreet, evidence-led guidance: diik.app\nGeneral information, not medical advice.\n\n#erectiledysfunction #menshealth #<topic> #<topic2>`. See docs/caption-examples.md.
8. **Finish**: set each topic's status to "queued" in topics.json, append a block to STATUS.md (date, 3 video ids, sources used, ElevenLabs characters remaining, any problems, queue depth), commit and push. If fewer than 6 topics remain "todo", append 6 new topics to topics.json following the stage order (see _readme there). Final message: 3-5 lines: videos made, ElevenLabs characters left, any problems. Put warnings first.

## Story-hook test (from 2026-12-02, runs until 7 story Shorts are live)
One of the 3 videos each run, always the SECOND (13:00 slot), opens with a short fictional vignette instead of a plain question. The other two stay in the normal format. Everything else (sourced stat, caveat, action, CTA, design, renderer) is unchanged. Purpose: test whether story hooks keep viewers past the first seconds (TikTok average watch time was 1-2 s).
- Hook scene (up to about 110 characters, about 7 s; shorten the other scenes so the total stays 330-420 characters): one or two sentences about an invented man in an everyday situation (supplement aisle at 11 pm, GP waiting room, walking the dog, scrolling at midnight), and the narration must still say "erectile dysfunction". Show "Fictional example" as a small soft line (size 50, colour s) in the hook. Keep the on-screen `h` lines.
- The stat scene must pivot to the evidence in its first words ("Here's what the research found.") and carry the normal sourced number, study size/design and caveat.
- Hard limits: the character is fictional and unnamed or given a plain first name; never a before/after, never an outcome ("and it worked"), never implies that his experience is typical, no brand names, no prescription drugs, nothing in a bedroom, no sexual detail, no images of people (text-only kinetic style as usual). It is a hook, not a testimonial: the evidence carries every claim.
- Log it: in STATUS.md write `story: <id>` for that run. When 7 story Shorts are live, compare their views and average watch time (Buffer list_posts includeMetrics) with the other Shorts on the same platforms and report the result at the top of the final message. Do not drop or change the format before then.

## Long-form video (1 per week, Sundays; NOT part of the nightly run)
Long-form is made interactively in the owner's chat, not by the nightly task: each video needs new scenes in render/Long.jsx and a hand-written script. The nightly run does not make or upload long-form. Rules for when it is made (about 6,700 ElevenLabs characters, 16:9 at 1920x1080, about 8 min, tools/make_long_cfg.js + render/render_long.js, narration by Julia, upload as a private YouTube post through Buffer, then title/description/tags/thumbnail/publishAt via vidIQ, thumbnail A/B per docs/long-form-ab-testing.md):
- One per week, scheduled to go public on a Monday so it does not share a day with the Sunday upload; keep daily YouTube uploads (Shorts + long, counted when uploaded) at 4 or fewer, because the channel hit "daily posting limit reached" on 2026-11-30.
- Check ElevenLabs remaining first; skip and log if under 8,000 characters.
- Always `isAiGenerated: true` on the YouTube post. The owner answers Yes to the AI use question in Studio if it is not carried over.

## Scene layout cheat sheet (1080x1920, text area x 70-1010)
- Line format `[text, fontSize, colour, say-phrase, marginTop?]`. Colours: i (ink/white), y (yellow), l (lilac), s (soft grey). Use `§` inside a string to make the part after it yellow.
- Approx. max characters per line: font 132 -> 14, 100 -> 18, 84 -> 22, 64 -> 28, 60 -> 30, 50 -> 36. Break long text into several lines (one array entry per line).
- A *say-phrase* is a snippet of that scene's narration; the line appears when the narrator reaches that point. It must appear verbatim (case-insensitive) in that scene's narration text, otherwise the build fails.
- Hook (scene h): 3-4 lines, `ht` 660 top. The words "erectile" and "dysfunction?" in yellow at 132.
- Mech (scene m): 2 big lines (100) + one soft sentence (50). `mv` picks the visual: bars (columns shrinking), flow (dots in a vessel), rings (pulses), bubbles (rising dots), arteries (heart vs penile artery, only for the heart topic). Set `vd` (say-phrase when the visual starts), `brk` 99 (no break).
- Stat (scene s): 2-3 intro lines (64), then a number `n` (e.g. [41], or a range [10,15]) with `suf` ("%", "x"), `dec` (0 or 1), `nfs` 300 (use 190 for ranges like 10-15 so it fits), `nd` say-phrase for when it counts up, `sa` lines below, optional comparison bars `sb` [[label, relative length 0-1, "l"|"y"]] with `bd` (when bars grow), `foot` source/design line with `fd`.
  Keep the number short (<= 3 digits plus suffix). Big counts (22,086 men) go in the intro lines or footnote, not in the number.
- Action (scene a): headline (100) + 3 pill items `p` [[label, say-phrase], ...] (max 3, label <= 18 chars).
- CTA (scene c): comment-driving question (2 lines at 100) + lilac line (76) "Tell me below."; the diik.app button and the stage label are automatic (`stageLabel` text: "Stage N of 6: <name>"; stage names: 1 "discreet, evidence-led guidance", 2 "nutrition and supplements", 3 "mind and relationship", 4 "get tested properly", 5 "medical treatments", 6 "final options").

## Design system (do not change)
Ground #1D1523, lilac #D4A7FC, yellow #FFD23F, ink #F7F3FC, brand button #6a3591, Inter 500, moon logo + "Diik" top-left, drifting radial glow. Music: audio/music.mp3 (original ambient track, generated by tools/make_music.py, no licence issues) at 9% volume under the voice.

## Reliability notes
- Fresh sessions have no state: everything needed is in this repo, including the music.
- Never regenerate narration that already exists in audio/<id>/.
- Keep tool output small (usage matters): do not print big JSON, do not read more than one contact sheet per pass.
- Do not edit existing videos in videos/ or posts already queued unless fixing an error.
- Buffer rate limits are shared; batch calls but do not loop-retry.

## AI disclosure
The narration is a realistic synthetic voice (ElevenLabs). Per the owner, mark AI use on YouTube only: set `isAiGenerated: true` in the YouTube metadata on every YouTube post (Shorts and long-form). Do not set it on Instagram, TikTok or X. For long-form uploads, the owner answers Yes to the "AI use" question in YouTube Studio if it is not carried over.
