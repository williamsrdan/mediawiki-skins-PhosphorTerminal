# PhosphorTerminal

A MediaWiki skin that makes a wiki look like a futuristic green-screen computer terminal: glowing
dot-matrix text on dark glass, gold links, scanlines, a slow flicker and faint falling characters behind
the page.

<img width="1429" height="680" alt="PhosphorTerminal with falling code on" src="https://github.com/user-attachments/assets/eff0a93d-2e3f-4921-b37b-e46be3d81965" />

- **MediaWiki:** 1.43 (LTS) to 1.47
- **Author:** WilliamsRDan
- **License:** GPL-2.0-or-later (see `LICENSE`). Bundled fonts are under the SIL Open Font License 1.1
  (`resources/fonts/`).
- **Documentation:** [Skin:PhosphorTerminal](https://www.mediawiki.org/wiki/Skin:PhosphorTerminal) on mediawiki.org

## Features
- Glowing green dot-matrix lettering (Doto) for the interface, and a CRT terminal font (VT323) for code
  blocks and the edit box.
- Gold links with their own glow; red links for pages that do not exist yet.
- CRT screen effect: scanlines, darkened corners and a subtle flicker.
- Faint falling characters behind the page. A *Display* button in the left panel switches them on or off,
  and the reader's browser remembers the choice.
- Three-panel layout: navigation and search on the left, the page in the middle, page tools, categories and
  personal links on the right. On narrow screens both menus sit above the page.
- All fonts are bundled; the skin makes no requests to Google Fonts or other outside sites.

## Installation
1. Put the skin in a folder called `PhosphorTerminal` inside your wiki's `skins` folder:
   ```bash
   cd skins
   git clone https://github.com/williamsrdan/mediawiki-skins-PhosphorTerminal.git PhosphorTerminal
   ```
   Or download the ZIP from the green **Code** button (or a release), unzip it and rename the folder to
   `PhosphorTerminal`, so that `skins/PhosphorTerminal/skin.json` exists.
2. Add to the end of `LocalSettings.php`:
   ```php
   wfLoadSkin( 'PhosphorTerminal' );
   $wgDefaultSkin = 'phosphorterminal';   // optional: make it the default skin
   ```
3. Check `Special:Version` on your wiki: PhosphorTerminal should be listed under *Skins*.

Keeping another skin (such as Timeless or Vector) loaded as well makes it easy to switch back.

## Configuration
Optional settings for `LocalSettings.php`, after `wfLoadSkin( 'PhosphorTerminal' );`:

| Setting | Description | Default |
|---|---|---|
| `$wgPhosphorTerminalLogo` | Logo image at the top of the left panel, set like `$wgLogo`. | `null` (site name shown as text) |
| `$wgPhosphorTerminalWordmark` | Image shown instead of the site name text. | `null` |

## Customising
To turn the falling characters off for everyone, add to `MediaWiki:Phosphorterminal.css`:
```css
#pt-rain { display: none; }
```
The colours are CSS custom properties on the `<html>` element (`--pt-g`, `--pt-g2`, `--pt-gd`, `--pt-dim`,
`--pt-line`, `--pt-glow`) and can be overridden on the same page, for example for an amber terminal.

## Accessibility
- Readers who ask for reduced motion get a still frame instead of the animation, and no flicker or blinking
  cursor.
- The animation pauses while the browser tab is hidden.
- In high-contrast (forced colours) mode the glow, scanlines and falling characters are removed.

## Known limitations
- Extensions with their own panels or dialogs (VisualEditor, Echo, Collection) are not styled individually.
- MediaWiki 1.47 renamed the "namespaces" tab group to "associated-pages"; the skin accepts either.

## Screenshots
<img width="1429" height="680" alt="PhosphorTerminal with falling code off" src="https://github.com/user-attachments/assets/ce15242c-7c97-467e-86e2-5d430c54377f" />

## Credits
- PhosphorTerminal is by **WilliamsRDan**, built with Claude (Anthropic): the terminal design, glowing lettering,
  CRT screen effect, falling characters and Display switch.
- Layout and PHP template derived from the [Timeless](https://www.mediawiki.org/wiki/Skin:Timeless) skin
  (GPL-2.0-or-later) by Isarra Yos and contributors.
- Fonts: Doto and VT323, SIL Open Font License 1.1.
