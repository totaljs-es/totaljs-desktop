<!-- header -->
<p align="center"><img src="icon.png" width="112" height="112" alt="" /></p>

<h1 align="center">TotalQuit</h1>

<p align="center">Quit the apps you are not using, all at once or as you choose.</p>

<p align="center">
  <img src="https://img.shields.io/badge/version-0.1.3-9ad959" alt="Version 0.1.3" />
  <img src="https://img.shields.io/badge/status-ready-2ea44f" alt="Status: ready" />
  <img src="https://img.shields.io/badge/systems-macOS%20%C2%B7%20Windows%20%C2%B7%20Linux-0078d4" alt="macOS · Windows · Linux" />
</p>

<h2 align="center" id="download">Download</h2>

<p align="center">
  <b>macOS</b> <a href="https://github.com/totaljs-es/totaljs-desktop/releases/download/totalquit-latest/TotalQuit-mac.dmg">Apple silicon and Intel</a><br>
  <b>Windows</b> <a href="https://apps.microsoft.com/detail/9NZTCMNXWB18">Microsoft Store</a> · <a href="https://github.com/totaljs-es/totaljs-desktop/releases/download/totalquit-latest/TotalQuit-windows-x64-setup.exe">x64</a> · <a href="https://github.com/totaljs-es/totaljs-desktop/releases/download/totalquit-latest/TotalQuit-windows-x64.msi">x64 MSI</a> · <a href="https://github.com/totaljs-es/totaljs-desktop/releases/download/totalquit-latest/TotalQuit-windows-arm64-setup.exe">ARM64</a><br>
  <b>Linux x64</b> <a href="https://github.com/totaljs-es/totaljs-desktop/releases/download/totalquit-latest/TotalQuit-linux-amd64.deb">deb</a> · <a href="https://github.com/totaljs-es/totaljs-desktop/releases/download/totalquit-latest/TotalQuit-linux-x86_64.rpm">rpm</a> · <a href="https://github.com/totaljs-es/totaljs-desktop/releases/download/totalquit-latest/TotalQuit-linux-x86_64.AppImage">AppImage</a><br>
  <b>Linux ARM64</b> <a href="https://github.com/totaljs-es/totaljs-desktop/releases/download/totalquit-latest/TotalQuit-linux-arm64.deb">deb</a> · <a href="https://github.com/totaljs-es/totaljs-desktop/releases/download/totalquit-latest/TotalQuit-linux-aarch64.rpm">rpm</a> · <a href="https://github.com/totaljs-es/totaljs-desktop/releases/download/totalquit-latest/TotalQuit-linux-aarch64.AppImage">AppImage</a>
</p>

<p align="center">On a Mac with <a href="https://brew.sh">Homebrew</a>: <code>brew trust totaljs-es/tap &amp;&amp; brew install --cask totaljs-es/tap/totalquit</code></p>
<!-- /header -->

TotalQuit quits the apps you are not using: all of them at once, all but the one you are working in, or as you choose. It lives next to the clock.

## What it does

- **Every app open, at a glance.** Its icon, the memory it uses with the helpers it started, and when it was last in front. Order them by name, by memory or by how long they have gone unused.
- **Quit all, or all but one.** Every app at once, or every app but the one you are working in.
- **As you choose.** Select some and quit them, or quit one from its row.
- **Or just out of sight.** Hide every app but the one you are working in, without quitting them.
- **A fresh start.** Restart an app that has grown heavy or slow: it quits and opens again.
- **Safely.** Each app is asked to quit as when you quit it yourself: one with unsaved work asks you first. One that stays open is marked, and can be quit at once if you want.

## As you work

- **Kept open.** Mark the apps that "Quit all" leaves alone: your music, your chat.
- **Sets.** Apps you quit together, under a name: "Before a call", "End of the day".
- **Next to the clock.** Every action is in its menu, without opening the window. Closing the window leaves TotalQuit there, out of the Dock.
- **With keys of your choice.** Quit every app but the one in front, from any app.
- **Tidy up by itself.** If you want, an app not used for a time you choose, from half an hour up to eight hours, is quit, and a notification says which. The apps you keep, and the one in front, stay.
- **With your session.** It can open when you log in, straight next to the clock.

## Good to know

- On the Mac and on Windows each app asks before losing what is not saved. On Linux most apps quit without asking, so TotalQuit asks you first, and does not tidy up by itself. Linux does not tell which app is in front or let it hide other apps either, so there "all but the one you are working in", its keys and hiding are not offered.
- Some apps run their pages or documents in processes of the system rather than their own, and that memory is not counted with them.
- The Finder on the Mac and the Explorer on Windows are needed by the system: they are shown, never quit.

## Privacy

TotalQuit works on your computer and talks to no one. It sees which apps are open to show them to you, and keeps nothing of it. Nothing is collected about you.

## Report a problem

[Open an issue](https://github.com/totaljs-es/totaljs-desktop/issues/new/choose) and choose TotalQuit, with its version and your system.
