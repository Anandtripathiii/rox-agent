// node web/render.mjs check
// node web/render.mjs sheet 0.5,2.5,4.5 out/sheet
// node web/render.mjs qa out/qa                              5 frames of every shot + a flicker map
// node web/render.mjs video out/silent.mp4 [from] [to]      (seconds)
import { chromium } from 'playwright-core';
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { spawn } from 'node:child_process'; import { fileURLToPath } from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), T = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.woff2': 'font/woff2', '.glb': 'model/gltf-binary', '.png': 'image/png' };
const srv = http.createServer((q, r) => { const p = path.resolve(ROOT, '.' + decodeURIComponent(q.url.split('?')[0])); if (!p.startsWith(ROOT + path.sep)) { r.writeHead(403); return r.end(); }
  fs.readFile(p, (e, d) => { r.writeHead(e ? 404 : 200, { 'content-type': T[path.extname(p)] || 'application/octet-stream' }); r.end(e ? '' : d); }); });
await new Promise(ok => srv.listen(0, '127.0.0.1', ok));
const opt = { args: ['--enable-gpu', '--ignore-gpu-blocklist'] }, browser = await chromium.launch({ channel: 'chrome', ...opt }).catch(() => chromium.launch({ channel: 'msedge', ...opt }));
const page = await browser.newPage({ viewport: { width: 720, height: 1280 }, deviceScaleFactor: Number(process.env.TOWN_DPR || 1.5) });      // screenshots are 1080x1920
page.on('pageerror', e => console.log('[pageerror]', e.message)); page.on('console', m => { if (m.type() === 'error' && !/404/.test(m.text())) console.log('[page]', m.text()); });
await page.goto(`http://127.0.0.1:${srv.address().port}/web/${process.env.TOWN_PAGE || "index.html"}?pr=${process.env.TOWN_DPR || 1.5}`); await page.waitForFunction(() => window.ready); await page.evaluate(() => window.ready);
const grab = async t => { await page.evaluate(t => window.renderAt(t), t); return page.screenshot({ type: 'png' }); };
const [mode, a, b, c] = process.argv.slice(2);
if (mode === 'check') { const r = await page.evaluate(() => window.checkAll()); console.log(r.join('\n') || 'no problems found'); if (r.length) process.exitCode = 1; console.log(r.length, 'issue(s)'); }
else if (mode === 'timeline') { fs.writeFileSync(a, JSON.stringify(await page.evaluate(() => window.timeline), null, 2)); }
else if (mode === 'sheet') { fs.mkdirSync(b, { recursive: true }); for (const t of a.split(',').map(Number)) fs.writeFileSync(path.join(b, `t_${t.toFixed(2).padStart(6, '0')}.png`), await grab(t)); }
else if (mode === 'qa') {      // per shot: first, 25%, middle, 75%, last frame, then the flicker map (difference between two neighbouring middle frames, x6)
  fs.mkdirSync(a, { recursive: true }); const S = await page.evaluate(() => window.shotTimes()), run = args => new Promise((resolve,reject) => spawn('ffmpeg', ['-y', '-v', 'error', '-filter_complex_threads', '1', ...args], { stdio: 'inherit' }).on('close', code => code === 0 ? resolve() : reject(new Error('ffmpeg exit ' + code))));
  for (const [i, [s, e]] of S.entries()) { const L = e - s - 0.034, f = n => path.join(a, `tmp_${n}.png`); let k = 0;
    for (const t of [s, s + L * 0.25, s + L * 0.5, s + L * 0.75, s + L, s + L * 0.5 + 1 / 30]) fs.writeFileSync(f(k++), await grab(t));
    await run([...[0, 1, 2, 3, 4, 5].flatMap(n => ['-i', f(n)]), '-filter_complex', '[2]split[m][m2];[m2]format=gbrp[x];[5]format=gbrp[y];[x][y]blend=all_mode=difference,lutrgb=r=val*6:g=val*6:b=val*6[d];' + ['0', '1', 'm', '3', '4', 'd'].map((n, j) => `[${n}]scale=360:-1,format=rgb24[o${j}]`).join(';') + ';[o0][o1][o2][o3][o4][o5]hstack=6', '-frames:v', '1', path.join(a, `shot_${String(i + 1).padStart(2, '0')}_${s.toFixed(2)}s.png`)]);
    for (let n = 0; n < 6; n++) fs.unlinkSync(f(n)); console.log('QA shot',i+1); } console.log(S.length, 'strips in', a); }
else if (mode === 'video') { fs.mkdirSync(path.dirname(a), { recursive: true }); const n0 = Math.round((b || 0) * 30), n1 = Math.round((c || await page.evaluate(() => window.duration())) * 30);
  const ff = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'image2pipe', '-framerate', '30', '-c:v', 'png', '-i', '-', '-c:v', 'libx264', '-crf', '17', '-pix_fmt', 'yuv420p', a], { stdio: ['pipe', 'inherit', 'inherit'] });
  for (let n = n0; n < n1; n++) { if (!ff.stdin.write(await grab(n / 30))) await new Promise(r => ff.stdin.once('drain', r)); if (n % 30 === 0) console.log(`frame ${n}/${n1}`); }
  ff.stdin.end(); await new Promise((resolve,reject) => ff.on('close', code => code === 0 ? resolve() : reject(new Error('ffmpeg exit ' + code)))); }
await browser.close(); srv.close();
