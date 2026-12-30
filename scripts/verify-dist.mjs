import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import vm from 'node:vm';

const rootDir = resolve(fileURLToPath(new URL('..', import.meta.url)));
const distDir = resolve(rootDir, 'dist');
const pkg = JSON.parse(readFileSync(resolve(rootDir, 'package.json'), 'utf8'));

function assertFileExists(relPath) {
  const fullPath = resolve(rootDir, relPath);
  assert.ok(existsSync(fullPath), `Expected file to exist: ${relPath}`);
  return fullPath;
}

function createCoreMock() {
  const calls = [];
  const pluginProxy = { __mockPlugin: true };

  class MockWebPlugin {}

  return {
    calls,
    pluginProxy,
    core: {
      WebPlugin: MockWebPlugin,
      registerPlugin(name, options) {
        calls.push({ name, options });
        return pluginProxy;
      },
    },
    MockWebPlugin,
  };
}

async function verifyWebImplementation(options, MockWebPlugin, label) {
  assert.ok(options && typeof options.web === 'function', `${label}: registerPlugin web loader must be a function`);
  const webInstance = await options.web();
  assert.ok(webInstance instanceof MockWebPlugin, `${label}: web loader must return a WebPlugin instance`);
  const versionResult = await webInstance.getPluginVersion();
  assert.equal(versionResult?.version, 'web', `${label}: unexpected plugin version`);
  assert.deepEqual(Object.keys(versionResult), ['version'], `${label}: unexpected keys on plugin version`);

  const expectedMethods = [
    'start',
    'stop',
    'openSettings',
    'setPlannedRoute',
    'setupGeofencing',
    'updateHeaders',
    'clearGeofenceQueue',
    'addGeofence',
    'removeGeofence',
    'removeAllGeofences',
    'getMonitoredGeofences',
    'getLocationLog',
    'clearLocationLog',
    'checkPermissions',
    'requestPermissions',
    'getPluginVersion',
  ];
  for (const method of expectedMethods) {
    assert.equal(typeof webInstance[method], 'function', `${label}: missing method ${method}`);
  }
}

function verifySourcemap(bundlePath, mapFileName) {
  const code = readFileSync(bundlePath, 'utf8');
  assert.ok(
    code.includes(`//# sourceMappingURL=${mapFileName}`),
    `Expected ${bundlePath} to reference ${mapFileName}`,
  );
  const mapPath = assertFileExists(`dist/${mapFileName}`);
  const map = JSON.parse(readFileSync(mapPath, 'utf8'));
  assert.equal(map.version, 3, `${mapFileName}: expected sourcemap version 3`);
  assert.ok(Array.isArray(map.sources) && map.sources.length > 0, `${mapFileName}: expected non-empty sources`);
  assert.ok(typeof map.mappings === 'string' && map.mappings.length > 0, `${mapFileName}: expected non-empty mappings`);
}

function verifyEntryPointsAndInventory() {
  for (const field of ['main', 'module', 'types', 'unpkg']) {
    assert.equal(typeof pkg[field], 'string', `package.json missing string field "${field}"`);
    assertFileExists(pkg[field]);
  }

  const expectedDistFiles = [
    'dist/plugin.js',
    'dist/plugin.js.map',
    'dist/plugin.cjs.js',
    'dist/plugin.cjs.js.map',
    'dist/docs.json',
    'dist/esm/index.js',
    'dist/esm/index.js.map',
    'dist/esm/index.d.ts',
    'dist/esm/web.js',
    'dist/esm/web.js.map',
    'dist/esm/web.d.ts',
    'dist/esm/definitions.js',
    'dist/esm/definitions.js.map',
    'dist/esm/definitions.d.ts',
  ];
  for (const relPath of expectedDistFiles) {
    assertFileExists(relPath);
  }

  const rootJsFiles = readdirSync(distDir)
    .filter((name) => name.endsWith('.js'))
    .sort();
  assert.deepEqual(
    rootJsFiles,
    ['plugin.cjs.js', 'plugin.js'],
    'Expected only plugin.js and plugin.cjs.js at dist root (dynamic import must be inlined)',
  );

  const docs = JSON.parse(readFileSync(resolve(distDir, 'docs.json'), 'utf8'));
  assert.ok(docs && typeof docs === 'object', 'dist/docs.json must parse to an object');

  verifySourcemap(resolve(distDir, 'plugin.js'), 'plugin.js.map');
  verifySourcemap(resolve(distDir, 'plugin.cjs.js'), 'plugin.cjs.js.map');
}

async function verifyIifeBundle() {
  const code = readFileSync(resolve(distDir, 'plugin.js'), 'utf8');
  assert.ok(!/^\s*['"]use strict['"];/.test(code), 'IIFE bundle must not emit a top-level "use strict" directive');
  assert.ok(
    /\(function\([^)]*\)\s*\{\s*['"]use strict['"];/.test(code),
    'IIFE bundle must emit "use strict" inside the wrapper function',
  );
  const { calls, pluginProxy, core, MockWebPlugin } = createCoreMock();
  const context = vm.createContext({ capacitorExports: core });
  vm.runInContext(code, context, { filename: 'dist/plugin.js' });

  const concatContext = vm.createContext({ capacitorExports: createCoreMock().core });
  vm.runInContext(`${code}\n;trailingSloppy = true;`, concatContext, { filename: 'dist/plugin.js' });
  assert.equal(concatContext.trailingSloppy, true, 'IIFE strict mode must not leak to concatenated scripts');

  const exported = context.capacitorBackgroundGeolocation;
  assert.ok(exported && typeof exported === 'object', 'IIFE global capacitorBackgroundGeolocation is missing');
  assert.deepEqual(Object.keys(exported), ['BackgroundGeolocation']);
  assert.equal(exported.BackgroundGeolocation, pluginProxy);
  assert.equal(calls.length, 1, 'IIFE bundle must call registerPlugin once');
  assert.equal(calls[0].name, 'BackgroundGeolocation');
  await verifyWebImplementation(calls[0].options, MockWebPlugin, 'IIFE');
}

async function verifyCjsBundle() {
  const code = readFileSync(resolve(distDir, 'plugin.cjs.js'), 'utf8');
  assert.ok(/^\s*['"]use strict['"];/.test(code), 'CJS bundle must emit a top-level "use strict" directive');
  const { calls, pluginProxy, core, MockWebPlugin } = createCoreMock();
  const moduleObj = { exports: {} };
  const strictRequire = (id) => {
    if (id === '@capacitor/core') {
      return core;
    }
    throw new Error(`Unexpected external require in CJS bundle: ${id}`);
  };
  const context = vm.createContext({
    exports: moduleObj.exports,
    module: moduleObj,
    require: strictRequire,
  });
  vm.runInContext(code, context, { filename: 'dist/plugin.cjs.js' });

  assert.deepEqual(Object.keys(moduleObj.exports), ['BackgroundGeolocation']);
  assert.equal(moduleObj.exports.BackgroundGeolocation, pluginProxy);
  assert.equal(calls.length, 1, 'CJS bundle must call registerPlugin once');
  assert.equal(calls[0].name, 'BackgroundGeolocation');
  await verifyWebImplementation(calls[0].options, MockWebPlugin, 'CJS');
}

async function verifyEsmOutput() {
  const esmIndex = await import(pathToFileURL(resolve(distDir, 'esm/index.js')).href);
  assert.ok(Object.keys(esmIndex).includes('BackgroundGeolocation'), 'ESM index must export BackgroundGeolocation');
  assert.ok(esmIndex.BackgroundGeolocation !== undefined, 'ESM BackgroundGeolocation export must be defined');

  const esmWeb = await import(pathToFileURL(resolve(distDir, 'esm/web.js')).href);
  assert.equal(typeof esmWeb.BackgroundGeolocationWeb, 'function', 'ESM web must export BackgroundGeolocationWeb');
  const webInstance = new esmWeb.BackgroundGeolocationWeb();
  const versionResult = await webInstance.getPluginVersion();
  assert.equal(versionResult?.version, 'web', 'ESM: unexpected plugin version');
  assert.deepEqual(Object.keys(versionResult), ['version'], 'ESM: unexpected keys on plugin version');
}

function verifyDeclarations() {
  const indexDts = readFileSync(resolve(distDir, 'esm/index.d.ts'), 'utf8');
  assert.ok(indexDts.includes("export * from './definitions';"), 'index.d.ts must re-export definitions');
  assert.ok(indexDts.includes('export { BackgroundGeolocation };'), 'index.d.ts must export BackgroundGeolocation');

  const definitionsDts = readFileSync(resolve(distDir, 'esm/definitions.d.ts'), 'utf8');
  const expectedTypes = [
    'BackgroundGeolocationPlugin',
    'StartOptions',
    'Location',
    'GeofenceSetupOptions',
    'AddGeofenceOptions',
    'BackgroundGeolocationPermissionStatus',
  ];
  for (const typeName of expectedTypes) {
    assert.ok(
      new RegExp(`export (?:interface|type) ${typeName}\\b`).test(definitionsDts),
      `definitions.d.ts missing exported type ${typeName}`,
    );
  }

  const webDts = readFileSync(resolve(distDir, 'esm/web.d.ts'), 'utf8');
  assert.ok(
    /export declare class BackgroundGeolocationWeb\b/.test(webDts),
    'web.d.ts missing exported class BackgroundGeolocationWeb',
  );
}

verifyEntryPointsAndInventory();
await verifyIifeBundle();
await verifyCjsBundle();
await verifyEsmOutput();
verifyDeclarations();

console.log('Verified dist bundles, sourcemaps, exports, externals, and TypeScript declarations.');
