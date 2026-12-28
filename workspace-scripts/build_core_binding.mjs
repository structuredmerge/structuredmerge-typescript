#!/usr/bin/env node
// Builds the @structuredmerge/core napi binding that the workspace links to.
// Nothing is published to npm yet, so the binding comes from a pinned core commit
// (workspace-scripts/core-revision). Set STRUCTUREDMERGE_CORE_DEV to a local core
// checkout to build that instead. Needs cargo (Rust stable) and network on first run.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, rmSync, symlinkSync, lstatSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const revision = readFileSync(path.join(root, 'workspace-scripts', 'core-revision'), 'utf8').trim();
const remote = 'https://github.com/structuredmerge/structuredmerge.git';
const run = (command, args, cwd) => execFileSync(command, args, { cwd, stdio: 'inherit' });

let coreDir = process.env.STRUCTUREDMERGE_CORE_DEV;
if (coreDir) {
  coreDir = path.resolve(coreDir);
} else {
  coreDir = path.join(root, 'vendor', 'structuredmerge');
  if (!existsSync(path.join(coreDir, '.git'))) {
    mkdirSync(coreDir, { recursive: true });
    run('git', ['init', '-q'], coreDir);
    run('git', ['remote', 'add', 'origin', remote], coreDir);
  }
  const head = existsSync(path.join(coreDir, 'Cargo.toml'))
    ? execFileSync('git', ['rev-parse', 'HEAD'], { cwd: coreDir, encoding: 'utf8' }).trim()
    : '';
  if (head !== revision) {
    run('git', ['fetch', '-q', '--depth', '1', 'origin', revision], coreDir);
    run('git', ['checkout', '-q', '--detach', 'FETCH_HEAD'], coreDir);
  }
}

const packageDir = path.join(coreDir, 'crates', 'structuredmerge-core-node');
if (!existsSync(path.join(packageDir, 'package.json'))) {
  throw new Error(`${packageDir} has no generated Node binding`);
}

run(
  'npx',
  [
    '--yes',
    '-p',
    '@napi-rs/cli@^3.10.9',
    'napi',
    'build',
    '--platform',
    '--no-js',
    '--dts',
    'index.native.d.ts',
    '--release'
  ],
  packageDir
);

// Grammars the core-backed families parse with. Preparing them here keeps the
// first test run from paying the download inside a test timeout.
for (const language of [
  'json',
  'json5',
  'yaml',
  'rust',
  'typescript',
  'tsx',
  'ruby',
  'toml',
  'python',
  'c',
  'cpp',
  'csharp',
  'go',
  'java',
  'javascript',
  'markdown',
  'bash',
  'rbs'
]) {
  run(
    'cargo',
    [
      'run',
      '--quiet',
      '--release',
      '-p',
      'tree-haver',
      '--example',
      'prepare_grammar',
      '--',
      language
    ],
    coreDir
  );
}

// pnpm links @structuredmerge/core to this stable path (see pnpm-workspace.yaml).
const link = path.join(root, 'vendor', 'structuredmerge-core-node');
mkdirSync(path.dirname(link), { recursive: true });
try {
  lstatSync(link);
  rmSync(link);
} catch {
  // No previous link.
}
symlinkSync(packageDir, link, 'dir');
console.log(`@structuredmerge/core built from ${coreDir} -> ${link}`);
