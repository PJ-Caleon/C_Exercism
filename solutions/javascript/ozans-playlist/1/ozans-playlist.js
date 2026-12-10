// @ts-check
//
// The line above enables type checking for this file. Various IDEs interpret
// the @ts-check directive. It will give you helpful autocompletion when
// implementing this exercise.

/**
 * Removes duplicate tracks from a playlist.
 *
 * @param {string[]} playlist
 * @returns {string[]} new playlist with unique entries
 */
export function removeDuplicates(playlist) {
  const set = new Set();

  for (let i = 0; i < playlist.length; i++) {
    set.add(playlist[i]);
  }

  const array = Array.from(set);
  return array;
}

/**
 * Checks whether a playlist includes a track.
 *
 * @param {string[]} playlist
 * @param {string} track
 * @returns {boolean} whether the track is in the playlist
 */
export function hasTrack(playlist, track) {
  const setPlaylist = new Set(playlist);
  const originalSize = setPlaylist.size;

  setPlaylist.add(track);
  return originalSize == setPlaylist.size;
}

/**
 * Adds a track to a playlist.
 *
 * @param {string[]} playlist
 * @param {string} track
 * @returns {string[]} new playlist
 */
export function addTrack(playlist, track) {
  const setPlaylist = new Set(playlist);
  setPlaylist.add(track);

  return Array.from(setPlaylist);
}

/**
 * Deletes a track from a playlist.
 *
 * @param {string[]} playlist
 * @param {string} track
 * @returns {string[]} new playlist
 */
export function deleteTrack(playlist, track) {
  let setPlaylist = new Set(playlist);
  try {
    setPlaylist.delete(track);
  }
  finally {
    const ans = Array.from(setPlaylist);
    return ans;
  }
}

/**
 * Lists the unique artists in a playlist.
 *
 * @param {string[]} playlist
 * @returns {string[]} list of artists
 */
export function listArtists(playlist) {
  // Take artist name only  
  let artist = new Set();
  for (let i = 0; i < playlist.length; i++) {
    const name = playlist[i].split("- ")[1];
    artist.add(name);
  }
  return Array.from(artist);
}
