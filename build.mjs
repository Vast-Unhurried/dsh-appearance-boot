/**
 * Build this bundle's client.js from the readable fragments in src/.
 *
 *   node dsh-appearance-boot/build.mjs
 */
import { readFileSync, readdirSync, renameSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { Script } from 'node:vm';

const ROOT = new URL('.', import.meta.url);
const OUTPUT = fileURLToPath(new URL('client.js', ROOT));
const read = (name) => readFileSync(new URL(name, ROOT), 'utf8').replace(/\r\n/g, '\n');
const files = ['src/style.js', 'src/jelly.js', 'src/toolbox.js', 'src/plugin.js'];

// The package's `exports["./client"]` is version-pinned so a client upgrade
// gets a fresh module URL instead of a cached one. Keep that artifact in step
// with client.js even when the version changes: a build that only updated
// client.js would leave the running app on the previous version.
const packageJson = JSON.parse(read('package.json'));
if (typeof packageJson.version !== 'string' || !/^[0-9A-Za-z][0-9A-Za-z.+-]*$/u.test(packageJson.version)) {
  throw new Error(`package.json version is not a safe semver string: ${String(packageJson.version)}`);
}
const versionedName = `client-${packageJson.version}.js`;
const declaredClient = packageJson.exports?.['./client'];
if (declaredClient !== `./${versionedName}`) {
  throw new Error(
    `package.json exports["./client"] must point at ./${versionedName} (found ${String(declaredClient)})`,
  );
}
const VERSIONED = fileURLToPath(new URL(versionedName, ROOT));

// The boot page is not part of client.js, but a broken inline script would
// otherwise only surface when the animation is opened. Check it here too.
const bootHtml = readFileSync(new URL('boot/550c.html', ROOT), 'utf8');
const bootScripts = [...bootHtml.matchAll(/<script>([\s\S]*?)<\/script>/g)];
if (bootScripts.length !== 1) throw new Error(`boot page must contain exactly one inline script, found ${bootScripts.length}`);
try {
  new Script(bootScripts[0][1]);
} catch (error) {
  throw new Error(`boot page script does not parse: ${error.message}`);
}

const header = `window.__ModuleLoader__.load({
  id: '@local/dsh-appearance-boot',
  factory(require) {
    var module = { exports: {} };
    var exports = module.exports;
    Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });

`;
const footer = `  },
});
`;

const body = files.map((file) => read(file)).join('\n');
const asset = `${header}${body}\n${footer}`;

// Validate the generated artifact before replacing client.js: a broken source
// fragment must never leave the installed bundle truncated or invalid.
const cssStart = asset.indexOf('const CSS = `');
if (cssStart < 0) throw new Error('stylesheet block not found');
const cssEnd = asset.indexOf('`;', cssStart + 11);
if (cssEnd < 0) throw new Error('stylesheet terminator not found');
const css = asset.slice(cssStart + 13, cssEnd);
// Ignore comments and quoted strings before balancing braces: a comment or a
// `content:"{"` value must not decide whether the stylesheet is well formed.
let cssCode = '';
for (let index = 0; index < css.length; index += 1) {
  const char = css[index];
  if (char === '/' && css[index + 1] === '*') {
    const end = css.indexOf('*/', index + 2);
    index = end < 0 ? css.length : end + 1;
    continue;
  }
  if (char === '"' || char === "'") {
    for (index += 1; index < css.length; index += 1) {
      if (css[index] === '\\') {
        index += 1;
        continue;
      }
      if (css[index] === char) break;
    }
    continue;
  }
  cssCode += char;
}
let depth = 0;
for (const char of cssCode) {
  if (char === '{') depth += 1;
  if (char === '}') {
    depth -= 1;
    if (depth < 0) break;
  }
}
if (depth !== 0) throw new Error(`stylesheet braces unbalanced: ${depth}`);
if (css.includes('${')) throw new Error('stylesheet contains an interpolation');
if (css.includes('`')) throw new Error('stylesheet contains a stray backtick');
try {
  new Script(asset);
} catch (error) {
  throw new Error(`client.js does not parse: ${error.message}`);
}

// Write temporary files, run Node's own syntax check on each, then replace
// both artifacts in one pass. The versioned artifact that package.json serves
// is renamed first: if a later rename were to fail, the app still loads the
// new build rather than a stale client.
const outputTemp = `${OUTPUT}.tmp-${process.pid}.js`;
const versionedTemp = `${VERSIONED}.tmp-${process.pid}.js`;
try {
  writeFileSync(outputTemp, asset, 'utf8');
  writeFileSync(versionedTemp, asset, 'utf8');
  execFileSync(process.execPath, ['--check', outputTemp], { stdio: 'pipe' });
  execFileSync(process.execPath, ['--check', versionedTemp], { stdio: 'pipe' });
  renameSync(versionedTemp, VERSIONED);
  renameSync(outputTemp, OUTPUT);
} catch (error) {
  for (const temp of [outputTemp, versionedTemp]) {
    try {
      rmSync(temp, { force: true });
    } catch {
      /* best effort */
    }
  }
  throw error;
}

// A version bump leaves the previous `client-<version>.js` behind, and the
// package `files` glob would then ship every historical artifact. Remove
// stale versioned files after both new artifacts are in place. Only an old
// temp file from a killed build is swept: a recent temp file may belong to a
// concurrent build process and must not be deleted underneath it.
const STALE_TEMP_MS = 60 * 60 * 1000;
try {
  for (const name of readdirSync(ROOT)) {
    if (name === versionedName) continue;
    const staleVersion = /^client-\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?(?:\+[0-9A-Za-z.-]+)?\.js$/u.test(name);
    let staleTemp = false;
    if (!staleVersion && /^client(?:-[0-9A-Za-z.+-]+)?\.js\.tmp-\d+\.js$/u.test(name)) {
      try {
        staleTemp = Date.now() - statSync(new URL(name, ROOT)).mtimeMs > STALE_TEMP_MS;
      } catch {
        staleTemp = false;
      }
    }
    if (!staleVersion && !staleTemp) continue;
    try {
      rmSync(new URL(name, ROOT), { force: true });
    } catch {
      /* best effort: a locked stale file must not fail an otherwise good build */
    }
  }
} catch {
  /* a directory scan is build hygiene, not a reason to fail the artifact */
}

console.log(
  `built client.js + ${versionedName} · ${Buffer.byteLength(asset)} bytes · stylesheet ${Buffer.byteLength(css)} bytes`,
);
