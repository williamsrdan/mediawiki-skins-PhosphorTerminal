# PhosphorTerminal (MediaWiki 1.47 skin)

A green phosphor computer terminal: glowing dot-matrix text (Doto) on black glass, gold links, red links
for missing pages, scanlines, a slow flicker and faint falling characters behind the page. Code blocks and the
edit box use a CRT terminal font (VT323). Three-panel layout: navigation and search on the left, the page in
the middle, page tools, categories and the user's personal links (preferences, watchlist, log out) on the right.
On narrow screens both menus sit above the page.

The falling characters can be switched off with the "Display" button in the left menu (remembered per browser).
They are drawn as a still frame for visitors who ask for reduced motion, and pause when the tab is hidden.

Layout and PHP template derived from the Timeless skin (GPL-2.0-or-later). Fonts bundled under the SIL Open Font
License (see resources/fonts).

## Install
1. Upload the `PhosphorTerminal` folder to `<wiki>/skins/`.
2. In `LocalSettings.php`:

       wfLoadSkin( 'PhosphorTerminal' );
       $wgDefaultSkin = 'phosphorterminal';   // optional: make it the default

   Keeping another skin (e.g. Timeless) loaded as well makes it easy to switch back.
3. Visit Special:Version to check it is installed. If the styles look stale, hard-refresh or add `?action=purge`.

Optional settings: `$wgPhosphorTerminalLogo` (logo image at the top of the left menu, like $wgLogo) and
`$wgPhosphorTerminalWordmark` (image shown instead of the site name text).

## Compatibility
Works with MediaWiki 1.43 (LTS) through 1.47 (LTS). From 1.47 MediaWiki renamed the "namespaces" tab group to "associated-pages"; the skin accepts either.


## Screenshots

### With falling code

<img width="1429" height="680" alt="PhosphorTerminal-codeon" src="https://github.com/user-attachments/assets/eff0a93d-2e3f-4921-b37b-e46be3d81965" />

### Without falling code

<img width="1429" height="680" alt="PhosphorTerminal-codeoff" src="https://github.com/user-attachments/assets/ce15242c-7c97-467e-86e2-5d430c54377f" />






