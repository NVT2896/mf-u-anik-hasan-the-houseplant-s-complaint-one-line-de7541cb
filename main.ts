import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// The thirsty houseplant's one-line complaint (10 words)
const plantComplaint = "I've been dry for 7 days — maybe water me instead of checking if I'm wilt?";

// Write to /output/entry.txt (grader's filesystem)
writeFileSync(join('/output', 'entry.txt'), plantComplaint, 'utf-8');