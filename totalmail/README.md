<!-- header -->
<p align="center"><img src="icon.png" width="112" height="112" alt="" /></p>

<h1 align="center">TotalMail</h1>

<p align="center">Your mail accounts in one window: fast, safe with every message, and only on your computer.</p>

<p align="center">
  <img src="https://img.shields.io/badge/version-0.1.2-9ad959" alt="Version 0.1.2" />
  <img src="https://img.shields.io/badge/status-ready-2ea44f" alt="Status: ready" />
  <img src="https://img.shields.io/badge/systems-macOS%20%C2%B7%20Windows%20%C2%B7%20Linux-0078d4" alt="macOS · Windows · Linux" />
</p>

<h2 align="center" id="download">Download</h2>

<p align="center">
  <b>macOS</b> <a href="https://github.com/totaljs-es/totaljs-desktop/releases/download/totalmail-latest/TotalMail-mac.dmg">Apple silicon and Intel</a><br>
  <b>Windows</b> <a href="https://apps.microsoft.com/detail/9MW2W927P7GH">Microsoft Store</a> · <a href="https://github.com/totaljs-es/totaljs-desktop/releases/download/totalmail-latest/TotalMail-windows-x64-setup.exe">x64</a> · <a href="https://github.com/totaljs-es/totaljs-desktop/releases/download/totalmail-latest/TotalMail-windows-x64.msi">x64 MSI</a> · <a href="https://github.com/totaljs-es/totaljs-desktop/releases/download/totalmail-latest/TotalMail-windows-arm64-setup.exe">ARM64</a><br>
  <b>Linux x64</b> <a href="https://github.com/totaljs-es/totaljs-desktop/releases/download/totalmail-latest/TotalMail-linux-amd64.deb">deb</a> · <a href="https://github.com/totaljs-es/totaljs-desktop/releases/download/totalmail-latest/TotalMail-linux-x86_64.rpm">rpm</a> · <a href="https://github.com/totaljs-es/totaljs-desktop/releases/download/totalmail-latest/TotalMail-linux-x86_64.AppImage">AppImage</a><br>
  <b>Linux ARM64</b> <a href="https://github.com/totaljs-es/totaljs-desktop/releases/download/totalmail-latest/TotalMail-linux-arm64.deb">deb</a> · <a href="https://github.com/totaljs-es/totaljs-desktop/releases/download/totalmail-latest/TotalMail-linux-aarch64.rpm">rpm</a> · <a href="https://github.com/totaljs-es/totaljs-desktop/releases/download/totalmail-latest/TotalMail-linux-aarch64.AppImage">AppImage</a>
</p>

<p align="center">On a Mac with <a href="https://brew.sh">Homebrew</a>: <code>brew trust totaljs-es/tap &amp;&amp; brew install --cask totaljs-es/tap/totalmail</code></p>
<!-- /header -->

TotalMail keeps your mail accounts in one window, on your computer. It talks to the mail servers of your accounts and to nobody else.

## Your accounts

- **Write your address** and TotalMail finds the servers; they can be set by hand too. It works with any account that has IMAP and SMTP.
- **Every inbox together**, or each account with its folders. An account folds to one line, with its unread messages, when you do not need it.
- **Conversations**: the messages of a conversation together, with your own replies, or each on its own if you prefer.
- **Search** in the whole text of your mail, by people, subject and names of files as you type, with or without accents and without a connection.

## Reading

- Messages are shown cleaned and shut in: nothing in them runs. Remote images, which tell the sender you opened the message, load only when you ask.
- A warning shows when a sender looks like somebody else or imitates one of the people you write to, hides an address in the name or could not be proven by your provider.
- Open a message in its own window, print it, or save it as an `.eml` file. `.eml` files open in TotalMail and can be added to a folder.

## Writing

- Bold, lists, links and pictures in the text, or plain text without formatting. The message you answer goes below as it was, or between your lines.
- The people you write to are completed as you type, from your own mail. Emoji are found by a word.
- Drafts are saved as you write, and kept in Drafts on your server when you close them. Go on with any of them, also one begun in another app.
- **Undo** a message just sent, or **send it later**. Without a connection it waits and goes when there is one.

## Keeping it in order

- **Snooze** a message: it leaves your inbox and comes back when you said.
- **Filters and a vacation reply**, kept on your mail server when it allows it (ManageSieve), so they work with the computer off. Otherwise TotalMail does them while it is open.
- **Folders**: make, rename and delete them, also one inside another, and empty Trash and Junk at once.
- **Without a connection**, archive, move, delete and mark messages too: your server is told when there is one.
- Archive, junk, flags and folders from the keyboard, from the menu of a message or by dragging it.
- **Several messages at once**: choose them with ⌘ or Shift and a click, or all with ⌘A, and do it once for all of them.

## Encryption

- **OpenPGP**: make your key in the app or import it, and export your public key to give it to others.
- **S/MIME**: import the certificate that your company or an authority gave you, from its `.p12` file, and write encrypted to anybody who signed a message to you.
- The keys and certificates of others come only from files you import and from their own messages: no key server is asked.
- Each message says who signed it and who vouches for it, or why its signature proves nothing.

## An AI, if you want

TotalMail has an MCP server for the AI clients of your computer. It is off until you turn it on. You choose the accounts, and whether it can leave drafts and propose sending and moving mail, which waits for your yes in the window. It is not given encrypted messages, and it never deletes anything for good.

## Keyboard

| Keys | Action |
| --- | --- |
| ⌘N | New message |
| ⌘R · ⇧⌘R | Reply · reply to all |
| ⌘↩ | Send |
| E · Delete | Archive · move to Trash |
| ⇧⌘U · ⇧⌘L | Read or unread · flag |
| ⇧⌘S · ⇧⌘J | Snooze · junk |
| ⌘P | Print |
| ⌘F | Search |
| ↑ ↓ or J K | Move in the list |
| ⌘ or ⇧ and a click · ⇧↑ ⇧↓ · ⌘A | Choose several · a range · all |
| Enter | Open the message in its own window |

On Windows and Linux, with Ctrl in the place of ⌘.

## Good to know

- Some providers ask for an app password, which you make in the settings of your account with them. Outlook.com, Hotmail and Microsoft 365 accounts do not work: Microsoft no longer lets apps sign in with a password.
- A message sent later, a snoozed one coming back and the filters that your server cannot keep need TotalMail open and a connection.
- The text of a message is searched when it is kept whole on your computer: the last 90 days, or as much as you choose for each account.
- Undoing a message works while TotalMail waits to send it; you choose how long in the settings.

## Privacy

TotalMail connects only to the mail servers of your accounts, and to the sites of the images and links of a message when you ask for them. The mail kept on this computer is sealed with a key in the secure store of your system, and so are your passwords. Nothing is collected about you.

If you connect an AI, what it reads goes to that assistant, and to the company behind it if it does not run on your computer.

## Report a problem

[Open an issue](https://github.com/totaljs-es/totaljs-desktop/issues/new/choose) and choose TotalMail, with its version and your system.
