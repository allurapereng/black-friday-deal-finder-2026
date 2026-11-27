// PriceProof hand-in program (Node 22, standard library only).
//
// The site is plain static files in app/ next to this file: index.html, a
// stylesheet, three small modules and the deal data. Nothing the site runs,
// styles or shows is fetched from the network; every deal links out to its
// store with a plain <a href>. This program hands the site in: it copies
// app/ and screenshots/ into the output directory and writes dossier.json
// there, using the vendored make.fun library (vendor/makefun-frontend.ts,
// shipped unchanged from the kit — the scorer rebuilds the dossier with its
// own copy and the two must match byte for byte).
//
// Run it locally with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output. The program
// is deterministic: two runs over the same files write the same bytes.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outDir, { recursive: true });
cpSync(join(repoRoot, 'app'), join(outDir, 'app'), { recursive: true });
mkdirSync(join(outDir, 'screenshots'), { recursive: true });
if (existsSync(join(repoRoot, 'screenshots'))) {
  cpSync(join(repoRoot, 'screenshots'), join(outDir, 'screenshots'), { recursive: true });
}

// Caps mirror the gate so a local run refuses what the scorer would refuse:
// at most 4 screenshots of 256 KiB each, app/ at most 993 files and
// directories and 16 MiB in all, dossier text at most 163,840 bytes.
const dossier = buildDossier(outDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(outDir, 'dossier.json'), dossier);
