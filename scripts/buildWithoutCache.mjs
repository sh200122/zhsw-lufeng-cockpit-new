import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const repoRoot = path.resolve(path.dirname(__filename), '..');
const packagesRoot = path.join(repoRoot, 'packages');
const appsRoot = path.join(repoRoot, 'apps');

async function exists(targetPath) {
  try {
    await fs.access(targetPath);
    return true;
  } catch {
    return false;
  }
}

async function removeTarget(targetPath) {
  const relativePath = path.relative(repoRoot, targetPath);

  if (!(await exists(targetPath))) {
    console.log(`[buildWithoutCache] skip ${relativePath}`);
    return;
  }

  await fs.rm(targetPath, { recursive: true, force: true });
  console.log(`[buildWithoutCache] removed ${relativePath}`);
}

async function getWorkspaceDirs(workspaceRoot) {
  if (!(await exists(workspaceRoot))) {
    return [];
  }

  const entries = await fs.readdir(workspaceRoot, { withFileTypes: true });
  return entries
    .filter((entry) => entry.isDirectory())
    .map((entry) => path.join(workspaceRoot, entry.name));
}

async function main() {
  const packageDirs = await getWorkspaceDirs(packagesRoot);
  const appDirs = await getWorkspaceDirs(appsRoot);
  const packageCacheDirs = packageDirs.map((packageDir) => (
    path.join(packageDir, 'node_modules', '.cache')
  ));
  const appCacheDirs = appDirs.map((appDir) => (
    path.join(appDir, 'node_modules', '.cache')
  ));
  const appUmiDirs = appDirs.flatMap((appDir) => [
    path.join(appDir, 'src', '.umi'),
    path.join(appDir, 'src', '.umi-pro'),
  ]);

  await Promise.all([
    ...packageCacheDirs.map(removeTarget),
    ...appCacheDirs.map(removeTarget),
    ...appUmiDirs.map(removeTarget),
  ]);
}

main().catch((error) => {
  console.error('[buildWithoutCache] failed');
  console.error(error);
  process.exit(1);
});
