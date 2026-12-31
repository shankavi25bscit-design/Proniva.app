# Proniva

People need an accessible way to improve their knowledge of pronoun practice and use it in everyday situations. This solution provides simple explanations and topic-based practice to support communication skills.

---

## Android APK

- **App Name**: Proniva (`app.proniva.mobile`)
- **GitHub Release APK**: [Download Proniva.apk](https://github.com/shankavi25bscit-design/Proniva.app/releases/download/v1.0.0-apk/Proniva.apk)
- **Localhost APK (when server is running)**: `http://localhost:3000/downloads/Proniva.apk`

### Installing the APK on Android
1. Download `Proniva.apk` to your Android device.
2. Open the downloaded file from your browser or file manager.
3. Enable **Install unknown apps** if prompted, then tap **Install**.

---

## Technical Stack

- **Frontend**: HTML5, CSS3 (responsive mobile/tablet/desktop + high-contrast accessibility), Vanilla JavaScript, Web Speech API (`speechSynthesis`)
- **Backend**: Node.js (`http` server), `crypto` (`scryptSync` password hashing, `timingSafeEqual`, HMAC-SHA256 signed `HttpOnly` session cookies)
- **Database**: Built-in `node:sqlite` (`data/proniva.db`) storing users, lesson progress, quiz scores, bookmarks, and achievements
- **Mobile Packaging**: Capacitor 7 (`@capacitor/core`, `@capacitor/cli`, `@capacitor/android`)
- **CI/CD**: GitHub Actions (`ubuntu-latest`, Node 20, Java 21, Gradle) building `app-debug.apk` and publishing `Proniva.apk` to GitHub Releases

---

## Features

- **Homepage & Navigation**: Welcome hero, daily warmup spotlight, and filterable learning options.
- **Authentication**: User-friendly login & registration with real-time validation, password strength meter, and direct email sign-in.
- **Pronoun Learning Modules**:
  - Core Pronoun Foundations & 5 separate learning cards (Personal, Possessive, Reflexive, Demonstrative, Relative)
  - Dedicated Subject & Object Pronouns lesson and Possessive Pronouns lesson
  - Beginner Mode (simple rules) & Advanced Mode (formal clauses like `who` vs. `whom`)
- **Interactive Practice & Assessments**:
  - 4-Option Multiple-Choice Quiz with automatic scoring and instant feedback
  - Fill-in-the-Blanks exercises with hints and word bank
  - Two-step Sentence Correction exercises
  - Daily Pronoun Practice with learning goals and `+50 XP` daily challenge
  - Real-Life Conversation Practice (School, Home, Workplace, Social)
  - Comprehensive 10-question Final Assessment with per-category breakdown
- **Audio & Accessibility**:
  - Pronunciation Audio Lab with IPA phonetics and adjustable playback speed (`0.75x`, `1.0x`, `1.15x`)
  - Keyboard skip-link, `:focus-visible` outlines, `A+` large text, High-Contrast mode, and `aria-live` screen reader announcements
- **Dashboard, Gamification & Discovery**:
  - Personalized Dashboard with weekly accuracy chart, skill breakdown, downloadable performance report, and smart lesson recommendations
  - Gamification Hub with XP levels, daily streaks, badges, and rewards store
  - Bookmarks manager for important/difficult topics and live Search across all content

---

## Workflow

```mermaid
flowchart LR
  A["Home & Sign In"] --> B["Choose Mode (Beginner / Cards / Advanced)"]
  B --> C["Topic Lessons & Audio Lab"]
  C --> D["Practice (Quiz / Blanks / Correction / Conversations)"]
  D --> E["Final Assessment"]
  E --> F["Dashboard, Recommendations & Rewards"]
```

### Android APK Build Workflow
1. `npm run build:www` copies `*.html`, `styles/`, and `scripts/` into `www/`.
2. `npx cap sync android` syncs web assets into the Capacitor Android project.
3. GitHub Actions (`.github/workflows/build-apk.yml`) runs `./gradlew assembleDebug` with Java 21 and publishes `Proniva.apk` to GitHub Releases.

---

## Running & Verification

```bash
node server.js
```

Open [http://localhost:3000](http://localhost:3000) in your browser, or run the end-to-end verification suite:

```bash
node tests/verify.js
```

---

## Prompt History

1. **Prompt 1**: Create a modern and attractive Proniva homepage with welcome section, navigation bar, and learning options, run the application and push into GitHub.
2. **Prompt 2**: Develop a secure login and registration page with user-friendly forms and validation, run the application and push into GitHub.
3. **Prompt 3**: Create a pronoun learning module with simple explanation, definition and real-life examples, run the application and push into GitHub.
4. **Prompt 4**: Design separate learning cards for personal, possessive, reflexive, demonstrative, and relative pronouns, run the application and push into GitHub.
5. **Prompt 5**: Add personal pronoun lessons with subject and object pronouns, examples and practice questions, run the application and push and commit to GitHub.
6. **Prompt 6**: Develop possessive pronoun lessons with clear explanations, examples, and interactive activities, run the application and push and commit into GitHub.
7. **Prompt 7**: Create an interactive multiple-choice quiz with four options, automatic scoring, and instant feedback, run the application and push and commit into GitHub.
8. **Prompt 8**: Add fill-in-the-blanks exercises to help users practice correct pronoun usage in sentences, run the application and push and commit into GitHub.
9. **Prompt 9**: Develop sentence correction exercises where users identify and correct pronoun grammar mistakes, run the application and push and commit into GitHub.
10. **Prompt 10**: Create a daily pronoun practice section with new questions, learning goals and daily challenges, run the application and push and commit into GitHub.
11. **Prompt 11**: Add real-life conversation practice for school, home, workplace, and social situations, run the application and push and commit into GitHub.
12. **Prompt 12**: Develop a beginner learning mode with simple grammar explanation and easy-to-understand examples, run the application and push and commit into GitHub.
13. **Prompt 13**: Create an advanced learning mode with complex sentences, challenging exercises, and grammar activities, run the application and push and commit into GitHub.
14. **Prompt 14**: Design a personalized dashboard showing completed lessons, quiz scores, achievements and learning progress, run the application and push and commit into GitHub.
15. **Prompt 15**: Add a progress tracking system with visual charts and performance reports for users, run the application and push and commit into GitHub.
16. **Prompt 16**: Implement a gamification system with points, badges, rewards, and learning streaks, run the application and push and commit into GitHub.
17. **Prompt 17**: Create a bookmark feature allowing users to save important lessons and revisit difficult topics, run the application and push and commit into GitHub.
18. **Prompt 18**: Add a search feature to find pronoun categories, grammar lessons, examples and practice questions, run the application and push and commit into GitHub.
19. **Prompt 19**: Make the Proniva application fully responsive and compatible with mobile, tablet, and desktop devices, run the application and push and commit into GitHub.
20. **Prompt 20**: Implement accessibility features including readable fonts, keyboard navigation, clear colors and screen reader support, run the application and push and commit into GitHub.
21. **Prompt 21**: Add pronunciation audio and example sentences to improve users' grammar and communication skills, run the application and push and commit into GitHub.
22. **Prompt 22**: Develop a personalized recommendation feature that suggests lessons based on user quiz scores and learning performance, run the application and push and commit into GitHub.
23. **Prompt 23**: Create a final assessment covering all pronoun types with automatic scoring and performance report, run the application and push and commit into GitHub.
24. **Prompt 24**: Integrate a SQLite database (`node:sqlite`) to store user accounts, learning progress, quiz scores, bookmarks, and achievements, run the application and push and commit into GitHub.
25. **Prompt 25**: Perform complete testing, fix errors, improve UI and performance, verify all features, run the final application and push and commit into GitHub.
