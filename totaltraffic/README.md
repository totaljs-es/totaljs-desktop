<!-- header -->
<p align="center"><img src="icon.png" width="112" height="112" alt="" /></p>

<h1 align="center">TotalTraffic</h1>

<p align="center">See the traffic of your apps: every request and its answer, HTTPS too, on your computer only.</p>

<p align="center">
  <img src="https://img.shields.io/badge/version-0.1.1-9ad959" alt="Version 0.1.1" />
  <img src="https://img.shields.io/badge/status-ready-2ea44f" alt="Status: ready" />
  <img src="https://img.shields.io/badge/systems-macOS%20%C2%B7%20Windows%20%C2%B7%20Linux-0078d4" alt="macOS · Windows · Linux" />
</p>

<h2 align="center" id="download">Download</h2>

<p align="center">
  <b>macOS</b> <a href="https://github.com/totaljs-es/totaljs-desktop/releases/download/totaltraffic-latest/TotalTraffic-mac.dmg">Apple silicon and Intel</a><br>
  <b>Windows</b> <a href="https://apps.microsoft.com/detail/9MWJ2Z87ZQW9">Microsoft Store</a> · <a href="https://github.com/totaljs-es/totaljs-desktop/releases/download/totaltraffic-latest/TotalTraffic-windows-x64-setup.exe">x64</a> · <a href="https://github.com/totaljs-es/totaljs-desktop/releases/download/totaltraffic-latest/TotalTraffic-windows-x64.msi">x64 MSI</a> · <a href="https://github.com/totaljs-es/totaljs-desktop/releases/download/totaltraffic-latest/TotalTraffic-windows-arm64-setup.exe">ARM64</a><br>
  <b>Linux x64</b> <a href="https://github.com/totaljs-es/totaljs-desktop/releases/download/totaltraffic-latest/TotalTraffic-linux-amd64.deb">deb</a> · <a href="https://github.com/totaljs-es/totaljs-desktop/releases/download/totaltraffic-latest/TotalTraffic-linux-x86_64.rpm">rpm</a> · <a href="https://github.com/totaljs-es/totaljs-desktop/releases/download/totaltraffic-latest/TotalTraffic-linux-x86_64.AppImage">AppImage</a><br>
  <b>Linux ARM64</b> <a href="https://github.com/totaljs-es/totaljs-desktop/releases/download/totaltraffic-latest/TotalTraffic-linux-arm64.deb">deb</a> · <a href="https://github.com/totaljs-es/totaljs-desktop/releases/download/totaltraffic-latest/TotalTraffic-linux-aarch64.rpm">rpm</a> · <a href="https://github.com/totaljs-es/totaljs-desktop/releases/download/totaltraffic-latest/TotalTraffic-linux-aarch64.AppImage">AppImage</a>
</p>

<p align="center">On a Mac with <a href="https://brew.sh">Homebrew</a>: <code>brew trust totaljs-es/tap &amp;&amp; brew install --cask totaljs-es/tap/totaltraffic</code></p>
<!-- /header -->

TotalTraffic shows the traffic of the apps of your computer as it happens: each request and its answer, with everything they carry. It is a proxy that listens on your computer only.

## Set it up

The settings walk you through three steps.

1. **The proxy** starts with the app at `127.0.0.1:9191`, or the port you choose. Nothing from the network can use it.
2. **Which apps go through it.** Every app of the computer, with one button that points the proxy of the system at TotalTraffic; it goes back as it was when you turn it off, stop the proxy or quit, and at the next start if TotalTraffic was closed by force. Or only the commands of a terminal: copy the line it gives you and paste it there. Any other app of this computer can use `127.0.0.1` and the port as its HTTP and HTTPS proxy.
3. **Reading HTTPS.** HTTPS is closed to anyone in the middle. To read it, TotalTraffic makes a certificate on your computer, whose key stays in the keychain of the system; you trust it with the system's own prompt, and remove it from the app. Then write the domains whose HTTPS you want to read: `api.example.com`, `*.example.com` for the names under it. Every other domain goes through untouched, and only where it went and how much is shown.

## What you see

- **The list**, live: the time, method, host, path, status, kind, size and time taken of each request, its state by shape and colour.
- **Each request**: its headers, query and cookies, its body and that of its answer (JSON laid out, pictures shown, gzip and Brotli unpacked) and its times.
- **Find** by words, and by `host:`, `status:4`, `method:post`, `type:json`; `-word` leaves out what has it.

## Send again

Send a request again as it was, its body too, or change it and send it. Copy it as a `curl` command. Write a new one with ⌘N.

## Rules

For plain HTTP and the domains read, rules change what happens to the requests they fit. When more than one fits, every pause stops the request; then the first rule with a file answers it, or else the first one with another server sends it there.

- **Answer with a file** of your computer, with the status and kind you choose: the server is not asked.
- **Send to another server**, keeping the path and the query: from production to `http://localhost:8000`, for example.
- **Pause** the request, its answer or both, to change them in a panel before they go on: method, address, status, headers and body. Paused traffic waits up to ten minutes, then goes on as it was.

Make a rule from the menu of any request in the list, with its address already written, and `?*` after it when it had a query.

## HAR

Save what you see as HAR, the format of the tools of browsers, with its bodies unpacked, and open HAR files, from TotalTraffic or from a browser.

## Keyboard

| Keys | Action |
| --- | --- |
| ⌘F | Find |
| ⌘E | Pause or resume the recording |
| ⌘K | Clear the list |
| ⌘N | Send a new request |
| ⌘R | Rules |
| ⌘S · ⌘O | Save as HAR · open a HAR file |
| ⌘, | Set up |
| ⇧⌘P | Every command |
| ↑ ↓ | Move through the list |

On Windows and Linux, with Ctrl in the place of ⌘.

## Good to know

- Firefox and some apps keep their own list of trusted certificates: give them the file of the certificate, which the settings show.
- On Linux the certificate is trusted, and removed from the system, by hand, with the commands the app gives you, and the proxy of the system is set where the desktop has a setting for it (GNOME).
- WebSockets go through on the domains that are not read.
- Apps talk to TotalTraffic in HTTP/1.1; it talks to the servers as they prefer.

## Privacy

TotalTraffic works on your computer only: the proxy listens there, and nothing it sees leaves it. The traffic is kept in memory and forgotten when you close the app, unless you save it. Nothing is collected about you.

## Report a problem

[Open an issue](https://github.com/totaljs-es/totaljs-desktop/issues/new/choose) and choose TotalTraffic, with its version and your system.
