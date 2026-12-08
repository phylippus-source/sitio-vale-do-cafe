// Mede quantos bytes cada módulo ocupa no bundle minificado (rolldown, o mesmo do Vite 8).
// Uso: node tools/medir-bundle.mjs [--top 40]. Atenção: o minificador junta módulos, então os números são aproximados.
import { rolldown } from 'rolldown';
import zlib from 'node:zlib';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const top = Number(process.argv[process.argv.indexOf('--top') + 1]) || 40;
const b = await rolldown({ input: path.join(ROOT, 'src/main.js'), cwd: ROOT, logLevel: 'silent' });
const { output } = await b.generate({ format: 'esm', minify: true });
const chunk = output.find((o) => o.type === 'chunk');
const grupos = {};
for (const [id, m] of Object.entries(chunk.modules)) {
  const rel = path.relative(ROOT, id);
  const g = rel.includes('node_modules/three/')
    ? 'three.js'
    : rel.startsWith('src/')
      ? path.dirname(rel)
      : 'outros';
  grupos[g] = grupos[g] || { bytes: 0, arquivos: [] };
  grupos[g].bytes += m.renderedLength;
  grupos[g].arquivos.push([rel, m.renderedLength]);
}
const total = chunk.code.length;
const gz = zlib.gzipSync(chunk.code, { level: 9 }).length;
const br = zlib.brotliCompressSync(chunk.code).length;
console.log(`JS minificado total: ${total} B | gzip ${gz} B | brotli ${br} B`);
console.log('\nPor pasta (bytes renderizados, antes do minificador final):');
for (const [g, v] of Object.entries(grupos).sort((a, b) => b[1].bytes - a[1].bytes))
  console.log(String(v.bytes).padStart(8), g, `(${v.arquivos.length} arquivos)`);
console.log(`\nMaiores ${top} arquivos:`);
Object.values(grupos)
  .flatMap((v) => v.arquivos)
  .sort((a, b) => b[1] - a[1])
  .slice(0, top)
  .forEach(([f, n]) => console.log(String(n).padStart(8), f.replace(/^.*node_modules\//, 'nm/')));
