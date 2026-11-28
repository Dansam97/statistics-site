// Japan in Numbers — hand-in program for the make.fun bounty
// "Make the best national statistics site" (best-national-statistics-site-20261126-0539).
//
// The site itself is the static app/ folder beside this file: plain HTML, CSS and ES
// modules that a browser opens at app/index.html and that load nothing over the network.
// This program hands the entry in. It copies app/ and screenshots/ into the output
// directory and writes dossier.json there with buildDossier from the vendored make.fun
// library, which must stay byte for byte the kit's copy: the scorer rebuilds the dossier
// with its own copy and compares the two.
//
// Run it the way the grader does (MAKEFUN_OUTPUT_DIR stands in for /output locally):
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const repoDir = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The gate's own limits, mirrored so a hand-in that the scorer would refuse fails here
// first with a clearer message: at most 4 screenshots of 256 KiB each, at most 993 files
// and directories and 16 MiB under app/, and the dossier text capped at 160 KiB.
const DOSSIER_LIMITS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
} as const;

function copyTree(from: string, to: string): void {
  mkdirSync(to, { recursive: true });
  cpSync(from, to, { recursive: true });
}

copyTree(join(repoDir, 'app'), join(outDir, 'app'));
if (existsSync(join(repoDir, 'screenshots'))) {
  copyTree(join(repoDir, 'screenshots'), join(outDir, 'screenshots'));
}

const dossierJson = buildDossier(outDir, DOSSIER_LIMITS);
writeFileSync(join(outDir, 'dossier.json'), dossierJson);
console.log(`Japan in Numbers handed in: dossier.json is ${dossierJson.length} bytes.`);
