// Downloads BUGATTI home assets into public/. Run: node scripts/download-assets.mjs
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';

const IMGIX = 'https://bugatti.imgix.net';
const SITE = 'https://www.bugatti.com';

// [destPath, url]
const assets = [
  // Fonts (proprietary, replication only)
  ['public/fonts/BUGATTIDisplay-Regular.woff2', `${SITE}/fonts/BUGATTIDisplay-Regular.woff2`],
  ['public/fonts/BUGATTIText-Regular.woff2', `${SITE}/fonts/BUGATTIText-Regular.woff2`],
  ['public/fonts/BUGATTIText-Bold.woff2', `${SITE}/fonts/BUGATTIText-Bold.woff2`],
  ['public/fonts/BUGATTIMonospace-Regular.woff2', `${SITE}/fonts/BUGATTIMonospace-Regular.woff2`],
  // Favicon
  ['public/seo/favicon.svg', `${SITE}/favicon.svg`],
  // Wordmark / signature SVGs (fetch originals, no transform query)
  ['public/logos/veyron-fkp.svg', `${IMGIX}/69dcaae9de485e5e840ebe97/Veyron_FKP_logo_ld-no-whitespace.svg`],
  ['public/logos/solitaire.svg', `${IMGIX}/689394f09fe9b36d362dec02/Solitaire_Wordmark_black_tight.svg`],
  ['public/logos/quote-if-comparable.svg', `${IMGIX}/67fd1191e7036b2ee3b81ecb/If%20comparable%20it%20is%20no%20longer%20Bugatti-1.svg`],
  // Model script wordmark PNGs (white on transparent)
  ['public/logos/tourbillon.png', `${IMGIX}/67079fd3fa42b0c51df171f2/tourbillon.png?auto=format,compress&w=900`],
  ['public/logos/mistral.png', `${IMGIX}/67079cfafa42b0c51df16f7f/mistral.png?auto=format,compress&w=900`],
  ['public/logos/bolide.png', `${IMGIX}/67079f31fa42b0c51df1719b/bolide.png?auto=format,compress&w=900`],
  ['public/logos/chiron.png', `${IMGIX}/67079f94fa42b0c51df171b9/chiron.png?auto=format,compress&w=900`],
  ['public/logos/divo.png', `${IMGIX}/67079c56fa42b0c51df16e98/divo.png?auto=format,compress&w=900`],
  ['public/logos/centodieci.png', `${IMGIX}/67079bbcfa42b0c51df16dda/centodieci.png?auto=format,compress&w=900`],
  // Model card images (4:5 portrait)
  ['public/images/card-tourbillon.jpg', `${IMGIX}/6733871ced9d56f31c5f0182/bugatti-tourbillon-card.jpg?auto=format,compress&fit=crop&ar=4:5&w=960`],
  ['public/images/card-w16mistral.jpg', `${IMGIX}/677e8130e825e63ca2bd56fe/bugatti-w16mistral-card_v3.jpg?auto=format,compress&fit=crop&ar=4:5&w=960`],
  ['public/images/card-bolide.jpg', `${IMGIX}/6733878496f2c0c4a773f58b/bugatti-bolide-card.jpg?auto=format,compress&fit=crop&ar=4:5&w=960`],
  ['public/images/card-chiron.jpg', `${IMGIX}/67338aa2ed9d56f31c5f0689/bugatti-chiron-card-02.jpg?auto=format,compress&fit=crop&ar=4:5&w=960`],
  ['public/images/card-divo.jpg', `${IMGIX}/673387e8ed9d56f31c5f01c5/bugatti-divo-card.jpg?auto=format,compress&fit=crop&ar=4:5&w=960`],
  ['public/images/card-centodieci.jpg', `${IMGIX}/6733881f96f2c0c4a773f5b2/bugatti-centodieci-card.jpg?auto=format,compress&fit=crop&ar=4:5&w=960`],
  // La Maison cards
  ['public/images/maison-discover.jpg', `${IMGIX}/6734a2b6eae7ef2f6d1c330d/02%20BUGATTI_Custmer-Car-Gathering.jpg?auto=format,compress&w=900`],
  ['public/images/maison-history.jpg', `${IMGIX}/6734a28b8d33578d8bd2af36/01%20BUGATTI_Type%2035%20Making%20of%20a%20Champion_edit.jpg?auto=format,compress&w=900`],
  ['public/images/maison-careers.jpg', `${IMGIX}/6734a52ceae7ef2f6d1c380c/AB105132_Crop.jpg?auto=format,compress&w=900`],
  // Heritage / Sur Mesure
  ['public/images/heritage-macaron.jpg', `${IMGIX}/67346e73c5aae03fb24d085d/04_bugatti_chiron_macaron.jpg?auto=format,compress&fit=crop&ar=4:5&w=1112`],
  // Videos (av1 mp4)
  ['public/videos/fkp-hommage.mp4', `${IMGIX}/697200d8ea8f4186947d9487/fkp-hommage-launchfilm-moodcut-driving-landscape.mp4?fm=mp4&w=1280&video-codec=av1&video-bitrate=2m`],
  ['public/videos/solitaire.mp4', `${IMGIX}/689485a29fe9b36d36421ccf/250807-solitaire-brouillard-video-menu.mp4?fm=mp4&w=1280&video-codec=av1&video-bitrate=2m`],
  ['public/videos/tourbillon.mp4', `${IMGIX}/68220e13f5c0fd72764d8617/2025-model-teaser-videos-tourbillon_720.mp4?fm=mp4&w=900&video-codec=av1&video-bitrate=2m`],
  ['public/videos/w16mistral.mp4', `${IMGIX}/68220e5df5c0fd72764da4fe/2025-model-teaser-videos-w16mistral_720.mp4?fm=mp4&w=900&video-codec=av1&video-bitrate=2m`],
  ['public/videos/bolide.mp4', `${IMGIX}/68220e7cf5c0fd72764dbe84/2025-model-teaser-videos-bolide_720.mp4?fm=mp4&w=900&video-codec=av1&video-bitrate=2m`],
];

async function dl([dest, url]) {
  try {
    const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0', 'Referer': SITE } });
    if (!res.ok) { console.error(`FAIL ${res.status} ${dest} <- ${url}`); return false; }
    const buf = Buffer.from(await res.arrayBuffer());
    await mkdir(dirname(dest), { recursive: true });
    await writeFile(dest, buf);
    console.log(`OK   ${dest} (${(buf.length/1024).toFixed(0)} KB)`);
    return true;
  } catch (e) { console.error(`ERR  ${dest}: ${e.message}`); return false; }
}

// batch 4 at a time
let ok = 0;
for (let i = 0; i < assets.length; i += 4) {
  const results = await Promise.all(assets.slice(i, i + 4).map(dl));
  ok += results.filter(Boolean).length;
}
console.log(`\nDone: ${ok}/${assets.length} downloaded.`);
