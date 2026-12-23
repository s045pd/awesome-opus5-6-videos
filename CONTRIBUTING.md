# Add a work

The quickest way is [the form](https://github.com/s045pd/awesome-opus5-6-videos/issues/new?template=submit.yml). A link to the post is enough.

It fits if the creator says it was made with Claude Opus 5.6, the post is public, and there is a video to watch.

## By pull request

1. Add an entry to `data/videos.json` and a page to `prompts/`. Copy the shape of an existing pair.
2. Run `python3 scripts/media.py`. It needs `ffmpeg` and Pillow, and only fetches entries it has not seen.
3. Run `python3 scripts/build.py`. It rewrites both READMEs and the site data, so do not edit those by hand.
4. To see the site, run `python3 -m http.server -d docs` and open <http://localhost:8000>.

Only quote a prompt the creator published.

## Remove or correct your work

Open an issue from any account and link the post.
