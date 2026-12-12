# dnm-test

Automatic test run for the Date-Night Masses V-Slice port on Friday Night Funkin' V-Slice 0.8.7.

Every push to `dnm-test` builds the game on GitHub Actions with a phone-shaped 1558x720 window, loads
`mod/DateNightMasses` (cutscene videos replaced by 2-second placeholders to keep the repo small) plus the
`mod/DNMAutoTest` driver, plays every song on botplay and the three story weeks, and saves the game log,
a report and screenshots to the `dnm-results` branch.
