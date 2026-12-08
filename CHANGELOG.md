# Changelog

## 1.5.1 · December 2026

- Exam guide updated for 2027: CCSE fee and the 10 sessions, DELE A2 sessions (the 2027 DELE fee isn't published yet), and a line with the next session and its registration deadline, taken from the official 2027 calendars and updated automatically as dates pass.

## 1.5 · December 2026

- CCSE: questions and answer key updated to the official 2027 manual (Instituto Cervantes, published November 2026). 11 questions are new: 1038 (who regulates Spanish), 1049 (Spain's size in the EU), 1062 (population), 1094 (where the President is voted), 1114 (who reviews State income and spending), 2025 (collective agreements), 3009 (capital of Andalusia), 3023 (Monfragüe's community), 4017 (the jota), 5009 (reduced hours for a child under 12), 5054 (where to send letters). 22 more have small wording changes. No answer letters changed.
- Progress on the 11 replaced questions is reset once, so they show up as new; everything else is kept.
- About page: B1 and B2 mock exams listed.

## 1.4.2 · December 2026

- DELE B1 mock exam, versions 3 and 4 (weekend getaways, board games, learning to drive, saving energy, a letter to the editor; adult courses, living without plastic, first jobs, walking, an invitation email). All four B1 and all four B2 versions are now available.

## 1.4.1 · December 2026

- DELE B1 mock exam, version 2 (student jobs, pets in Spain, neighbourhoods, sleeping better, a letter to a hotel; starting to run, news, social networks, buying a car).

## 1.4 · December 2026

- DELE B1 mock exam, version 1: reading 5 tasks / 30 items (nine ads for six people, an article, three texts, fragments, a gapped email), listening 5 tasks / 30 items (six messages, a monologue, six news items, six speakers and nine statements, a two-person conversation), writing 100-120 and 130-150 words, speaking in four tasks (presentation, conversation, photo, role-play).

## 1.3.3 · December 2026

- DELE B2 mock exam, version 4 (the four-day week, flat-sharing after thirty, music and the brain, Rosalía de Castro; holidays with friends, urban beekeeping, living abroad, flamenco). All four B2 versions are now available.

## 1.3.2 · December 2026

- DELE B2 mock exam, version 3 (mass tourism, house swapping, paper or screen, Severo Ochoa; adopting a dog, running, first jobs, the Mediterranean diet).
- B1/B2 multiple-choice and gap options are shown in a fixed shuffled order per item, so the right answer is not always in the same place.

## 1.3.1 · December 2026

- DELE B2 mock exam, version 2 (digital fatigue, career changes after forty, the Camino de Santiago, Gloria Fuertes; a kitchen renovation, cohousing, volunteering, the history of chocolate).

## 1.3 · December 2026

- DELE mock exam: level switch A2 / B1 / B2. B2 version 1 is ready: all four papers in the official format (reading 4 tasks / 36 items, listening 5 tasks / 30 items, writing 2 tasks with a choice of chart or text, speaking 3 tasks with 20 minutes to prepare), timed per paper, two plays per recording, result in points out of 25 with an explained review, models and a self-check for writing and speaking. B1 and more B2 versions are on the way.
- B1/B2 content ships as separate packs loaded only when the level is picked; the validator checks every version against the Instituto Cervantes task structure.
- An unfinished B1/B2 mock shows on the home card and resumes after a reload.

## 1.2.2 · December 2026

- Grammar: every miss now shows the topic's rule of thumb and rule, in topic practice, the diagnostic and the five-minute session (before, only "Not quite — here's why." with nothing under it). The validator checks every topic has both, in all four languages.
- Answer buttons in three columns: text centred vertically, so one- and two-line answers line up.
- More line spacing in questions, especially fill-the-gap sentences.

## 1.2.1 · October 2026

- Language dropdown and other selects: the open list has readable colours in the dark theme (Chrome on Windows drew light text on a white list).

## 1.2 · October 2026

- Home: "Pick up where you left off" card reopens the last topic you studied (CCSE block, DELE reading/listening task and version, grammar topic, vocabulary topic, writing or speaking task), also after a reload. An unfinished exam still takes that place first.
- Five-minute sessions from the home list: 5 CCSE questions (missed and due first, then unseen) or 5 grammar gaps from all DELE topics, with a short score and "5 more".
- CCSE mock result: a bar with the pass mark at 15/25, and "Practise the N you missed" for exactly that exam's mistakes.

## 1.1.1 · October 2026

- Anonymous visit counter (GoatCounter, no cookies): one count per section (e.g. /ccse-hub, /mock-read, /exam-result), never answers or progress. count.js is served from the site itself; nothing is counted on localhost.
- About → Privacy explains exactly what is counted, in all four languages.

## 1.1 · October 2026

- New address: https://getapto.app/ (GitHub Pages custom domain). The old address redirects there.
- The site address lives in one place (package.json "homepage") and is filled in at build time for the share link, the link preview and the home-screen icons.

## 1.0.8 · October 2026

- Home-screen icon on iPad/iPhone: added 152×152 and 167×167 touch icons and a size-less fallback, all with absolute URLs; the service worker now fetches icons, the manifest and the preview image from the network (cache only offline).

## 1.0.7 · October 2026

- Share Apto: the share sheet now gets only the link (no extra text), so iMessage, WhatsApp and Telegram show the preview card. Added og:image:type and twitter:image.

## 1.0.6 · October 2026

- Home-screen icon on iPhone/iPad: the touch icon has a new file name (icons/apple-icon-180.png, no query string) so iOS fetches it fresh, and the web manifest no longer lists an SVG icon (iOS can't use it and may fall back to a generic icon). The manifest now lists only PNG icons, including the 180×180 one.

## 1.0.5 · October 2026

- Vocabulary: the card shows the topic, then "Card 1 of 10 · 0 of 15 words learned" on its own line; repeats are marked "One more time". A word moves up at most one step per day, so seeing it again the same day no longer counts twice towards "learned".
- The explanation label is now "The clue" (was "How not to get caught"), in all four languages.
- Tests: the mock exam shows no answers or explanations before the end; same-day reviews don't count as learned.

## 1.0.4 · October 2026

UI review fixes.

- Reading: a "Go to the questions" link above each text, in practice and in the mock. "Show the text" now also works in practice mode (it only worked in the mock).
- Speaking: the timer button says "Start timer" and the recorder says "Record my voice", so the two actions aren't confused.
- Vocabulary: the card header shows how many words of the topic are learned.
- Home: tighter spacing so "Start here" is visible sooner.

## 1.0.3 · October 2026

Real photos in speaking task 2.

- Six Unsplash photos (park walk by a lake, vintage clothes shop, café, train station, market, home buffet), each credited under the image with links to the photographer and Unsplash, plus a credits list on the About page, in the README and in `public/photos/CREDITS.txt`.
- Task 2 models and guide questions rewritten to describe only what is visible; guesses are marked as guesses. Photo descriptions are used as alt text.
- Four new task 3 role-plays linked to the photos: ordering at a café, buying a train ticket, shopping at a market, accepting an invitation to lunch.
- Review pack shows each photo with its credit. Tests check that every photo loads and is credited.

## 1.0.2 · October 2026

Content fixes from the editorial audit v2.

- DELE mock: "How it differs from the real exam" (original exercises, synthetic audio, no examiner marking, percentage not the official score).
- Speaking task 2 is labelled as a described scene until real photos are added; S2a/S2b models no longer add details that aren’t in the scene. Task 3 has sample candidate answers; speaking pages have a self-check (clarity, task, vocabulary, grammar).
- CCSE explanations: 1017 separates the test answer from how it works in practice; 1031, 1061, 1062, 5073 clarified. About states the question bank source and that a full key check against the manual is pending.
- Grammar: "rule of thumb" label instead of absolute wording; perfect-tense items marked as usual usage in Spain; comparison items with one correct answer and an everyday example.
- Tests: listening exam mode hides the script until answered and speaks no labels.

## 1.0.1 · October 2026

Content fixes from the editorial audit of 20 October.

- CCSE explanations rewritten for accuracy: 1001 (sovereignty lies with the people), 1002, 1017 (Cl@ve / certificate / DNIe vs. signature), 1023, 1061, 5064, 5073, 5081; typo «municiales» fixed in 1031.
- Grammar: ser/estar rule no longer reduced to "permanent vs temporary"; perfect vs preterite example uses «hoy» and notes the Spain/Latin America difference; comparisons rule no longer absolute; four ambiguous future/past items rewritten so only one option is correct.
- Writing and speaking models: W1a (prompt and model wording), W2c (no facts beyond the data card), S1b (A2-friendly job description).
- DELE mock overview states that the structure follows the Instituto Cervantes model and the exercises are original and unofficial.
- Review pack: speaking scenes and a note on synthetic audio.

## 1.0 · October 2026

First public version.

- **CCSE:** all 300 questions of the 2026 manual with the official answers, translations (en/ru/uk), a "why" explanation for every question, study by tarea, mistakes review, spaced repetition (1/3/7/16/35 days), 25-question / 45-minute mock exams, progress report.
- **DELE A2:** four reading and listening versions in the exam format; a full mock exam with writing (45 min) and speaking (recorded on the device) or reading + listening only; 12 grammar topics with a level test; 9 vocabulary topics with flashcards; writing practice with hints.
- **For everyone:** Spanish, English, Russian and Ukrainian interface; light and dark themes; works offline and installs as an app; progress stays on the device, with a file backup; no accounts, cookies, analytics or third-party requests.
