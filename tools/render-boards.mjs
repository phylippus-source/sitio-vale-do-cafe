// Gera plan/pranchas.html (duas pranchas em SVG) a partir de plan/bunker.json, plan/site.json, plan/bunker-opcoes.json e plan/arranjos/.
import fs from 'node:fs';
import { conferirBase, conferirOpcao, paraMundo } from './layout-lib.mjs';
import { conferirLote, bunkerDoLote } from './lote-lib.mjs';
import { tracarCaminhos } from './caminhos-lib.mjs';
import { avaliarArranjo, sobreMedidas } from './avaliar-arranjo.mjs';

const lerJson = (p) => JSON.parse(fs.readFileSync(p, 'utf8'));
const lerOpt = (p) => (fs.existsSync(p) ? lerJson(p) : null);
const B = lerJson('plan/bunker.json');
const S = lerJson('plan/site.json');
const E4 = lerOpt('plan/energia-armazenamento.json');
const E5 = lerOpt('plan/energia-gases.json');
const f = (n) => String(n).replace('.', ',').replace(/^-/, '−');
const fmt = (n, d = 1) => f(Number(Number(n).toFixed(d)));
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

const GRP = {
  circulação: 'g-circ',
  privada: 'g-priv',
  convivência: 'g-conv',
  armazenagem: 'g-arm',
  produção: 'g-prod',
  técnica: 'g-tec',
};

const NOMES_CURTOS_BUNKER = {
  mestre: 'Suíte Mestre',
  pais: 'Pais',
  irma: 'Irmã',
  sobrinha: 'Sobrinha',
  convidado: 'Convidado',
  estar: 'Estar / Cozinha',
  cinema: 'Cinema',
  despensa: 'Despensa',
  adega: 'Adega',
  enfermaria: 'Enf.',
  hidroponia: 'Hidroponia',
  oficina: 'Oficina',
  datacenter: 'Datacenter',
  labs: 'Laboratórios',
  limpa: 'Sala Limpa',
  suporte: 'Suporte de Vida',
  baterias: 'Baterias',
  agua: 'Água',
  escada: 'Escada',
  montacarga: 'Monta-carga',
  saida2: 'Saída 2',
  galeria: 'Galeria principal',
  ramal: 'Ramal',
};

const NOMES_CURTOS_LOTE = {
  casa: 'Casa',
  engenho: 'Engenho',
  quadras: 'Quadras',
  nucleo: 'Núcleo',
  estufa: 'Estufa',
  pomar: 'Pomar',
  silvicultura: 'Silv.',
  bambuzal: 'Bambu',
  animais: 'Animais',
  puxadinho: 'Pux.',
  galpao: 'Galpão',
  jazida: 'Jazida',
};

/* ---- prancha 1: somente a planta adotada (60×30 E1) vs referência nominal B0-1 ---- */
const OPJ = fs.existsSync('plan/bunker-opcoes.json')
  ? lerJson('plan/bunker-opcoes.json')
  : { opcoes: [] };
const OP = OPJ.opcoes;
const base = { id: 'atual', nome: 'Nominal B0-1', pegada: B.pegada, salas: B.salas };
const esc2 = OP.find((o) => o.id === OPJ.escolhida) || base;

const num = new Map(
  [...B.salas].sort((a, b) => a.v - b.v || a.u - b.u).map((r, i) => [r.id, i + 1]),
);
const nominal = (id) => B.medidas[id] || (B.extras || {})[id];

// Confere todas as opções na régua (sem exibir as descartadas na Prancha 1)
for (const o of OP) {
  const r = conferirOpcao(B, o, S, { semMundo: o.id !== OPJ.escolhida });
  if (r.erros.length) throw new Error(`opção ${o.id} com erro na régua: ${r.erros[0]}`);
}
const resEsc = conferirOpcao(B, esc2, S, { semMundo: false });
const resBase = conferirBase(B, S, { semMundo: true });
if (resEsc.erros.length) throw new Error('opção escolhida com erro: ' + resEsc.erros[0]);
if (resBase.erros.length) throw new Error('plano base com erro: ' + resBase.erros[0]);

const k = 14;
const pad = 26;

function plantaGrande(o) {
  const W = o.pegada.w * k + pad * 2;
  const H = o.pegada.d * k + pad * 2;
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Planta adotada do bunker, ${esc(o.nome)}">`;
  s += `<rect x="${pad}" y="${pad}" width="${o.pegada.w * k}" height="${o.pegada.d * k}" fill="url(#hatch)" class="foot"/>`;
  for (let m = 0; m <= o.pegada.w; m += 10)
    s += `<text x="${pad + m * k}" y="${pad - 9}" class="tick" text-anchor="middle">${m}</text>`;
  for (let m = 0; m <= o.pegada.d; m += 10)
    s += `<text x="${pad - 7}" y="${pad + m * k + 4}" class="tick" text-anchor="end">${m}</text>`;
  for (const r of o.salas) {
    const x = pad + r.u * k;
    const y = pad + r.v * k;
    const w = r.w * k;
    const d = r.d * k;
    const grupo = r.grupo || B.salas.find((q) => q.id === r.id).grupo;
    const cls =
      `room ${GRP[grupo]}` +
      (r.id === 'ramal' ? ' novo' : '') +
      (r.id === 'escada' ? ' escada' : '') +
      (r.id === 'montacarga' ? ' montacarga' : '');
    const rot = NOMES_CURTOS_BUNKER[r.id] || r.id;
    const dim = `${f(r.w)}×${f(r.d)}`;
    const sz =
      r.w >= 11 && r.d >= 9
        ? 'lg'
        : r.w >= 8 && r.d >= 5.5
          ? 'md'
          : r.w >= 5 && r.d >= 3.5
            ? 'sm'
            : 'xs';
    s += `<g class="${cls} sz-${sz}"><title>${num.get(r.id)}. ${esc(B.areas[r.id])} — ${dim} m (${f(r.w * r.d)} m²)</title>`;
    s += `<rect x="${x}" y="${y}" width="${w}" height="${d}"/>`;
    s += `<text x="${x + 4}" y="${y + 11}" class="r-idx">${num.get(r.id)}</text>`;
    const dy = sz === 'lg' ? 8 : sz === 'md' ? 7 : 6;
    s += `<text x="${x + w / 2}" y="${y + d / 2 - dy}" class="r-lbl" text-anchor="middle" dominant-baseline="middle">${esc(rot)}</text>`;
    s += `<text x="${x + w / 2}" y="${y + d / 2 + dy + 1}" class="r-dim" text-anchor="middle" dominant-baseline="middle">${dim}</text>`;
    s += '</g>';
  }
  return s + '</svg>';
}

const defs =
  '<svg class="defs" aria-hidden="true"><defs><pattern id="hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="8" class="hl"/></pattern></defs></svg>';

const cols1 = [esc2, base];
const mt1 = [resEsc.metricas, resBase.metricas];
const hatch = (o) => o.salas.find((r) => r.id === 'escada');

const medRows = [
  ['Pegada (m²)', (m) => f(m.pegada.area)],
  ['Útil (m²)', (m) => f(m.util)],
  ['Vazio (m²)', (m) => f(m.vazio)],
  ['Afinidades atendidas', (m) => `${m.afinidades.pontos} de ${m.afinidades.maximo} pontos`],
  ['Acesso direto à circulação', (m) => `${m.acesso.direto} de ${m.acesso.ambientes}`],
  ['Ruído: máquina–quarto mais perto', (m) => `${fmt(m.ruido.distancia)} m`],
  ['Escada–monta-carga', (m) => `${fmt(m.saidas)} m`],
  ['Ambientes que encolhem (m²)', (m) => f(m.encolhe)],
  ['Ambientes que crescem (m²)', (m) => f(m.cresce)],
  [
    'Escotilha (x; z em m)',
    (m, o) => {
      const w = paraMundo(B, o.pegada, hatch(o));
      return `${f(w.x)}; ${f(w.z)}`;
    },
  ],
  [
    'Monta-carga (x; z em m)',
    (m, o) => {
      const mc = o.salas.find((r) => r.id === 'montacarga');
      const w = paraMundo(B, o.pegada, mc);
      return `${f(w.x)}; ${f(w.z)}`;
    },
  ],
]
  .map(
    ([t, fn]) =>
      `<tr><td>${t}</td>${cols1.map((o, i) => `<td>${fn(mt1[i], o)}</td>`).join('')}</tr>`,
  )
  .join('');

const ids = [...num.keys()].sort((a, b) => num.get(a) - num.get(b));
const rows1 = ids
  .map((id) => {
    const nm = nominal(id);
    const r = esc2.salas.find((q) => q.id === id);
    const dif = r && nm && !((r.w === nm[0] && r.d === nm[1]) || (r.w === nm[1] && r.d === nm[0]));
    const celEsc = r
      ? `<td${dif ? ' class="dif"' : ''}>${f(r.w)}×${f(r.d)}</td>`
      : '<td class="nao">sem</td>';
    const areaCel = r ? f(r.w * r.d) : '0';
    const grupo = B.salas.find((q) => q.id === id).grupo;
    return `<tr><td>${num.get(id)}</td><td>${esc(B.areas[id])}</td><td><span class="chip ${GRP[grupo]}">${grupo}</span></td><td>${nm ? f(nm[0]) + '×' + f(nm[1]) : ''}</td>${celEsc}<td>${areaCel}</td></tr>`;
  })
  .join('');

const pg = esc2.pegada;
const bk = bunkerDoLote(B, pg);
const bunkerCorregoAtual = S.corrego.x1 - (bk.u + bk.w);
const [escW, escD] = nominal('escada');
const salaEsc = (id) => esc2.salas.find((r) => r.id === id);
const escM = salaEsc('escada') ? paraMundo(B, pg, salaEsc('escada')) : null;
const mcM = salaEsc('montacarga') ? paraMundo(B, pg, salaEsc('montacarga')) : null;
const batEsc = salaEsc('baterias');
const supEsc = salaEsc('suporte');
const ramalEsc = salaEsc('ramal');

const leg1 = `<ul class="leg">
<li><span class="chip g-priv">privada</span> quartos</li>
<li><span class="chip g-conv">convivência</span> estar, cinema, enfermaria</li>
<li><span class="chip g-arm">armazenagem</span> despensa, adega</li>
<li><span class="chip g-prod">produção</span> hidroponia, oficina, labs, limpa</li>
<li><span class="chip g-tec">técnica</span> suporte, baterias, datacenter, água</li>
<li><span class="chip g-circ">circulação</span> galeria, monta-carga (borda verde), escada (borda roxa), ramal (tracejado)</li>
</ul>`;

/* ---- prancha 2: lote 100×150 m (S1 + J1 adotado e referências M / S2) ---- */
const LJ = lerJson('plan/lote-opcoes.json');
const escLote = LJ.opcoes.find((o) => o.id === LJ.escolhida) ||
  LJ.opcoes[0] || { id: 'plano', nome: 'Plano adotado' };
const L = S.lote;
const k2 = 4;
const p2 = 22;
const W2 = (L.x2 - L.x1) * k2 + p2 * 2;
const H2 = (L.z2 - L.z1) * k2 + p2 * 2;
const NUM = new Map(S.itens.map((i, n) => [i.id, n + 1]));

const opAdotado = {
  id: escLote.id || 's1-jazida-j1',
  curto: 'S1 ★',
  nome: `${escLote.nome} ★ adotado`,
  estrada: S.estrada,
  bunker: { x: bk.u, z: bk.v, w: bk.w, d: bk.d },
  escotilha: escM,
  montacarga: mcM,
  itens: S.itens,
};
const candidatos = [opAdotado];
for (const [curtoId, rotulo, arq] of [
  ['M', 'M · Referência de 22/11 (córrego 4 m)', 'plan/arranjos/mestre-22-11-ajustado.json'],
  [
    'S2',
    'S2 · Solver 22/11, maior espaço livre (córrego 4 m)',
    'plan/arranjos/mestre-22-11-solver-vazio.json',
  ],
]) {
  if (!fs.existsSync(arq)) continue;
  const a = lerJson(arq);
  const compat = avaliarArranjo({
    ...a,
    corrego_dist: 4,
    bunker: { x: bk.u, z: bk.v, w: bk.w, d: bk.d },
  }).erros;
  candidatos.push({
    ...a,
    corrego_dist: 4,
    id: curtoId,
    curto: curtoId,
    nome: rotulo,
    compatibilidade: compat,
  });
}

const met2 = candidatos.map((o) => {
  const r = avaliarArranjo(o);
  if (r.erros.length) throw new Error(`lote ${o.curto} com erro na régua: ${r.erros[0]}`);
  const S2 = {
    ...S,
    ...(o.corrego_dist !== undefined ? { corrego_dist: o.corrego_dist } : {}),
    itens: o.itens,
    estrada: o.estrada,
    ...sobreMedidas(S, o),
  };
  const cl = conferirLote(S2, { u: o.bunker.x, v: o.bunker.z, w: o.bunker.w, d: o.bunker.d });
  const cam = tracarCaminhos(S, { itens: o.itens, estrada: o.estrada });
  const zmin = Math.min(...o.itens.map((i) => i.z));
  const zmax = Math.max(...o.itens.map((i) => i.z + i.d));
  const bunkerCorrego = S.corrego.x1 - (o.bunker.x + o.bunker.w);
  const minCorrego = Math.min(...o.itens.map((i) => S.corrego.x1 - (i.x + i.w)));
  return {
    o,
    r,
    cl,
    cam,
    bunkerCorrego,
    minCorrego,
    fundos: zmin - L.z1,
    frente: L.z2 - zmax,
  };
});

function lotePlanta(o, cam, vazio) {
  const X = (x) => p2 + (x - L.x1) * k2;
  const Z = (z) => p2 + (z - L.z1) * k2;
  const E = o.estrada || S.estrada;
  const C = S.corrego;
  const bkO = o.bunker;
  let t = `<svg viewBox="0 0 ${W2} ${H2}" role="img" aria-label="Implantação do lote, ${esc(o.nome)}">`;
  t += `<rect x="${X(L.x1)}" y="${Z(L.z1)}" width="${(L.x2 - L.x1) * k2}" height="${(L.z2 - L.z1) * k2}" class="lote"/>`;
  t += `<text x="${p2 / 2}" y="${H2 / 2}" class="tick" text-anchor="middle" dominant-baseline="middle">L</text>`;
  t += `<text x="${W2 - p2 / 2}" y="${H2 / 2}" class="tick" text-anchor="middle" dominant-baseline="middle">O</text>`;
  t += `<text x="${W2 / 2}" y="${p2 / 2}" class="tick" text-anchor="middle" dominant-baseline="middle">S</text>`;
  t += `<text x="${W2 / 2}" y="${H2 - p2 / 2}" class="tick" text-anchor="middle" dominant-baseline="middle">N</text>`;
  t += `<rect x="${X(E.x1)}" y="${Z(E.z1)}" width="${Math.max(1, (E.x2 - E.x1) * k2)}" height="${Math.max(1, (E.z2 - E.z1) * k2)}" class="estrada"/>`;
  t += `<rect x="${X(C.x1)}" y="${Z(L.z1)}" width="${(C.x2 - C.x1) * k2}" height="${(L.z2 - L.z1) * k2}" class="corrego"/>`;
  if (vazio && vazio.area > 0) {
    t += `<rect x="${X(vazio.x)}" y="${Z(vazio.z)}" width="${vazio.w * k2}" height="${vazio.d * k2}" class="bloco"/>`;
    t += `<text x="${X(vazio.x) + (vazio.w * k2) / 2}" y="${Z(vazio.z) + (vazio.d * k2) / 2}" class="tick" text-anchor="middle" dominant-baseline="middle">livre ${f(vazio.w)}×${f(vazio.d)}</text>`;
  }
  if (cam) {
    const rede = new Set(cam.celulas);
    const atal = new Set(cam.atalhos.flat());
    const mid = (c) => [X(cam.cx(c)), Z(cam.cz(c))];
    for (const c of cam.celulas) {
      if (cam.estradaCelulas.includes(c)) continue;
      const [x, y] = mid(c);
      const cls = atal.has(c) ? 'atalho' : 'cam';
      t += `<circle cx="${x}" cy="${y}" r="${k2}" class="${cls}"/>`;
      for (const n of [c + 1, c + cam.nx])
        if (rede.has(n) && !cam.estradaCelulas.includes(n) && (n !== c + 1 || n % cam.nx !== 0))
          t += `<line x1="${x}" y1="${y}" x2="${mid(n)[0]}" y2="${mid(n)[1]}" class="${cls}"/>`;
    }
  }
  for (const it of o.itens) {
    t += `<g class="item t-${it.tipo}"><title>${NUM.get(it.id)}. ${esc(S.nomes[it.id])} (${f(it.w)}×${f(it.d)} m)</title>`;
    t += `<rect x="${X(it.x)}" y="${Z(it.z)}" width="${it.w * k2}" height="${it.d * k2}"/>`;
    if (it.id === 'quadras' && S.quadras_internas) {
      const q = S.quadras_internas;
      const aligned = Math.abs(it.w - (2 * q.cada[0] + q.vao)) < 1e-6;
      const qw = aligned ? q.cada[0] : q.cada[1];
      const qd = aligned ? q.cada[1] : q.cada[0];
      for (const ix of [0, 1])
        for (const iz of [0, 1])
          t += `<rect x="${X(it.x + ix * (qw + q.vao))}" y="${Z(it.z + iz * (qd + q.vao))}" width="${qw * k2}" height="${qd * k2}" class="sub"/>`;
    }
    const cx = X(it.x) + (it.w * k2) / 2;
    const cy = Z(it.z) + (it.d * k2) / 2;
    const nomeC = NOMES_CURTOS_LOTE[it.id] || it.id;
    const estreito = it.w < 10;
    const big = it.w >= 15 && it.d >= 15;
    if (estreito) {
      t += `<text x="${cx}" y="${cy - 5}" class="num sm-lote" text-anchor="middle" dominant-baseline="middle">${NUM.get(it.id)}</text>`;
      t += `<text x="${cx}" y="${cy + 6}" class="dim sm-lote" text-anchor="middle" dominant-baseline="middle">${esc(nomeC)}</text>`;
    } else {
      const md = it.w <= 15 ? ' md-lote' : '';
      t += `<text x="${cx}" y="${cy - (big ? 6 : 0)}" class="num${md}" text-anchor="middle" dominant-baseline="middle">${NUM.get(it.id)} ${esc(nomeC)}</text>`;
      if (big)
        t += `<text x="${cx}" y="${cy + 10}" class="dim${md}" text-anchor="middle">${f(it.w)}×${f(it.d)}</text>`;
    }
    t += '</g>';
    if (it.id === 'engenho' && !(it.encosta || []).includes('corrego')) {
      const wx = X(it.x + it.w);
      const cx = X(C.x1);
      const cy = Z(it.z + it.d / 2);
      t += `<g class="bicame"><title>Roda d'água e bicame de adução/retorno (5 m, baixo impacto Art. 3º X "e")</title><circle cx="${wx}" cy="${cy}" r="${Math.max(4, k2)}"/><line x1="${wx}" y1="${cy - 3}" x2="${cx}" y2="${cy - 3}"/><line x1="${wx}" y1="${cy + 3}" x2="${cx}" y2="${cy + 3}"/></g>`;
    }
  }
  t += `<rect x="${X(bkO.x)}" y="${Z(bkO.z)}" width="${bkO.w * k2}" height="${bkO.d * k2}" class="bunk"/>`;
  t += `<text x="${X(bkO.x) + 4}" y="${Z(bkO.z) + 12}" class="tick bunk-lbl">bunker ${f(bkO.w)}×${f(bkO.d)}</text>`;
  if (o.montacarga) {
    const m = o.montacarga;
    t += `<rect x="${X(m.x)}" y="${Z(m.z)}" width="${m.w * k2}" height="${m.d * k2}" class="mc-lote"><title>Monta-carga (${f(m.x)}; ${f(m.z)}, ${f(m.w)}×${f(m.d)} m)</title></rect>`;
  }
  if (o.escotilha) {
    const e = o.escotilha;
    t += `<rect x="${X(e.x)}" y="${Z(e.z)}" width="${e.w * k2}" height="${e.d * k2}" class="esc-lote"><title>Escotilha (${f(e.x)}; ${f(e.z)}, ${f(e.w)}×${f(e.d)} m)</title></rect>`;
  }
  const py = (E.z1 + E.z2) / 2;
  t += `<circle cx="${X(L.x1)}" cy="${Z(py)}" r="5.5" class="gate"/><text x="${X(L.x1) + 8}" y="${Z(py) - 7}" class="tick">porteira</text>`;
  if (cam)
    for (const p of Object.values(cam.portas))
      if (p) t += `<circle cx="${X(p[0])}" cy="${Z(p[1])}" r="2.4" class="porta"/>`;
  return t + '</svg>';
}

const cards2 = met2
  .map(({ o, r, cam }) => {
    const notaCompat = Array.isArray(o.compatibilidade)
      ? o.compatibilidade.length
        ? ` · bunker hist. ${f(o.bunker.w)}×${f(o.bunker.d)} (com ${f(bk.w)}×${f(bk.d)} em ${f(bk.u)}; ${f(bk.v)}: conflito — ${esc(o.compatibilidade[0].replace(/^lote: /, ''))})`
        : ` · bunker hist. ${f(o.bunker.w)}×${f(o.bunker.d)} (compatível com ${f(bk.w)}×${f(bk.d)} em ${f(bk.u)}; ${f(bk.v)})`
      : '';
    return `<figure${o === opAdotado ? ' class="escolhida"' : ''}><figcaption>${esc(o.nome)}${notaCompat}</figcaption>${lotePlanta(o, cam, r.vazio)}</figure>`;
  })
  .join('');

const linhas2 = [
  ['Viagens diretas (menor é melhor)', (x) => f(Math.round(x.r.viagens))],
  ['Viagens pela rede de caminhos (menor é melhor)', (x) => f(Math.round(x.r.viagemRede))],
  ['Rede de caminhos fora da estrada (m)', (x) => f(x.r.caminhoM)],
  ['Atalhos', (x) => f(x.cam.atalhos.length)],
  [
    'Sombra nas quadras, inverno 9h–15h (h · meta 0 h)',
    (x) => fmt(x.r.sombraItens.quadras.horas, 1),
  ],
  ['Sombra no núcleo, inverno 9h–15h (h · meta 0 h)', (x) => fmt(x.r.sombraItens.nucleo.horas, 1)],
  [
    `Animais–casa (m · mín. ${f(S.regras.animais_longe_da_casa)} m, trava RJ/SC)`,
    (x) => fmt(x.cl.metricas.dist.animaisCasa, 1),
  ],
  ['Recuo mín. ao córrego (m · meta 5 m C2)', (x) => fmt(x.minCorrego, 1)],
  [`Bunker–córrego (m · mín. ${f(B.mundo.distancia_corrego)} m)`, (x) => fmt(x.bunkerCorrego, 1)],
  [
    'Maior bloco livre contínuo (m² · L×P)',
    (x) => `${f(x.r.vazio.area)} (${f(x.r.vazio.w)}×${f(x.r.vazio.d)})`,
  ],
  ['Área livre total no lote (m²)', (x) => f(x.r.livreTotal)],
  ['Folga em z: fundos / frente (m)', (x) => `${f(x.fundos)} / ${f(x.frente)}`],
  [
    'Passa na régua',
    (x) =>
      x.r.erros.length ? 'NÃO' : x.r.avisos.length ? 'sim (aviso: Casa fora do bunker)' : 'sim',
  ],
]
  .map(([n, g]) => `<tr><td>${n}</td>${met2.map((x) => `<td>${g(x)}</td>`).join('')}</tr>`)
  .join('');

const tabela2 = `<table><thead><tr><th scope="col">Métrica</th>${met2.map((x) => `<th scope="col">${esc(x.o.curto)}</th>`).join('')}</tr></thead><tbody>${linhas2}</tbody></table>`;

const legenda2 = S.itens
  .map((i) => `<li>${NUM.get(i.id)} ${esc(S.nomes[i.id])} ${f(i.w)}×${f(i.d)}</li>`)
  .join('');

const mRef = met2[0];
const sameDim = (a, b) =>
  (Math.abs(a.w - b.w) < 1e-6 && Math.abs(a.d - b.d) < 1e-6) ||
  (Math.abs(a.w - b.d) < 1e-6 && Math.abs(a.d - b.w) < 1e-6);

const rowsItens = S.itens
  .map((itM) => {
    const numId = NUM.get(itM.id);
    const area = S.areas_plano[itM.id];
    const env = itM.w * itM.d;
    const areaTxt = Math.abs(area - env) > 1e-6 ? `${f(area)} (env. ${f(env)})` : f(area);
    const altCols = met2
      .slice(1)
      .map((m) => {
        const it = m.o.itens.find((x) => x.id === itM.id);
        const dif = !sameDim(it, itM);
        return `<td${dif ? ' class="dif"' : ''}>${f(it.w)}×${f(it.d)}</td>`;
      })
      .join('');
    return `<tr><td>${numId}</td><td>${esc(S.nomes[itM.id])}</td><td>${f(itM.w)}×${f(itM.d)}</td><td>${areaTxt}</td><td>${f(itM.x)}; ${f(itM.z)}</td>${altCols}</tr>`;
  })
  .join('');

const altHeads = met2
  .slice(1)
  .map((m) => `<th scope="col">${esc(m.o.curto)}</th>`)
  .join('');
const envPct = Math.round((mRef.cl.metricas.env / mRef.cl.metricas.lotArea) * 100);
const tabelaItens = `<table><thead><tr><th scope="col">Nº</th><th scope="col">Item</th><th scope="col">Medida S1 (m)</th><th scope="col">Área (m²)</th><th scope="col">Posição S1 (x; z)</th>${altHeads}</tr></thead><tbody>${rowsItens}<tr><td>—</td><td><b>Total do plano (S1)</b></td><td>12 itens</td><td><b>${f(S.total_itens)}</b> (env. ${f(mRef.cl.metricas.env)} de ${f(mRef.cl.metricas.lotArea)} m² · ${envPct}%)</td><td>—</td>${met2
  .slice(1)
  .map((m) => `<td>${f(m.cl.metricas.total)} m²</td>`)
  .join('')}</tr></tbody></table>`;

const rowsSombra = S.itens
  .map((itM) => {
    const cobrada = itM.tipo === 'lavoura';
    const regTxt = cobrada ? 'Cobrada · 0 h (Embrapa)' : 'Só mede (sem limite)';
    const cels = met2
      .map((m) => {
        const s = m.r.sombraItens[itM.id];
        const quem = s.quem.length ? ` <span class="mut">(${esc(s.quem.join(', '))})</span>` : '';
        return `<td>${fmt(s.horas, 1)} h${quem}</td>`;
      })
      .join('');
    return `<tr><td>${NUM.get(itM.id)}</td><td>${esc(itM.id)}</td><td>${regTxt}</td>${cels}</tr>`;
  })
  .join('');

const tabelaSombra = `<table><thead><tr><th scope="col">Nº</th><th scope="col">Item</th><th scope="col">Regra de sol</th>${met2.map((x) => `<th scope="col">${esc(x.o.curto)}</th>`).join('')}</tr></thead><tbody>${rowsSombra}</tbody></table>`;

const regrasRows = [
  [
    'Divisas e estrada',
    `${f(S.margem)} m (todos os 12 itens recuados; engenho a ${f(S.corrego_dist)} m do córrego)`,
    'Chute / Mestre',
    'Ligada',
  ],
  [
    'Folga entre itens',
    `${f(S.folga_itens)} m (puxadinho colado na casa 0 m; reajuste até ${f(S.folga_reajuste)} m)`,
    'Mestre',
    'Ligada',
  ],
  [
    'Córrego',
    `${f(S.corrego_dist)} m para todos os 12 itens (C2 · Lei 12.651 art. 61-A § 1º ≤ 1 MF consolidado; roda d'água via bicame baixo impacto art. 3º X "e")`,
    'Mestre + Lei 12.651/2012',
    'Ligada',
  ],
  [
    'Bunker ao córrego e cobertura',
    `≥ ${f(B.mundo.distancia_corrego)} m; ${f(bk.w)}×${f(bk.d)} m sem árvores, bambu ou escavação`,
    'Mestre / Engenharia',
    'Ligada',
  ],
  [
    'Animais longe da casa (odor)',
    `≥ ${f(S.regras.animais_longe_da_casa)} m (${fmt(mRef.cl.metricas.dist.animaisCasa, 0)} m em S1)`,
    'Mestre (ref. IN 11/2025 SC; RJ NOP-INEA-46 PPIM Desprezível)',
    'Ligada',
  ],
  ['Casa Grande sobre o bunker', 'Bunker solto da casa', 'Mestre', 'Desligada (só aviso)'],
  ['Proximidade (pomar, estufa, animais ↔ núcleo)', '—', 'Chute', 'Desligadas'],
  [
    'Sombra em quadras e núcleo',
    `0 h meta, inverno 9h–15h, lat. ${f(S.orientacao.latitude)} (demais itens só medem)`,
    'Fonte (Embrapa)',
    'Ligada',
  ],
  ['Medidas e posições', 'Múltiplos de 0,5 m (terminam em 0 ou 5)', 'Mestre', 'Ligada'],
  [
    'Viagens, atalhos e alturas',
    `${S.viagens.pares.length} pares (pesos 1–3); atalho > 1,3×; alturas do plano`,
    'Chute',
    'Só mede / guia solver',
  ],
  [
    'Ruído, fumaça, aceiro e rizoma de bambu',
    'Sem número nas fontes (sugestão: barreira de rizoma no bambu)',
    'Fontes abertas',
    'Sem regra',
  ],
]
  .map(
    ([regra, val, orig, est]) =>
      `<tr><td>${esc(regra)}</td><td>${esc(val)}</td><td>${esc(orig)}</td><td>${esc(est)}</td></tr>`,
  )
  .join('');

const tabelaRegras = `<table class="regras"><thead><tr><th scope="col">Regra</th><th scope="col">Valor atual</th><th scope="col">Origem</th><th scope="col">Estado</th></tr></thead><tbody>${regrasRows}</tbody></table>`;

const escNomeCurto = esc2.nome;
const casa = S.itens.find((i) => i.id === 'casa');
const mcNaCasa =
  mcM &&
  casa &&
  mcM.x >= casa.x &&
  mcM.x + mcM.w <= casa.x + casa.w &&
  mcM.z >= casa.z &&
  mcM.z + mcM.d <= casa.z + casa.d;
const mcForaEstrada = mcM && mcM.z + mcM.d <= S.estrada.z1;
const mcStatusTxt =
  mcNaCasa && mcForaEstrada
    ? '100% sob a Casa Grande e fora da estrada'
    : mcNaCasa
      ? 'sob a Casa Grande'
      : 'ver posição no lote';
const jaz = S.itens.find((i) => i.id === 'jazida');
const balE5 = E5 && E5.balanco_salas_tecnicas;
const batE4 = E4 && E4.armazenamento_eletrico;
const tecnicasTxt =
  batEsc && supEsc && balE5 && batE4
    ? `<code>baterias</code> (nº ${num.get('baterias')}): ${f(batEsc.w)}×${f(batEsc.d)} m = ${f(batEsc.w * batEsc.d)} m² para ${f(balE5.sala_baterias.total_m2)} m² demandados (OPzS ${f(batE4.banco_B_OPzS.nominal_kWh)} kWh nominais + ventilação Ex EN IEC 62485-2 + contenção); <code>suporte</code> (nº ${num.get('suporte')}): ${f(supEsc.w)}×${f(supEsc.d)} m = ${f(supEsc.w * supEsc.d)} m² para ${f(balE5.sala_suporte.total_recomendado_m2)}–${f(balE5.sala_suporte.total_maximo_sem_eletrolise_m2)} m² demandados (zeólita 13X + cal sodada + O₂/UTA). LFP (${f(batE4.banco_A_LFP.nominal_kWh)} kWh nominais) e eletrólise H₂/O₂ ficam em abrigos externos; reabrir solver por E5: ${balE5.reabrir_solver_b0_por_e5 ? 'sim' : 'não'}.`
    : `<code>baterias</code> (nº ${num.get('baterias')}): ${batEsc ? `${f(batEsc.w)}×${f(batEsc.d)} m` : '—'}; <code>suporte</code> (nº ${num.get('suporte')}): ${supEsc ? `${f(supEsc.w)}×${f(supEsc.d)} m` : '—'}.`;
const compatRefsTxt = met2
  .slice(1)
  .map((m) =>
    m.o.compatibilidade && m.o.compatibilidade.length
      ? `${esc(m.o.curto)}: conflito (${esc(m.o.compatibilidade[0].replace(/^lote: /, ''))})`
      : `${esc(m.o.curto)}: compatível`,
  )
  .join('; ');

const html = `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light dark">
<meta name="claude:viewport-fit-sides" content="cover">
<title>Pranchas do Sítio Vale do Café</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600&family=JetBrains+Mono:wght@500&display=swap">
<style>
/* layout: duas pranchas técnicas em cartela; no celular empilha */
:root{color-scheme:light dark;--bg:#f3f4f1;--fg:#1d2420;--mut:#5b645e;--line:#c9cfc8;--card:#ffffff;--acc:#1f5f4a;
--circ:#d9dcd8;--priv:#e3d6ee;--conv:#f3e1b8;--arm:#e9d3b3;--prod:#cfe5c9;--tec:#cbdcef;--novo:#ffffff;
--predio:#e8cfae;--lavoura:#d6e8b8;--arvore:#a9d3a0;--escav:#d8b9a0;--road:#8d9490;--creek:#9cc8e8;--bunk:#6a4c93;
--font:'Inter',system-ui,sans-serif;--mono:'JetBrains Mono',ui-monospace,monospace}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){--bg:#171c19;--fg:#e6ebe7;--mut:#9aa6a0;--line:#37403a;--card:#1f2622;--acc:#6fc2a2;
--circ:#4a504c;--priv:#4d3f63;--conv:#6b5a2f;--arm:#5f4c33;--prod:#3b5a39;--tec:#34506e;--novo:#1f2622;
--predio:#6b5640;--lavoura:#4d6535;--arvore:#2f5a35;--escav:#6a4a38;--road:#6d7571;--creek:#2f5d7d;--bunk:#a98ad6}}
:root[data-theme="dark"]{color-scheme:dark;--bg:#171c19;--fg:#e6ebe7;--mut:#9aa6a0;--line:#37403a;--card:#1f2622;--acc:#6fc2a2;
--circ:#4a504c;--priv:#4d3f63;--conv:#6b5a2f;--arm:#5f4c33;--prod:#3b5a39;--tec:#34506e;--novo:#1f2622;
--predio:#6b5640;--lavoura:#4d6535;--arvore:#2f5a35;--escav:#6a4a38;--road:#6d7571;--creek:#2f5d7d;--bunk:#a98ad6}
body{background:var(--bg);color:var(--fg);font:14px/1.5 var(--font);margin:0;padding-block:20px;padding-left:max(16px,env(safe-area-inset-left,0px));padding-right:max(16px,env(safe-area-inset-right,0px))}
main{max-width:1180px;margin:0 auto;display:flex;flex-direction:column;gap:28px}
h1{font-size:22px;margin:0;text-wrap:balance}h2{font-size:16px;margin:0}h3{font-size:13.5px;margin:6px 0 0;color:var(--mut)}
.sub1{color:var(--mut);margin:4px 0 0}
section{background:var(--card);border:1px solid var(--line);border-radius:6px;padding:16px;display:flex;flex-direction:column;gap:12px}
svg{width:100%;height:auto;display:block;background:var(--bg);border:1px solid var(--line)}
figure{margin:0;display:flex;flex-direction:column;gap:6px;min-width:0}figcaption{font-size:12.5px;font-weight:600}
figure.escolhida{outline:2px solid var(--acc);outline-offset:3px;border-radius:4px;padding:4px}
.grade2{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,280px),1fr));gap:12px}
.leg{display:flex;flex-wrap:wrap;gap:4px 14px;list-style:none;padding:0;margin:0;font-size:12px}svg.defs{width:0;height:0;border:0;position:absolute}
.tbl{overflow:auto;max-inline-size:100%;max-block-size:min(620px,80vh)}.tbl:focus-visible{outline:2px solid var(--acc);outline-offset:2px}
table{border-collapse:separate;border-spacing:0;width:100%;font-size:12.5px}
th,td{text-align:left;padding:4px 8px;border-bottom:1px solid var(--line);vertical-align:top}
thead th{position:sticky;inset-block-start:0;background:var(--card);z-index:1}
td:nth-child(n+3){white-space:nowrap}table.regras td{white-space:normal}th{color:var(--mut);font-weight:600}
.chip{padding:1px 7px;border-radius:10px;font-size:11.5px;color:var(--fg)}
.room rect{stroke:var(--fg);stroke-width:1.2}.novo rect{stroke-dasharray:5 3}
.g-circ rect,.chip.g-circ{fill:var(--circ);background:var(--circ)}.g-priv rect,.chip.g-priv{fill:var(--priv);background:var(--priv)}
.g-conv rect,.chip.g-conv{fill:var(--conv);background:var(--conv)}.g-arm rect,.chip.g-arm{fill:var(--arm);background:var(--arm)}
.g-prod rect,.chip.g-prod{fill:var(--prod);background:var(--prod)}.g-tec rect,.chip.g-tec{fill:var(--tec);background:var(--tec)}
.novo rect{fill:var(--novo)}.escada rect{stroke:var(--bunk);stroke-width:2.6}.montacarga rect{stroke:var(--acc);stroke-width:2.6}
.card-unica{margin:0;display:flex;flex-direction:column;gap:8px}.card-unica figcaption{display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap}.card-unica figcaption span{font:12px var(--mono);color:var(--mut)}
.r-idx{font:600 9px var(--mono);fill:var(--mut)}.r-lbl{font:600 12px var(--font);fill:var(--fg)}.r-dim{font:500 10px var(--mono);fill:var(--fg)}
.sz-lg .r-lbl{font-size:13px}.sz-lg .r-dim{font-size:10.5px}
.sz-md .r-lbl{font-size:11.5px}.sz-md .r-dim{font-size:9.5px}
.sz-sm .r-lbl{font-size:9.5px}.sz-sm .r-dim{font-size:8.5px}
.sz-xs .r-lbl{font-size:8.5px}.sz-xs .r-dim{font-size:7.8px}
td.dif{font-weight:600;color:var(--acc)}td.nao,.mut{color:var(--mut)}
.num{font:600 11.5px var(--font);fill:var(--fg)}.dim{font:500 10px var(--mono);fill:var(--fg)}.md-lote{font-size:9px}.sm-lote{font-size:7.5px}.tick{font:11px var(--mono);fill:var(--mut)}.bunk-lbl{fill:var(--bunk)}
.hl{stroke:var(--line);stroke-width:1.5}.foot{stroke:var(--mut);stroke-dasharray:4 3;stroke-width:1}
.lote{fill:none;stroke:var(--fg);stroke-width:2}.estrada{fill:var(--road);opacity:.8}.corrego{fill:var(--creek);opacity:.85}.bicame line,.bicame circle{stroke:var(--creek);stroke-width:2;fill:none}
.bloco{fill:var(--arvore);opacity:.35;stroke:var(--fg);stroke-width:1.2;stroke-dasharray:6 4}.cam{stroke:#2f8f5b;stroke-width:8;stroke-linecap:round;fill:#2f8f5b;opacity:.75}.atalho{stroke:#d9822b;stroke-width:8;stroke-linecap:round;fill:#d9822b}.porta{fill:var(--fg)}.gate{fill:var(--fg);stroke:var(--bg);stroke-width:2}circle.cam,circle.atalho{stroke:none}
.bunk{fill:none;stroke:var(--bunk);stroke-width:2;stroke-dasharray:8 5}.esc-lote{fill:var(--bunk);stroke:var(--fg);stroke-width:1.2}.mc-lote{fill:var(--acc);stroke:var(--fg);stroke-width:1.2}
.item rect{stroke:var(--fg);stroke-width:1.2}.t-predio rect{fill:var(--predio)}.t-lavoura rect{fill:var(--lavoura)}.t-arvore rect{fill:var(--arvore)}.t-escavacao rect{fill:var(--escav)}
.item rect.sub{fill:none;stroke:var(--fg);stroke-width:.8;stroke-dasharray:3 3}
ul{margin:0;padding-left:18px;display:flex;flex-direction:column;gap:6px}.ask{border-left:3px solid var(--acc);padding-left:12px}
</style>
</head>
<body>
<main>
<header><h1>Pranchas do Sítio Vale do Café</h1><p class="sub1">Etapa B0 concluída (B0-6f, 08/12) + Bloco E fechado: bunker adotado (${esc(esc2.nome)}, ${f(pg.w)}×${f(pg.d)} m = ${f(pg.w * pg.d)} m², cota ${f(B.mundo.piso)} m, girado 90° no lote → ${f(bk.w)}×${f(bk.d)} m) e lote adotado (${esc(escLote.nome)}, área útil ${f(S.total_itens)} m² em ${f(L.x2 - L.x1)}×${f(L.z2 - L.z1)} m). Todos os números abaixo vêm dos arquivos do plano e passam nas réguas.</p></header>
<section><h2>Prancha 1 · Bunker subterrâneo adotado, cota ${f(B.mundo.piso)} m (pé-direito ${f(B.mundo.pe_direito)} m)</h2>
${defs}
<p class="sub1">Planta única adotada em 08/12 (ajuste E1 para o lote S1): pegada ${f(pg.w)}×${f(pg.d)} m = ${f(pg.w * pg.d)} m² (${f(mt1[0].vazio)} m² vazio), girada ${B.mundo.giro ? '90° no sentido horário' : '0°'} no lote (${f(bk.w)}×${f(bk.d)} m em x ${f(bk.u)}…${f(bk.u + bk.w)}, z ${f(bk.v)}…${f(bk.v + bk.d)}, a ${f(bunkerCorregoAtual)} m do córrego, mínimo ${f(B.mundo.distancia_corrego)} m). Todos os ambientes têm nome e medida (L×P em m) escritos na planta.</p>
<figure class="card-unica escolhida"><figcaption><b>${esc(esc2.nome)} ★ adotada (E1)</b><span>${f(pg.w)}×${f(pg.d)} m · ${f(pg.w * pg.d)} m² · sobra ${f(mt1[0].vazio)} m²</span></figcaption>${plantaGrande(esc2)}</figure>
${leg1}
<div class="tbl" tabindex="0" role="region" aria-label="Métricas da planta adotada do bunker"><table><thead><tr><th scope="col">Medida</th><th scope="col">Adotada 60×30</th><th scope="col">Nominal B0-1</th></tr></thead><tbody>${medRows}</tbody></table></div>
<div class="tbl" tabindex="0" role="region" aria-label="Medidas dos 23 ambientes do bunker"><table><thead><tr><th scope="col">Nº</th><th scope="col">Ambiente</th><th scope="col">Grupo</th><th scope="col">Nominal</th><th scope="col">Adotada 60×30</th><th scope="col">Área (m²)</th></tr></thead><tbody>${rows1}</tbody></table></div>
<ul><li><b>Escada de emergência (E1) e monta-carga:</b> escada de marinheiro vertical até a escotilha no gramado livre ao sul (nº ${num.get('escada')}, borda roxa${escM ? `: x ${f(escM.x)}…${f(escM.x + escM.w)}, z ${f(escM.z)}…${f(escM.z + escM.d)}, ${f(escM.w)}×${f(escM.d)} m` : ''}), fora da Casa Grande (≥ ${f(B.regras.escotilha.fora_da_casa_m)} m) e dos itens do lote (≥ ${f(B.regras.escotilha.fora_de_itens_m)} m), a ${fmt(mt1[0].saidas)} m do monta-carga (mín. ${f(B.saidas.distancia_min)} m). O acesso principal é o monta-carga (nº ${num.get('montacarga')}, borda verde${mcM ? `: x ${f(mcM.x)}…${f(mcM.x + mcM.w)}, z ${f(mcM.z)}…${f(mcM.z + mcM.d)}, ${f(mcM.w)}×${f(mcM.d)} m — ${mcStatusTxt}` : ''}).</li>
<li><b>Ramal de serviço (nº ${num.get('ramal')}, tracejado):</b> liga a galeria principal (u 5…47,5) ao poço da escada (${ramalEsc ? `${f(ramalEsc.w)}×${f(ramalEsc.d)} m` : '—'}).</li>
<li><b>Salas técnicas (Bloco E fechado, E2–E5):</b> ${tecnicasTxt}</li>
<li><b>Vazios e conforto:</b> ${f(mt1[0].vazio)} m² de sobra; ${mt1[0].acesso.direto} de ${mt1[0].acesso.ambientes} acessos diretos na circulação; ruído entre máquinas e quartos tratado com isolamento termoacústico.</li></ul></section>
<section><h2>Prancha 2 · Lote ${f(L.x2 - L.x1)}×${f(L.z2 - L.z1)} m: arranjo adotado (S1 ★ + J1 + C2) e referências (M, S2)</h2>
<div class="grade2">${cards2}</div>
<h3>Métricas comparativas</h3>
<div class="tbl" tabindex="0" role="region" aria-label="Métricas comparativas dos arranjos do lote">${tabela2}</div>
<ul class="leg">${legenda2}</ul>
<h3>Medidas atuais dos 12 itens (S1 ★ × M × S2)</h3>
<div class="tbl" tabindex="0" role="region" aria-label="Medidas e posições dos 12 itens do lote">${tabelaItens}</div>
<h3>Sombra por item no solstício de inverno (9h–15h, de 7 h, lat. ${f(S.orientacao.latitude)})</h3>
<div class="tbl" tabindex="0" role="region" aria-label="Horas de sombra por item no inverno">${tabelaSombra}</div>
<h3>Regras do Lote aplicadas nesta prancha</h3>
<div class="tbl" tabindex="0" role="region" aria-label="Regras do lote aplicadas nesta prancha">${tabelaRegras}</div>
<ul><li><b>Convenção do desenho:</b> tracejado roxo = projeção do bunker (${f(bk.w)}×${f(bk.d)} m em S1 ★, subterrâneo); quadrado roxo = escotilha de emergência no gramado sul; retângulo verde = monta-carga sob a Casa Grande; faixa escura = estrada de ${f(S.estrada.z2 - S.estrada.z1)} m saindo da porteira (leste, x ${f(L.x1)}, z ${f((S.estrada.z1 + S.estrada.z2) / 2)}); faixa azul = córrego (x ${f(S.corrego.x1)}…${f(S.corrego.x2)}, a oeste); círculo/linhas azuis no engenho = roda d'água com bicame e canal de fuga (${f(S.corrego_dist)} m). Nos desenhos, leste (L) à esquerda, oeste (O) à direita, sul (S) em cima e norte (N) embaixo (x+ = oeste, z+ = norte).</li>
<li><b>Recuo C2 (${f(S.corrego_dist)} m do córrego) e Engenho com roda d'água:</b> todos os 12 itens ficam a ≥ ${f(S.corrego_dist)} m da margem (alinhados ao bunker e à Lei 12.651/2012 art. 61-A § 1º para ≤ 1 MF consolidado); o <code>engenho</code> recua para x 18…38, z 4,5…14,5 mantendo a roda d'água na fachada oeste alimentada por bicame elevado de 5 m + canal de fuga (baixo impacto, Art. 3º X "e"). Em compra no Vale do Café, observar FMP INCRA de 2 ha e o roteiro de restauro em <code>plan/pre-obra-normas-geotecnia.md</code>.</li>
<li><b>Jazida J1 em S1 ★:</b> deslocada para x ${f(jaz.x)}…${f(jaz.x + jaz.w)}, z ${f(jaz.z)}…${f(jaz.z + jaz.d)} (a ${f(S.corrego.x1 - (jaz.x + jaz.w))} m do córrego e ${f(jaz.z - (bk.v + bk.d))} m ao norte do bunker), eliminando a sobreposição sem perder a faixa do córrego.</li>
<li><b>Caminhos e referências (M, S2):</b> linhas verdes = rede de caminhos fora da estrada até a porta de cada item (círculo preto); área tracejada verde = maior bloco livre contínuo. M e S2 exibem seus bunkers e recuos históricos de 22/11 (4 m do córrego; compatibilidade com ${f(bk.w)}×${f(bk.d)} em ${f(bk.u)}; ${f(bk.v)} — ${compatRefsTxt}).</li>
<li>Terra da escavação (~6.000 m³ no plano B0): o Mestre disse tanto faz (descartar ou morro oco com torre).</li>
</ul></section>
<section class="ask"><h2>Estado da Etapa B0 + Bloco E e próximo passo</h2><ul><li><b>Etapa B0 concluída (B0-6f, 08/12) + Bloco E fechado (E1–E5):</b> lote <b>S1 + J1 + C2</b> (${f(S.total_itens)} m², recuo ${f(S.corrego_dist)} m do córrego em todos os 12 itens, animais a ${fmt(mRef.cl.metricas.dist.animaisCasa, 0)} m da casa para mínimo de ${f(S.regras.animais_longe_da_casa)} m, jazida em x ${f(jaz.x)}…${f(jaz.x + jaz.w)}, z ${f(jaz.z)}…${f(jaz.z + jaz.d)}) e bunker ${esc(escNomeCurto)} + E1 (${f(pg.w)}×${f(pg.d)} m = ${f(pg.w * pg.d)} m², girado ${B.mundo.giro ? '90°' : '0°'} em x ${f(bk.u)}, z ${f(bk.v)} → ${f(bk.w)}×${f(bk.d)} m, <code>baterias</code>/<code>suporte</code> ${batEsc ? f(batEsc.w * batEsc.d) : '144'} m² cada) adotados em <code>plan/site.json</code>, <code>plan/lote-opcoes.json</code>, <code>plan/bunker.json</code> e <code>plan/bunker-opcoes.json</code>.</li>
<li><b>Pré-obra documentado (<code>plan/pre-obra-normas-geotecnia.md</code>):</b> fechados o enquadramento de odor RJ (<code>NOP-INEA-46 Rev. 7</code> + trava ${f(S.regras.animais_longe_da_casa)} m), o recuo C2 de ${f(S.corrego_dist)} m com roteiro documental de engenho antigo restaurado/roda d'água (INEPAC-RJ + bicame baixo impacto + <code>NOP-INEA-40</code>), o alerta de FMP INCRA (2 ha) e o TR geotécnico na cota ${f(B.mundo.piso)} m (8 furos mistos + 2 piezômetros Casagrande + premissas paramétricas <code>[E]</code>). Restam apenas diligência de matrícula/CAR na compra da área e execução das sondagens antes de obra física; <b>próximo passo no modelo 3D: Etapa B1</b> (casca, cotas e circulação do bunker ${f(pg.w)}×${f(pg.d)} m).</li></ul></section>
</main>
</body>
</html>
`;

fs.writeFileSync('plan/pranchas.html', html, 'utf8');
console.log('ok', html.length);
