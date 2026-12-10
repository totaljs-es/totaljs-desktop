<!-- header -->
<p align="center"><img src="icon.png" width="112" height="112" alt="" /></p>

<h1 align="center">TotalEdit</h1>

<p align="center">A fast editor for code and text: many cursors, every file of a project a few letters away, language help, a terminal, and folders on servers over SFTP.</p>

<p align="center">
  <img src="https://img.shields.io/badge/version-0.1.3-9ad959" alt="Version 0.1.3" />
  <img src="https://img.shields.io/badge/status-ready-2ea44f" alt="Status: ready" />
  <img src="https://img.shields.io/badge/systems-macOS%20%C2%B7%20Windows%20%C2%B7%20Linux-0078d4" alt="macOS · Windows · Linux" />
</p>

<h2 align="center" id="download">Download</h2>

<p align="center">
  <b>macOS</b> <a href="https://github.com/totaljs-es/totaljs-desktop/releases/download/totaledit-latest/TotalEdit-mac.dmg">Apple silicon and Intel</a><br>
  <b>Windows</b> <a href="https://apps.microsoft.com/detail/9P80VHV8J9DH">Microsoft Store</a> · <a href="https://github.com/totaljs-es/totaljs-desktop/releases/download/totaledit-latest/TotalEdit-windows-x64-setup.exe">x64</a> · <a href="https://github.com/totaljs-es/totaljs-desktop/releases/download/totaledit-latest/TotalEdit-windows-x64.msi">x64 MSI</a> · <a href="https://github.com/totaljs-es/totaljs-desktop/releases/download/totaledit-latest/TotalEdit-windows-arm64-setup.exe">ARM64</a><br>
  <b>Linux x64</b> <a href="https://github.com/totaljs-es/totaljs-desktop/releases/download/totaledit-latest/TotalEdit-linux-amd64.deb">deb</a> · <a href="https://github.com/totaljs-es/totaljs-desktop/releases/download/totaledit-latest/TotalEdit-linux-x86_64.rpm">rpm</a> · <a href="https://github.com/totaljs-es/totaljs-desktop/releases/download/totaledit-latest/TotalEdit-linux-x86_64.AppImage">AppImage</a><br>
  <b>Linux ARM64</b> <a href="https://github.com/totaljs-es/totaljs-desktop/releases/download/totaledit-latest/TotalEdit-linux-arm64.deb">deb</a> · <a href="https://github.com/totaljs-es/totaljs-desktop/releases/download/totaledit-latest/TotalEdit-linux-aarch64.rpm">rpm</a> · <a href="https://github.com/totaljs-es/totaljs-desktop/releases/download/totaledit-latest/TotalEdit-linux-aarch64.AppImage">AppImage</a>
</p>

<p align="center">On a Mac with <a href="https://brew.sh">Homebrew</a>: <code>brew trust totaljs-es/tap &amp;&amp; brew install --cask totaljs-es/tap/totaledit</code></p>
<!-- /header -->

TotalEdit is an editor for code and text that opens at once and stays out of the way: a folder on the left, its files in tabs, and every file, line and function a few keys away.

## The editor

- **Many cursors.** ⌘D adds the next match of what is selected, ⌃⌘G (Alt+F3 elsewhere) every match at once, ⌥⌘↑ and ⌥⌘↓ a cursor above or below, Alt and the pointer a column, ⇧⌘L splits the selection into its lines, each with its cursor. What you type goes everywhere at once.
- **Colours for more than twenty languages**: JavaScript and TypeScript, HTML, CSS, JSON, Markdown, Rust, Python, Go, PHP, Java, C and C++, C#, Kotlin, Swift, Ruby, Lua, SQL, YAML, TOML, XML, shell and Dockerfile.
- **Find and replace** in the file, with whole words, case and regular expressions; fold blocks, comment lines, sort them, remove repeated ones, change their case.
- **Two sides** next to each other, each with its own tabs. Drag a tab to reorder it or to the other side.
- **Tabs your way**: from their menu close the others, those to the right or left, the saved ones or all, asking once for what is not saved; copy the path, show the file in the project or in its folder.

## Go to anything

⌘P and a few letters of a file name opens it. Add `:12` for a line, write `:12` alone for a line of the file open, or `@` for its functions, types and headings.

## The project

- **A tree** of the folder you open, moved through with the keys; create, rename, show in its folder or move to the Trash from its menu.
- **Find in every file** with ⇧⌘F, fast, leaving out what Git leaves out; the results grouped by file, one click to the line.

## Folders on servers

Open a folder on a server over SFTP and work on it as on your computer: go to any file, find in all of them, save, create, rename and delete.

- The server is trusted by its fingerprint the first time, and you are warned if it ever changes.
- Sign in with the SSH agent, a key file or a password. A password or a passphrase is kept in the keychain of the system only if you want.
- Finding looks in 20,000 files of up to 2 MB at most, without the folders that tools make (`node_modules`, `target`, `dist` and others).
- Each file is saved next to the original first and then put in its place, so a cut connection never leaves it half written.

## Language help

TotalEdit uses the language servers already installed on your computer: completions that know your code, errors as you write, the documentation of a name under the pointer, go to the definition (F12), find the references (⇧F12) and rename a symbol (F2) in the files on screen, and format the file.

It finds them where your terminal does: `rust-analyzer`, `typescript-language-server`, `pyright`, `gopls`, `clangd`, `sourcekit-lsp` and others. The status bar says `LSP` when one helps with the file open.

## Total.js and jComponent

- **In projects that use Total.js 5**, completion of its API and of what each call gives (`DATA.find().where()`, `NOSQL('x').find()`…), the help of each function under the pointer and of the arguments of a call, and snippets of the usual code. In the interface of the app (HTML files, `public/`), the same for jComponent 20 and Tangular. Always, never or only in Total.js projects, as you choose in the settings.
- **Colours** in the code show a swatch; a click opens a picker with the colours of the file, and the code changes as you choose, written as it was (hex, rgb or hsl).
- **Total.js icons** (`ti ti-name`) show the icon; a click, or F6, opens a picker to change or insert one.
- **Insert** a `UID()` of Total.js, a GUID, a random UID, a token, a password, the date and time or a timestamp from the menu of the code, a different one at each cursor.

## The terminal

Ctrl+` opens a terminal under the editor, with your own shell (the Command Prompt on Windows), in the folder of the project. Several at once, in tabs; drag its edge to make it taller.

## Files as they are

- Each file keeps its encoding (UTF-8, with or without BOM, or Latin-1), its line endings and its indentation, which is found by reading it.
- A file another app changed is loaded again; if you were changing it too, you choose which one stays.
- Nothing is lost: the folder, the tabs, the cursors and the text not yet saved come back as you left them when TotalEdit opens again.

## Keyboard

| Keys | Action |
| --- | --- |
| ⌘P | Go to a file; `:line`, `@symbol` |
| ⌘R | Go to a symbol of the file |
| ⌃G | Go to a line |
| ⇧⌘P | Every command |
| ⌘D | Add the next match as a cursor |
| ⇧⌘L | Split the selection into lines, each with its cursor |
| ⌥⌘↑ ⌥⌘↓ | A cursor above or below |
| ⌘F | Find and replace in the file |
| ⇧⌘F | Find in the project |
| ⌘/ | Comment or uncomment |
| ⌘S · ⇧⌘S · ⌥⌘S | Save · save as · save all |
| ⇧⌘T | Open the tab closed last |
| ⌥⌘← ⌥⌘→ | Previous and next tab |
| ⇧⌘← ⇧⌘→ | Move the tab, with the keyboard on it |
| ⌘\ | Two sides, or one |
| ⌘B | Show or hide the sidebar |
| Ctrl+` | Show or hide the terminal |
| F12 · ⇧F12 · F2 | Definition · references · rename |
| F6 | Insert or change a Total.js icon |
| ⌘= ⌘- ⌘0 | Text bigger, smaller, as usual |

On Windows and Linux, with Ctrl in the place of ⌘ and Alt in the place of ⌥.

## Good to know

- Language help needs the language server of each language installed on your computer; without one, the file still has its colours, and HTML, CSS, SQL, JavaScript, TypeScript, Python and Go have some completions.
- The Total.js icons come from the Total.js CDN the first time a file names one, and are kept to work without a connection afterwards. They are asked for again after two weeks.
- Files larger than 64 MB, and files that are not text, are not opened.

## Privacy

TotalEdit works on your computer. It connects only to the servers whose folders you open and to the Total.js CDN, for its icons. Language servers run on your computer. Nothing is collected about you.

## Report a problem

[Open an issue](https://github.com/totaljs-es/totaljs-desktop/issues/new/choose) and choose TotalEdit, with its version and your system.
