import Link from "next/link";

export default function SpotifySetupPage() {
  return (
    <main className="setup-page">
      <section className="setup-card">
        <p className="eyebrow">Private owner setup</p>
        <h1>Connect Musheer&apos;s Spotify account</h1>
        <p>
          Enter the same setup key stored in <code>SPOTIFY_SETUP_KEY</code>. You will be sent to Spotify,
          then returned with a refresh token to place in your environment variables.
        </p>
        <form action="/api/spotify/login" method="post">
          <label htmlFor="key">Setup key</label>
          <input id="key" name="key" type="password" autoComplete="off" required />
          <button type="submit">Authorize with Spotify</button>
        </form>
        <p className="setup-note">
          This page does not store the key. After setup, rotate or remove <code>SPOTIFY_SETUP_KEY</code>.
        </p>
        <Link href="/">Return to wallet</Link>
      </section>
    </main>
  );
}
