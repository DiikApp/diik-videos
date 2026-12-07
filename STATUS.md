# Status log (newest last). Each daily run appends one block.

## 2026-11-29 setup
- Stage 1 videos 1-6 rendered and queued on all 4 channels (24 posts). Daily automation set up; first runs start from topics.json.
- ElevenLabs Starter: 1,161 / 37,387 characters used (resets 2026-12-28). Roughly 350-450 characters per video.

## 2026-11-29 daily run
- Videos (queued on IG, YouTube, X, TikTok = 12 posts, all status scheduled): diik-stage2-mediterranean-diet (34.2 s), diik-stage2-l-citrulline (36.8 s), diik-stage2-testosterone-boosters (31.1 s).
- Sources opened: Esposito 2004 JAMA via EurekAlert press release + Medline record (110 obese men, 17/55 vs 3/55 IIEF>=22, P=.001); Cormio 2011 Urology abstract (em-consulte) + VIDAL (24 men, 12/24 vs 2/24); Clemesha 2019 WJMH via SMSNA + ScienceDaily (50 products, 90% claimed, 24.8% supported).
- Problems: beetroot topic skipped (no human ED trial with results; Healthline says no studies; NCT04116060 has no results) and replaced by testosterone-boosters. PubMed/PMC fetches blocked, used secondary pages. Two videos are 34.2 s and 36.8 s (target 25-33): narration was generated once and not regenerated. The Esposito trial was diet + exercise weight loss, not specifically Mediterranean; the video says "diet and exercise". Parallel renders time out: render one at a time. Add_repo tool was not available; repo was already cloned.
- ElevenLabs: 1,161 + 1,244 chars used this run is ~2,405 / 37,387 (about 34,980 left, resets 2026-12-28). Queue depth about 9 posts per channel.

## 2026-11-29 evening, schedule sync
- All pending posts re-timed so every video goes out on all 4 channels at the same time (customScheduled). Slots: 08:30, 13:00, 19:30 London. V1 X+TikTok 20:55 tonight; V2 IG/X/TikTok 22:03 tonight (its YouTube post had already gone at 20:11).
- Plan: Nov 30 08:30 walking, 13:00 smoking-alcohol, 19:30 kegels; Dec 1 08:30 heart-signal, 13:00 mediterranean-diet, 19:30 l-citrulline; Dec 2 08:30 testosterone-boosters. Next free slot: Dec 2 13:00.

## 2026-11-30 daily run
- Videos (IG, YouTube, X, TikTok = 8 posts, all scheduled, same time per video): diik-stage1-weight-belly-fat (33.4 s) Dec 2 13:00 London; diik-stage2-vitamin-d (32.2 s) Dec 2 19:30 London. Only 2 of 3 made.
- Sources opened: Pizzol 2020 Rev Endocr Metab Disord meta-analysis via UroToday abstract (45 studies, 42,489 men, obesity OR 1.60, CI 1.29-1.98); Crafa 2020 Nutrients meta-analysis, PubMed + PMC full text (8 cross-sectional studies, 4,055 men, low quality).
- Problems: tongkat-ali skipped (PubMed fetch blocked, no abstract opened); performance-anxiety replacement skipped (PMC reCAPTCHA). Beetroot still skipped. Vitamin D video covers vitamin D only, no zinc claim. Local git was detached HEAD: pushed with HEAD:main. add_repo tool unavailable; repo already cloned.
- ElevenLabs: 774 characters used this run; about 26,985 left of 37,387 (resets about 2026-12-28). Queue depth about 10 posts per channel; next free slot Dec 3 08:30.

## 2026-12-01 daily run
- Videos (IG, YouTube, X, TikTok = 12 posts, all scheduled, same time per video, London = UTC in winter): diik-stage2-tongkat-ali (28.4 s) Dec 3 08:30; diik-stage3-performance-anxiety (30.3 s) Dec 3 13:00; diik-stage3-young-men (30.4 s) Dec 3 19:30. Next free slot: Dec 4 08:30.
- Sources opened: tongkat ali = BVS record of Chinese Journal of Natural Medicines 2017 systematic review abstract (11 of 150 articles included, 7 positive, 4 not; abstract gives no quality rating or participant count; video says "7 of 11 reported benefit for male sexual problems", not ED-specific); anxiety = MIMS news report of Int J Impot Res 2022 systematic review (median ED prevalence 20.0%, range 0-85%, high heterogeneity); young men = Psychology Today (S. H. Murray, 2019) citing Capogrosso J Sex Med 2013 (429 consecutive clinic men, 25% under 40).
- Problems: PubMed/PMC/UroToday fetches refused (permission/provenance), News24 robots-blocked; used secondary pages, so numbers are second-hand. Beetroot skipped again (no human trial results found). Tongkat ali and anxiety figures come from abstracts/news summaries only. add_repo tool unavailable; repo already cloned.
- ElevenLabs: 1,056 characters used this run; about 25,929 left of 37,387 (resets 2026-12-28). Queue depth about 9 posts per channel.

## 2026-12-01 owner decisions
- Long-form: 1 per week (Sundays, made in chat, not by the nightly run). Video #1 (long-ed-every-treatment) went public 2026-11-30 17:00 UTC; the thumbnail A/B test (A3 vs vidIQ AI thumbnail) is running in Studio, about 13 days left from 2026-12-01.
- Story-hook test starts with the next nightly run: second video of each run uses a story hook (see OPERATIONS.md). First story Short will be the 13:00 slot on 2026-12-04 (queue is full to 2026-12-03 19:30).
- Owner will upgrade ElevenLabs when closer to the limit. At current pace (3 Shorts/day, about 1,000 characters/day) about 25,900 characters last roughly 25 days; warn when under 6,000.
- 2026-11-30 13:00 smoking-alcohol YouTube post failed (YouTube daily upload cap); IG/TikTok/X posted. Re-post on YouTube when a slot allows.

## 2026-12-02 daily run
- Videos (IG, YouTube, X, TikTok = 12 posts, all scheduled, same time per video, London = UTC): diik-stage3-sensate-focus (27.6 s) Dec 4 08:30; diik-stage3-talk-partner (28.4 s) Dec 4 13:00; diik-stage3-cbt (29.4 s) Dec 4 19:30. Next free slot: Dec 5 08:30. story: diik-stage3-talk-partner (fictional "Dan" hook, story-hook test #1).
- Sources opened: Cochrane CD004825 psychosocial interventions for ED (11 trials, 398 men; group psychotherapy vs waiting list RR 0.40, N=100, so "about 60 percent" lower chance ED persisted; older trials, searched to 2007); PubMed 1580787 sex therapy for ED (36 couples, 69.4% positive outcome, abstract does not mention sensate focus, no control group); PMC8766276 ESSM 2021 position statement (sensate focus definition only, no outcome numbers); PMC4476400 Badr & Carmack Taylor 2009 (116 couples coping with prostate cancer, cross-sectional, worse erections linked to more mutual avoidance of open discussion).
- Problems: no study with outcome numbers for sensate focus itself, so the video states the 69% is sex therapy in general. The partner video uses a prostate-cancer couples sample (stated in the footnote). Beetroot topic marked skipped in topics.json (no human trial results found in 4 runs). add_repo tool unavailable; repo already cloned.
- ElevenLabs: 1,018 characters used this run; about 24,911 left of 37,387 (resets about 2026-12-28). Queue depth about 12 posts per channel.

## 2026-12-03 daily run
- Videos (IG, YouTube, X, TikTok = 12 posts, all scheduled, same time per video, London = UTC): diik-stage3-breathing (30.0 s) Dec 5 08:30; diik-stage4-blood-tests (28.1 s) Dec 5 13:00; diik-stage4-low-testosterone (29.3 s) Dec 5 19:30. Next free slot: Dec 6 08:30. story: diik-stage4-blood-tests (fictional "Sam" hook, story-hook test #2).
- Sources opened: PMC9828383 Sci Rep 2023 breathwork meta-analysis (20 RCTs for anxiety, g = -0.32, CI -0.48 to -0.16; breathwork in general, not slow breathing only, not ED; moderate risk of bias); AAFP 2010 "Management of Erectile Dysfunction" (recommended initial tests: fasting glucose, lipid panel, TSH, morning total testosterone; hypogonadism <300 ng/dL in 5-10 percent of men with ED; type 2 diabetes threefold ED risk).
- Problems: no ED-specific breathing study, so the breathing video says "not tested for ED itself". Blood-tests and low-T videos both rest on one secondary review article (AAFP 2010, dated); AUA testosterone guideline fetch returned only an abstract with no threshold. WebSearch returned links only, so figures come from WebFetch of those pages. add_repo tool unavailable; repo already cloned. Posts confirmed from create_post responses (all status scheduled), no separate list_posts pass.
- ElevenLabs: 1,088 characters used this run; about 23,823 left of 37,387 (resets 2026-12-28). Queue depth about 15 posts per channel.

## 2026-12-04 daily run
- WARNING: TikTok post for diik-stage2-tongkat-ali (due Dec 3 08:30) has status error ("media ... hit some delays while processing"). Not retried (owner to retry in Buffer). The Nov 30 smoking-alcohol YouTube post also still shows error (daily limit).
- Videos (IG, YouTube, X, TikTok = 12 posts, confirmed with list_posts, all scheduled, London = UTC): diik-stage4-diabetes (28.9 s) Dec 6 08:30; diik-stage4-blood-pressure (26.6 s) Dec 6 13:00; diik-stage4-sleep-apnea (28.7 s) Dec 6 19:30. Next free slot: Dec 7 08:30. story: diik-stage4-blood-pressure (fictional "Tom" hook, story-hook test #3).
- Sources opened: diabetes = MDedge summary of the 145-study meta-analysis (88,755 men; 52.5% is the publication-bias-adjusted figure) + CDC "Diabetes and Men" (warning sign, nerve/vessel damage); blood pressure = BVS record of Cardiovasc Drugs Ther 2022 network meta-analysis (25 studies, 7,784 patients, 16 pooled) + Springer Endocrine 2024 review (beta blockers; some older drugs/diuretics show mixed signals); sleep apnea = PubMed 26395783 abstract (9 studies, ED RR 1.82) + PMC10384051 (CPAP evidence inconclusive, so no CPAP claim made).
- Problems: PubMed 28722225 hit reCAPTCHA; two PMC fetches (PMC6082539, PMC11739250 first attempts) timed out on an unanswered permission request; used the sources above. The plain definition of sleep apnea and "high blood pressure itself can harm vessels" are general statements not checked against a page this run. add_repo tool unavailable; used the existing clone.
- ElevenLabs: 1,019 characters used this run; 22,804 left of 37,387 (resets 2026-12-28). Queue depth about 9 posts per channel (checked on YouTube).

## 2026-12-05 daily run
- Videos (IG, YouTube, X, TikTok = 12 posts, confirmed with list_posts, all scheduled, London = UTC): diik-stage5-pde5-how-they-work (28.7 s) Dec 7 08:30; diik-stage5-why-pills-fail (28.9 s) Dec 7 13:00; diik-stage5-fake-pills (27.9 s) Dec 7 19:30. Next free slot: Dec 8 08:30. story: diik-stage5-why-pills-fail (fictional "Mark" hook, story-hook test #4).
- Sources opened: how they work = JAMA Intern Med fullarticle 211714 (Fink 2002: 27 trials, 6,659 men; 57% vs 21% successful attempts in flexible-dose parallel trials; one drug) + PMC2699643 (stimulation required, nitrates contraindicated); why pills fail = HCPLive 2008-04 summary of Hatzichristou 2005 (100 non-responders, 56 using inappropriately, which includes not reaching the top dose; arousal, timing, high-fat meals) + nature.com 3901143 (Jiann 2004, not used on screen); fake pills = gov.uk MHRA press release 13 Feb 2026 (about 19.5 million doses seized 2021-2025, illegal/unlicensed).
- Problems: PubMed 15774252 and 12511117 hit browser checks; two bmcurol/Springer fetches timed out on unanswered permission requests; used the sources above. The why-pills-fail figure is second-hand (summary page). add_repo tool unavailable; used the existing clone.
- Still open from earlier runs: TikTok diik-stage2-tongkat-ali (Dec 3) and YouTube diik-stage1-smoking-alcohol (Nov 30) show status error; not retried (owner to retry in Buffer).
- ElevenLabs: 1,032 characters used this run; 21,772 left of 37,387 (resets 2026-12-28). Queue depth about 9 posts per channel.

## 2026-12-06 daily run
- Videos (IG, YouTube, X, TikTok = 12 posts, confirmed with list_posts, all scheduled, London = UTC): diik-stage5-vacuum-device (28.4 s) Dec 8 08:30; diik-stage5-shockwave (26.3 s) Dec 8 13:00; diik-stage5-trt (29.2 s) Dec 8 19:30. Next free slot: Dec 9 08:30. story: diik-stage5-shockwave (fictional "Ben" hook, story-hook test #5).
- Sources opened: vacuum = PMC1476026 (Montague, Rev Urol 2002; Sidi 1990 retrospective, 100 men, 68% overall satisfaction; side effects, anticoagulant caution, ring limit); shockwave = PMC12160600 (Future Sci OA 2025, 12 sham-controlled RCTs, IIEF-EF MD 2.28; article gives 882 and 862 men, so no participant count used) + PMC7968013 (Ther Adv Urol 2021 quoting AUA: investigational); TRT = PMC4971331 (Cunningham, JCEM 2016, 470 men 65+, low T and low libido, IIEF erectile domain +2.64 vs placebo) + AAFP 2021 p60 (ACP guideline: small benefit, long-term harms unclear).
- Problems: PubMed 8535721 fetch returned no abstract, so the vacuum figure is second-hand from the 2002 review. AUA position is quoted via a 2021 review, not checked against the current AUA guideline. "Sound waves aim to improve blood flow" is a general statement not checked against a page this run. add_repo tool unavailable; used the existing clone.
- Still open from earlier runs: TikTok diik-stage2-tongkat-ali (Dec 3) and YouTube diik-stage1-smoking-alcohol (Nov 30) show status error; not retried (owner to retry in Buffer).
- ElevenLabs: 1,019 characters used this run; 20,753 left of 37,387 (resets 2026-12-28). Queue depth about 9 posts per channel. 7 topics still todo.

## 2026-12-07 daily run
- Videos (IG, YouTube, X, TikTok = 12 posts, London = UTC): diik-stage5-injections (26.8 s) Dec 9 08:30; diik-stage6-implants (29.1 s) Dec 9 13:00; diik-stage6-implant-candidates (25.5 s) Dec 9 19:30. Next free slot: Dec 10 08:30. story: diik-stage6-implants (fictional "Tom" hook, story-hook test #6).
- Sources opened: injections = urotoday abstract of a systematic review of intracavernosal injectables (efficacy 54-100%, early discontinuation up to 38%, highest in months 3-6; review of mixed-quality studies, second-hand abstract page) + PMC5302379 (Bernie 2017, 175 men; not used on screen); implants = PMC10891389 (Transl Androl Urol 2024 narrative review, 76 publications; satisfaction at or above 75% for latest models; infection 0.7-8.3% for two-piece/malleable); candidates = same review (infection) + PMC6348436 (F1000Res 2019 review: reserved for those not responding to less invasive treatment; counselling important).
- Problems: PubMed pages returned no abstract; used the sources above. "Quick self-injection boosts blood flow" and "surgery places a device so a man can choose when" are general statements not checked against a page. add_repo tool unavailable; used the existing clone.
- ElevenLabs: about 1,017 characters used this run (account count was 16,634 at start); about 20,700 left of 37,387 (resets 2026-12-28).
