# Playlist landing page

A small page on our own domain that sits between an Instagram ad and Spotify. Its job is to get someone who taps an ad into the **Spotify app** (where they're logged in), not the Spotify web player inside Instagram's browser (where they usually aren't).

```
Ad tap → go.yourdomain.com/sunday → Spotify app, playlist page → listener taps Save
```

## What the page does

1. Reads which playlist to show from the address (`/sunday`) and looks it up in `config.js`.
2. Sends `PageView` and `ViewContent` to the Meta pixel, if a pixel ID is set.
3. On phones, tries to open the Spotify app straight away:
   - iPhone: `spotify:playlist:ID`
   - Android: an `intent://` link that names the Spotify app, with the web player as fallback
4. Shows a big "Open in Spotify" button in case the automatic try is blocked (some in-app browsers only allow it after a tap).
5. If the visitor is still on the page after 2.5 seconds, it shows "listen in the browser" and "get Spotify" links, plus a tip to open Instagram's page in the external browser.
6. On a computer it goes straight to the web player.

### Events sent to Meta

| Event | When |
|---|---|
| `PageView`, `ViewContent` | Page loads |
| `OpenSpotifyAttempt` | The page tries to open the app (auto or button) |
| `OpenSpotify` | The page went into the background soon after a try, which almost always means the app opened |
| `OpenWebPlayer` | Visitor chose the browser, or desktop redirect |
| `GetSpotify` | Visitor tapped the app store link |

Make `OpenSpotify` a custom conversion in Events Manager and optimise the ads on it. Meta can't see Spotify follows, so log each playlist's follower count daily and compare it with spend.

This version only uses the browser pixel. Adding Meta's Conversions API (server-side, more reliable with iOS privacy settings) needs a small server function and can come later.

## Set up

1. **Pixel:** paste the pixel ID into `metaPixelId` in `config.js`.
2. **Playlists:** add one entry per link under `playlists`. The key is the address: `sunday` → `go.yourdomain.com/sunday`.
3. **Hosting:** drag this folder into Netlify or Cloudflare Pages (both free). The `_redirects` file makes every address load the page.
4. **Domain:** point a subdomain such as `go.warmpress.com` at the host. Verify the domain in Meta Business Settings so the pixel can be used for ad optimisation.

## Testing on phones

Add `?debug` to any link (`go.yourdomain.com/sunday?debug`) to see a log under the page: which platform and in-app browser it detected, which link it tried and what happened. The debug panel also has buttons to try each link type by hand. Add `&auto=0` to stop the automatic try.

Use `TESTING.md` to record results before any ad spend.

## Not confirmed yet

- Whether Instagram's in-app browser lets the page open the Spotify app without a tap, on iPhone and on Android.
- Whether Spotify starts playback when it opens from a link (as far as we know it doesn't).
- Whether a track link with `?context=spotify:playlist:…` opens the track inside the playlist.
- What Rod's version does differently ("keeps going back until they're logged in"). His notes would settle it.

## GitHub Pages (for testing)

The repo can also be served with GitHub Pages. `404.html` is a copy of `index.html`, so addresses like `/spotify-deeplink/sunday` still load the page. Those come back with a 404 status, though, so for ads and tests prefer the query form, which returns a normal 200:

```
https://recire.github.io/spotify-deeplink/?p=sunday
```

After editing `index.html`, copy it over `404.html` again.
