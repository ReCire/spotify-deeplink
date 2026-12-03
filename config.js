// Settings for the playlist landing page. This is the only file you need to edit.
//
// Each entry under `playlists` becomes a link: go.yourdomain.com/<key>
// e.g. go.yourdomain.com/sunday opens the Sunday Morning playlist.

window.LINK_CONFIG = {
  brand: "onlow",

  // Meta pixel ID from Events Manager. Leave empty until the pixel exists;
  // the page still works, it just doesn't report to Meta.
  metaPixelId: "",

  // Used when the link has no playlist key, e.g. go.yourdomain.com/
  defaultSlug: "sunday",

  // Try to open the Spotify app as soon as the page loads.
  // Some in-app browsers block this without a tap; the button is the backup.
  // Override per visit with ?auto=0 or ?auto=1 when testing.
  autoOpen: true,

  // Same, but inside Instagram's and Facebook's own browsers. Off because the
  // automatic jump there showed "There was a problem loading the website".
  autoOpenInApp: false,

  // Show Spotify's preview player under the button on phones. People without
  // the Spotify app or an account can hear 30-second previews there.
  preview: true,

  playlists: {
    sunday: {
      title: "Sunday Morning",
      subtitle: "Slow mornings, coffee & soft sounds",
      type: "playlist", // "playlist" or "track"
      spotifyId: "4U1ZXhUruYlZZ5uFwGvoQ4",
      // Optional. Leave empty and the cover is fetched from Spotify.
      cover: ""
    }

    // A track link that opens inside a playlist (objective 1: streams).
    // Whether Spotify honours the playlist context from a link is one of the things to test.
    // example: {
    //   title: "Glimpse of a Dream",
    //   subtitle: "Ea Akilat",
    //   type: "track",
    //   spotifyId: "TRACK_ID",
    //   contextPlaylistId: "4U1ZXhUruYlZZ5uFwGvoQ4",
    //   cover: ""
    // }
  }
};
