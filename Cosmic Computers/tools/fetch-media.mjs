import fs from 'node:fs/promises';
const origin = 'https://cosmiccomputers.pk';
const pages = ['/', '/product-category/computers/pc-components/gaming-pc-cases/'];
const entries = [];
for (const path of pages) {
  const html = await (await fetch(origin + path)).text();
  for (const match of html.matchAll(/<img\b[^>]+>/g)) {
    const tag = match[0];
    let src = tag.match(/\ssrc="([^"]+)"/)?.[1];
    if (src?.startsWith('data:image/svg+xml;base64,')) src = Buffer.from(src.split(',')[1], 'base64').toString().match(/bv-img-url="([^"]+)"/)?.[1];
    const alt = tag.match(/\salt="([^"]*)"/)?.[1] || '';
    if (src?.startsWith(origin) && alt && !entries.some(e => e.alt === alt)) entries.push({src, alt});
  }
}
await fs.mkdir('reference', {recursive:true});
await fs.writeFile('reference/media-sources.json', JSON.stringify(entries,null,2));
const selections = [['logo', /Cosmic Computers$/], ['gpu', /ASUS PRIME RTX 5060/], ['mouse', /DragonFly.*Sensor$/], ['webcam', /MX Brio/], ['motherboard', /B850M/], ['headset', /G535/], ['keyboard', /MK240/], ['case', /TUF Gaming GT502 Horizon/], ['hero-case', /MSI MAG FORGE 100R/]];
for (const [name, pattern] of selections) {
  const item = entries.find(e => pattern.test(e.alt));
  if (!item) { console.log('Missing', name); continue; }
  const response = await fetch(item.src);
  if (!response.ok) throw new Error(item.src);
  await fs.writeFile(`dawn/assets/cosmic-${name}.webp`, Buffer.from(await response.arrayBuffer()));
  console.log(name, item.alt);
}
