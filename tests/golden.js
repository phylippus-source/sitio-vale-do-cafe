// Capturas de referencia (golden) e comparacao por pixel. --update regrava as referencias.
// Tempo virtual: nenhum quadro roda sozinho; camera, corte e sol assentam por um numero fixo de quadros
// (sem desenho, depois 2 com desenho). A mesma sequencia sempre da a mesma imagem, sem depender da
// velocidade da maquina.
const fs = require('fs');
const path = require('path');
const { PNG } = require('pngjs');
const pixelmatch = require('pixelmatch');
const { open, freeze, setView, settle, ROOT } = require('./harness');

const REF = path.join(ROOT, 'golden', 'ref');
const OUT = path.join(ROOT, 'golden', 'out');
const TOLERANCE_PCT = 0.5; // % maximo de pixels diferentes

const VIEWS = [
  { name: 'visao-geral', rotY: 0.6, rotX: 0.55, zoom: 1.0, f: [0, 0, 0], lift: 0 },
  { name: 'corte-100', rotY: 0, rotX: 0.9, zoom: 1.9, f: [10, -8.5, -14], lift: 100 },
  { name: 'casa-fachada', rotY: 0.25, rotX: 0.35, zoom: 2.1, f: [21, 3, -16], lift: 0 },
  { name: 'engenho', rotY: 2.55, rotX: 0.38, zoom: 2.7, f: [28, 2, 9.5], lift: 0 },
];
const FP = [
  { name: 'fp-bunker-corredor', spot: 'under', yaw: Math.PI },
  { name: 'fp-suite-cyberpunk', spot: 'under2', yaw: Math.PI / 2 },
];

function diff(a, b) {
  const A = PNG.sync.read(fs.readFileSync(a));
  const B = PNG.sync.read(fs.readFileSync(b));
  if (A.width !== B.width || A.height !== B.height) return 100;
  const n = pixelmatch(A.data, B.data, null, A.width, A.height, { threshold: 0.12 });
  return (n / (A.width * A.height)) * 100;
}

(async () => {
  const update = process.argv.includes('--update');
  fs.mkdirSync(REF, { recursive: true });
  fs.mkdirSync(OUT, { recursive: true });
  const { browser, page, errors } = await open({ virtualClock: true, settle: 500 });
  await freeze(page, { frames: 40 });
  const shots = [];
  const shoot = async (name) => {
    await page.waitForTimeout(400); // transicoes de CSS do painel
    await page.screenshot({ path: path.join(update ? REF : OUT, name + '.png') });
    shots.push(name);
  };
  for (const v of VIEWS) {
    await setView(page, { ...v, frames: 60 });
    await shoot(v.name);
  }
  await setView(page, { rotY: 0, rotX: 0.5, zoom: 1, f: [0, 0, 0], lift: 0, frames: 40 });
  for (const v of FP) {
    await page.evaluate(({ spot, yaw }) => {
      __sitio.enterFP();
      __sitio.fpGo(spot);
      __sitio.walker.yaw = yaw;
    }, v);
    await settle(page, 20);
    await shoot(v.name);
  }
  await browser.close();
  if (update) {
    console.log('GOLDEN atualizado:', shots.join(', '));
    process.exit(errors.length ? 1 : 0);
  }
  let fail = errors.length > 0;
  if (errors.length) console.log('ERROS DE PAGINA', errors);
  for (const s of shots) {
    const ref = path.join(REF, s + '.png');
    if (!fs.existsSync(ref)) {
      console.log('FALTA referencia', s);
      fail = true;
      continue;
    }
    const pct = diff(ref, path.join(OUT, s + '.png'));
    const ok = pct <= TOLERANCE_PCT;
    if (!ok) fail = true;
    console.log((ok ? 'OK   ' : 'FAIL ') + s + ' diff ' + pct.toFixed(3) + '%');
  }
  process.exit(fail ? 1 : 0);
})();
