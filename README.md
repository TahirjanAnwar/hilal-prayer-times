# Hilal Prayer Times

Desktop app for Windows and macOS: the five daily prayers with adhan, a Juma row on Fridays, countdowns, and an AI assistant for Islamic questions. Languages (20): English, Uyghur, Arabic, Urdu, Hindi, Indonesian, Turkish, Uzbek, Russian, Dutch, German, French, Spanish, Italian, Portuguese, Norwegian, Swedish, Finnish, Japanese and Korean.

## Download

Windows: get the latest `Hilal-Prayer-Times-Setup-<version>.exe` from the [Releases page](https://github.com/TahirjanAnwar/hilal-prayer-times/releases/latest) and run it. After that, new versions arrive through Settings → Updates inside the app.

macOS: get `Hilal-Prayer-Times-<version>.dmg` from the same page. It runs on macOS 12 (Monterey) and later, on Intel and Apple Silicon. It is built by GitHub Actions and is not notarized, so the first time right-click the app and choose Open.

## Web version

The app also runs in a browser, on a computer or a phone: <https://tahirjananwar.github.io/hilal-prayer-times/>. It has the prayer times, the Islamic days and the calendar, the Quran reader, a Qibla finder, the tasbih, the colour modes and all languages. A web page cannot do everything a program can, so the desktop widget, starting with Windows, family mode and an own adhan file are only in the desktop app, and the adhan sounds only while the page is open. Ask AI works with your own Claude API key, which stays in your browser.

The site is built from the same files as the desktop app by `node scripts/build-web.js` (into `_site/`) and published by the "Web version" workflow on every push to `main`.

## Run and build

```bash
npm install
npm start
```

Windows installer (`dist/Hilal-Prayer-Times-Setup-<version>.exe`):

```bash
npm run dist:win
```

macOS `.dmg`: a Mac is required, so GitHub builds it. Push this folder to a GitHub repository, open the **Actions** tab, run **Build installers**, and download the `.dmg` (and `.exe`) from the finished run. Pushing a tag such as `v1.0.0` starts the same build.

The Mac build is packed with Electron 43 (`-c.electronVersion` in the `dist:mac` script) because Electron 44 and later need macOS 13, and Electron 43 is the last line that runs on macOS 12. Windows uses the Electron version in `devDependencies`. Keep the app code to APIs that Electron 43 has.

The logo lives in `assets/logo.svg`; after changing it run `npm run icons`.

## How it works

- Prayer times are calculated on the computer with the `adhan` library; no internet is needed once a location is saved.
- Automatic location uses the internet connection (ipwho.is, then ipapi.co) and gives the city, not the street. City search uses Open-Meteo geocoding.
- The app keeps running in the system tray so the adhan can play. Quit from the tray icon menu.
- "Start when the computer starts" registers the installed app with Windows/macOS login items. It is not applied when running with `npm start`.
- The AI assistant calls the Claude API (`claude-opus-5-5`) with the key saved in Settings. The key is encrypted with the operating system's keychain and never leaves the computer except to call the API. No key is included in this repository: each user creates their own at console.anthropic.com and adds it under Settings → AI assistant.

## Unsigned installers

The installers are not code-signed. Windows SmartScreen shows "Windows protected your PC" (choose More info, Run anyway). On macOS, right-click the app and choose Open the first time. Signing needs a paid certificate (Apple Developer Program for macOS, a code-signing certificate for Windows).

## Desktop widget

A small window on the desktop shows the next prayer and a countdown (`src/widget.html`). It can be dragged anywhere and remembers its place. It has no close button and refuses Alt+F4; it is switched off under Settings → General, which on a child's computer needs the parent PIN. By default it sits on the desktop behind other windows; "Keep the widget above other windows" changes that.

### Hadith and dua on the widget

Below the countdown the widget shows a hadith and a short dua (`src/wisdom.js`), changing once a day or every 1, 3, 6 or 12 hours (Settings → General).

- Hadiths: only from Sahih al-Bukhari and Sahih Muslim, given as the meaning in simple words, with the collection named. On a child's computer only the ones marked for children are shown (parents, helping at home, manners).
- Duas: verses of the Quran, with the Arabic text and the verse number.
- The translations were written for this app and have not been reviewed by a scholar. Corrections are welcome.
- The glass look is a see-through grey tint; Windows 10 cannot blur what is behind a window.

## Updates

Settings → Updates → **Update** downloads the current app files from the `main` branch of this repository (`updater.js`), checks each file against the checksum GitHub lists for it, and restarts into them. Only changed files are downloaded. The downloaded copy lives in the user's app-data folder; `boot.js` starts it instead of the installed copy and falls back to the installed copy if it fails to start twice.

The updater replaces the top-level `*.js` files (except `boot.js`), `package.json`, `src/` and `assets/`. A change to `boot.js`, the npm dependencies, the Electron version or `build/keyblock.exe` needs a new installer: raise `"shell"` in package.json and `SHELL` in boot.js, and older installs will say so. If you fork the project, change `REPO` in `updater.js`.

From version 1.7.0 the app also looks for a new version by itself, half a minute after it starts, then every half hour, and when its window is opened. When there is one, the main window comes up with a message and a short sound: **Update now** or **Later** (asks again after a day). On a child's computer the update needs the parent PIN. It can be switched off in Settings → Updates.

## Colours and Ramadan counter

The round button at the top switches between Automatic (Day from sunrise until Maghrib, Night after it), Day, Night, Relaxed (warm, low-contrast colours), Dark Glass and Light Glass; Settings also offers "Same as the computer". Under the countdown the app shows the days until Ramadan, or the day of Ramadan and the days left. The Islamic dates are calculated (Umm al-Qura calendar) and can differ by a day from a local moon sighting; Settings → Calculation has a correction of up to two days.

In the two glass looks the main window is see-through: the desktop shows behind it, and Settings → General → **Glass transparency** (0–100%) sets how much. That window has no system title bar (the header has its own minimise and close buttons and moves the window) and cannot be resized. The desktop behind it is not blurred.

The dua on the widget has a play button: it plays the verse from Quran.com (recited by Mishari Rashid al-Afasy, streamed from verses.quran.com, so it needs internet) and lights up each word as it is recited, in the Arabic text and in a line that spells the dua in English letters. A speed button beside it switches between 0.5×, 0.75×, 1× and 1.25×; the choice is remembered. The recording and the word timings are Quran data provided by Quran Foundation: the app asks the Quran.com API for them when the play button is pressed and keeps the answer on the computer for under a week. `src/wisdom.js` only says which words of which verse each dua is. The Arabic text of the duas is the Tanzil Project's Quran text, word for word (see License).

## Weather

Next to the city name, and on the widget, the app shows the temperature and a weather icon for the chosen place. The reading comes from [Open-Meteo](https://open-meteo.com) (no account needed) and is refreshed every 15 minutes; only the coordinates of the place, rounded to about a kilometre, are sent. Settings → General has the unit (Automatic, °C, °F) and can switch it off.

## Family mode (child lock)

Set up in Settings → Family. One computer is the parent's, the others are children's; all use the same parent PIN and the same home network.

- A child's computer (Windows only) shows a full-screen lock from each prayer time for 15 minutes. The keyboard is blocked by `build/keyblock.exe` (source: `scripts/keyblock.cs`, rebuild with `npm run keyblock`). Windows does not let any program block Ctrl+Alt+Del.
- The lock ends when the time is up, when the parent presses Unlock in the Family tab, or when the parent PIN is entered on the lock screen's number pad.
- The parent's Family tab lists the children's computers, sets the lock length and which prayers lock, and shows alerts: app closed unexpectedly, Task Manager opened, wrong PIN five times, unlocked with the PIN.
- On a child's computer, Settings and quitting need the parent PIN, a Windows scheduled task restarts the app within a minute if it is closed, and "Block Task Manager" (administrator password needed) switches Task Manager off for that Windows account.
- Link: each child broadcasts a signed status message over UDP port 47815 every 3 seconds and the parent answers it. Nothing leaves the home network. The parent's computer must allow the app through Windows Firewall.
- Limits: a child who signs in with an administrator account, or who deletes the app's settings folder, can get around the lock; the parent then sees that computer as offline. Give children a standard Windows account.

## Reward score

Part of family mode, meant to encourage children to pray.

- 15 minutes before each prayer that locks, a child's computer shows a reminder ("Allah's reward is waiting for you").
- Each prayer lock creates a record. The parent answers "Prayed" or "Not prayed" in the Family tab; the app cannot see whether a child prayed. "+ Prayer" adds one that was prayed while the computer was off.
- A confirmed prayer adds 10 to that child's score. The number comes from Quran 6:160 (a good deed is rewarded with ten like it) and is shown as "at least 10 hasanat"; the app does not claim to know the full reward. No text gives a fixed total for one prayer.
- The scoreboard (Family tab, also visible on the children's computers) shows this week's score and the total. The weekly score starts again every Monday and last week's winner is shown; the total never goes down.

## Adhan sounds

Fajr always plays `assets/fajr.mp3`. The other prayers play one of `assets/adhan-1.mp3` to `adhan-7.mp3`, chosen in Settings (or your own audio file). The recordings were supplied by the app owner.

## License

The source code is under the MIT license (see LICENSE). The adhan recordings in `assets/*.mp3` are not covered by it.

The spoken istighfar (`tasbih/voice/`, packed into `src/tasbih.js`) is by ArabicAudios, from Wikimedia Commons, under CC BY-SA 3.0; what was changed is in `tasbih/voice/CREDITS.txt`. The app names the source in the menu of the Istighfar page. `src/tasbih.js` contains three.js (MIT license).

The Arabic text of the widget's Quran duas (`src/wisdom.js`) is from the [Tanzil Project](https://tanzil.net): Tanzil Quran Text (Simple, version 1.1), Copyright (C) 2007-2026 Tanzil Project, under Creative Commons Attribution 3.0. The words are not changed: each dua is a run of words of a verse, as they stand in that text. Tanzil's notice is at the top of the file, and the app names the source, with a link to tanzil.net, under the list of surahs in the Quran tab. `node scripts/dua-text.js <Tanzil's text file>` checks the file against a copy of the text from [tanzil.net/download](https://tanzil.net/download/) (text type Simple, every "Include" box unticked, format "Text (with aya numbers)"), and writes the words for a new dua.

## Quran

The Quran tab lists the 114 surahs. Opening one shows the Arabic text with a translation in the app's language under each verse, and plays the recitation of Mishari Rashid al-Afasy while each word lights up as it is recited. Click a word or a verse to recite from there; the bar at the bottom has previous and next verse, a speed button (0.5× to 1.25×) and a button that repeats the current verse. A press on the speed button goes to the next speed; holding it down (or a right click) opens a small menu with every speed, to choose one directly. The app remembers where you stopped and offers to continue from the Prayer times page.

Quran data provided by Quran Foundation: the text, the translations and the word timings come from the [Quran.com](https://quran.com) API. The line under the list of surahs gives this credit and names the translator of the translation in use and the reciter. A surah that has been read is kept on the computer for just under a week, which is as long as Quran Foundation's [developer terms](https://api-docs.quran.foundation/legal/developer-terms/) allow, and is then removed and fetched again the next time it is opened. So after a week without internet the reader asks for a connection. The audio is streamed, so listening always needs one.

The list of the 114 surahs itself (their names and numbers of verses, `src/quran-list.js`) is written out by hand in the app and is not API data.

## Reminder before the prayer

Some minutes before each prayer (15 by default; 5 to 60 can be chosen in Settings) a reminder covers the whole screen, above every other window: the prayer's name, a countdown, and a kind request to save your work, close what you are doing, make wudu and get ready. It only reminds: "I am getting ready", Esc or Enter closes it, and it goes away by itself when the prayer time comes. It can be switched off in Settings; on a child's computer that needs the parent PIN.

## Qibla finder

The web version (the phone design) has a Qibla finder in its tab bar.

Tapping the Qibla tab opens a compass. The dial turns with the phone, the Kaaba mark sits on its rim, and the page says to turn left or right, and by how many degrees, until the mark is under the pointer at the top; then the compass turns green and the phone vibrates. Holding the tab down shows the same live direction in a small pop-up, without leaving the page you are on.

The Qibla direction is calculated from your place. A phone's compass points to magnetic north, not true north, so the page adds the magnetic declination of your place, calculated with the World Magnetic Model 2025 (`web/magnetic.js`, valid until 2030 and checked against NOAA's published test values by `node scripts/test-magnetic.js`). Things to know:

- An iPhone asks once whether the page may use "Motion & Orientation". Safari cannot vibrate from a web page, so on an iPhone finding the Qibla shows (green), but the phone does not vibrate.
- A computer has no compass: it shows the direction on a dial with north at the top.
- A phone's compass is only as good as its calibration. Hold the phone flat, away from metal, and move it in a figure of eight if the direction looks wrong.

## Tasbih

The Tasbih tab has two pages, drawn in 3D in the colours of the chosen look. A click or a tap anywhere on the picture counts one; the space bar counts too. The arrow button takes one back, also with Backspace.

- **Tasbih**: a string of 33 beads. "After prayer" goes through Subhan Allah, Al-hamdu lillah and Allahu akbar, 33 times each, and one sentence that makes the hundred (Sahih Muslim 597). "Free" only counts. The menu has four kinds of beads.
- **Istighfar**: a glass of black water stands for a heart that has turned dark. Every istighfar is a drop of clear water, and after 1000 the glass is clear. "Continue" puts it on the shelf and brings the next one. The speaker button reads every istighfar aloud, for people who cannot read it.

One can be counted every 0.75 seconds (`tasbih/pace.js`); a faster click does not count. The voice takes longer than that, so with fast clicks it finishes what it is saying and joins in again with a later one.

The istighfar of each day is kept in a calendar (the button with today's number). The count starts again at midnight on the clock of the device. A day earns a medal: bronze at 25,000, silver at 50,000, gold at 75,000 and diamond at 100,000. Everything is kept on the device only.

The source is in `tasbih/`. It is bundled with three.js into `src/tasbih.js`, which the page fetches when the tab is first opened. After a change in `tasbih/`, run:

```bash
npm run tasbih
```

## Ask AI button

Ask AI has no tab in the tab bar: it is opened with a round button with a robot face that floats over the page, in the desktop app and in the web version. Drag it to any place above the tab bar; a click or a tap opens Ask AI, and any tab leaves it again.

The button only rests where the page is empty. Let go of it over the logo, the app name, the countdown, a prayer time or any other text or picture, and it waits two seconds, with a soft ring around it, and then slides to the nearest free spot. It comes back to the place you chose whenever that place is free, and it moves out of the way when the page under it changes (another tab, the adhan banner). On a page that is full, such as the list of surahs, it rests on the empty part of a row, never on text; in the Quran reader it keeps to the line with the surah's name, outside the text that moves with the recitation. It is not shown on the Ask AI page and in Settings.

## Settings

Settings is a list of headings. Tapping a heading opens its settings under it and closes the section that was open; tapping it again closes it.

## Islamic days

Clicking the Ramadan line under the countdown opens a list of the coming days of the Islamic year with the days left and the date. The dates are calculated with the Umm al-Qura calendar (see `src/hijri.js`) and follow the Hijri date adjustment in Settings; the real day depends on the moon sighting and can differ by a day.

## Calendar

The Islamic days list has a Calendar button. The calendar shows a month with the Gregorian and the Islamic date on every day; the listed Islamic days have a dot, the white days a ring, and the first day of an Islamic month is coloured. Choosing a day shows its prayer times below the month. The Timetable view shows the same month as a table with all prayer times, one row for each day, like the month sheet of a mosque.

The switch at the top chooses whose months the calendar shows: Gregorian (January, February, …) or Hijri (Muharram, Safar, …). In the Hijri calendar a page is one Islamic month of 29 or 30 days: the large number is the Islamic day, the Gregorian day stands small with it, and the first day of a Gregorian month is coloured. The month view, the timetable, the arrows and the arrow keys work the same in both, and the app remembers which calendar and which view were used last.

The times are calculated in the same way as on the Prayer times page (`computeRange` in `src/prayer.js`), so they follow the method, the Asr rule and the place from Settings. The week starts on the day that is usual for the language, and the Islamic dates follow the Hijri date adjustment.
