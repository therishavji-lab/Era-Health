# Elora Health — Website PRD

## Original Problem Statement
Build a professional website for Elora Health Pty Ltd (Australian NDIS & DVA support services provider) with a calm, warm 20-second video on the homepage set in Australia (suburban backyard, support worker with older woman in wheelchair, park conversations, cooking with support, hands held gently). Overlay lines on the video: "Care that sees the person, living the life fully" / "Every life deserves to flourish." Pages: Home, About Us, Our Services, Contact with enquiry forms and auto-reply emails. Tagline: "Safe Hands. Kind Hearts."

## User Decisions (confirmed)
- Homepage video: warm licensed stock video clips (Pexels, free license), stitched into one 20.6s 1080p film
- Phone: +61 474 088 085 (real, replaces placeholder)
- Header buttons: BOTH "Request a Call Back" (opens modal) and "Contact Us" (link)
- Colours: soft teal base + warm off-white, accented with the client logo's blue (#12B3E8) and green (#90CF3C)
- Client logo (WhatsApp JPEG) used in header (symbol crop) and footer (full logo)

## Architecture
- Frontend: React (CRA) + Tailwind + framer-motion + Lenis smooth scroll; pages: Home / About / Services / Contact; components: Header (glass, mobile menu), Footer (ABN/ACN, Acknowledgement of Country), CallbackModal (Radix Dialog), HeroVideo (20s film, parallax, masked line reveal), Marquee, EnquiryForms
- Backend: FastAPI (server.py) + MongoDB (enquiries collection); POST /api/enquiries/client, /api/enquiries/professional, /api/enquiries/callback
- Email: Emergent-managed Resend proxy (EMERGENT_EMAIL_KEY in backend/.env); visitor auto-replies (when email provided) + internal notification to elorahealth1@gmail.com; guardrail gate per playbook
- Video: public/videos/elora-story.mp4 (4 Pexels clips, ffmpeg xfade, 20.6s, muted loop) + poster.jpg

## Core Requirements (static)
- 4 pages exactly as per the client's plan brief (no "Our Story" section)
- Forms: Client (name*, phone*, support NDIS/DVA/Not sure*, message opt + email opt), Professional (name*, organisation*, work email*, type*, message opt), Call Back (name*, phone*, about*, best time*, email opt)
- Footer: Elora Health Pty Ltd, ABN 87 698 080 054, ACN 698 080 054, email, phone, tagline; NO TFN anywhere

## Implemented (2026-12-06)
- 20.6s hero film with kinetic masked line-by-line headline reveal, parallax, grain
- Home (mission, marquee, pillars bento, NDIS/DVA preview, conversation banner), About (meaning of name, 6 values, why choose), Services (7 NDIS + 4 DVA accordions), Contact (4 methods, tabbed enquiry forms, callback form, header modal)
- All 3 form endpoints save to MongoDB and send emails (auto-reply verified: auto_reply_sent=true)
- Client logo in header/footer/favicon, palette accented to logo blue/green, phone +61 474 088 085 everywhere

## Implemented (2026-12-06, iteration 2)
- Logo: white background removed (unmultiply alpha) → transparent elora-logo.png / elora-mark.png; subtle heartbeat pulse animation; favicon updated
- Video recast at user request ("all person should aussie fair"): new 20.6s film = garden walk (fair support worker pushing wheelchair) → park bench conversation (fair couple, man in wheelchair) → kitchen (fair man in wheelchair cooking) → elderly couple's hands; frames analyzed per clip
- Jobs buttons: "Find a Job" and "Register for Jobs" added to desktop header + mobile menu; JobsModal with Find/Register tabs; POST /api/jobs/register saves + sends thank-you email + internal notification (verified auto_reply_sent=true)

## Backlog / Next
- P1: Replace stock video + photos with Elora's own footage/photos when provided
- P2: Admin panel to view enquiries; SMS notifications
- P2: SEO/analytics (Google Ads conversion tracking on form submits)

## Notes
- No auth in this app; no test credentials (see test_credentials.md)
- Emails send from Emergent's shared domain with display name "Elora Health"; replies go to elorahealth1@gmail.com

## Update — Dec 2026: Header login + brighter hero
- Header top right now shows only: Login menu, Register for Jobs, Find a Job (Request a Call Back / Contact Us removed from header; Contact stays in nav, call-back stays in hero and Contact page).
- Email + password accounts for any visitor: sign up, log in, log out, forgot password via emailed 6-digit code. Backend in /app/backend/auth.py (JWT httpOnly cookies, bcrypt, lockout after 5 failures); frontend AuthContext.js, AuthModal.jsx, LoginMenu.jsx.
- Logged-in users get name/email prefilled in the job registration form. No account dashboard yet.
- Hero video brightened (CSS brightness/saturation filter, lighter overlay).
- Tested: curl for all auth endpoints + browser flow (register, reload persistence, logout, wrong password, login, mobile menu). Testing agent not run.

### Backlog
- P1: Account page (my job registrations / enquiries), admin view of enquiries
- P2: Real job listings managed by staff

## Update — Dec 2026: Site structure and content pass
- Header: Home / About Us / Our Services / Contact with dropdowns (left), Login + Register for Jobs + Find a Job (right). Mobile menu lists all sub-links.
- About (/about): Meaning Behind Our Name (#meaning), Our Values "Safe Hands. Kind Hearts." (#values), Support for every journey, Why Choose Elora Health? (#why, copy DRAFTED by agent, awaiting client wording). No "Our Story".
- Services: /services (hero + NDIS/DVA cards), /services/ndis (7 image cards), /services/dva (4 image cards). Data in src/data/site.js.
- Contact (/contact): hero, 4 connect cards (phone number and email shown), enquiry chooser dialog -> client / professional forms (radio options per client spec), callback dialog "We'll call you!". /contact#enquiry opens the chooser. Forms generic in EnquiryForms.jsx; client/callback forms no longer collect email, so those two send no auto-reply.
- Hero video: hands clip replaced by smiling older woman clip (Pexels 6248330), 20.6s.
- Images: 10 AI-generated illustrative photos (service cards, services hero) + Unsplash stock. Wider full-width layout (max 2200px, px-20).
- Tested by browser run: navigation, dropdowns, hash scroll, all three forms' payloads (requests intercepted, nothing sent to business inbox), mobile menu, no overflow. Testing agent not run.

### Backlog
- P0: Client to confirm which NDIS services Elora is authorised to deliver (plan note) and supply final "Why Choose" wording
- P1: Account page / staff enquiry inbox; P2: real job listings

## Update — Dec 2026: Video bug fix + speed pass
- Root cause of "video not working": hero MP4 was encoded H.264 4:4:4 (yuv444p), unplayable on Safari/iOS and most phones. Re-encoded yuv420p: 1280x720 (2.4MB) desktop, 854x480 (1.2MB) phones; two <source> tags in HeroVideo.jsx. ALWAYS pass -pix_fmt yuv420p after xfade.
- Speed: local WebP service images with srcset (public/images, 640/1200w), Picture.jsx (lazy, async decode), WebP logos + small favicon, non-blocking fonts with fewer weights, React.lazy pages and modals, GET /api/auth/session (no 401s for signed-out visitors). Production build: 0 warnings, main JS 201KB gzip.
- Tested: testing agent iteration_1.json, 100% pass in Chromium. Safari/WebKit runtime NOT tested (engine unavailable in container).

## Update — Dec 2026: Phone header, menu and video frame
- Phone header shows logo + "Elora Health" + tagline. Mobile menu sub-links collapse into dropdowns (one open at a time).
- Phones (<768px): hero film sits uncropped in a 16:9 frame under the header with the headline below; tablets/desktop keep the full-background hero.
- Video re-encoded: desktop 1920x1080 (6.2MB), phone 1280x720 (3.7MB), yuv420p. Quality is capped by the existing stitched source (~2Mbps); original kitchen clip no longer on disk.
- Tested: testing agent iteration_2.json, 100% pass (Chromium only).

## Update — Dec 2026: "Logo & video not shown on phone" (cause NOT confirmed)
- Could not reproduce (Chromium only; no WebKit in container; phone model unknown). Suspected older iOS Safari: WebP logo (iOS<14) + CSS aspect-ratio video frame (iOS<15).
- Changes: logos -> small PNG, service photos -> progressive JPEG (public/images), all ratio boxes use padding-bottom (no Tailwind aspect-* in app code), video retries play() on mount/first touch, phone poster-mobile.jpg (48KB) + 720p Main-profile video (2.9MB).
- iteration_3.json: logo/video/cards pass in Chromium; its "aspect-* still present" finding was stale (main agent DOM check: 0 aspect classes, 0 broken images). Not re-run through testing agent.
- If user still reports it: ask phone model, browser, and whether viewing preview or published site; note package.json dev browserslist targets only latest browsers in preview.

## Update — Dec 2026: Client text/button edits
- Header: only Login + Find a Job (Register for Jobs button removed on desktop and mobile; Register tab still inside the Find a Job pop-up).
- Login dropdown: "Create an account" removed (link still exists inside the login pop-up; /api/auth/register unchanged).
- Home: services heading now "We believe care should be personal, respectful and centred around what matters to you."; NDIS/DVA card texts per client; "Because belonging should never depend on ability." removed (Home + About).
- About hero: gum tree photo and caption replaced with carer-and-older-man photo (dvaHome).
- Self-checked by screenshot only (testing agent skipped to save credits).
