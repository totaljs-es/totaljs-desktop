// Writes the AppxManifest.xml of the Store package of an app.
// node manifest.js <folder of the app in the source> <stage folder> <x64|arm64> <program.exe>
const fs = require('fs');
const path = require('path');

const [appDir, stage, arch, exe] = process.argv.slice(2);
const read = (file) => JSON.parse(fs.readFileSync(path.join(appDir, file), 'utf8'));
const conf = read('src-tauri/tauri.conf.json');
const pkg = read('package.json');
const app = read('app.json');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const title = conf.productName;
// The Store asks for the fourth number to be 0.
const version = pkg.version.replace(/-.*/, '') + '.0';
const name = `${process.env.STORE_PREFIX}.${title.replace(/[^A-Za-z0-9.-]/g, '')}`;

fs.writeFileSync(path.join(stage, 'AppxManifest.xml'), `<?xml version="1.0" encoding="utf-8"?>
<Package xmlns="http://schemas.microsoft.com/appx/manifest/foundation/windows10"
  xmlns:uap="http://schemas.microsoft.com/appx/manifest/uap/windows10"
  xmlns:rescap="http://schemas.microsoft.com/appx/manifest/foundation/windows10/restrictedcapabilities"
  IgnorableNamespaces="uap rescap">
  <Identity Name="${esc(name)}" Publisher="${esc(process.env.STORE_PUBLISHER)}" Version="${version}" ProcessorArchitecture="${arch}" />
  <Properties>
    <DisplayName>${esc(title)}</DisplayName>
    <PublisherDisplayName>${esc(process.env.STORE_PUBLISHER_NAME)}</PublisherDisplayName>
    <Logo>Assets\\StoreLogo.png</Logo>
  </Properties>
  <Dependencies>
    <TargetDeviceFamily Name="Windows.Desktop" MinVersion="10.0.17763.0" MaxVersionTested="10.0.26100.0" />
  </Dependencies>
  <Resources>
    <Resource Language="en-us" />
  </Resources>
  <Applications>
    <Application Id="App" Executable="${esc(exe)}" EntryPoint="Windows.FullTrustApplication">
      <uap:VisualElements DisplayName="${esc(title)}" Description="${esc(app.short || app.summary)}" BackgroundColor="transparent"
        Square150x150Logo="Assets\\Square150x150Logo.png" Square44x44Logo="Assets\\Square44x44Logo.png" />
    </Application>
  </Applications>
  <Capabilities>
    <rescap:Capability Name="runFullTrust" />
  </Capabilities>
</Package>
`);
console.log(`${name} ${version} ${arch}: ${exe}`);
