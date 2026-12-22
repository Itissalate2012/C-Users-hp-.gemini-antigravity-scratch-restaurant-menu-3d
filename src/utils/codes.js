// Code 128B patterns (widths of bars and spaces: bar, space, bar, space, bar, space)
const CODE128_PATTERNS = [
  '212222','222122','222221','121223','121322','131222','122213','122312','132212','221213',
  '221312','231212','112232','122132','122231','113222','123122','123221','223211','221132',
  '221231','213212','223112','312131','311222','321122','321221','312212','322112','322211',
  '212123','212321','232121','111323','131123','131321','112313','132113','132311','211313',
  '231113','231311','112133','112331','132131','113123','113321','133121','313121','211331',
  '231131','213113','213311','213131','311123','311321','331121','312113','312311','332111',
  '314111','221411','431111','111224','111422','121124','121421','141122','141221','112214',
  '112412','122114','122411','142112','142211','241211','221114','413111','241112','134111',
  '111242','121142','121241','114212','124112','124211','411212','421112','421211','212141',
  '214121','412121','111143','111341','131141','114113','114311','411113','411311','113141',
  '114131','311141','411131','211412','211214','211232','2331112'
];

/**
 * Generates an inline SVG string for a valid Code 128B barcode.
 */
export function renderBarcodeSVG(text, { height = 54, barWidth = 2, showText = true } = {}) {
  const clean = String(text || '0000').replace(/[^\x20-\x7E]/g, '');
  const codes = [104]; // Start Code B
  let checksum = 104;

  for (let i = 0; i < clean.length; i++) {
    const val = clean.charCodeAt(i) - 32;
    codes.push(val);
    checksum += val * (i + 1);
  }
  codes.push(checksum % 103);
  codes.push(106); // Stop

  const patternStr = codes.map((c) => CODE128_PATTERNS[c]).join('');
  let totalModules = 0;
  for (const ch of patternStr) totalModules += Number(ch);

  const quietZone = 10;
  const totalWidth = (totalModules + quietZone * 2) * barWidth;
  const textHeight = showText ? 18 : 0;

  let x = quietZone * barWidth;
  let rects = '';
  for (let i = 0; i < patternStr.length; i++) {
    const w = Number(patternStr[i]) * barWidth;
    if (i % 2 === 0) {
      rects += `<rect x="${x}" y="0" width="${w}" height="${height}" fill="#111111"/>`;
    }
    x += w;
  }

  const label = showText
    ? `<text x="${totalWidth / 2}" y="${height + 14}" text-anchor="middle" font-family="monospace" font-size="12" font-weight="700" fill="#111111">${clean}</text>`
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${totalWidth} ${height + textHeight}" class="barcode-svg" role="img" aria-label="Code-barres ${clean}">
    <rect width="100%" height="100%" fill="#ffffff"/>
    ${rects}
    ${label}
  </svg>`;
}

/**
 * Generates an inline SVG string for a QR code using qrcode-generator CDN,
 * with a clean fallback if the CDN is unreachable.
 */
let qrFactoryPromise = null;
async function getQRFactory() {
  if (!qrFactoryPromise) {
    qrFactoryPromise = import('https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/+esm')
      .then((mod) => mod.default || mod)
      .catch(() => null);
  }
  return qrFactoryPromise;
}

export async function renderQRCodeSVG(url, size = 150) {
  const qrcode = await getQRFactory();
  if (!qrcode) {
    return `<div class="qr-fallback" style="width:${size}px;height:${size}px">QR indisponible hors-ligne</div>`;
  }
  const qr = qrcode(0, 'M');
  qr.addData(url);
  qr.make();
  return qr.createSvgTag({ cellSize: Math.max(3, Math.floor(size / qr.getModuleCount())), margin: 2 });
}
