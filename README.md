# Braille Kunj · ब्रैल कुंज

Learn braille from the first dot: Hindi (Bharati Braille 2.1) and English (UEB Grade 1, plus the Grade 2 contractions) lessons, games, practice and a text-to-braille translator, in one static page that works on a computer with a keyboard or a phone with a touchscreen.

Made by Accessible Tantra · एक्सेसिबल तंत्र.

---

## Repository description (for the GitHub About field)

**English**
> Free braille learning web app from Accessible Tantra. Hindi (Bharati Braille 2.1) and English (UEB Grade 1 and Grade 2) lessons from zero for adult beginners, a visible and spoken braille cell, practice games, a Grade 1 translator and .brf files for an embosser. No install, no account, works offline once loaded.

**हिंदी**
> एक्सेसिबल तंत्र का मुफ़्त ब्रैल सीखने का वेब ऐप। बड़ों के लिए हिंदी (भारती ब्रैल 2.1) और अंग्रेज़ी (UEB ग्रेड 1 और ग्रेड 2) के पाठ शुरू से, दिखने और सुनने वाली ब्रैल सेल, अभ्यास के खेल, ग्रेड 1 का अनुवाद और एम्बॉसर के लिए .brf फ़ाइल। कुछ भी इंस्टॉल नहीं करना, खाता नहीं बनाना।

## Topics (repository tags)

`braille` `bharati-braille` `ueb` `hindi` `devanagari` `accessibility` `blind` `low-vision` `visual-impairment` `screen-reader` `nvda` `braille-literacy` `special-education` `india` `brf` `braille-embosser` `github-pages` `static-site`

---

## What it is for

Two learners, one tool:

- **Late-blind adults** who work with speech and a keyboard. Everything is spoken, every answer is confirmed aloud, and the whole app runs from the keyboard: `S D F J K L` for dots 1 to 6, `Enter` to enter a cell, `Alt+R` to repeat the question, `Backspace` to clear.
- **Sighted special educators and B.Ed trainees** who have to see a braille cell, not just hear it. In visual mode every cell is drawn: raised dots solid, flat dots outlined, the letter or sign beside it, and the dots numbered. Speech stays on top of it.

A learner picks a mode on the home page and can change it at any time.

## What is inside

| Part | What it does |
| --- | --- |
| Lessons | 37 in all: 11 Hindi, 9 English Grade 1 (lesson one teaches the cell itself, with no letters, then the letters follow), and 17 English Grade 2. Each letter lesson teaches a cell, then drills it until it has been written correctly twice. |
| Games | Five practice games: Dot Echo, Letter Hunt, Cell Sprint, Which Sign, Cell Memory. All keyboard and touch. |
| Check | Twenty cells, scored, with a practice record at the end. |
| Practice record | Name, date, what was checked, score, pass or fail. Printed from the browser. Labelled plainly as not a recognised qualification. |
| Translator | Text to braille in Hindi and English Grade 1, drawn as cells. |
| .brf download | Braille-ready file for an embosser: 40 by 25 default, plus 34 by 28 (Index Basic-D, common in India), 39 by 25 and 36 by 28. |

## What it does not do

- **English Grade 2 in the translator.** Grade 2 contractions are taught in the lessons, but the translator does not contract English. It translates Grade 1 only.
- **The rupee sign.** No braille sign for ₹ is standard in either table, so rupee amounts are written as `Rs.` and the page says so in one line.
- **A qualification.** The practice record is a record of practice. It is not recognised by any board or institution, and the page and the printed record both say so.
- **A server.** There is none. Every file is static, and nothing is sent anywhere. Progress and the learner's name are kept in the browser's own storage.

## Standards

- **Hindi:** Bharati Braille 2.1, NIEPVD Dehradun, 4 January 2026 (draft for public consultation, 30 December 2025). Halant is dot 4 written before the consonant, nukta is dot 5 before the letter, `क्ष` and `ज्ञ` are single cells, `ड़` and `ढ़` are letters of their own. Hindi has no contractions.
- **English:** Unified English Braille, per the ICEB Rules of UEB (3rd edition, 2024). Grade 1 in the lessons and in the translator. The Grade 2 contractions (wordsigns, groupsigns, lower signs, dot 5 words, endings and shortforms) are taught in 17 lessons and are not yet applied by the translator.
- **.brf:** Braille ASCII, CRLF line endings, every line padded to the full width, form feed after every page.

The Hindi translator was checked cell for cell against liblouis 3.39.0 (`hi-in-g1.utb`): 600 of 600 Hindi Wikipedia words and 36 of 36 standard test vectors match.

## Running it

It is a static site with no build step.

```
python3 -m http.server 8000
# then open http://localhost:8000
```

To publish: push these files to a repository and turn on GitHub Pages (Settings → Pages → Deploy from a branch → `main` / root). `index.html` is the entry point and `logo.svg` is the site icon.

## Files

```
index.html          the whole app shell
style.css           all styling, including print styles for the record
logo.svg            six-dot cell with क (dots 1 and 3) raised, used as the site icon
logo-wordmark.svg   the same cell with the name beside it
js/config.js        the name, tagline, description, tags and standards line: one place, not scattered
js/hindi.js         Hindi (Bharati Braille 2.1) translator
js/english.js       English Grade 1 translator
js/braille.js       the six-dot input: keyboard, touch, announcements
js/cellview.js      a cell drawn as a picture: raised, flat, letter beside it
js/speech.js        speech, split into sentences, unlocked on the first tap
js/lessons*.js      lesson content (English Grade 1, English Grade 2, Hindi)
js/lessons.js       the lesson runner
js/games.js         the five games
js/exam.js          the twenty-cell check and the practice record
js/brf.js           .brf writer
js/app.js           views, language, wiring
```

## Licence and credit

Made by Accessible Tantra for its own learners. The braille tables follow NIEPVD and ICEB publications; the words of those standards belong to their publishers.
