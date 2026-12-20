import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';

async function validateDirectory(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    if (entry.name === '.git' || entry.name === 'node_modules') continue;
    const path = join(directory, entry.name);
    if (entry.isDirectory()) {
      await validateDirectory(path);
    } else if (entry.isFile() && entry.name.endsWith('.json')) {
      try {
        JSON.parse(await readFile(path, 'utf8'));
        console.log(`Valid JSON: ${path}`);
      } catch (error) {
        throw new Error(`Invalid JSON: ${path}`, { cause: error });
      }
    }
  }
}

await validateDirectory('.');
