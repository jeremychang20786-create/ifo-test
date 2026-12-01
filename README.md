# ifo-test

Automatic test run for the Inevitable Fate mod on Friday Night Funkin' V-Slice 0.8.7.

Every push to `main` builds the game on GitHub Actions, loads `mod/InevitableFateOfficial`
(cutscene videos replaced by 1-second placeholders to keep the repo small) plus the `mod/IFOAutoTest`
driver, plays every song on botplay, and saves the game log, a report and screenshots to the `results` branch.
