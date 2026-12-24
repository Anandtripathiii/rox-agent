// render.mjs - node engine/render.mjs <resolved.json> frames <dir> [workers]   | stills <dir> t1,t2,...   | audit | catalog
// Frames are cached per shot: change one shot in the plan and only that shot is drawn again.
import { spawnSync } from 'node:child_process';
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto'; import { fileURLToPath } from 'node:url'; import { chromium } from 'playwright-core';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), [, , planFile, mode, dir, arg] = process.argv, MIME = { '.js': 'text/javascript', '.html': 'text/html', '.woff2': 'font/woff2' };
const srv = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(ROOT) || !/[\\/](engine|node_modules)[\\/]/.test(f) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
await new Promise((ok) => srv.listen(0, '127.0.0.1', ok)); const url = `http://127.0.0.1:${srv.address().port}/engine/index.html`;
async function open() {
  const args = ['--enable-gpu', '--ignore-gpu-blocklist', '--enable-unsafe-swiftshader', '--force_high_performance_gpu', ...(process.platform === 'win32' ? ['--use-angle=d3d11'] : process.platform === 'darwin' ? ['--use-angle=metal'] : ['--use-angle=gl'])]; let b, err;
  for (const o of [{ channel: 'chrome' }, { channel: 'msedge' }, {}]) { try { b = await chromium.launch({ ...o, headless: true, args }); break; } catch (e) { err = e; } } if (!b) throw new Error('No Chrome or Edge found. Install Google Chrome, or run: npx playwright-core install chromium\n' + err);
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } }); p.on('pageerror', (e) => console.error('PAGE ERROR', e.message)); p.on('console', (m) => { if (m.type() === 'error' && !/404/.test(m.text())) console.error('PAGE', m.text().slice(0, 400)); }); await p.goto(url); await p.waitForFunction('window.ready===true', null, { timeout: 60000 }); return { b, p };
}
const plan = mode === 'catalog' ? null : JSON.parse(fs.readFileSync(planFile, 'utf8')); const done = async (l) => { for (const x of l) await x.b.close(); srv.close(); };
if (mode === 'catalog') { const x = await open(); console.log(JSON.stringify(await x.p.evaluate(() => window.CATALOG), null, 1)); await done([x]); process.exit(0); }
if (mode === 'audit') { const x = await open(); await x.p.evaluate((p) => window.load(p), plan); console.log(JSON.stringify(await x.p.evaluate((review) => window.audit(review ? [.01,.25,.5,.75,.98] : undefined), dir === "review"))); await done([x]); process.exit(0); }
fs.mkdirSync(dir, { recursive: true });
if (mode === 'stills') { const x = await open(); await x.p.evaluate((p) => window.load(p), plan); let i = 0; for (const t of arg.split(',').map(Number)) { const d = await x.p.evaluate((q) => { window.renderAt(q); return window.grab(.92); }, t); fs.writeFileSync(path.join(dir, `still_${String(i++).padStart(3, '0')}.jpg`), Buffer.from(d, 'base64')); } await done([x]); process.exit(0); }

if (mode === 'review') {
  const x = await open();
  try {
    await x.p.evaluate(p => window.load(p), plan);
    const fps = plan.fps;
    const save = (name, data) => fs.writeFileSync(path.join(dir, name), Buffer.from(data, 'base64'));
    const capture = async times => x.p.evaluate(ts => ts.map(t => {
      window.renderAt(t);
      return window.grab(.86);
    }), times);
    const grid = (images, options) => x.p.evaluate(async ({images, options}) => {
      const {columns, width, labels, difference=false} = options;
      const height = Math.round(width * 16 / 9), gutter=8, labelHeight=labels ? 36:0;
      const rows = Math.ceil(images.length / columns);
      const sheet = document.createElement('canvas');
      sheet.width = columns*(width+gutter)+gutter;
      sheet.height = rows*(height+gutter+labelHeight)+gutter;
      const ctx=sheet.getContext('2d');
      ctx.fillStyle='#151c2a'; ctx.fillRect(0,0,sheet.width,sheet.height);
      const decoded = await Promise.all(images.map(src => {
        const image = new Image();
        image.src='data:image/jpeg;base64,'+src;
        return image.decode().then(()=>image);
      }));
      for(const [i,image] of decoded.entries()) {
        const px=gutter+i%columns*(width+gutter), py=gutter+Math.floor(i/columns)*(height+gutter+labelHeight);
        ctx.drawImage(image,px,py,width,height);
        if (difference && i===5) {
          ctx.globalCompositeOperation='difference';
          ctx.drawImage(decoded[2],px,py,width,height);
          ctx.globalCompositeOperation='source-over';
          const pixels=ctx.getImageData(px,py,width,height);
          for(let j=0;j<pixels.data.length;j+=4) {
            for(let k=0;k<3;k++) pixels.data[j+k] *= 6;
          }
          ctx.putImageData(pixels,px,py);
        }
        if(labels) {
          ctx.font='bold 13px sans-serif';ctx.fillStyle='#fff';
          ctx.fillText(labels[i],px,py+height+18,width);
        }
      }
      return sheet.toDataURL('image/jpeg',.91).split(',')[1];
    }, {images,options});
    const chosen=[], labels=[];
    for (const [index,shot] of plan.shots.entries()) {
      const first = shot.start_frame ?? Math.round(shot.start*fps);
      const last = (shot.end_frame ?? Math.round(shot.end*fps))-1;
      const frameWithin = p => (first + Math.round((last-first)*p) + .01) / fps;
      const mid = Math.round((first+last)/2);
      const frames = await capture([0,.25,.5,.75,1].map(frameWithin).concat((Math.min(last,mid+1)+.01)/fps));
      const number=String(index+1).padStart(2,'0');
      save('shot-'+number+'.jpg', await grid(frames,{columns:6,width:176,difference:true,
        labels:['Start','25%','Middle','75%','End','Next-frame difference ×6']}));
      chosen.push(index===0?frames[0]:frames[2]);
      labels.push(number+'  '+shot.start.toFixed(2)+'s  '+(shot.text||'End card').slice(0,38));
    }
    save('frame-sheet.jpg',await grid(chosen,{columns:Math.min(6,chosen.length),width:180,labels}));
    const active = plan.shots.filter(s=>!s.black);
    const fast = active.filter(s=>s.review_motion || s.actors?.some(a=>['run','attack','jump','fall'].includes(a.action)) ||
      s.fx?.some(f=>['explosion','cracks','lightning','rewind_stones'].includes(f.type) || f.break_at!==undefined));
    const featured = [...new Set([active[0], ...fast, active.at(-1)])].filter(Boolean);
    for (const shot of featured) {
      const index=plan.shots.indexOf(shot);
      const impact=shot.fx?.find(f=>f.break_at!==undefined || ['cracks','explosion'].includes(f.type));
      const center=shot.review_motion ? shot.start : impact?shot.start+(impact.break_at??impact.t??0):(shot.start+shot.end)/2;
      const start=Math.max(0,Math.min(center-1.25,plan.duration-2.5));
      const count=Math.min(25,Math.floor((plan.duration-start)*10));
      const times=Array.from({length:count},(_,i)=>start+i/10);
      const motion = await capture(Array.from({length:count*3},(_,i)=>start+i/30));
      const name='motion-'+String(index+1).padStart(2,'0');
      const video=spawnSync('ffmpeg',['-y','-v','error','-f','image2pipe','-framerate','30',
        '-i','-','-ss',String(start),'-i',path.join(path.dirname(planFile),'voice.wav'),
        '-map','0:v:0','-map','1:a:0','-af','apad','-shortest',
        '-vf','scale=360:640','-c:v','libx264','-pix_fmt','yuv420p','-c:a','aac',path.join(dir,name+'.mp4')],
        {input:Buffer.concat(motion.map(frame=>Buffer.from(frame,'base64'))),stdio:['pipe','ignore','inherit']});
      if(video.status!==0) throw video.error || new Error('Motion preview encode failed');
      save('motion-'+String(index+1).padStart(2,'0')+'.jpg',await grid(await capture(times),
        {columns:8,width:130,labels:times.map(t=>t.toFixed(2)+'s')}));
    }
    console.log(plan.shots.length+' shot strips and '+featured.length+' motion strips');
  } finally { await done([x]); }
  process.exit(0);
}

// frames
const eng = crypto.createHash('md5'); for (const f of fs.readdirSync(path.join(ROOT, 'engine')).sort()) if (f.endsWith('.js')) eng.update(fs.readFileSync(path.join(ROOT, 'engine', f))); const E = eng.digest('hex'), fps = plan.fps, total = Math.round(plan.duration * fps), stampF = path.join(dir, 'shots.json'), old = fs.existsSync(stampF) ? JSON.parse(fs.readFileSync(stampF, 'utf8')) : {}, now = {}, todo = [];
plan.shots.forEach((s, i) => { const nx = plan.shots[i + 1]?.transition || '', w = plan.words.filter((q) => q.s < s.end && q.e > s.start), k = crypto.createHash('md5').update(E + JSON.stringify([s, nx, w, plan.cast, plan.caption, fps])).digest('hex'), a = Math.round(s.start * fps), b = i === plan.shots.length - 1 ? total : Math.round(s.end * fps); now[k] = [a, b]; for (let f = a; f < b; f++) if (!old[k] || !fs.existsSync(path.join(dir, `f${String(f).padStart(5, '0')}.jpg`))) todo.push(f); });
fs.writeFileSync(stampF, '{}'); console.log(`${total} frames, ${todo.length} to draw`); const n = Math.max(1, Math.min(+arg || 2, Math.ceil(todo.length / 40) || 1)), t0 = Date.now(); let c = 0, last = 0, bad = false;
if (todo.length) { const size = Math.ceil(todo.length / n), W = await Promise.all([...Array(n)].map(async (_, k) => { const x = await open(); await x.p.evaluate((p) => window.load(p), plan); for (const f of todo.slice(k * size, (k + 1) * size)) { const d = await x.p.evaluate((t) => { window.renderAt(t); return window.grab(.95); }, f / fps); if (d.length < 8000 && !plan.shots.find((s) => s.black && f / fps >= s.start - .05)) bad = true; fs.writeFileSync(path.join(dir, `f${String(f).padStart(5, '0')}.jpg`), Buffer.from(d, 'base64')); c++; if (Date.now() - last > 10000) { last = Date.now(); console.log(`  ${c}/${todo.length}  ${(c / ((Date.now() - t0) / 1000)).toFixed(1)} frames/s`); } } return x; })); await done(W); } else srv.close();
if (bad) { console.error('Some frames came out empty: the graphics card may have reset. Run the same command again.'); process.exit(2); }
fs.writeFileSync(stampF, JSON.stringify(now)); console.log(`drew ${c} frames in ${((Date.now() - t0) / 1000).toFixed(0)} s`); process.exit(0);
