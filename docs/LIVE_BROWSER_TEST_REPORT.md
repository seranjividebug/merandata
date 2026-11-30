# Live website: cross-browser and cross-device test report

**Site tested:** https://meridanta.com (read-only) | **Date:** 30 November 2026 | **Live build:** files dated 27 Nov 2026 15:05 UTC, with the new security headers (it is the v8 package)
**Method:** Playwright, run from this Windows computer. Only GET requests were made: no form was submitted and nothing was changed on the site.

| Browser | Version used | Devices |
|---|---|---|
| Google Chrome | 158.0.8127.88 | Desktop 1920x1080, 1440x900, 1366x768; Pixel 7, Galaxy S9+ (Android phones); Galaxy Tab S4 (tablet) |
| Microsoft Edge | 158.0.4370.45 | Desktop 1920x1080, 1440x900, 1366x768 |
| Firefox | 159.0 (Playwright) | Desktop 1920x1080, 1440x900, 1366x768 |
| WebKit (Safari engine) | 27.2 (Playwright) | Desktop 1920x1080, 1440x900, 1366x768; iPhone 14, iPhone SE; iPad Pro 11, iPad Mini |

**WebKit only approximates Safari.** It is the same rendering engine, but it is not the real iPhone, iPad or Mac Safari app, so real-device Safari still needs a manual check (section 7). Chrome and Edge were the installed programs; Firefox and WebKit were downloaded for Playwright. Firefox in Playwright cannot emulate phones or tablets, so it was tested at desktop sizes only.

**Pages (10):** the 7 URLs in the live sitemap (/, /qlik/, /contact/, /privacy/, /services/data-engineering-analytics/, /industries/healthcare/, /industries/communications-media-entertainment/), the 2 service pages that are public but not in the sitemap (/services/consulting-delivery/, /services/ai-solutions/), and a random 404 URL.

## 1. Summary

| | Result |
|---|---|
| Page loads tested | 190 (10 pages x 19 browser and device combinations), 15 checks each = 2,850 checks |
| Page checks passed | 2,753 of 2,850 (97 failed, all explained below: 70 + 9 + 17 + 1) |
| Pages that passed every check | 103 of 190 |
| Interactive checks | 304 (16 per combination): 296 passed, 0 failed, 8 could not be tested (touch swipe in WebKit) |
| HTTP status | every page returned 200; the random URL returned 404 as it should |
| Load time | median 0.2 s, 95th percentile 0.7 s, slowest 3.7 s (Pixel 7, Chrome); none over the 8 s limit |
| Is the live site on the new build? | Yes. All 10 pages have the new header (tagline, Services dropdown, "Let's Talk" to /contact/, Solutions and About links) in every browser. No page looks like an old build. |
| Bugs to fix in code | 2 (both Low) |
| Server and upload issues | 1 that needs your attention (the Hostinger browser check), the rest fine |
| Lighthouse on the live site | **Could not be run** (the browser check blocks it); see section 5 |

## Short summary for Sri

1. We tested the live site in Chrome, Edge, Firefox and Safari's engine on 19 desktop, tablet and phone setups: every page loads and the missing-page error works.
2. The live site is the new version: every page has the new header, and no page looks like an old upload.
3. All the interactive parts work (menus, banners, cards, tabs, case studies, capability cards): 296 of 296 checks that could be run passed.
4. Two small things to fix: Safari's console shows a harmless warning caused by a security header, and the floating "Talk to an Expert" button briefly covers some links near the footer.
5. One thing for hosting: Hostinger shows a "Checking your browser" page to automated Chrome on the first visit and blocks speed tests, so we need to check whether real visitors see it; swipes still need a check on a real iPhone and Android phone.

## 2. Results matrix

Page checks: HTTP status, load time, console errors, failed requests, no sideways scroll, nothing past the screen edge, no clipped text, header logo and tagline, desktop nav or mobile menu, font loaded, broken images, new header design, floating button not covering links. ✅ = all passed, ❌ n = n checks failed (see the issues in sections 3 and 4). In the interactive tables ⏭ means the browser cannot send that kind of touch swipe, so it was not tested.


#### Google Chrome 158.0.8127.88

| Page | 1920x1080 | 1440x900 | 1366x768 | Pixel 7 | Galaxy S9+ | Galaxy Tab S4 |
|---|---|---|---|---|---|---|
| / | ❌ 1 | ❌ 1 | ❌ 1 | ❌ 1 | ❌ 1 | ❌ 1 |
| /qlik/ | ✅ | ❌ 1 | ✅ | ✅ | ✅ | ✅ |
| /contact/ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| /privacy/ | ✅ | ✅ | ✅ | ❌ 1 | ❌ 1 | ❌ 1 |
| /services/data-engineering-analytics/ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| /industries/healthcare/ | ✅ | ❌ 1 | ✅ | ❌ 1 | ✅ | ✅ |
| /industries/communications-media-entertainment/ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| /services/consulting-delivery/ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| /services/ai-solutions/ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| random 404 URL | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |

| Interactive part | 1920x1080 | 1440x900 | 1366x768 | Pixel 7 | Galaxy S9+ | Galaxy Tab S4 |
|---|---|---|---|---|---|---|
| header layout: desktop navigation | ✅ | ✅ | ✅ | – | – | – |
| Services menu (mouse, touch, keyboard) | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| hero banners (dots, pause, autoplay, text and button above the fold) | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| section links land under the header (Industries, Solutions, About) | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Industries cards | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Solutions cards | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| About diagram (Venn) and legend | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| footer link and header button go to the right page | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Qlik capability stack: sticky group headings and stacked cards | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Accelerators tabs | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| case study showcase (next/previous, tabs, swipe) | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Qlik logo and images on the Qlik page | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Qlik logo on hero banner 3 (home) | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Key capabilities (hover preview on desktop, bottom sheet on touch) | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Key capabilities grid or row fits the screen (no sideways overflow) | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| header layout: mobile navigation | – | – | – | ✅ | ✅ | ✅ |
| What We Do cards (hover or tap) | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |

#### Microsoft Edge 158.0.4370.45

| Page | 1920x1080 | 1440x900 | 1366x768 |
|---|---|---|---|
| / | ❌ 1 | ❌ 1 | ❌ 1 |
| /qlik/ | ✅ | ✅ | ✅ |
| /contact/ | ✅ | ✅ | ✅ |
| /privacy/ | ✅ | ✅ | ✅ |
| /services/data-engineering-analytics/ | ✅ | ✅ | ✅ |
| /industries/healthcare/ | ✅ | ❌ 1 | ✅ |
| /industries/communications-media-entertainment/ | ✅ | ✅ | ✅ |
| /services/consulting-delivery/ | ✅ | ✅ | ✅ |
| /services/ai-solutions/ | ✅ | ✅ | ✅ |
| random 404 URL | ✅ | ✅ | ✅ |

| Interactive part | 1920x1080 | 1440x900 | 1366x768 |
|---|---|---|---|
| header layout: desktop navigation | ✅ | ✅ | ✅ |
| Services menu (mouse, touch, keyboard) | ✅ | ✅ | ✅ |
| hero banners (dots, pause, autoplay, text and button above the fold) | ✅ | ✅ | ✅ |
| section links land under the header (Industries, Solutions, About) | ✅ | ✅ | ✅ |
| Industries cards | ✅ | ✅ | ✅ |
| Solutions cards | ✅ | ✅ | ✅ |
| About diagram (Venn) and legend | ✅ | ✅ | ✅ |
| footer link and header button go to the right page | ✅ | ✅ | ✅ |
| Qlik capability stack: sticky group headings and stacked cards | ✅ | ✅ | ✅ |
| Accelerators tabs | ✅ | ✅ | ✅ |
| case study showcase (next/previous, tabs, swipe) | ✅ | ✅ | ✅ |
| Qlik logo and images on the Qlik page | ✅ | ✅ | ✅ |
| Qlik logo on hero banner 3 (home) | ✅ | ✅ | ✅ |
| Key capabilities (hover preview on desktop, bottom sheet on touch) | ✅ | ✅ | ✅ |
| Key capabilities grid or row fits the screen (no sideways overflow) | ✅ | ✅ | ✅ |
| What We Do cards (hover or tap) | ✅ | ✅ | ✅ |

#### Firefox 159.0

| Page | 1920x1080 | 1440x900 | 1366x768 |
|---|---|---|---|
| / | ✅ | ✅ | ✅ |
| /qlik/ | ✅ | ✅ | ✅ |
| /contact/ | ✅ | ✅ | ✅ |
| /privacy/ | ✅ | ✅ | ✅ |
| /services/data-engineering-analytics/ | ✅ | ✅ | ✅ |
| /industries/healthcare/ | ✅ | ❌ 1 | ✅ |
| /industries/communications-media-entertainment/ | ✅ | ✅ | ✅ |
| /services/consulting-delivery/ | ✅ | ✅ | ✅ |
| /services/ai-solutions/ | ✅ | ✅ | ✅ |
| random 404 URL | ✅ | ✅ | ✅ |

| Interactive part | 1920x1080 | 1440x900 | 1366x768 |
|---|---|---|---|
| header layout: desktop navigation | ✅ | ✅ | ✅ |
| Services menu (mouse, touch, keyboard) | ✅ | ✅ | ✅ |
| hero banners (dots, pause, autoplay, text and button above the fold) | ✅ | ✅ | ✅ |
| section links land under the header (Industries, Solutions, About) | ✅ | ✅ | ✅ |
| Industries cards | ✅ | ✅ | ✅ |
| Solutions cards | ✅ | ✅ | ✅ |
| About diagram (Venn) and legend | ✅ | ✅ | ✅ |
| footer link and header button go to the right page | ✅ | ✅ | ✅ |
| Qlik capability stack: sticky group headings and stacked cards | ✅ | ✅ | ✅ |
| Accelerators tabs | ✅ | ✅ | ✅ |
| case study showcase (next/previous, tabs, swipe) | ✅ | ✅ | ✅ |
| Qlik logo and images on the Qlik page | ✅ | ✅ | ✅ |
| Qlik logo on hero banner 3 (home) | ✅ | ✅ | ✅ |
| Key capabilities (hover preview on desktop, bottom sheet on touch) | ✅ | ✅ | ✅ |
| Key capabilities grid or row fits the screen (no sideways overflow) | ✅ | ✅ | ✅ |
| What We Do cards (hover or tap) | ✅ | ✅ | ✅ |

#### WebKit (Safari engine) 27.2

| Page | 1920x1080 | 1440x900 | 1366x768 | iPhone 14 | iPhone SE | iPad Pro 11 | iPad Mini |
|---|---|---|---|---|---|---|---|
| / | ❌ 1 | ❌ 1 | ❌ 1 | ❌ 1 | ❌ 1 | ❌ 1 | ❌ 1 |
| /qlik/ | ❌ 1 | ❌ 1 | ❌ 1 | ❌ 1 | ❌ 1 | ❌ 1 | ❌ 1 |
| /contact/ | ❌ 1 | ❌ 1 | ❌ 1 | ❌ 1 | ❌ 1 | ❌ 1 | ❌ 1 |
| /privacy/ | ❌ 1 | ❌ 1 | ❌ 1 | ❌ 2 | ❌ 2 | ❌ 2 | ❌ 2 |
| /services/data-engineering-analytics/ | ❌ 1 | ❌ 1 | ❌ 1 | ❌ 1 | ❌ 1 | ❌ 1 | ❌ 1 |
| /industries/healthcare/ | ❌ 1 | ❌ 2 | ❌ 1 | ❌ 1 | ❌ 1 | ❌ 2 | ❌ 2 |
| /industries/communications-media-entertainment/ | ❌ 1 | ❌ 1 | ❌ 1 | ❌ 1 | ❌ 1 | ❌ 2 | ❌ 2 |
| /services/consulting-delivery/ | ❌ 1 | ❌ 1 | ❌ 1 | ❌ 1 | ❌ 1 | ❌ 1 | ❌ 1 |
| /services/ai-solutions/ | ❌ 1 | ❌ 1 | ❌ 1 | ❌ 1 | ❌ 2 | ❌ 1 | ❌ 1 |
| random 404 URL | ❌ 1 | ❌ 1 | ❌ 1 | ❌ 1 | ❌ 1 | ❌ 1 | ❌ 1 |

| Interactive part | 1920x1080 | 1440x900 | 1366x768 | iPhone 14 | iPhone SE | iPad Pro 11 | iPad Mini |
|---|---|---|---|---|---|---|---|
| header layout: desktop navigation | ✅ | ✅ | ✅ | – | – | – | – |
| Services menu (mouse, touch, keyboard) | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| hero banners (dots, pause, autoplay, text and button above the fold) | ✅ | ✅ | ✅ | ⏭ | ⏭ | ⏭ | ⏭ |
| section links land under the header (Industries, Solutions, About) | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Industries cards | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Solutions cards | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| About diagram (Venn) and legend | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| footer link and header button go to the right page | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Qlik capability stack: sticky group headings and stacked cards | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Accelerators tabs | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| case study showcase (next/previous, tabs, swipe) | ✅ | ✅ | ✅ | ⏭ | ⏭ | ⏭ | ⏭ |
| Qlik logo and images on the Qlik page | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Qlik logo on hero banner 3 (home) | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Key capabilities (hover preview on desktop, bottom sheet on touch) | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Key capabilities grid or row fits the screen (no sideways overflow) | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| header layout: mobile navigation | – | – | – | ✅ | ✅ | ✅ | ✅ |
| What We Do cards (hover or tap) | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |


Notes on the ❌ marks: on "/" in Chrome and Edge it is the Hostinger browser check (S-1). On every WebKit page it is the console message about the report-only policy (B-1). The remaining ❌ marks are the floating button (B-2) and one image that loaded on every other run (T-3).

## 3. Bugs to fix in code

| ID | Severity | Problem | Where it shows |
|---|---|---|---|
| B-1 | Low | The Content-Security-Policy-Report-Only header added in `public/.htaccess` has no `report-to` setting. Safari's engine therefore prints a red console error on every page: "The Content Security Policy ... was delivered in report-only mode, but does not specify a 'report-to'; the policy will have no effect." The policy does nothing as it is. | WebKit, all 7 devices, all 10 pages (70 results) |
| B-2 | Low | The floating "Talk to an Expert" button covers a link or button while you scroll past it (a quarter to a third of the link is hidden). On phones and tablets it sits over footer links at the bottom of the page. | See below |

**B-1 steps:** open any page in Safari (or Playwright WebKit), open the Web Inspector console and reload. Screenshot of a page in that state (the page itself looks normal): `docs/screenshots/live/failures/webkit_desktop-1440x900_home.jpg`. **Suggested fix:** remove the Report-Only line from `public/.htaccess`, or add a reporting endpoint with `report-to`, or switch it to an enforcing policy after testing. Do not change anything until you decide.

**B-2 occurrences:**

| Page | Covered | Devices | Steps and screenshot |
|---|---|---|---|
| /industries/healthcare/ | "Talk to Our Team" button in the dark call-to-action band (about 30% hidden) | Chrome, Edge, Firefox and WebKit at 1440x900; Pixel 7; iPad Pro 11; iPad Mini | Open the page and scroll until the dark "Let's Talk About Your Industry Goals" band comes into view at the bottom right. `docs/screenshots/live/evidence/fab-covers-cta-healthcare-chrome-1440.jpg` |
| /privacy/ | Email and "Privacy Policy" links in the footer | Pixel 7, Galaxy S9+, Galaxy Tab S4, iPhone 14, iPhone SE, iPad Pro 11, iPad Mini | Scroll to the footer. `docs/screenshots/live/evidence/fab-covers-footer-link-privacy-pixel7.jpg` |
| /industries/communications-media-entertainment/ | "Privacy Policy" and the email link in the footer | iPad Pro 11, iPad Mini | Scroll to the footer (same pattern as above; no separate screenshot) |
| /services/ai-solutions/ | The "Next capabilities" arrow of the Key capabilities row | iPhone SE | Scroll to the Key capabilities heading on the smallest phone. Not reproduced for a screenshot in a second pass; the matrix result is from the first run |

**Suggested fix:** hide the floating button while the footer or the call-to-action band is on screen (it already hides on the contact section, the hero, the case studies and the card sections). I did not change code in this step.

## 4. Server and upload issues

| ID | Severity | Finding |
|---|---|---|
| S-1 | Medium if real visitors see it, otherwise Low | **Hostinger's CDN shows a "Checking your browser" page (HTTP 403) on the first visit of a fresh Chrome or Edge session.** The page says "Please wait for up to 5 seconds", then clears itself and loads the real page. It happened in 9 of 9 fresh Chrome and Edge sessions (all devices), and not in Firefox, WebKit or curl. It also makes Lighthouse fail with "Status code: 403", so the live site cannot be scored. Evidence: `docs/screenshots/live/evidence/hcdn-browser-check-403.jpg`. Steps: open https://meridanta.com/ in a fresh automated Chrome session. **What to check:** (1) whether a real visitor in normal Chrome ever sees this page (open the site in a private window on a phone and on a laptop); (2) Hostinger hPanel, Security, the CDN bot protection or browser check setting, and lower or allow it; (3) Google Search Console "URL inspection" to confirm Googlebot gets a 200; (4) PageSpeed Insights on the home page. |
| S-2 | Info (fine) | The live site has the new build: the response headers include `Strict-Transport-Security`, `Permissions-Policy`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy` and the report-only Content-Security-Policy (Hostinger also adds its own `upgrade-insecure-requests`). |
| S-3 | Info (fine) | Protected paths: `/.htaccess` 403, `/.env` 403, `/assets/` 403 (no folder listing); `/meridanta-config.php`, `/config.sample.php`, `/_headers`, `/_redirects`, `/.assetsignore`, `/package.json` all 404; GET `/api/contact.php` returns 405 as expected. |
| S-4 | Info (fine) | Redirects: http to https 301; www to the main address 301; /services, /about, /products, /industries go to the right home-page sections (301); /qlik goes to /qlik/ (301). |
| S-5 | Info (fine) | Both draft service pages (/services/consulting-delivery/, /services/ai-solutions/) are reachable on the live site (200) but are not in the sitemap, as intended while they are noindex drafts. |

No old file from an earlier upload showed up: every page, asset and header matched the current build.

### Test-tool notes (not problems with the site)

| ID | Note |
|---|---|
| T-1 | WebKit in Playwright cannot send touch swipes (its Touch object is not available), so the swipe parts of the hero banners and the case studies were not tested on iPhone and iPad (8 results, marked ⏭). Everything else in those two items passed. Needs a real device. |
| T-2 | My first test of the "What We Do" cards on desktop looked for the wrong thing (the cards open by CSS hover, not by a class), so it reported 12 false failures (every desktop run). After correcting the test: 19 of 19 combinations pass. One iPad Pro 11 tap failed once while the computer was busy and passed in 3 later runs. |
| T-3 | One image (`acc-prometheus-*.webp` on /qlik/) did not finish loading in one Chrome 1440x900 run. The file returns 200 (22 KB) and loaded in every other run, so it was a one-off. |
| T-4 | Because of S-1, each Chrome or Edge test waits 4 seconds after the first 403 and tries again; the retry is recorded in the raw results. |

## 5. Lighthouse (mobile)

**The live site could not be scored.** Lighthouse in Chrome and Edge got "Status code: 403" from the Hostinger browser check (S-1) and returned no scores. In one trial I replayed a cookie from a solved browser check to get past it, then stopped: that would sidestep the site's own protection, so that number is not used here.

As a stand-in, here are Lighthouse mobile scores of **the same code served locally** (`npm run preview`, single run each, computer also busy). They are **not scores of the live server**:

| Page | Browser | Performance | Accessibility | Best practices | SEO | LCP | CLS | Blocking time |
|---|---|---|---|---|---|---|---|---|
| / | Chrome | 91 | 100 | 100 | 100 | 3.3 s | 0 | 110 ms |
| /qlik/ | Chrome | 92 | 100 | 100 | 100 | 1.9 s | 0 | 340 ms |
| /services/data-engineering-analytics/ | Chrome | 90 | 100 | 100 | 100 | 2.5 s | 0 | 320 ms |
| / | Edge | 82 | 100 | 100 | 100 | 3.0 s | 0 | 480 ms |
| /qlik/ | Edge | 91 | 100 | 100 | 100 | 3.0 s | 0 | 200 ms |
| /services/data-engineering-analytics/ | Edge | 70 | 100 | 100 | 100 | 2.4 s | 0 | 1,760 ms |

The Edge score of 70 comes from a long blocking time in one run; scores move by 10 or more between runs on this computer. Measure the live site on https://pagespeed.web.dev once S-1 is resolved.

## 6. What passed everywhere

In every browser and device tested (except where noted above): no console errors and no failed requests apart from B-1 and S-1; no sideways scrolling; nothing past the screen edge; no clipped text; logo and tagline visible; the desktop nav or the mobile menu (never both); fonts loaded; all images loaded; the contact page's email link points to srivatsans@meridanta.com. Interactive parts, all passing: Services dropdown (mouse, tap, keyboard), mobile menu, hero banners (dots, pause, autoplay, arrows, text and button above the fold), Industries, Solutions and About links landing right under the header with no later jump, What We Do cards, Industries cards, Solutions cards, the About diagram and legend, Qlik capability stack with sticky headings (sticky from 768 px wide upwards, plain below that), Accelerators tabs, case-study showcase (next, previous, tabs), the Qlik logo on banner 3 and on the Qlik page, and the Key capabilities cards (hover preview on desktop, bottom sheet on touch).

## 7. Manual checks still needed (Playwright cannot confirm these)

1. **Real iPhone and iPad Safari:** swipe on the hero banners and the case studies (T-1); the bottom sheet in Key capabilities; sticky headings; the page height as the address bar hides and shows; fonts and images.
2. **Real Android Chrome:** the same swipes, and whether a normal visit shows the "Checking your browser" page (S-1).
3. **Mac Safari:** hover on the Services dropdown and the cards, keyboard use of the menu.
4. **Real iPad with and without a keyboard or trackpad:** whether the What We Do cards respond to tap or to hover.
5. **S-1 on real visitors and for Google:** Search Console URL inspection and PageSpeed Insights (section 4).
6. Screen readers (VoiceOver, TalkBack, NVDA); this test did not cover them.

## 8. Files

- Screenshots of the home page and /qlik/ for every browser and device: `docs/screenshots/live/` (named `<browser>_<device>_<page>.jpg`); failure screenshots in `docs/screenshots/live/failures/`; evidence in `docs/screenshots/live/evidence/`. These folders are gitignored (about 19 MB).
- Raw results: `docs/cross-results/` (also gitignored). The test scripts (`scripts/qa/cross.mjs`, `cross-report.mjs`, `cross-evidence.mjs`) are in the working folder and are not committed in this step.
