# AI Advent Calendar 2026

This directory is the static site root for lvanzwam/ai-advent-calendar. All site assets use relative paths. It runs on GitHub Pages with no build step.

## Local review

Run the following inside this directory, then visit http://127.0.0.1:8765/ in a browser.

```sh
python3 -m http.server 8765 --bind 127.0.0.1
```

Localhost previews every door. Add `?daily` to test the release schedule. Doors open at midnight on December 1–24, 2026 in the visitor’s local timezone. The local test code is CHRISTMASAI. Use a new private browsing session for an independent progress check.

## Add or revise a gift

Edit the numbered entry in `gift-content.json`. Its three values are the title, a list of name/URL pairs and a list of title/prompt pairs. Preserve exact prompt text and use JSON newline escapes when needed. A newly populated door automatically displays its links and expandable prompts. Dates and early access use the door number independently of the gift contents.

`gifts.js` adds custom layouts and copy. Put a new gift’s subtitle there and style its dialog with the corresponding day class in `style.css`. The regulation radar, settings, quiz and prompt builder have separate modules. Update the milestones and source groups in radar.js. `assets/calendar.webp` supplies both the homepage and the numbered door surfaces. Door geometry in `calendar.js` is relative to that artwork.

## Review and launch

- Set `linkedinPost` and `promoCode` in `config.js`. Early access and opened doors use separate browser-local keys. Client-side codes are discoverable. Keep credentials and personal information out of the repository.
- The four approved quiz questions belong in `approvedQuestions` in `quiz.js`. Each object uses claim, fact (boolean), explain, why, and source. Local review includes one sourced practice question. The live quiz runs when the four approved questions are present.
- Days 13–23 await gift content. Day 6 is a preview. Day 9 awaits curated entries and license checks. Days 10 and 11 await further examples. Day 7 uses navigation illustrations and links to official documentation. Additional owner-approved screenshots can be added there.
- Recheck legal and product guidance against the linked official sources at publication. The Dutch privacy authority URL was confirmed in the EDPB member directory. The optional Duncan Boyne article could not be verified and is omitted.
- Optional Cloudflare Web Analytics can be enabled by setting the public site token in config.js. Analytics are disabled by default. Prompt-builder inputs stay in memory and opening an assistant sends no prompt or source material. Clipboard actions copy only what the visitor selects to copy.
- After owner approval, put the **contents** of this directory in the root of the GitHub repository. Select the publishing branch and /(root) in Settings → Pages → Deploy from a branch. Keep .nojekyll. Review the live URL at https://lvanzwam.github.io/ai-advent-calendar/. A GitHub push or Pages change has not been made during preview preparation.
