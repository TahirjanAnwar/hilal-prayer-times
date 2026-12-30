// Builds the web version of the app into _site/ (published by .github/workflows/pages.yml
// to GitHub Pages). The pages are the desktop app's own files from src/; this script only
// adds web/api.js (bundled with the prayer calculation and the texts) in place of the
// desktop program, a web content policy, and the icon and manifest for phones.
//   node scripts/build-web.js
const fs = require('fs');
const path = require('path');
const esbuild = require('esbuild');

const root = path.join(__dirname, '..');
const out = path.join(root, '_site');
const read = (f) => fs.readFileSync(path.join(root, f), 'utf8');
const must = (s, a, b, what) => { if (!s.includes(a)) throw new Error(`build-web: ${what} not found`); return s.replace(a, () => b); };

fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(path.join(out, 'assets'), { recursive: true });

// The page's own files, unchanged.
for (const f of ['hijri.js', 'weather.js', 'quran-list.js', 'quran.js', 'qibla.js', 'calendar.js', 'renderer.js', 'tasbih.js', 'tasbih.css']) fs.copyFileSync(path.join(root, 'src', f), path.join(out, f));
fs.cpSync(path.join(root, 'src', 'fonts'), path.join(out, 'fonts'), { recursive: true });
for (const f of fs.readdirSync(path.join(root, 'assets'))) {
  if (/\.(mp3|svg)$/.test(f) || f === 'icon.png') fs.copyFileSync(path.join(root, 'assets', f), path.join(out, 'assets', f));
}
fs.writeFileSync(path.join(out, 'styles.css'), read('src/styles.css').replace(/\.\.\/assets\//g, 'assets/'));
fs.copyFileSync(path.join(root, 'web', 'web.css'), path.join(out, 'web.css'));

// index.html: the web policy (the page itself fetches from the public services), the
// stand-in for the desktop program before the page's scripts, and the phone extras.
let html = read('src/index.html').replace(/\.\.\/assets\//g, 'assets/');
const csp = html.match(/<meta http-equiv="Content-Security-Policy"[^>]*>/);
if (!csp) throw new Error('build-web: policy not found');
html = html.replace(csp[0], `<meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; media-src 'self' https://download.quranicaudio.com; manifest-src 'self'; connect-src https://ipwho.is https://ipapi.co https://api.open-meteo.com https://geocoding-api.open-meteo.com https://api.quran.com https://api.anthropic.com">`);
html = must(html, '<meta name="viewport" content="width=device-width, initial-scale=1">',
  `<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <meta name="theme-color" content="#0f2238">
  <link rel="manifest" href="manifest.webmanifest">
  <link rel="icon" href="assets/icon.png">
  <link rel="apple-touch-icon" href="assets/icon.png">`, 'viewport');
// The web look (web.css, and the phone design in styles.css) from the first paint on, not
// only once web/api.js has run.
html = must(html, '<html lang="en" dir="ltr">', '<html lang="en" dir="ltr" class="web">', 'html tag');
html = must(html, '<link rel="stylesheet" href="styles.css">', '<link rel="stylesheet" href="styles.css">\n  <link rel="stylesheet" href="web.css">', 'stylesheet');
html = must(html, '<script src="hijri.js"></script>', '<script src="web-api.js"></script>\n  <script src="hijri.js"></script>', 'scripts');
fs.writeFileSync(path.join(out, 'index.html'), html);

fs.writeFileSync(path.join(out, 'manifest.webmanifest'), JSON.stringify({
  name: 'Hilal Prayer Times',
  short_name: 'Hilal',
  start_url: '.',
  display: 'standalone',
  background_color: '#0f2238',
  theme_color: '#0f2238',
  icons: [{ src: 'assets/icon.png', sizes: 'any', type: 'image/png' }],
}, null, 2));
fs.writeFileSync(path.join(out, '.nojekyll'), '');

esbuild.buildSync({
  entryPoints: [path.join(root, 'web', 'api.js')],
  outfile: path.join(out, 'web-api.js'),
  bundle: true,
  minify: true,
  format: 'iife',
  platform: 'browser',
  target: ['chrome100', 'safari15', 'firefox100'],
});
console.log('web version built in _site/');
