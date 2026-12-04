<!-- header -->
<p align="center"><img src="icon.png" width="112" height="112" alt="" /></p>

<h1 align="center">TotalFiles</h1>

<p align="center">Two panels for your folders and your servers over SFTP, FTP, S3 and WebDAV.</p>

<p align="center">
  <img src="https://img.shields.io/badge/version-0.2.1-9ad959" alt="Version 0.2.1" />
  <img src="https://img.shields.io/badge/status-ready-2ea44f" alt="Status: ready" />
  <img src="https://img.shields.io/badge/systems-macOS%20%C2%B7%20Windows%20%C2%B7%20Linux-0078d4" alt="macOS · Windows · Linux" />
</p>

<h2 align="center" id="download">Download</h2>

<p align="center">
  <b>macOS</b> <a href="https://github.com/totaljs-es/totaljs-desktop/releases/download/totalfiles-latest/TotalFiles-mac.dmg">Apple silicon and Intel</a><br>
  <b>Windows</b> <a href="https://apps.microsoft.com/detail/9N9LK4L7FWL8">Microsoft Store</a> · <a href="https://github.com/totaljs-es/totaljs-desktop/releases/download/totalfiles-latest/TotalFiles-windows-x64-setup.exe">x64</a> · <a href="https://github.com/totaljs-es/totaljs-desktop/releases/download/totalfiles-latest/TotalFiles-windows-x64.msi">x64 MSI</a> · <a href="https://github.com/totaljs-es/totaljs-desktop/releases/download/totalfiles-latest/TotalFiles-windows-arm64-setup.exe">ARM64</a><br>
  <b>Linux x64</b> <a href="https://github.com/totaljs-es/totaljs-desktop/releases/download/totalfiles-latest/TotalFiles-linux-amd64.deb">deb</a> · <a href="https://github.com/totaljs-es/totaljs-desktop/releases/download/totalfiles-latest/TotalFiles-linux-x86_64.rpm">rpm</a> · <a href="https://github.com/totaljs-es/totaljs-desktop/releases/download/totalfiles-latest/TotalFiles-linux-x86_64.AppImage">AppImage</a><br>
  <b>Linux ARM64</b> <a href="https://github.com/totaljs-es/totaljs-desktop/releases/download/totalfiles-latest/TotalFiles-linux-arm64.deb">deb</a> · <a href="https://github.com/totaljs-es/totaljs-desktop/releases/download/totalfiles-latest/TotalFiles-linux-aarch64.rpm">rpm</a> · <a href="https://github.com/totaljs-es/totaljs-desktop/releases/download/totalfiles-latest/TotalFiles-linux-aarch64.AppImage">AppImage</a>
</p>

<p align="center">On a Mac with <a href="https://brew.sh">Homebrew</a>: <code>brew trust totaljs-es/tap &amp;&amp; brew install --cask totaljs-es/tap/totalfiles</code></p>
<!-- /header -->

TotalFiles is a file manager with two panels: two folders side by side, on your computer or on a server over SFTP, FTP, S3 or WebDAV, to copy, move and publish files between them.

## What it does

- **Two panels.** Each panel shows a folder of your computer or of a server. Filter by name, sort by name, size or date, show hidden files, and go back and forward through the folders you visited.
- **Tabs and favourites.** Open several folders in a panel as tabs, and keep the folders you use most as favourites. Each server has its own favourites.
- **Locations.** Your home folder, Downloads, the mounted volumes and iCloud Drive, one click away.
- **Copy and move without overwriting.** Files and whole folders go from one panel to the other. If the destination already has that name, nothing is replaced and you are told.
- **Trash.** Deleting moves the selection to the Trash of your system, after you confirm.
- **Archives.** Pack the selection as ZIP or TAR. Open a ZIP or TAR as a folder and extract only what you select, next to the archive or into the other panel.
- **Search in subfolders.** By name or by the text inside files (UTF-8, up to 1 MiB each), and jump to a match.
- **Sizes.** Folder sizes are counted in the background, and the status bar shows the selection against the total.
- **Preview and compare.** Space shows a text file. When both panels have a file with the same name, you see them side by side with their differences.

## Servers

- **SFTP, FTP, S3 and WebDAV.** A server over SFTP or FTP (also over TLS), a bucket of Amazon S3 or of any service that speaks S3, or a WebDAV folder: each in a panel, with the same tools.
- **Connections.** Save a server with its folders on both sides. Sign in with a private key, a password or your SSH agent over SFTP; with a password or the keys of the bucket elsewhere. Secrets can be kept in the keychain of your system.
- **The key of the server.** Over SFTP, the first time, TotalFiles shows the fingerprint of the server and waits for you to trust it. If it ever changes, it stops and asks again.
- **Publish safely.** Upload and download files and whole folder trees, with the current file, the speed and a button to cancel. A cancelled transfer leaves nothing half written.
- **What changed.** With a server on one side, each local file says whether it is only local or differs in size or date.
- **A copy of what you replace.** When an upload replaces a file of the server, the old one is kept on the server in a folder next to it, `.totalfiles-…` over SFTP and `totalfiles-backup-…` elsewhere, and the result tells you where. Remove those folders when you no longer need them.
- **Changes under your feet.** If a file of the server changed since you listed it, the upload stops instead of replacing it.
- **Move both ways.** Move files and folders between your computer and the server: they are copied whole first, and only then is the original taken away (to the Trash, when it was on your computer).
- **Delete on the server.** A server has no Trash, so TotalFiles tells you before deleting for good. A folder goes with everything in it; a link goes, never what it points at.
- **Search the server.** Find names in its subfolders and jump to them.
- **Edit a file of the server.** It opens in its app; each time you save it, it goes back to the server, as an upload does. Only the file as it was before you started is kept as a copy.
- **Synchronize two folders.** See first what is new, changed or only in the destination, then copy only that, and, if you want, take away what is only in the destination. It works the same with any kind of server. On a server what is replaced or taken away is kept in a folder at the top of the destination, `.totalfiles-sync-…` over SFTP, which is hidden, and `totalfiles-sync-…` elsewhere; on your computer it goes to the Trash. Over FTP files are compared by size, as FTP servers tell their times too roughly.
- **Permissions.** Over SFTP, who may read, write and run a file or folder, in boxes or as numbers.

## Keyboard

| Keys | Action |
| --- | --- |
| F5 | Copy, upload or download the selection to the other panel |
| F6 | Move the selection to the other panel, also to and from a server |
| F7 | New folder |
| F2 | Rename |
| Delete | Move to the Trash, or delete from the server for good |
| Space | Preview the file |
| Enter (on a file) | Open it with its app (for a file of the server, saving sends it back) |
| ⌘R / Ctrl+R | Refresh the panel |

## Privacy

TotalFiles talks only to the servers you add. Passwords and passphrases are kept, if you ask for it, in the keychain of your system and nowhere else. Nothing is collected about you.

## Report a problem

[Open an issue](https://github.com/totaljs-es/totaljs-desktop/issues/new/choose) and choose TotalFiles, with its version and your system.
