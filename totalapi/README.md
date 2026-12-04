<!-- header -->
<p align="center"><img src="icon.png" width="112" height="112" alt="" /></p>

<h1 align="center">TotalAPI</h1>

<p align="center">Prepare, keep and test the requests of your APIs, with what Total.js apps need built in.</p>

<p align="center">
  <img src="https://img.shields.io/badge/version-0.1.1-9ad959" alt="Version 0.1.1" />
  <img src="https://img.shields.io/badge/status-ready-2ea44f" alt="Status: ready" />
  <img src="https://img.shields.io/badge/systems-macOS%20%C2%B7%20Windows%20%C2%B7%20Linux-0078d4" alt="macOS · Windows · Linux" />
</p>

<h2 align="center" id="download">Download</h2>

<p align="center">
  <b>macOS</b> <a href="https://github.com/totaljs-es/totaljs-desktop/releases/download/totalapi-latest/TotalAPI-mac.dmg">Apple silicon and Intel</a><br>
  <b>Windows</b> <a href="https://apps.microsoft.com/detail/9NR297XB5X8F">Microsoft Store</a> · <a href="https://github.com/totaljs-es/totaljs-desktop/releases/download/totalapi-latest/TotalAPI-windows-x64-setup.exe">x64</a> · <a href="https://github.com/totaljs-es/totaljs-desktop/releases/download/totalapi-latest/TotalAPI-windows-x64.msi">x64 MSI</a> · <a href="https://github.com/totaljs-es/totaljs-desktop/releases/download/totalapi-latest/TotalAPI-windows-arm64-setup.exe">ARM64</a><br>
  <b>Linux x64</b> <a href="https://github.com/totaljs-es/totaljs-desktop/releases/download/totalapi-latest/TotalAPI-linux-amd64.deb">deb</a> · <a href="https://github.com/totaljs-es/totaljs-desktop/releases/download/totalapi-latest/TotalAPI-linux-x86_64.rpm">rpm</a> · <a href="https://github.com/totaljs-es/totaljs-desktop/releases/download/totalapi-latest/TotalAPI-linux-x86_64.AppImage">AppImage</a><br>
  <b>Linux ARM64</b> <a href="https://github.com/totaljs-es/totaljs-desktop/releases/download/totalapi-latest/TotalAPI-linux-arm64.deb">deb</a> · <a href="https://github.com/totaljs-es/totaljs-desktop/releases/download/totalapi-latest/TotalAPI-linux-aarch64.rpm">rpm</a> · <a href="https://github.com/totaljs-es/totaljs-desktop/releases/download/totalapi-latest/TotalAPI-linux-aarch64.AppImage">AppImage</a>
</p>

<p align="center">On a Mac with <a href="https://brew.sh">Homebrew</a>: <code>brew trust totaljs-es/tap &amp;&amp; brew install --cask totaljs-es/tap/totalapi</code></p>
<!-- /header -->

TotalAPI keeps the requests of your APIs in a collection, sends them with the variables of each environment and checks what they answer. Total.js apps give it their own requests.

## Total.js apps

A Total.js 5 app writes `index.js.map` next to its `index.js` when it runs: every route and action, with the schema of its data. Import it, give the collection a name and the address where to try the app, and each route becomes a request.

- Grouped by the first word of their action, with the names of the plugins of the app.
- **Each action has a form made from its schema**: its parameters, query and data, typed, lists of choices and yes or no where they are, the required fields marked and checked before sending.
- The call is written as Total.js reads it, and the actions that need a signed-in user are marked.
- Copy an action as a `TAPI` call for the interface of the app, with jComponent.

## Any API

- Method, address, query, headers, and a JSON, text or form body.
- Auth with a bearer token, a user and password, or a header of its own (an API key), set on the request, its folder or the whole collection.
- Copy any request as `curl` or as JavaScript with `fetch`.

## Environments and variables

- **Environments** (local, staging, production…) with their variables: `{{base}}`, `{{token}}`.
- **Made at each send**: `{{$uid}}` (a `UID()` of Total.js), `{{$guid}}`, `{{$now}}`, `{{$timestamp}}`, `{{$random}}`, `{{$email}}`.
- **Secret variables** stay in the keychain of the system, never in the file of the collection.

## Signing in

- Each environment keeps its cookies until you quit: sign in once and the requests after it go as that user. Forget the cookies to sign out.
- Or keep a value of an answer in a variable, such as the token after signing in, and use it in the auth of the collection.

## Checks and runs

- **Checks** on each answer: its status, a value of the JSON, a header, a text in the body, the time it took.
- **Run** a folder or the whole collection, one request after another, and see what passed.

## Collections

Collections are JSON files you keep where you want, saved as you write and readable in Git. Open the recent ones from the start; close one with the red button at the right of the toolbar.

Import requests from `curl` commands, HAR files (from TotalTraffic or a browser) and OpenAPI documents.

## Keyboard

| Keys | Action |
| --- | --- |
| ⌘↩ | Send |
| ⌘N | New request |
| ⌘O | Open a collection |
| ⌘E | Environments and variables |
| ⇧⌘R | Run every request |
| ⇧⌘P | Every command |

On Windows and Linux, with Ctrl in the place of ⌘.

## Good to know

- The map of a Total.js app is written when the app runs: if it is not next to `index.js`, start the app once.
- When the routes of the app change, its map changes when it runs again; import it again to have them, in a new collection: what you wrote in the one before stays there.
- Secret variables are kept on each computer: whoever opens the collection elsewhere writes their own.

## Privacy

TotalAPI sends requests only to the addresses you write, from your computer. Collections are files of yours; secrets stay in the keychain. Nothing is collected about you.

## Report a problem

[Open an issue](https://github.com/totaljs-es/totaljs-desktop/issues/new/choose) and choose TotalAPI, with its version and your system.
