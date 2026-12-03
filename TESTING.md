# Phone test checklist

Run these before any ad spend. Use the link with `?debug` and screenshot the log at the bottom of the page after each try.

**How to get the link into Instagram:** put it in a story link sticker on a test account, in the bio, and in an ad preview sent to your phone from Ads Manager. Each opens Instagram's in-app browser slightly differently.

**Result codes:** `App` = Spotify app opened on the playlist · `Prompt` = "Open in Spotify?" sheet appeared first · `Button` = only worked after tapping the button · `Web` = ended in the web player · `Login` = hit a login wall · `Store` = went to the app store · `Stuck` = nothing happened

## iPhone (iOS version: ____ · Instagram version: ____)

| Opened from | Spotify logged in | Spotify logged out | Spotify not installed |
|---|---|---|---|
| Story link |  |  |  |
| Bio link |  |  |  |
| Ad preview |  |  |  |

## Android (phone: ____ · Android version: ____ · Instagram version: ____)

| Opened from | Spotify logged in | Spotify logged out | Spotify not installed |
|---|---|---|---|
| Story link |  |  |  |
| Bio link |  |  |  |
| Ad preview |  |  |  |

## Extra checks

| Check | Result |
|---|---|
| Does Spotify start playing on its own after opening? |  |
| Track link with playlist context: does it open inside the playlist? |  |
| Do `PageView` and `OpenSpotify` show in Meta Events Manager → Test events? |  |
| With `?auto=0`: does the button alone work better than the automatic try? |  |
| Facebook app (not Instagram): same results? |  |

## Notes

### 3 Dec 2026, iPhone, iOS 27, Instagram story/DM link
- Desktop, logged in: page went straight to the open Spotify tab. Works.
- Instagram in-app browser, first version: page flashed, then "There was a problem loading this website" (automatic jump to the `spotify:` link). Fixed by not auto-opening inside Instagram.
- Instagram, green button (`x-safari-https://` to reopen in Safari): nothing happened, so Instagram blocks it. The page then showed the "tap ••• → Open in external browser" hint.
- Instagram ••• → Open in external browser → Safari → "Open in Spotify" (had to tap because the test link had `auto=0`) → iOS prompt "Open in Spotify?" → Open → landed on the playlist in Spotify. Works, but too many steps for an ad.
- Not tried yet inside Instagram: "open.spotify.com" and "open.spotify.com, new window" buttons; a Spotify share link from the app.
- Instagram, "open.spotify.com, new window" button (`window.open` on a tap): switched straight to the Spotify app. This is now what the green button does on iPhone inside Instagram.
- Spotify app deleted, link opened from Instagram: stayed in Instagram's browser and showed the Spotify web player with the playlist. Pressing play asked to sign up free or download the app. No way around this; Spotify needs an account to play full tracks.
- `OpenSpotify` was also counted when Instagram kept the visitor in its own browser (web player). Changed: the page now decides "app" (sends `OpenSpotify`) or "web" (sends `OpenWebPlayer`) per attempt, and keeps a trace of each attempt that `?debug` shows as "last attempt" on the next load. Checked on desktop only (navigating away → web; blocked popup → no event). **To confirm on iPhone in Instagram**, with `?p=sunday&debug`: tap the green button once with Spotify deleted (expect `web`) and once with it installed (expect `app`), then reopen the debug link and screenshot "last attempt" each time.
- Retest of the new logic, Spotify deleted, Instagram, green button: window.open returned a window; the page lost focus at 12ms and was hidden at 25ms with the window still open, so it was counted as **web** (`OpenWebPlayer`, signal "hidden, window open"). Correct. The window still reported open when the visitor came back to the page at 2.7s. Instagram's user agent on this phone says iOS 26.6.2. Still to do: the same tap with Spotify installed (expect **app**).
