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

    return { startGaleria, endGaleria, hitWall, suite };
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

  console.log(
    bad.length
      ? 'FAIL ' + bad.join('; ')
      : 'OK   primeira pessoa percorre galeria, cruza pórtico e respeita colisões no bunker 60×30',
  );
  process.exit(bad.length ? 1 : 0);
})();
