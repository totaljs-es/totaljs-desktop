<!-- header -->
<p align="center"><img src="icon.png" width="112" height="112" alt="" /></p>

<h1 align="center">TotalColor</h1>

<p align="center">Pick a colour from your screen, check its contrast and keep your palettes.</p>

<p align="center">
  <img src="https://img.shields.io/badge/version-0.1.1-9ad959" alt="Version 0.1.1" />
  <img src="https://img.shields.io/badge/status-ready-2ea44f" alt="Status: ready" />
  <img src="https://img.shields.io/badge/systems-macOS%20%C2%B7%20Windows%20%C2%B7%20Linux-0078d4" alt="macOS · Windows · Linux" />
</p>

<h2 align="center" id="download">Download</h2>

<p align="center">
  <b>macOS</b> <a href="https://github.com/totaljs-es/totaljs-desktop/releases/download/totalcolor-latest/TotalColor-mac.dmg">Apple silicon and Intel</a><br>
  <b>Windows</b> <a href="https://apps.microsoft.com/detail/9P4432HHFCMJ">Microsoft Store</a> · <a href="https://github.com/totaljs-es/totaljs-desktop/releases/download/totalcolor-latest/TotalColor-windows-x64-setup.exe">x64</a> · <a href="https://github.com/totaljs-es/totaljs-desktop/releases/download/totalcolor-latest/TotalColor-windows-x64.msi">x64 MSI</a> · <a href="https://github.com/totaljs-es/totaljs-desktop/releases/download/totalcolor-latest/TotalColor-windows-arm64-setup.exe">ARM64</a><br>
  <b>Linux x64</b> <a href="https://github.com/totaljs-es/totaljs-desktop/releases/download/totalcolor-latest/TotalColor-linux-amd64.deb">deb</a> · <a href="https://github.com/totaljs-es/totaljs-desktop/releases/download/totalcolor-latest/TotalColor-linux-x86_64.rpm">rpm</a> · <a href="https://github.com/totaljs-es/totaljs-desktop/releases/download/totalcolor-latest/TotalColor-linux-x86_64.AppImage">AppImage</a><br>
  <b>Linux ARM64</b> <a href="https://github.com/totaljs-es/totaljs-desktop/releases/download/totalcolor-latest/TotalColor-linux-arm64.deb">deb</a> · <a href="https://github.com/totaljs-es/totaljs-desktop/releases/download/totalcolor-latest/TotalColor-linux-aarch64.rpm">rpm</a> · <a href="https://github.com/totaljs-es/totaljs-desktop/releases/download/totalcolor-latest/TotalColor-linux-aarch64.AppImage">AppImage</a>
</p>

<p align="center">On a Mac with <a href="https://brew.sh">Homebrew</a>: <code>brew trust totaljs-es/tap &amp;&amp; brew install --cask totaljs-es/tap/totalcolor</code></p>
<!-- /header -->

TotalColor is for the colours of your work: take one from your screen, see it written in every way it is written, check that it reads, and keep your palettes.

## What it does

- **Pick from the screen.** A colour from anywhere on your screen, with the picker of your system. Or write it: `#9AD959`, `rgb(…)`, `hsl(…)` and `oklch(…)` are all read.
- **Written as each trade writes it.** HEX, RGB, HSL, OKLCH and HSB; SwiftUI, UIKit and AppKit; Compose, Flutter and Android XML; .NET, and plain numbers from 0 to 1. A click copies one, and the one you mark is copied as soon as a colour is picked.
- **And as you write it.** Your own way, as your code wants it: `vec4({r1}, {g1}, {b1}, {a})` and the numbers go where the words are.
- **Change it.** Sliders for hue, strength, lightness and how solid it is. Each shows the colours it leads to.
- **Said in words.** "Dark green", "greyish blue": what a colour is, for whoever does not see it.

## From any app

- **Next to the clock.** Ask TotalColor to stay there and its mark picks a colour and copies it, without opening the window. On the Mac, what was copied shows beside the mark for a moment.
- **With keys of your choice.** The same from the keyboard, whatever app you are in.

## Does it read?

- **Contrast.** The colour on a ground, measured as the rules of the web measure it, with what that means for text and for large text.
- **Both from the screen.** Pick the text and then its ground, one after the other, and read the answer.
- **The nearest that reads.** When a colour does not pass, TotalColor gives the same colour a little darker or lighter that does.
- **As other eyes see it.** The colour without red, without green, without blue and without colour, as people with each kind of colour blindness see it.

## From a colour

- **Lighter and darker.** The same colour in the eleven steps design systems use, from 50 to 950.
- **That go with it.** Its opposite, its neighbours and the others that sit well with it.

## Palettes

- **Colours kept together.** With a name each, to find them again, in the order you give them: drag one, or move it with the keyboard. All your palettes are in view, a click away.
- **Written out.** As CSS variables, SCSS variables, JSON, a plain list or a palette for drawing programs (GPL, which GIMP, Inkscape and Krita read), to copy or to save to a file.
- **Read back.** Open a palette of a drawing program (GPL), a style sheet or another text file of up to 2 MB, or paste the text, and keep the colours it has, written as `#9AD959`, `rgb(…)`, `hsl(…)` or `oklch(…)`.

## Keyboard

| Keys | Action |
| --- | --- |
| ⌘⇧P | Pick from the screen |
| ⌘⇧C | Copy the colour, as the marked way writes it |
| ⌘D | Keep the colour in the palette |
| ⌥↑ ⌥↓ | Move a colour of the palette |
| Yours | Pick a colour from any app |

On Windows and Linux, with Ctrl in the place of ⌘.

## Good to know

- Picking from the screen works on the Mac and on Windows. On Linux, write the colour.
- On Windows, the mark next to the clock and your keys bring the window, and the colour is picked from it.
- A palette for drawing programs has no place for how solid a colour is: colours go there solid.
- Colours are those of the web (sRGB), which is what a style sheet and most screens mean by a colour.

## Privacy

TotalColor works on your computer and talks to no one. Nothing is collected about you.

## Report a problem

[Open an issue](https://github.com/totaljs-es/totaljs-desktop/issues/new/choose) and choose TotalColor, with its version and your system.
