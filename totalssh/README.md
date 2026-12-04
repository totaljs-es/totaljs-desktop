<!-- header -->
<p align="center"><img src="icon.png" width="112" height="112" alt="" /></p>

<h1 align="center">TotalSSH</h1>

<p align="center">A terminal for your servers over SSH, with their sessions in tabs.</p>

<p align="center">
  <img src="https://img.shields.io/badge/version-0.1.1-9ad959" alt="Version 0.1.1" />
  <img src="https://img.shields.io/badge/status-ready-2ea44f" alt="Status: ready" />
  <img src="https://img.shields.io/badge/systems-macOS%20%C2%B7%20Windows%20%C2%B7%20Linux-0078d4" alt="macOS · Windows · Linux" />
</p>

<h2 align="center" id="download">Download</h2>

<p align="center">
  <b>macOS</b> <a href="https://github.com/totaljs-es/totaljs-desktop/releases/download/totalssh-latest/TotalSSH-mac.dmg">Apple silicon and Intel</a><br>
  <b>Windows</b> <a href="https://apps.microsoft.com/detail/9MXLMPM36P3G">Microsoft Store</a> · <a href="https://github.com/totaljs-es/totaljs-desktop/releases/download/totalssh-latest/TotalSSH-windows-x64-setup.exe">x64</a> · <a href="https://github.com/totaljs-es/totaljs-desktop/releases/download/totalssh-latest/TotalSSH-windows-x64.msi">x64 MSI</a> · <a href="https://github.com/totaljs-es/totaljs-desktop/releases/download/totalssh-latest/TotalSSH-windows-arm64-setup.exe">ARM64</a><br>
  <b>Linux x64</b> <a href="https://github.com/totaljs-es/totaljs-desktop/releases/download/totalssh-latest/TotalSSH-linux-amd64.deb">deb</a> · <a href="https://github.com/totaljs-es/totaljs-desktop/releases/download/totalssh-latest/TotalSSH-linux-x86_64.rpm">rpm</a> · <a href="https://github.com/totaljs-es/totaljs-desktop/releases/download/totalssh-latest/TotalSSH-linux-x86_64.AppImage">AppImage</a><br>
  <b>Linux ARM64</b> <a href="https://github.com/totaljs-es/totaljs-desktop/releases/download/totalssh-latest/TotalSSH-linux-arm64.deb">deb</a> · <a href="https://github.com/totaljs-es/totaljs-desktop/releases/download/totalssh-latest/TotalSSH-linux-aarch64.rpm">rpm</a> · <a href="https://github.com/totaljs-es/totaljs-desktop/releases/download/totalssh-latest/TotalSSH-linux-aarch64.AppImage">AppImage</a>
</p>

<p align="center">On a Mac with <a href="https://brew.sh">Homebrew</a>: <code>brew trust totaljs-es/tap &amp;&amp; brew install --cask totaljs-es/tap/totalssh</code></p>
<!-- /header -->

TotalSSH is a terminal for your servers over SSH: each session in its tab, several side by side, and the terminal of your own computer next to them.

## What it does

- **Your servers.** Keep them in groups, with their environment shown by shape and colour so production is never taken for a copy. Find one by its name, its address or its user.
- **Go without keeping.** Write `user@host` in the field of the list and press Enter.
- **Tabs.** Each terminal in its tab, with a mark that says whether it is connecting, open or ended. Rename a tab, and move it among the others by dragging it.
- **Side by side.** Up to four terminals in one tab, next to each other or one over another, with a line between them to drag.
- **This computer.** A terminal with your own shell, like any other tab.
- **When a session ends,** the terminal says so, and Enter connects again where it was.
- **In the terminal.** Find in what it has shown, copy and paste, clear, a menu of its own on a right click, and an address of the web that opens in your browser when you click it with ⌘ or Ctrl held.

## The way to a server

- **Signing in.** A private key, the SSH agent of your system (on Windows, the one of OpenSSH) or a password, which is also asked for when the others do not let in.
- **Through another server.** Reach a machine that only another of your list can see. It may go through several.
- **Ports carried.** A port of your computer leads to a database or a service behind a server while a terminal on it is open. A Docker container there is found by its name.
- **From your SSH settings.** The servers you already have in `~/.ssh/config`, kept by choosing them, with the way between them. The file is only read.

## For the work of every day

- **Commands kept.** The ones you write often, for every server or for one: sent with a click to run at once, or only written, to look before running.
- **Typing to all.** What you type in one terminal written in every open one, when you ask for it. While it is on, every terminal says so.
- **Told when something happens.** A tab marks itself when a server rings the bell while you are elsewhere, or when a terminal you asked to watch goes quiet: a long task that has ended. With the window behind others, your system tells you too.

## How it looks

- **Colours.** Those of your system, always dark or always light, and colours of its own for a server.
- **Letters.** The font you choose, and its size.

## Care

- **The key of a server.** The first time, TotalSSH shows its fingerprint and waits for you to trust it. If it ever changes, it stops and asks again. A server on the way is asked about like the last.
- **Passwords and passphrases.** Kept in the keychain of your system.

## Keyboard

On the Mac these go with ⌘. On Windows and Linux, with Ctrl and Shift, because Ctrl alone belongs to the terminal. To split downwards there, press Ctrl+Shift+O.

| Keys | Action |
| --- | --- |
| ⌘T | Another tab on the same server |
| ⌘D · ⌘⇧D | Split to the right · downwards |
| ⌘⌥ and the arrows | The keyboard to another terminal of the tab |
| ⌘W | Close the terminal |
| ⌘1 … ⌘9 · ⌘[ · ⌘] | Go to a tab |
| ⌘F | Find in the terminal |
| ⌘K | Clear the terminal |
| ⌘+ · ⌘− · ⌘0 | Letters larger, smaller, the usual |
| ⌘N | New server |

## Good to know

- A port is carried by the first terminal that asks for it: a second one on the same server says it is taken.
- A terminal watched for going quiet tells after five seconds without writing, which a task that only pauses does too.

## Privacy

TotalSSH talks only to the servers you add. Passwords and passphrases are kept in the keychain of your system and nowhere else. Nothing is collected about you.

## Report a problem

[Open an issue](https://github.com/totaljs-es/totaljs-desktop/issues/new/choose) and choose TotalSSH, with its version and your system.
