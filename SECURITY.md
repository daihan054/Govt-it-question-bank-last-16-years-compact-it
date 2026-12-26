# Security

## Reporting a problem

If you find a security problem in the website (https://daihan054.github.io/Govt-it-BD-question-bank-encyclopedia/), please do not open a public issue. Use GitHub's private report instead: **Security → Report a vulnerability** on this repository.

## What is public on purpose

- Everything in this repository and on the website is public: the question bank, the site's code and the Firebase web config (`apiKey`, project id). The Firebase web config identifies the project; it is not a password. Access to user data is controlled by the Firestore security rules (`live-it-mcq-website/firestore.rules`) and Firebase Authentication.
- No secret (service account key, database password, OAuth client secret, paid API key) may ever be committed. If one is committed by mistake, rotate it at once: deleting the file does not remove it from git history.

## How the site is protected

See section 13 of `live-it-mcq-website/ARCHITECTURE.md`.
