import { join, dirname, basename, resolve } from 'node:path'; import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
const INPUT = process.env.MAKEFUN_INPUT_DIR ?? '/input'; for (const name of existsSync(INPUT) ? readdirSync(INPUT).sort() : []) {
  const path = resolve(join(INPUT, name)); writeFileSync(resolve(process.env.MAKEFUN_OUTPUT_DIR ?? '/output', basename(path, 'in') + 'out'), readFileSync(path, 'utf8').split('\n').slice(1).join('\n').replace(/(.)\1*/g, (a, b) => a.length + b));
}