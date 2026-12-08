import { GenerateArtifacts } from '../GenerateArtifacts.js';
import { HardDiskFileSystem } from '../common/infrastructure/file-system/HardDiskFileSystem.js';
import { Dictionary } from '../dictionary/domain/Dictionary.js';
import { readFileSync } from 'node:fs';

function loadDictionary(path: string): Dictionary {
  return new Dictionary(JSON.parse(readFileSync(path, 'utf8')));
}

new GenerateArtifacts(
  new HardDiskFileSystem(),
  loadDictionary('./dictionaries/foundation/primitives.tokens.json'),
  loadDictionary('./dictionaries/administration/light.tokens.json'),
  loadDictionary('./dictionaries/administration/dark.tokens.json'),
).execute();
