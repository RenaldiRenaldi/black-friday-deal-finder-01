import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { resolve, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const entryDirectory = fileURLToPath(new URL('.', import.meta.url));
const outputDirectory = resolve(process.env.MAKEFUN_OUTPUT_DIR || '/output');

function exportSite() {
  for (const required of ['app/index.html', 'screenshots/1-cover.jpg', 'screenshots/2-detail.jpg', 'screenshots/3-filtered.jpg', 'screenshots/4-phone.jpg']) {
    if (!existsSync(join(entryDirectory, required))) throw new Error('Missing export input: ' + required);
  }
  if (outputDirectory === resolve(entryDirectory)) throw new Error('Export directory must differ from the source directory.');
  mkdirSync(outputDirectory, { recursive: true });
  for (const directory of ['app', 'screenshots']) {
    cpSync(join(entryDirectory, directory), join(outputDirectory, directory), { recursive: true });
  }
  const dossier = buildDossier(outputDirectory, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  });
  writeFileSync(join(outputDirectory, 'dossier.json'), dossier);
}

exportSite();
