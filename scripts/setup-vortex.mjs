import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';

const root = process.cwd();
const checkout = resolve(root, '.cache/vortex');
const origin = 'https://github.com/panigrahi-shubham/vortex-automation-playground.git';
const revision = '818cabe3d4e65261922a94c6ae0de0fd99c02fe3';

function run(command, args, options = {}) {
  execFileSync(command, args, {
    cwd: root,
    stdio: 'inherit',
    ...options
  });
}

if (existsSync(checkout)) {
  let current;
  try {
    current = execFileSync('git', ['-C', checkout, 'rev-parse', 'HEAD'], {
      cwd: root,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore']
    }).trim();
  } catch {
    throw new Error(`${checkout} exists but is not the expected VORTEX checkout. Move it aside before setup.`);
  }

  if (current !== revision) {
    throw new Error(`${checkout} is at ${current}; Counterflow expects ${revision}. Move it aside before setup.`);
  }
} else {
  mkdirSync(resolve(root, '.cache'), { recursive: true });
  run('git', ['init', checkout]);
  run('git', ['-C', checkout, 'remote', 'add', 'origin', origin]);
  run('git', ['-C', checkout, 'fetch', '--depth', '1', 'origin', revision]);
  run('git', ['-C', checkout, 'checkout', '--detach', 'FETCH_HEAD']);
}

if (process.platform === 'win32') {
  const npmCommand = execFileSync('where.exe', ['npm.cmd'], { encoding: 'utf8' }).split(/\r?\n/)[0];
  const npmCli = resolve(dirname(npmCommand), 'node_modules/npm/bin/npm-cli.js');
  if (!existsSync(npmCli)) throw new Error(`Could not locate npm's CLI at ${npmCli}.`);
  run(process.execPath, [npmCli, 'ci', '--prefix', checkout]);
} else {
  run('npm', ['ci', '--prefix', checkout]);
}
