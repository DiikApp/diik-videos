# Long-form thumbnail and title A/B testing

Goal: every long video gets 2 thumbnails (3 where the idea allows) and the winner is chosen by YouTube click-through data, not by vidIQ's score (illustrations score 21-25 there; vidIQ's own AI thumbnails score 94, which is not evidence of higher click-through).

## Per video
1. Make 2 illustrated variants in render/Thumb.jsx (different hook text and character expression, same brand look). Optional third: one vidIQ AI thumbnail (22 credits) once the user has approved how it looks.
2. Upload via Buffer as private, then vidIQ: vidiq_update_video (title, description, tags, privacy private, publishAt), vidiq_update_video_thumbnail with variant 1 (JPEG under 2 MB; raw GitHub URL works).
3. Start the test in YouTube Studio: Content > video > Thumbnail > Test & compare, upload variants 2 and 3. YouTube picks the winner on watch-time share. Claude and vidIQ cannot start, stop or edit these tests; vidIQ can only read results (vidiq_youtube_ab_test_list, vidiq_channel_analytics_extended needs the vidIQ browser extension).
4. After the test ends, record the winner and why in STATUS.md, and make the next video's variants resemble the winner.

## If the user does not run the YouTube test
Fallback is a manual swap: variant 1 for the first 48 hours, then variant 2 via vidiq_update_video_thumbnail for the next 48 hours, compare impressions click-through from vidiq_channel_analytics_extended. Weaker, because audiences differ by day.

## Rules
- Non-explicit; text is "Erectile dysfunction" plus a hook of 2-4 words; no drug brands; no cure claims.
- One focal character with a clear expression, big outlined text, yellow/red accents, brand purple.
