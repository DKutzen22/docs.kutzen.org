#!/usr/bin/env node
import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, mkdtempSync, rmSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';

/**
 * Sparse-checkout sync from upstream project repositories into src/content/docs/<project>/.
 * Runs when SYNC_UPSTREAM_DOCS=true or when --force is passed.
 */
const UPSTREAM_REPOS = [
  {
    name: 'phantom',
    repo: process.env.PHANTOM_REPO || 'https://github.com/DKutzen22/phantom.git',
    sourceDir: 'docs',
    targetDir: 'src/content/docs/phantom',
  },
  {
    name: 'pharos',
    repo: process.env.PHAROS_REPO || 'https://github.com/DKutzen22/pharos.git',
    sourceDir: 'docs',
    targetDir: 'src/content/docs/pharos',
  },
  {
    name: 'synapse',
    repo: process.env.SYNAPSE_REPO || 'https://github.com/DKutzen22/synapse.git',
    sourceDir: 'docs',
    targetDir: 'src/content/docs/synapse',
  },
];

const shouldRun =
  process.env.SYNC_UPSTREAM_DOCS === 'true' || process.argv.includes('--force');

if (!shouldRun) {
  console.log('[sync-docs] Skipping upstream sync (set SYNC_UPSTREAM_DOCS=true or pass --force).');
  process.exit(0);
}

const tmpRoot = mkdtempSync(path.join(os.tmpdir(), 'docs-sync-'));

try {
  for (const item of UPSTREAM_REPOS) {
    const cloneDir = path.join(tmpRoot, item.name);
    console.log(`[sync-docs] Sparse-checking out ${item.repo} (${item.sourceDir}/)...`);
    try {
      execFileSync(
        'git',
        ['clone', '--depth', '1', '--filter=blob:none', '--sparse', item.repo, cloneDir],
        { stdio: 'inherit' }
      );
      execFileSync('git', ['-C', cloneDir, 'sparse-checkout', 'set', item.sourceDir], {
        stdio: 'inherit',
      });

      const upstreamDocs = path.join(cloneDir, item.sourceDir);
      if (!existsSync(upstreamDocs)) {
        console.warn(`[sync-docs] No ${item.sourceDir}/ directory found in ${item.name}; keeping existing docs.`);
        continue;
      }

      const target = path.resolve(process.cwd(), item.targetDir);
      cpSync(upstreamDocs, target, { recursive: true, force: true });
      console.log(`[sync-docs] Synced ${item.name} -> ${item.targetDir}`);
    } catch (err) {
      console.warn(`[sync-docs] Could not sync ${item.name}: ${err.message}`);
    }
  }
} finally {
  rmSync(tmpRoot, { recursive: true, force: true });
}
