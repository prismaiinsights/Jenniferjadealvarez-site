# Jennifer Jade Alvarez · Personal Brand Site

Plain HTML and CSS, with no build step and nothing to install. Vercel serves it as is.
Links use clean URLs like `/about`, which Vercel handles. Opening the HTML files straight from your computer will show the pages, but the menu links only work once it is on Vercel.

## Pages

| Page | File |
|---|---|
| Home (with salon marketing FAQ) | `index.html` |
| Work With Me (Volume Accelerator, PRISM, Insight Insiders) | `work-with-me.html` |
| Speaking (Leads to Loyalty) | `speaking.html` |
| Podcast | `podcast.html` |
| About / Bio | `about.html` |
| The Sunday Edit (blog) | `sunday-edit.html` |
| Blog posts | one `.html` file per post, in the main folder (its web address is `/sunday-edit/posts/` plus the file name) |

## Change a link

All links are written straight into the HTML, so Google and AI assistants can read them.
To change one, search the whole folder for the old link and replace it with the new one (in VS Code: Cmd+Shift+H).

**Still to fill in:**
- Nothing right now. The Volume Accelerator buttons go to accelerator.prismaiinsights.com.

## Write a new Sunday Edit post

1. Copy `_template.html` and rename it, for example `new-year-new-rhythm.html`
2. Replace the title, date, description and writing. Delete the `noindex` line.
3. In `sunday-edit.html`, copy one `<a class="post-card">` block, paste it at the top of the list, and update it.
4. Add the new page to `sitemap.xml`.

## Add a podcast episode

In `podcast.html`, copy one `<a class="episode">` block, paste it at the top, and update the title and Spotify link.

## Photos

Everything lives in one folder with no subfolders, so you can drag the whole thing into GitHub from Safari. Photos are sized for the web (all under 220 KB).

Wide photos for the full-screen heroes and home panels (1920 x 1080):

| File | Used on | Original |
|---|---|---|
| `hero-jennifer-alvarez-home.jpg` | Home hero | #327 |
| `hero-jennifer-alvarez-about.jpg` | About hero | #466 |
| `hero-salon-marketing-coaching.jpg` | Work With Me hero | #414 |
| `hero-beauty-business-podcast.jpg` | Podcast hero (tall, 1167 x 1750) | #311 |
| `hero-the-sunday-edit.jpg` | Sunday Edit hero | #457 |
| `panel-volume-accelerator.jpg` | Home, Volume Accelerator panel | #324 |
| `panel-prism-ai-insights.jpg` | Home, PRISM panel | #417 |
| `panel-podcast.jpg` | Home, podcast panel | #320 |
| `feature-sunday-edit.jpg` | Home, latest post feature | #461 |

Portrait photos (used in the "Meet Jennifer" grid on Home and inside pages):

| File | Used on | Original |
|---|---|---|
| `jennifer-alvarez-salon-marketing-coach.jpg` | Home portraits | #451 |
| `og-jennifer-alvarez.jpg` | Link previews on social and text | #451 |
| `jennifer-alvarez-salon-owner.jpg` | Home portraits (Salon owner) | White suit on a stool by the window (you sent it directly) |
| `jennifer-alvarez-volume-accelerator.jpg` | Home portraits, Work With Me PRISM section | #96 |
| `beauty-business-game-changer-podcast-host.jpg` | Home portraits, Podcast | #309 |
| `jennifer-alvarez-about.jpg` | Home portraits, About story | #372 |
| `the-sunday-edit-jennifer-alvarez.jpg` | Home portraits, Sunday Edit post | #284 |
| `jennifer-alvarez-headshot.jpg` | Schema (Google's picture of you) | #94 |

**If the words cover your face:** add `cine--right` to the hero's `<section class="cine ...">` and the words move to the right side. To aim the photo at your face, set `style="--focus: 30% 20%; --focus-m: 30% 20%"` on its `<img class="cine__media">` (`--focus` is computers, `--focus-m` is phones; first number is left to right, second is top to bottom). On phones the photo always sits above the words.

### Videos

| File | Used on | Shape |
|---|---|---|
| `jennifer-alvarez-on-stage.mp4` | Speaking hero, Home speaking panel | Wide (16:9) |
| `jennifer-alvarez-at-salon-industry-event.mp4` | Speaking, "In the room" | Wide (16:9) |
| `jennifer-alvarez-event-walk.mp4` | Speaking, "In the room" reel | Tall (9:16) |
| `jennifer-alvarez-event-laugh.mp4` | Speaking, "In the room" reel | Tall (9:16) |
| `jennifer-alvarez-event-fire-pit.mp4` | Speaking, "In the room" reel | Tall (9:16) |

`jennifer-alvarez-on-stage.mp4` (Speaking hero and Home speaking panel) is a silent 16-second loop cut from the full Data-Driven Salon Summit 2026 talk. Put the full talk on YouTube, and it can be embedded on the Speaking page.

Each video has a matching `.jpg` with the same name. That picture shows while the video loads and on phones in low-power mode.

## Swap a photo or video yourself

**The easy way: replace the file and keep the name.** Nothing else on the site needs to change.

1. Pick your new photo and find the file it replaces in the tables above.
2. Match the shape:
   - Files starting with `hero-`, `panel-` or `feature-` are **wide** (landscape). Export at 1920 px wide.
   - All other photos are **tall** (portrait, 4:5). Export at 1000 px wide.
   - Save as JPG at about 70 to 80% quality so each one is under 300 KB. Big photos make the site slow, and Google notices.
3. Rename your new file to the **exact same name** as the old one, including lowercase and dashes.
4. On GitHub, click **Add file > Upload files**, drop your file in, and click **Commit changes**. It replaces the old one. Vercel updates the live site in about a minute.

For a video: use an MP4 with no sound, 5 to 15 seconds long, under 3 MB. Replace the matching `.jpg` too, with a still from the new video.

**The other way: use a new file name.** Upload the new file, then search the page's `.html` file for the old file name and change it to the new one. Also update the `alt="..."` text next to it so it describes the new photo (Google and screen readers read it).

After you swap a hero photo, check the page on your phone. If your face ends up behind the headline, use the `--focus` trick above to slide the photo over.

The "speaker at" logos are the `.svg` files. To add a new one, drop the logo file in the main folder and copy one of the logo lines on the About page.

## SEO, AEO and schema: what is built in

- **Titles and descriptions** on every page, written around "salon and spa marketing educator"
- **Schema (JSON-LD)** that tells Google and AI assistants who you are:
  - `Person`: you, your title, topics you know, and your social profiles
  - `Organization`: PRISM AI Insights, with you as founder
  - `Service`: The Volume Accelerator
  - `PodcastSeries` with all 10 episodes
  - `Blog` and `BlogPosting` for The Sunday Edit
  - `FAQPage` on Home and Work With Me
  - `ProfilePage` on About, and breadcrumbs on every inner page
- **AEO (answer engines like ChatGPT, Perplexity and Google AI Overviews):** short FAQ answers to the questions salon owners actually ask, plus `llms.txt`, a plain summary written for AI assistants
- **`robots.txt`** welcomes search and AI crawlers. **`sitemap.xml`** lists every page.
- **Open Graph images**, so links look polished when shared
- Clean URLs (`/about`, not `/about.html`), one H1 per page, descriptive alt text on every photo

### After you go live
1. Add the site to **Google Search Console** (search.google.com/search-console), verify the domain, and submit `https://jenniferjadealvarez.com/sitemap.xml`
2. Do the same in **Bing Webmaster Tools**. ChatGPT search uses Bing's index.
3. Test the schema at **search.google.com/test/rich-results**
4. Add `jenniferjadealvarez.com` to your Instagram, TikTok, Facebook and Spotify profiles. Those links back to the site help Google connect them to you.

## Put it on GitHub

1. Create a new empty repository on github.com (for example `jenniferjadealvarez-site`)
2. In this folder, run:

```bash
git init && git add . && git commit -m "First version of the site"
```

```bash
git branch -M main && git remote add origin https://github.com/YOUR-USERNAME/jenniferjadealvarez-site.git && git push -u origin main
```

## Deploy on Vercel

1. Go to vercel.com, choose **Add New > Project**, and import the GitHub repo
2. Framework preset: **Other**. Leave the build command and output directory empty.
3. Click **Deploy**
4. To use your domain: **Project > Settings > Domains**, add `jenniferjadealvarez.com`, and follow the DNS steps Vercel shows

After that, every push to GitHub updates the live site on its own.

## Brand

Layout follows the Refined Beauty site: full-screen photo heroes with the headline bottom left, a centered JENNIFER | ALVAREZ wordmark in the header, home sections that slide over each other as you scroll, square buttons, thin lines instead of boxes, a "Book a call" bar that appears after you scroll, and a giant wordmark in the footer.

From the Brand Direction V1 moodboard (Dec 2026):
Antique Ivory `#F5F0E6` · Champagne `#E6DFCF` · Heritage Oxblood `#4C080C` · Charcoal `#1E1B1C` · Champagne Gold `#D8C587`
Type: Playfair Display, Montserrat, and Pinyon Script standing in for Symphony (Symphony is not on Google Fonts. If you have a web license, add it in `style.css` under `--script`.)
