import { writeFileSync, mkdirSync } from 'node:fs';

const LINE =
  "Annual review: your watering schedule is 'whenever I remember,' which is to say never, and my yellowing leaves are now a performance metric.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + '/entry.txt', LINE + '\n');
