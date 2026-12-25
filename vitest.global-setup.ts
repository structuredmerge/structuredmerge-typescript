// Download every tree-sitter-language-pack grammar the packages parse with
// before any test starts. On a cold cache (every fresh CI runner) the first
// download otherwise lands inside a test and trips the 5 s test timeout.
import { createRequire } from 'node:module';

const require = createRequire(new URL('./packages/tree-haver/package.json', import.meta.url));

const languages = [
  'c',
  'cpp',
  'csharp',
  'go',
  'java',
  'javascript',
  'json',
  'markdown',
  'python',
  'ruby',
  'rust',
  'toml',
  'tsx',
  'typescript',
  'yaml'
];

export default function setup(): void {
  const pack = require('@kreuzberg/tree-sitter-language-pack') as {
    download(names: string[]): number;
  };
  pack.download(languages);
}
