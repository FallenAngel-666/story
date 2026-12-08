import { mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildStoryOfStuffPptx } from '../src/utils/pptxBuilder.js';

const __dirname = dirname(fileURLToPath(import.meta.url));
const outPath = resolve(__dirname, '../public/The_Story_of_Stuff_Presentation.pptx');

mkdirSync(dirname(outPath), { recursive: true });

const pptx = buildStoryOfStuffPptx();
await pptx.writeFile({ fileName: outPath });
console.log('Generated editable PowerPoint presentation at:', outPath);
