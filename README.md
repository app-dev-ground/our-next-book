# Our Next Book

A small website that helps a book club pick its next read. Members link their Goodreads shelves, and the site shows what everyone likes, suggests books the group would enjoy, runs a ranked vote, tracks meetings and ratings, and writes discussion questions.

Everything runs in one Cloudflare Worker on the free plan: the page, the club storage (Workers KV) and a small proxy for Goodreads RSS feeds and Open Library searches.

## Features

- Clubs locked with a code and a 6 to 12 digit PIN, checked by the server on every read and write
- Taste map, "who reads like whom" matches and reading personalities from members' ratings
- Book suggestions from members' Want to Read lists and Open Library
- Ranked-choice ballot, meeting planner with calendar files, and ratings after each meeting
- Optional discussion questions written by Claude (bring your own Anthropic API key)
- No accounts, ads, analytics or tracking; fonts are served by the Worker itself

## Deploy

1. Create a Cloudflare account and a Worker (Workers & Pages → Create → Hello World).
2. Click **Edit code**, replace everything with the contents of `worker.js`, and click **Deploy**.
3. Create a Workers KV namespace and bind it to the Worker with the variable name `CLUBS`.
4. Optional: add a secret named `ANTHROPIC_API_KEY` for discussion questions.
5. Open the Worker's URL and start a new book club.

The comment block at the top of `worker.js` has the same steps in more detail.

## Editing

The page lives in `page.html`. After changing it, run `node build.mjs` to put it back into `worker.js`, then deploy `worker.js` again. In `page.html`, `CONFIG.contact` sets the email shown on the Privacy and terms screen.

## Notes

- Goodreads has no public API. The site reads public shelves through the Goodreads widget and RSS feeds, and members can paste their CSV export instead. Private profiles can't be read.
- Covers and book details come from [Open Library](https://openlibrary.org).

## License

MIT, see `LICENSE`. The bundled fonts are under the SIL Open Font License, see `FONTS-LICENSE.md`.
