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
// What an app needs from Windows beyond a plain desktop app, from `store` in its app.json:
// - startupTask: it can open with the session, through the startup task of the package
//   (the registry entry the app writes elsewhere stays inside the package);
// - unvirtualizedRegistry: it changes settings of the user in the registry (TotalTraffic:
//   the proxy of the system and the authorities it trusts), which must reach the real ones.
const store = app.store || {};
// The file types the app opens (TotalEdit), from the same list as its installers
// (bundle.fileAssociations in tauri.conf.json), so it shows in "Open with" of Windows.
// Windows keeps some types for itself (scripts and programs) and refuses a package that
// asks for them, so those are left out here; the app still opens them.
const RESERVED = new Set(('accountpicture-ms ade adp app application appref-ms appx asp bas bat cer chm cmd cnt com cpl crt csh der diagcab exe fxp gadget grp hlp hpj hta inf ins isp its js jse ksh lnk mad maf mag mam maq mar mas mat mau mav maw mcf mda mdb mde mdt mdw mdz msc msh msh1 msh1xml msh2 msh2xml mshxml msi msp mst ops osd pcd pif plg prf prg ps1 ps1xml ps2 ps2xml psc1 psc2 pst reg scf scr sct shb shs theme tmp url vb vbe vbp vbs vsmacros vsw webpnp website ws wsc wsf wsh xnk').split(' '));
const fileTypes = (conf.bundle?.fileAssociations || [])
  .flatMap((one) => one.ext || [])
  .map((ext) => String(ext).replace(/^\./, '').toLowerCase())
  .filter((ext) => !RESERVED.has(ext));
const extensions = [];
if (store.startupTask) extensions.push(`
        <desktop:Extension Category="windows.startupTask" Executable="${esc(exe)}" EntryPoint="Windows.FullTrustApplication">
          <desktop:StartupTask TaskId="OpenWithSession" Enabled="false" DisplayName="${esc(title)}" />
        </desktop:Extension>`);
if (fileTypes.length) extensions.push(`
        <uap:Extension Category="windows.fileTypeAssociation">
          <uap:FileTypeAssociation Name="${esc(title.toLowerCase().replace(/[^a-z0-9]/g, ''))}files">
            <uap:DisplayName>${esc(title)}</uap:DisplayName>
            <uap:SupportedFileTypes>${fileTypes.map((ext) => `
              <uap:FileType>.${esc(String(ext).replace(/^\./, '').toLowerCase())}</uap:FileType>`).join('')}
            </uap:SupportedFileTypes>
          </uap:FileTypeAssociation>
        </uap:Extension>`);
// The link schemes the app opens (TotalMail: mailto), from the deep-link plugin's
// settings in tauri.conf.json, so Windows offers the app for those links.
const schemes = (conf.plugins?.['deep-link']?.desktop?.schemes || [])
  .map((scheme) => String(scheme).toLowerCase())
  .filter((scheme) => /^[a-z][a-z0-9+.-]*$/.test(scheme));
for (const scheme of schemes) extensions.push(`
        <uap:Extension Category="windows.protocol">
          <uap:Protocol Name="${esc(scheme)}">
            <uap:DisplayName>${esc(title)}</uap:DisplayName>
          </uap:Protocol>
        </uap:Extension>`);
// The Store asks for the fourth number to be 0.
const version = pkg.version.replace(/-.*/, '') + '.0';
const name = `${process.env.STORE_PREFIX}.${title.replace(/[^A-Za-z0-9.-]/g, '')}`;

fs.writeFileSync(path.join(stage, 'AppxManifest.xml'), `<?xml version="1.0" encoding="utf-8"?>
<Package xmlns="http://schemas.microsoft.com/appx/manifest/foundation/windows10"
  xmlns:uap="http://schemas.microsoft.com/appx/manifest/uap/windows10"
  xmlns:rescap="http://schemas.microsoft.com/appx/manifest/foundation/windows10/restrictedcapabilities"
  xmlns:desktop="http://schemas.microsoft.com/appx/manifest/desktop/windows10"
  xmlns:desktop6="http://schemas.microsoft.com/appx/manifest/desktop/windows10/6"
  IgnorableNamespaces="uap rescap desktop desktop6">
  <Identity Name="${esc(name)}" Publisher="${esc(process.env.STORE_PUBLISHER)}" Version="${version}" ProcessorArchitecture="${arch}" />
  <Properties>
    <DisplayName>${esc(title)}</DisplayName>
    <PublisherDisplayName>${esc(process.env.STORE_PUBLISHER_NAME)}</PublisherDisplayName>
    <Logo>Assets\\StoreLogo.png</Logo>${store.unvirtualizedRegistry ? `
    <desktop6:RegistryWriteVirtualization>disabled</desktop6:RegistryWriteVirtualization>` : ''}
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
        Square150x150Logo="Assets\\Square150x150Logo.png" Square44x44Logo="Assets\\Square44x44Logo.png" />${extensions.length ? `
      <Extensions>${extensions.join('')}
      </Extensions>` : ''}
    </Application>
  </Applications>
  <Capabilities>
    <rescap:Capability Name="runFullTrust" />${store.unvirtualizedRegistry ? `
    <rescap:Capability Name="unvirtualizedResources" />` : ''}
  </Capabilities>
</Package>
`);
console.log(`${name} ${version} ${arch}: ${exe}`);
