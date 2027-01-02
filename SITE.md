# Sage Creek XC

> The website for Sage Creek High School cross country (Carlsbad, CA), built to get the best runners in the area to join the team.

Client: Coach Jason Jacobson ("Coach J"). Built by Richard (Designs by Rich).
Built from the "Design 2" prototype (December 30, 2026). The client's design notes, photos and prototype live in `_source/` (kept off GitHub).

## Brand Identity
- Personality: clean, bold, simple, with emotion and storytelling
- Colors: near-black `#0A0A0A`, white, silver/grays (`#9A9A9A`, `#C9CED2`, `#A9B0B5`), deep green `#154734`, gold `#D4AF37` (gold is only for Join buttons)
- Fonts: Anton (big headlines), Inter Tight (everything else), JetBrains Mono (small spaced labels), NCAA Michigan St Spartans (the "SAGE CREEK XC" name in the navbar; file in app/fonts/, free for non-commercial use only)
- No card borders, no gradients on cards, short copy

## Motion
- Sections fade up as they scroll into view (add `{...reveal()}` from `lib/reveal.ts` to any element; `reveal(1)`, `reveal(2)` stagger a row)
- The hero headline rises in on load and the first photo slowly settles
- Buttons turn into ghost versions on hover: gold buttons become see-through with a gold outline and gold text; black outlined buttons turn white with black text
- Menu links, footer links, press headlines, Read bio and Results get an underline that draws left to right
- Photos zoom in slightly on hover; the coach bio panel slides in and out; pages fade in when you move between them
- Everything switches off for visitors who turn on reduced motion

## Pages
- **Home** (`/`) - fading hero of the three 2026 wins, ticker, "Good runners. Made great." (Train / Race / Team / Win), "The whole athlete." box, the "Tenets of success." poster (every line stretched to the same width, alternating black and gray) ending in a black "Yichala.", the races we go to, team photos, Key team items, Warm-up routines (tabs), "Are you all in?" and footer
- **Coaches** (`/coaches`) - six coach cards with bios in a side panel, Coach J quote, college logo wall, press links
- **Meets** (`/meets`) - the 2027 schedule on top and the 2026 season with results underneath, each grouped by month with small calendars. The next meet is green. Past meets link to Athletic.net results; upcoming ones have an add-to-calendar button. Refreshes every hour.

## Components
- **SiteHeader** - logo, menu links, gold Join button. Stays at the top of the screen: hides when scrolling down, comes back when scrolling up, and turns solid black (and a bit shorter) once you leave the top of the page. On the home page it's see-through over the photo until then. On smaller screens it collapses to a menu button; opening the menu turns the bar black and the menu unfolds from it
- **SiteFooter** - logo and school name, links, Instagram, phone, and the scrolling word marquee
- **JoinSection** - "Are you all in?" with Email Coach J and Summer training buttons (on every page)
- **Stripe** - the green/gold divider lines
- **CoachGrid** - coach cards and the bio panel
- **MeetsSchedule** - the meets list and calendars (separate desktop and phone layouts)

## Where to change things
- **All text, links, coaches, meets and photos:** `lib/content.ts`. This file becomes the CMS later.
- **Photos:** `public/images/`
- **Colors and fonts:** `app/globals.css` (colors) and `app/layout.tsx` (fonts)

## Still needed from Jason
- Link for Team contract (it points nowhere yet)
- Portraits for Coach Leigh Ann, Coach Nic and Coach Lindsay (gray placeholders now)
- Family permission for photos of runners
- 2027 tryout dates, standards and cost (not on the site yet)

## Hosting
- Live site: https://sage-creek-xc.vercel.app
- Code: https://github.com/richardzou0/sage-creek-xc (public)
- Every push to `main` deploys automatically on Vercel (team: midnight-designs)

## Recent Changes
- 2027-01-02: Meets page lists 2027 and 2026 back to back (no gap) with one shared photo and calendar column; calendar months now show the year. Fixed months that need six calendar rows (October 2027 was missing the 31st).
- 2027-01-02 (preview, trying it out): Train / Race / Team / Win photos are taller (3:4) so the Win panel can show the full Josiah Bowman "D4 CA State Champ" graphic.
- 2027-01-02: Added a fourth panel to "Good runners. Made great.": Win. State Champions., with the photo of Josiah Bowman winning state.
- 2027-01-02: "The best races are where we go" now shows six races in order: Cool Breeze, Woodbridge, Rose City Invite, Mt. SAC, CIF State Meet (new photo) and NXN.
- 2027-01-02: Meets page shows 2027 (Rose City on Oct 8 so far) above 2026. Add 2027 meets to `meets2027` in lib/content.ts and remove 2026 meets one by one as it fills. The home hero button now says "2027 meets".
- 2027-01-02: "Yichala." is now the last line of the tenets poster, like the reference image (the "It is possible" band was removed).
- 2027-01-02: Race pillar now lists Cool Breeze, Woodbridge, Rose City Invite and Mt. SAC.
- 2027-01-02: Added a line next to "A plan for every level" (edit planText in lib/content.ts).
- 2027-01-02: Weekly workouts, Team notes and Summer training now open Coach J's Google Docs and Sheets.
- 2027-01-02: The "SAGE CREEK XC" name in the navbar now uses the NCAA Michigan St Spartans font.
- 2027-01-01: Added two MCAL records to Coach J's track and field highlights.
- 2027-01-01: Tenets are now a full-width type poster instead of a scrolling marquee. Coach J's bio lists the #1 San Diego and #2 CIF Division IV team marks by course.
- 2027-01-01: Made the header sticky (hides on scroll down, shows on scroll up) and the phone menu open smoothly from a black header.
- 2027-01-01: Black outlined buttons now turn white with black text on hover.
- 2026-12-31: Smoothed the coach bio panel: longer, gentler slide in from the right, no page jump when it opens.
- 2026-12-31: Added motion across the site: scroll reveals, ghost button hovers and drawn link underlines.
- 2026-12-31: Published to GitHub and Vercel.
- 2026-12-31: Built Home, Coaches and Meets from the Design 2 prototype. Moved the client's source files out of `public/` into `_source/`.
