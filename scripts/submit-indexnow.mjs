import fs from 'node:fs';

const HOST = 'tizitest.top';
const KEY = '7b6a3ddceeee443da29d89725ec74412';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;

const xml = fs.readFileSync('dist/sitemap.xml', 'utf8');
const urlList = Array.from(xml.matchAll(/<loc>(.*?)<\/loc>/g), (m) => m[1]);

const keyRes = await fetch(KEY_LOCATION);
const keyText = keyRes.ok ? (await keyRes.text()).trim() : '';
if (!keyRes.ok || keyText !== KEY) {
  console.error(`Key file not ready at ${KEY_LOCATION}: status=${keyRes.status}`);
  process.exit(2);
}

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({
    host: HOST,
    key: KEY,
    keyLocation: KEY_LOCATION,
    urlList,
  }),
});

console.log(`IndexNow response: status=${res.status} urls=${urlList.length}`);
const body = await res.text();
if (body) console.log(body);
if (!res.ok) process.exit(1);
