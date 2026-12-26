# Zenta Engineering (zentaengineering.com)

Daily work: DAILY_RUN.md. Videos: scripts/video/README.md and VIDEO_RUN.md. Writing rules: AUTHORING.md.

## Facebook and Instagram auto posting
- Every new live article is posted after each deploy to the Zenta Engineering Facebook Page (Page video) and its linked Instagram account (Reel, shared to feed). Every post is a video.
- Video: `public/videos/<slug>-9x16.mp4` upscaled to `public/social/<slug>.mp4` (1080x1920, H.264, AAC, max 90 s) with cover `public/social/<slug>-cover.jpg` (the 9x16 poster: title and full drawing; Facebook `thumb`, Instagram `cover_url`). No explainer video: a 12 s card video with the title and 3 key points. Made by `scripts/social/make_media.py` before the build, so it is live at `https://zentaengineering.com/social/<slug>.mp4`. `public/social/` is gitignored and kept in the Actions cache for 30 days.
- Caption (`scripts/social/common.py`): title, description, 3 key points with ✅ (the video spec steps), article link on Facebook, "Full article: link in bio" on Instagram, spec hashtags plus #ZentaEngineering. No em or en dashes.
- Which articles: `scripts/social/new_articles.py` (added in the push, or pubDate today on scheduled runs; live ones only). Max 5 per deploy, 20 s apart. `scripts/social/post.py` skips any article already in the last 50 posts.
- Workflows: deploy.yml (steps "Make social media for new articles" and "Post new articles to Facebook and Instagram", both continue-on-error), "Post articles to Facebook and Instagram (manual)" (social-post.yml: slugs, where), "Facebook and Instagram connection check" (social-check.yml, read only).
- Accounts: Facebook Page "Zenta Engineering" (id 1414176301779848), Instagram @zenta.engineering. First test post 2 Dec 2026 (weibull-analysis).
- Secrets: ZE_FB_PAGE_ID, ZE_FB_PAGE_TOKEN (Page token from Meta app BRANDELLA, scopes pages_manage_posts, pages_read_engagement, pages_show_list, instagram_basic, instagram_content_publish). Posting is skipped quietly while they are missing. Never print or paste tokens.
- Local test: `python3 scripts/social/make_media.py <slug>` and `python3 scripts/social/post.py --dry-run <slug>`.

## E-books shop
- /ebooks/ is live since 26 Dec 2026 with 15 paid books, sold on Topmate (topmate.io/santaji_gadepatil). Links and launch date: `src/data/ebooks.ts`. Book pages open 2 per day in RELEASE order by the scheduled deploys; the last one opens on 2 Jan 2027.
- Never commit the full PDFs, manuscripts or the signature image. Only the free samples in `public/ebooks/samples/` are public.
