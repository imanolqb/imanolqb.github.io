// Genera docs/cv/CV_Imanol_Quintero_<lang>.pdf a partir de docs/cv/cv.html.
// Uso: node scripts/build-cv-pdf.js   (requiere Playwright: npm i -D playwright)
const http = require('http');
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const ROOT = path.join(__dirname, '..', 'docs');
const LANGS = ['en', 'es', 'fr'];
const TYPES = { '.html': 'text/html', '.json': 'application/json', '.css': 'text/css', '.js': 'text/javascript' };

const server = http.createServer((req, res) => {
  const file = path.join(ROOT, decodeURIComponent(req.url.split('?')[0]));
  if (!file.startsWith(ROOT) || !fs.existsSync(file)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream' });
  fs.createReadStream(file).pipe(res);
});

server.listen(0, async () => {
  const { port } = server.address();
  const browser = await chromium.launch();
  const page = await browser.newPage();
  for (const lang of LANGS) {
    await page.goto(`http://localhost:${port}/cv/cv.html?lang=${lang}`, { waitUntil: 'networkidle' });
    await page.evaluate(() => window.cvReady);
    const out = path.join(ROOT, 'cv', `CV_Imanol_Quintero_${lang}.pdf`);
    await page.pdf({ path: out, format: 'A4', preferCSSPageSize: true, printBackground: true });
    console.log('OK', path.relative(process.cwd(), out));
  }
  await browser.close();
  server.close();
});
