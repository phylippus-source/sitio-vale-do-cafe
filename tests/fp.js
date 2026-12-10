// Primeira pessoa (B1e): percorre a galeria inteira com colisão real, cruza o pórtico para o estar,
// valida bloqueio por divisória sólida e confirma a suíte cyberpunk sem erros.
const { open, freeze } = require('./harness');

(async () => {
  const { browser, page, errors } = await open();
  await freeze(page);

  const report = await page.evaluate(() => {
    const walkSteps = (yaw, n, dt = 0.08) => {
      __sitio.walker.yaw = yaw;
      __sitio.walker.keys = { w: true };
      for (let i = 0; i < n; i++) __sitio.fpStep(dt);
      __sitio.walker.keys = {};
      return {
        x: +__sitio.walker.x.toFixed(2),
        z: +__sitio.walker.z.toFixed(2),
        lvl: __sitio.walker.lvl,
        room: document.getElementById('fp-hud')?.textContent || '',
      };
    };

    __sitio.enterFP();
    __sitio.fpGo('under');
    __sitio.fpStep(0);
    const startGaleria = {
      x: +__sitio.walker.x.toFixed(2),
      z: +__sitio.walker.z.toFixed(2),
      lvl: __sitio.walker.lvl,
      room: document.getElementById('fp-hud')?.textContent || '',
    };
    /* anda ~45 m ao longo da galeria (+z, yaw = Math.PI) até cruzar o pórtico em z = 3,5 para o Estar */
    const endGaleria = walkSteps(Math.PI, 120);

    /* volta para a galeria em z = -31 e tenta atravessar parede sólida em x = 11,5 (sem porta nesse trecho) */
    __sitio.fpGo('under');
    __sitio.walker.z = -31;
    const hitWall = walkSteps(-Math.PI / 2, 30);

    /* entra na suíte cyberpunk (under2) e confirma nível, limites e HUD */
    __sitio.fpGo('under2');
    __sitio.fpStep(0.05);
    const suite = {
      x: +__sitio.walker.x.toFixed(2),
      z: +__sitio.walker.z.toFixed(2),
      lvl: __sitio.walker.lvl,
      room: document.getElementById('fp-hud')?.textContent || '',
    };

    /* testa entrada pelas portas reais nos 5 quartos privados (Etapa B2) */
    const enterDoor = (sx, sz, yaw, steps = 20) => {
      __sitio.fpGo('under');
      __sitio.walker.x = sx;
      __sitio.walker.z = sz;
      return walkSteps(yaw, steps);
    };
    const doors = {
      mestre: enterDoor(9.5, -29.0, -Math.PI / 2, 18),
      pais: enterDoor(9.5, -1.5, -Math.PI / 2, 18),
      sobrinha: enterDoor(9.0, -13.75, Math.PI / 2, 18),
      convidado: enterDoor(9.0, -8.25, Math.PI / 2, 18),
      irma: enterDoor(23.25, -6.5, 0, 18),
      cinema: enterDoor(9.5, -36.5, -Math.PI / 2, 18),
      despensa: enterDoor(19.5, 9.75, -Math.PI / 2, 18),
      adega: enterDoor(19.25, 5.0, 0, 18),
      enfermaria: enterDoor(4.2, -42.25, Math.PI / 2, 18),
      baterias: enterDoor(9.0, -33.75, Math.PI / 2, 18),
      suporte: enterDoor(9.0, -22.5, Math.PI / 2, 18),
      hidroponia: enterDoor(9.0, -1.0, Math.PI / 2, 18),
      oficina: enterDoor(9.5, -19.0, -Math.PI / 2, 18),
      datacenter: enterDoor(-0.75, -18.2, Math.PI, 18),
      agua: enterDoor(-0.25, 2.0, Math.PI, 18),
      limpa: enterDoor(18.8, -19.0, -Math.PI / 2, 18),
      labs: enterDoor(22.75, -24.8, 0, 18),
    };

    /* Casa Grande (Etapa B5): térreo, subida ao sobrado e entrada na piscina coberta */
    __sitio.fpGo('ground');
    __sitio.fpStep(0);
    const casaStart = {
      x: +__sitio.walker.x.toFixed(2),
      z: +__sitio.walker.z.toFixed(2),
      lvl: __sitio.walker.lvl,
      room: document.getElementById('fp-hud')?.textContent || '',
    };
    const casaUp = walkSteps(0, 18);
    const casaIntima = walkSteps(0, 14);

    __sitio.fpGo('ground');
    __sitio.walker.x = 28.5;
    __sitio.walker.z = -13.5;
    __sitio.fpStep(0);
    const casaPool = walkSteps(-Math.PI / 2, 24);

    return {
      startGaleria,
      endGaleria,
      hitWall,
      suite,
      doors,
      casaStart,
      casaUp,
      casaIntima,
      casaPool,
    };
  });

  await browser.close();
  console.log('FP', JSON.stringify(report));

  const bad = [];
  if (errors.length) bad.push('erros de pagina: ' + errors[0]);
  if (report.startGaleria.lvl !== 'u') bad.push('under nivel ' + report.startGaleria.lvl);
  if (!report.startGaleria.room.includes('Galeria'))
    bad.push('under sala incorreta: ' + report.startGaleria.room);
  if (report.endGaleria.z <= 4.0)
    bad.push('galeria bloqueada antes do estar: z=' + report.endGaleria.z);
  if (!report.endGaleria.room.includes('Estar'))
    bad.push('nao entrou no Estar: ' + report.endGaleria.room);
  if (report.hitWall.x >= 11.3) bad.push('atravessou parede solida: x=' + report.hitWall.x);
  if (report.suite.lvl !== 'u') bad.push('under2 nivel ' + report.suite.lvl);
  if (!report.suite.room.includes('Suíte cyberpunk'))
    bad.push('under2 sala incorreta: ' + report.suite.room);

  if (report.casaStart.lvl !== 's' || !report.casaStart.room.includes('Hall'))
    bad.push('casa ground incorreto: ' + JSON.stringify(report.casaStart));
  if (report.casaUp.lvl !== 'a' || !report.casaUp.room.includes('Corredor do sobrado'))
    bad.push('escada sobrado falhou: ' + JSON.stringify(report.casaUp));
  if (report.casaIntima.lvl !== 'a' || !report.casaIntima.room.includes('Sala íntima'))
    bad.push('sala intima falhou: ' + JSON.stringify(report.casaIntima));
  if (
    report.casaPool.lvl !== 's' ||
    report.casaPool.x <= 31.2 ||
    report.casaPool.x >= 33.1 ||
    !report.casaPool.room.includes('Piscina coberta')
  )
    bad.push('porta piscina falhou: ' + JSON.stringify(report.casaPool));

  const doorChecks = [
    ['mestre', 'Suíte cyberpunk', (p) => p.x > 12.2],
    ['pais', 'Suíte dos pais', (p) => p.x > 12.2],
    ['sobrinha', 'Quarto da sobrinha', (p) => p.x < 6.4],
    ['convidado', 'Quarto do convidado', (p) => p.x < 6.4],
    ['irma', 'Quarto da irmã', (p) => p.z < -8.6],
    ['cinema', 'Cinema', (p) => p.x > 12.2],
    ['despensa', 'Despensa', (p) => p.x > 21.6],
    ['adega', 'Adega', (p) => p.z < 2.8],
    ['enfermaria', 'Enfermaria', (p) => p.x < 1.9],
    ['baterias', 'Baterias', (p) => p.x < 6.4],
    ['suporte', 'Suporte', (p) => p.x < 6.4],
    ['hidroponia', 'Hidroponia', (p) => p.x < 6.4],
    ['oficina', 'Oficina', (p) => p.x > 12.2],
    ['datacenter', 'Datacenter', (p) => p.z > -15.9],
    ['agua', 'Água', (p) => p.z > 4.2],
    ['limpa', 'Sala limpa', (p) => p.x > 21.1],
    ['labs', 'Laboratórios', (p) => p.z < -27.2],
  ];
  for (const [id, label, okPos] of doorChecks) {
    const p = report.doors[id];
    if (!okPos(p) || !p.room.includes(label)) {
      bad.push(`porta ${id} bloqueada/incorreta: (${p.x},${p.z}) "${p.room}"`);
    }
  }

  console.log(
    bad.length
      ? 'FAIL ' + bad.join('; ')
      : 'OK   primeira pessoa percorre galeria, B2/B3/B4 e Casa Grande B5 (sobrado e piscina)',
  );
  process.exit(bad.length ? 1 : 0);
})();
