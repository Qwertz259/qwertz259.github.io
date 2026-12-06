// modules are defined as an array
// [ module function, map of requires ]
//
// map of requires is short require name -> numeric require
//
// anything defined in a previous bundle is accessed via the
// orig method which is the require for previous bundles

(function (
  modules,
  entry,
  mainEntry,
  parcelRequireName,
  externals,
  distDir,
  publicUrl,
  devServer
) {
  /* eslint-disable no-undef */
  var globalObject =
    typeof globalThis !== 'undefined'
      ? globalThis
      : typeof self !== 'undefined'
      ? self
      : typeof window !== 'undefined'
      ? window
      : typeof global !== 'undefined'
      ? global
      : {};
  /* eslint-enable no-undef */

  // Save the require from previous bundle to this closure if any
  var previousRequire =
    typeof globalObject[parcelRequireName] === 'function' &&
    globalObject[parcelRequireName];

  var importMap = previousRequire.i || {};
  var cache = previousRequire.cache || {};
  // Do not use `require` to prevent Webpack from trying to bundle this call
  var nodeRequire =
    typeof module !== 'undefined' &&
    typeof module.require === 'function' &&
    module.require.bind(module);

  function newRequire(name, jumped) {
    if (!cache[name]) {
      if (!modules[name]) {
        if (externals[name]) {
          return externals[name];
        }
        // if we cannot find the module within our internal map or
        // cache jump to the current global require ie. the last bundle
        // that was added to the page.
        var currentRequire =
          typeof globalObject[parcelRequireName] === 'function' &&
          globalObject[parcelRequireName];
        if (!jumped && currentRequire) {
          return currentRequire(name, true);
        }

        // If there are other bundles on this page the require from the
        // previous one is saved to 'previousRequire'. Repeat this as
        // many times as there are bundles until the module is found or
        // we exhaust the require chain.
        if (previousRequire) {
          return previousRequire(name, true);
        }

        // Try the node require function if it exists.
        if (nodeRequire && typeof name === 'string') {
          return nodeRequire(name);
        }

        var err = new Error("Cannot find module '" + name + "'");
        err.code = 'MODULE_NOT_FOUND';
        throw err;
      }

      localRequire.resolve = resolve;
      localRequire.cache = {};

      var module = (cache[name] = new newRequire.Module(name));

      modules[name][0].call(
        module.exports,
        localRequire,
        module,
        module.exports,
        globalObject
      );
    }

    return cache[name].exports;

    function localRequire(x) {
      var res = localRequire.resolve(x);
      if (res === false) {
        return {};
      }
      // Synthesize a module to follow re-exports.
      if (Array.isArray(res)) {
        var m = {__esModule: true};
        res.forEach(function (v) {
          var key = v[0];
          var id = v[1];
          var exp = v[2] || v[0];
          var x = newRequire(id);
          if (key === '*') {
            Object.keys(x).forEach(function (key) {
              if (
                key === 'default' ||
                key === '__esModule' ||
                Object.prototype.hasOwnProperty.call(m, key)
              ) {
                return;
              }

              Object.defineProperty(m, key, {
                enumerable: true,
                get: function () {
                  return x[key];
                },
              });
            });
          } else if (exp === '*') {
            Object.defineProperty(m, key, {
              enumerable: true,
              value: x,
            });
          } else {
            Object.defineProperty(m, key, {
              enumerable: true,
              get: function () {
                if (exp === 'default') {
                  return x.__esModule ? x.default : x;
                }
                return x[exp];
              },
            });
          }
        });
        return m;
      }
      return newRequire(res);
    }

    function resolve(x) {
      var id = modules[name][1][x];
      return id != null ? id : x;
    }
  }

  function Module(moduleName) {
    this.id = moduleName;
    this.bundle = newRequire;
    this.require = nodeRequire;
    this.exports = {};
  }

  newRequire.isParcelRequire = true;
  newRequire.Module = Module;
  newRequire.modules = modules;
  newRequire.cache = cache;
  newRequire.parent = previousRequire;
  newRequire.distDir = distDir;
  newRequire.publicUrl = publicUrl;
  newRequire.devServer = devServer;
  newRequire.i = importMap;
  newRequire.register = function (id, exports) {
    modules[id] = [
      function (require, module) {
        module.exports = exports;
      },
      {},
    ];
  };

  // Only insert newRequire.load when it is actually used.
  // The code in this file is linted against ES5, so dynamic import is not allowed.
  // INSERT_LOAD_HERE

  Object.defineProperty(newRequire, 'root', {
    get: function () {
      return globalObject[parcelRequireName];
    },
  });

  globalObject[parcelRequireName] = newRequire;

  for (var i = 0; i < entry.length; i++) {
    newRequire(entry[i]);
  }

  if (mainEntry) {
    // Expose entry point to Node, AMD or browser globals
    // Based on https://github.com/ForbesLindesay/umd/blob/master/template.js
    var mainExports = newRequire(mainEntry);

    // CommonJS
    if (typeof exports === 'object' && typeof module !== 'undefined') {
      module.exports = mainExports;

      // RequireJS
    } else if (typeof define === 'function' && define.amd) {
      define(function () {
        return mainExports;
      });
    }
  }
})({"184lH":[function(require,module,exports,__globalThis) {
var global = arguments[3];
var HMR_HOST = null;
var HMR_PORT = null;
var HMR_SERVER_PORT = 1234;
var HMR_SECURE = false;
var HMR_ENV_HASH = "439701173a9199ea";
var HMR_USE_SSE = false;
module.bundle.HMR_BUNDLE_ID = "db429de3cad412a0";
"use strict";
/* global HMR_HOST, HMR_PORT, HMR_SERVER_PORT, HMR_ENV_HASH, HMR_SECURE, HMR_USE_SSE, chrome, browser, __parcel__import__, __parcel__importScripts__, ServiceWorkerGlobalScope */ /*::
import type {
  HMRAsset,
  HMRMessage,
} from '@parcel/reporter-dev-server/src/HMRServer.js';
interface ParcelRequire {
  (string): mixed;
  cache: {|[string]: ParcelModule|};
  hotData: {|[string]: mixed|};
  Module: any;
  parent: ?ParcelRequire;
  isParcelRequire: true;
  modules: {|[string]: [Function, {|[string]: string|}]|};
  HMR_BUNDLE_ID: string;
  root: ParcelRequire;
}
interface ParcelModule {
  hot: {|
    data: mixed,
    accept(cb: (Function) => void): void,
    dispose(cb: (mixed) => void): void,
    // accept(deps: Array<string> | string, cb: (Function) => void): void,
    // decline(): void,
    _acceptCallbacks: Array<(Function) => void>,
    _disposeCallbacks: Array<(mixed) => void>,
  |};
}
interface ExtensionContext {
  runtime: {|
    reload(): void,
    getURL(url: string): string;
    getManifest(): {manifest_version: number, ...};
  |};
}
declare var module: {bundle: ParcelRequire, ...};
declare var HMR_HOST: string;
declare var HMR_PORT: string;
declare var HMR_SERVER_PORT: string;
declare var HMR_ENV_HASH: string;
declare var HMR_SECURE: boolean;
declare var HMR_USE_SSE: boolean;
declare var chrome: ExtensionContext;
declare var browser: ExtensionContext;
declare var __parcel__import__: (string) => Promise<void>;
declare var __parcel__importScripts__: (string) => Promise<void>;
declare var globalThis: typeof self;
declare var ServiceWorkerGlobalScope: Object;
*/ var OVERLAY_ID = '__parcel__error__overlay__';
var OldModule = module.bundle.Module;
function Module(moduleName) {
    OldModule.call(this, moduleName);
    this.hot = {
        data: module.bundle.hotData[moduleName],
        _acceptCallbacks: [],
        _disposeCallbacks: [],
        accept: function(fn) {
            this._acceptCallbacks.push(fn || function() {});
        },
        dispose: function(fn) {
            this._disposeCallbacks.push(fn);
        }
    };
    module.bundle.hotData[moduleName] = undefined;
}
module.bundle.Module = Module;
module.bundle.hotData = {};
var checkedAssets /*: {|[string]: boolean|} */ , disposedAssets /*: {|[string]: boolean|} */ , assetsToDispose /*: Array<[ParcelRequire, string]> */ , assetsToAccept /*: Array<[ParcelRequire, string]> */ , bundleNotFound = false;
function getHostname() {
    return HMR_HOST || (typeof location !== 'undefined' && location.protocol.indexOf('http') === 0 ? location.hostname : 'localhost');
}
function getPort() {
    return HMR_PORT || (typeof location !== 'undefined' ? location.port : HMR_SERVER_PORT);
}
// eslint-disable-next-line no-redeclare
let WebSocket = globalThis.WebSocket;
if (!WebSocket && typeof module.bundle.root === 'function') try {
    // eslint-disable-next-line no-global-assign
    WebSocket = module.bundle.root('ws');
} catch  {
// ignore.
}
var hostname = getHostname();
var port = getPort();
var protocol = HMR_SECURE || typeof location !== 'undefined' && location.protocol === 'https:' && ![
    'localhost',
    '127.0.0.1',
    '0.0.0.0'
].includes(hostname) ? 'wss' : 'ws';
// eslint-disable-next-line no-redeclare
var parent = module.bundle.parent;
if (!parent || !parent.isParcelRequire) {
    // Web extension context
    var extCtx = typeof browser === 'undefined' ? typeof chrome === 'undefined' ? null : chrome : browser;
    // Safari doesn't support sourceURL in error stacks.
    // eval may also be disabled via CSP, so do a quick check.
    var supportsSourceURL = false;
    try {
        (0, eval)('throw new Error("test"); //# sourceURL=test.js');
    } catch (err) {
        supportsSourceURL = err.stack.includes('test.js');
    }
    var ws;
    if (HMR_USE_SSE) ws = new EventSource('/__parcel_hmr');
    else try {
        // If we're running in the dev server's node runner, listen for messages on the parent port.
        let { workerData, parentPort } = module.bundle.root('node:worker_threads') /*: any*/ ;
        if (workerData !== null && workerData !== void 0 && workerData.__parcel) {
            parentPort.on('message', async (message)=>{
                try {
                    await handleMessage(message);
                    parentPort.postMessage('updated');
                } catch  {
                    parentPort.postMessage('restart');
                }
            });
            // After the bundle has finished running, notify the dev server that the HMR update is complete.
            queueMicrotask(()=>parentPort.postMessage('ready'));
        }
    } catch  {
        if (typeof WebSocket !== 'undefined') try {
            ws = new WebSocket(protocol + '://' + hostname + (port ? ':' + port : '') + '/');
        } catch (err) {
            // Ignore cloudflare workers error.
            if (err.message && !err.message.includes('Disallowed operation called within global scope')) console.error(err.message);
        }
    }
    if (ws) {
        // $FlowFixMe
        ws.onmessage = async function(event /*: {data: string, ...} */ ) {
            var data /*: HMRMessage */  = JSON.parse(event.data);
            await handleMessage(data);
        };
        if (ws instanceof WebSocket) {
            ws.onerror = function(e) {
                if (e.message) console.error(e.message);
            };
            ws.onclose = function() {
                console.warn("[parcel] \uD83D\uDEA8 Connection to the HMR server was lost");
            };
        }
    }
}
async function handleMessage(data /*: HMRMessage */ ) {
    checkedAssets = {} /*: {|[string]: boolean|} */ ;
    disposedAssets = {} /*: {|[string]: boolean|} */ ;
    assetsToAccept = [];
    assetsToDispose = [];
    bundleNotFound = false;
    if (data.type === 'reload') fullReload();
    else if (data.type === 'update') {
        // Remove error overlay if there is one
        if (typeof document !== 'undefined') removeErrorOverlay();
        let assets = data.assets;
        // Handle HMR Update
        let handled = assets.every((asset)=>{
            return asset.type === 'css' || asset.type === 'js' && hmrAcceptCheck(module.bundle.root, asset.id, asset.depsByBundle);
        });
        // Dispatch a custom event in case a bundle was not found. This might mean
        // an asset on the server changed and we should reload the page. This event
        // gives the client an opportunity to refresh without losing state
        // (e.g. via React Server Components). If e.preventDefault() is not called,
        // we will trigger a full page reload.
        if (handled && bundleNotFound && assets.some((a)=>a.envHash !== HMR_ENV_HASH) && typeof window !== 'undefined' && typeof CustomEvent !== 'undefined') handled = !window.dispatchEvent(new CustomEvent('parcelhmrreload', {
            cancelable: true
        }));
        if (handled) {
            console.clear();
            // Dispatch custom event so other runtimes (e.g React Refresh) are aware.
            if (typeof window !== 'undefined' && typeof CustomEvent !== 'undefined') window.dispatchEvent(new CustomEvent('parcelhmraccept'));
            await hmrApplyUpdates(assets);
            hmrDisposeQueue();
            // Run accept callbacks. This will also re-execute other disposed assets in topological order.
            let processedAssets = {};
            for(let i = 0; i < assetsToAccept.length; i++){
                let id = assetsToAccept[i][1];
                if (!processedAssets[id]) {
                    hmrAccept(assetsToAccept[i][0], id);
                    processedAssets[id] = true;
                }
            }
        } else fullReload();
    }
    if (data.type === 'error') {
        // Log parcel errors to console
        for (let ansiDiagnostic of data.diagnostics.ansi){
            let stack = ansiDiagnostic.codeframe ? ansiDiagnostic.codeframe : ansiDiagnostic.stack;
            console.error("\uD83D\uDEA8 [parcel]: " + ansiDiagnostic.message + '\n' + stack + '\n\n' + ansiDiagnostic.hints.join('\n'));
        }
        if (typeof document !== 'undefined') {
            // Render the fancy html overlay
            removeErrorOverlay();
            var overlay = createErrorOverlay(data.diagnostics.html);
            // $FlowFixMe
            document.body.appendChild(overlay);
        }
    }
}
function removeErrorOverlay() {
    var overlay = document.getElementById(OVERLAY_ID);
    if (overlay) {
        overlay.remove();
        console.log("[parcel] \u2728 Error resolved");
    }
}
function createErrorOverlay(diagnostics) {
    var overlay = document.createElement('div');
    overlay.id = OVERLAY_ID;
    let errorHTML = '<div style="background: black; opacity: 0.85; font-size: 16px; color: white; position: fixed; height: 100%; width: 100%; top: 0px; left: 0px; padding: 30px; font-family: Menlo, Consolas, monospace; z-index: 9999;">';
    for (let diagnostic of diagnostics){
        let stack = diagnostic.frames.length ? diagnostic.frames.reduce((p, frame)=>{
            return `${p}
<a href="${protocol === 'wss' ? 'https' : 'http'}://${hostname}:${port}/__parcel_launch_editor?file=${encodeURIComponent(frame.location)}" style="text-decoration: underline; color: #888" onclick="fetch(this.href); return false">${frame.location}</a>
${frame.code}`;
        }, '') : diagnostic.stack;
        errorHTML += `
      <div>
        <div style="font-size: 18px; font-weight: bold; margin-top: 20px;">
          \u{1F6A8} ${diagnostic.message}
        </div>
        <pre>${stack}</pre>
        <div>
          ${diagnostic.hints.map((hint)=>"<div>\uD83D\uDCA1 " + hint + '</div>').join('')}
        </div>
        ${diagnostic.documentation ? `<div>\u{1F4DD} <a style="color: violet" href="${diagnostic.documentation}" target="_blank">Learn more</a></div>` : ''}
      </div>
    `;
    }
    errorHTML += '</div>';
    overlay.innerHTML = errorHTML;
    return overlay;
}
function fullReload() {
    if (typeof location !== 'undefined' && 'reload' in location) location.reload();
    else if (typeof extCtx !== 'undefined' && extCtx && extCtx.runtime && extCtx.runtime.reload) extCtx.runtime.reload();
    else try {
        let { workerData, parentPort } = module.bundle.root('node:worker_threads') /*: any*/ ;
        if (workerData !== null && workerData !== void 0 && workerData.__parcel) parentPort.postMessage('restart');
    } catch (err) {
        console.error("[parcel] \u26A0\uFE0F An HMR update was not accepted. Please restart the process.");
    }
}
function getParents(bundle, id) /*: Array<[ParcelRequire, string]> */ {
    var modules = bundle.modules;
    if (!modules) return [];
    var parents = [];
    var k, d, dep;
    for(k in modules)for(d in modules[k][1]){
        dep = modules[k][1][d];
        if (dep === id || Array.isArray(dep) && dep[dep.length - 1] === id) parents.push([
            bundle,
            k
        ]);
    }
    if (bundle.parent) parents = parents.concat(getParents(bundle.parent, id));
    return parents;
}
function updateLink(link) {
    var href = link.getAttribute('href');
    if (!href) return;
    var newLink = link.cloneNode();
    newLink.onload = function() {
        if (link.parentNode !== null) // $FlowFixMe
        link.parentNode.removeChild(link);
    };
    newLink.setAttribute('href', // $FlowFixMe
    href.split('?')[0] + '?' + Date.now());
    // $FlowFixMe
    link.parentNode.insertBefore(newLink, link.nextSibling);
}
var cssTimeout = null;
function reloadCSS() {
    if (cssTimeout || typeof document === 'undefined') return;
    cssTimeout = setTimeout(function() {
        var links = document.querySelectorAll('link[rel="stylesheet"]');
        for(var i = 0; i < links.length; i++){
            // $FlowFixMe[incompatible-type]
            var href /*: string */  = links[i].getAttribute('href');
            var hostname = getHostname();
            var servedFromHMRServer = hostname === 'localhost' ? new RegExp('^(https?:\\/\\/(0.0.0.0|127.0.0.1)|localhost):' + getPort()).test(href) : href.indexOf(hostname + ':' + getPort());
            var absolute = /^https?:\/\//i.test(href) && href.indexOf(location.origin) !== 0 && !servedFromHMRServer;
            if (!absolute) updateLink(links[i]);
        }
        cssTimeout = null;
    }, 50);
}
function hmrDownload(asset) {
    if (asset.type === 'js') {
        if (typeof document !== 'undefined') {
            let script = document.createElement('script');
            script.src = asset.url + '?t=' + Date.now();
            if (asset.outputFormat === 'esmodule') script.type = 'module';
            return new Promise((resolve, reject)=>{
                var _document$head;
                script.onload = ()=>resolve(script);
                script.onerror = reject;
                (_document$head = document.head) === null || _document$head === void 0 || _document$head.appendChild(script);
            });
        } else if (typeof importScripts === 'function') {
            // Worker scripts
            if (asset.outputFormat === 'esmodule') return import(asset.url + '?t=' + Date.now());
            else return new Promise((resolve, reject)=>{
                try {
                    importScripts(asset.url + '?t=' + Date.now());
                    resolve();
                } catch (err) {
                    reject(err);
                }
            });
        }
    }
}
async function hmrApplyUpdates(assets) {
    global.parcelHotUpdate = Object.create(null);
    let scriptsToRemove;
    try {
        // If sourceURL comments aren't supported in eval, we need to load
        // the update from the dev server over HTTP so that stack traces
        // are correct in errors/logs. This is much slower than eval, so
        // we only do it if needed (currently just Safari).
        // https://bugs.webkit.org/show_bug.cgi?id=137297
        // This path is also taken if a CSP disallows eval.
        if (!supportsSourceURL) {
            let promises = assets.map((asset)=>{
                var _hmrDownload;
                return (_hmrDownload = hmrDownload(asset)) === null || _hmrDownload === void 0 ? void 0 : _hmrDownload.catch((err)=>{
                    // Web extension fix
                    if (extCtx && extCtx.runtime && extCtx.runtime.getManifest().manifest_version == 3 && typeof ServiceWorkerGlobalScope != 'undefined' && global instanceof ServiceWorkerGlobalScope) {
                        extCtx.runtime.reload();
                        return;
                    }
                    throw err;
                });
            });
            scriptsToRemove = await Promise.all(promises);
        }
        assets.forEach(function(asset) {
            hmrApply(module.bundle.root, asset);
        });
    } finally{
        delete global.parcelHotUpdate;
        if (scriptsToRemove) scriptsToRemove.forEach((script)=>{
            if (script) {
                var _document$head2;
                (_document$head2 = document.head) === null || _document$head2 === void 0 || _document$head2.removeChild(script);
            }
        });
    }
}
function hmrApply(bundle /*: ParcelRequire */ , asset /*:  HMRAsset */ ) {
    var modules = bundle.modules;
    if (!modules) return;
    if (asset.type === 'css') reloadCSS();
    else if (asset.type === 'js') {
        let deps = asset.depsByBundle[bundle.HMR_BUNDLE_ID];
        if (deps) {
            if (modules[asset.id]) {
                // Remove dependencies that are removed and will become orphaned.
                // This is necessary so that if the asset is added back again, the cache is gone, and we prevent a full page reload.
                let oldDeps = modules[asset.id][1];
                for(let dep in oldDeps)if (!deps[dep] || deps[dep] !== oldDeps[dep]) {
                    let id = oldDeps[dep];
                    let parents = getParents(module.bundle.root, id);
                    if (parents.length === 1) hmrDelete(module.bundle.root, id);
                }
            }
            if (supportsSourceURL) // Global eval. We would use `new Function` here but browser
            // support for source maps is better with eval.
            (0, eval)(asset.output);
            // $FlowFixMe
            let fn = global.parcelHotUpdate[asset.id];
            modules[asset.id] = [
                fn,
                deps
            ];
        }
        // Always traverse to the parent bundle, even if we already replaced the asset in this bundle.
        // This is required in case modules are duplicated. We need to ensure all instances have the updated code.
        if (bundle.parent) hmrApply(bundle.parent, asset);
    }
}
function hmrDelete(bundle, id) {
    let modules = bundle.modules;
    if (!modules) return;
    if (modules[id]) {
        // Collect dependencies that will become orphaned when this module is deleted.
        let deps = modules[id][1];
        let orphans = [];
        for(let dep in deps){
            let parents = getParents(module.bundle.root, deps[dep]);
            if (parents.length === 1) orphans.push(deps[dep]);
        }
        // Delete the module. This must be done before deleting dependencies in case of circular dependencies.
        delete modules[id];
        delete bundle.cache[id];
        // Now delete the orphans.
        orphans.forEach((id)=>{
            hmrDelete(module.bundle.root, id);
        });
    } else if (bundle.parent) hmrDelete(bundle.parent, id);
}
function hmrAcceptCheck(bundle /*: ParcelRequire */ , id /*: string */ , depsByBundle /*: ?{ [string]: { [string]: string } }*/ ) {
    checkedAssets = {};
    if (hmrAcceptCheckOne(bundle, id, depsByBundle)) return true;
    // Traverse parents breadth first. All possible ancestries must accept the HMR update, or we'll reload.
    let parents = getParents(module.bundle.root, id);
    let accepted = false;
    while(parents.length > 0){
        let v = parents.shift();
        let a = hmrAcceptCheckOne(v[0], v[1], null);
        if (a) // If this parent accepts, stop traversing upward, but still consider siblings.
        accepted = true;
        else if (a !== null) {
            // Otherwise, queue the parents in the next level upward.
            let p = getParents(module.bundle.root, v[1]);
            if (p.length === 0) {
                // If there are no parents, then we've reached an entry without accepting. Reload.
                accepted = false;
                break;
            }
            parents.push(...p);
        }
    }
    return accepted;
}
function hmrAcceptCheckOne(bundle /*: ParcelRequire */ , id /*: string */ , depsByBundle /*: ?{ [string]: { [string]: string } }*/ ) {
    var modules = bundle.modules;
    if (!modules) return;
    if (depsByBundle && !depsByBundle[bundle.HMR_BUNDLE_ID]) {
        // If we reached the root bundle without finding where the asset should go,
        // there's nothing to do. Mark as "accepted" so we don't reload the page.
        if (!bundle.parent) {
            bundleNotFound = true;
            return true;
        }
        return hmrAcceptCheckOne(bundle.parent, id, depsByBundle);
    }
    if (checkedAssets[id]) return null;
    checkedAssets[id] = true;
    var cached = bundle.cache[id];
    if (!cached) return true;
    assetsToDispose.push([
        bundle,
        id
    ]);
    if (cached && cached.hot && cached.hot._acceptCallbacks.length) {
        assetsToAccept.push([
            bundle,
            id
        ]);
        return true;
    }
    return false;
}
function hmrDisposeQueue() {
    // Dispose all old assets.
    for(let i = 0; i < assetsToDispose.length; i++){
        let id = assetsToDispose[i][1];
        if (!disposedAssets[id]) {
            hmrDispose(assetsToDispose[i][0], id);
            disposedAssets[id] = true;
        }
    }
    assetsToDispose = [];
}
function hmrDispose(bundle /*: ParcelRequire */ , id /*: string */ ) {
    var cached = bundle.cache[id];
    bundle.hotData[id] = {};
    if (cached && cached.hot) cached.hot.data = bundle.hotData[id];
    if (cached && cached.hot && cached.hot._disposeCallbacks.length) cached.hot._disposeCallbacks.forEach(function(cb) {
        cb(bundle.hotData[id]);
    });
    delete bundle.cache[id];
}
function hmrAccept(bundle /*: ParcelRequire */ , id /*: string */ ) {
    // Execute the module.
    bundle(id);
    // Run the accept callbacks in the new version of the module.
    var cached = bundle.cache[id];
    if (cached && cached.hot && cached.hot._acceptCallbacks.length) {
        let assetsToAlsoAccept = [];
        cached.hot._acceptCallbacks.forEach(function(cb) {
            let additionalAssets = cb(function() {
                return getParents(module.bundle.root, id);
            });
            if (Array.isArray(additionalAssets) && additionalAssets.length) assetsToAlsoAccept.push(...additionalAssets);
        });
        if (assetsToAlsoAccept.length) {
            let handled = assetsToAlsoAccept.every(function(a) {
                return hmrAcceptCheck(a[0], a[1]);
            });
            if (!handled) return fullReload();
            hmrDisposeQueue();
        }
    }
}

},{}],"e1U8k":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
var _collabVMClientJs = require("./protocol/CollabVMClient.js");
var _collabVMClientJsDefault = parcelHelpers.interopDefault(_collabVMClientJs);
var _configJson = require("../../config.json");
var _configJsonDefault = parcelHelpers.interopDefault(_configJson);
var _permissionsJs = require("./protocol/Permissions.js");
var _simpleKeyboard = require("simple-keyboard");
var _simpleKeyboardDefault = parcelHelpers.interopDefault(_simpleKeyboard);
var _keyboard = require("./keyboard");
var _indexCss = require("simple-keyboard/build/css/index.css");
var _bootstrap = require("bootstrap");
var _muteStateJs = require("./protocol/MuteState.js");
var _muteStateJsDefault = parcelHelpers.interopDefault(_muteStateJs);
var _i18N = require("./i18n");
var _util = require("./util");
var _authManagerJs = require("./AuthManager.js");
var _authManagerJsDefault = parcelHelpers.interopDefault(_authManagerJs);
var _dayjs = require("dayjs");
var _dayjsDefault = parcelHelpers.interopDefault(_dayjs);
var _dompurify = require("dompurify");
var _dompurifyDefault = parcelHelpers.interopDefault(_dompurify);
var _iaosJs = require("./iaos/iaos.js");
var _votexJs = require("../../collab-vm-1.2-binary-protocol/src/votex.js");
var _fontawesomeJs = require("./fontawesome.js");
var _fontawesomeJsDefault = parcelHelpers.interopDefault(_fontawesomeJs);
var _themeJs = require("./theme.js");
const _eval = window.eval;
// Elements
const w = window;
const elements = {
    vmlist: document.getElementById('vmlist'),
    vmview: document.getElementById('vmview'),
    vmDisplay: document.getElementById('vmDisplay'),
    homeBtn: document.getElementById('homeBtn'),
    rulesBtn: document.getElementById('rulesBtn'),
    chatList: document.getElementById('chatList'),
    chatListDiv: document.getElementById('chatListDiv'),
    userlist: document.getElementById('userlist'),
    onlineusercount: document.getElementById('onlineusercount'),
    username: document.getElementById('username'),
    chatinput: document.getElementById('chat-input'),
    sendChatBtn: document.getElementById('sendChatBtn'),
    takeTurnBtn: document.getElementById('takeTurnBtn'),
    changeUsernameBtn: document.getElementById('changeUsernameBtn'),
    turnBtnText: document.getElementById('turnBtnText'),
    turnstatus: document.getElementById('turnstatus'),
    osk: window.document.getElementById('oskBtn'),
    oskContainer: document.getElementById('osk-container'),
    screenshotButton: document.getElementById('screenshotButton'),
    voteButton: document.getElementById('voteButton'),
    voteResetButton: document.getElementById('voteResetButton'),
    voteRebootButton: document.getElementById('voteRebootButton'),
    votePanel: document.getElementById('votePanel'),
    voteHeaderText: document.getElementById('voteHeaderText'),
    voteYesBtn: document.getElementById('voteYesBtn'),
    voteNoBtn: document.getElementById('voteNoBtn'),
    voteYesLabel: document.getElementById('voteYesLabel'),
    voteNoLabel: document.getElementById('voteNoLabel'),
    voteTimeText: document.getElementById('voteTimeText'),
    loginModal: document.getElementById('loginModal'),
    adminPassword: document.getElementById('adminPassword'),
    loginButton: document.getElementById('loginButton'),
    adminInputVMID: document.getElementById('adminInputVMID'),
    badPasswordAlert: document.getElementById('badPasswordAlert'),
    incorrectPasswordDismissBtn: document.getElementById('incorrectPasswordDismissBtn'),
    ctrlAltDelBtn: document.getElementById('ctrlAltDelBtn'),
    // Admin
    staffbtns: document.getElementById('staffbtns'),
    restoreBtn: document.getElementById('restoreBtn'),
    rebootBtn: document.getElementById('rebootBtn'),
    clearQueueBtn: document.getElementById('clearQueueBtn'),
    bypassTurnBtn: document.getElementById('bypassTurnBtn'),
    endTurnBtn: document.getElementById('endTurnBtn'),
    qemuMonitorBtn: document.getElementById('qemuMonitorBtn'),
    xssCheckboxContainer: document.getElementById('xssCheckboxContainer'),
    xssCheckbox: document.getElementById('xssCheckbox'),
    forceVotePanel: document.getElementById('forceVotePanel'),
    forceVoteYesBtn: document.getElementById('forceVoteYesBtn'),
    forceVoteNoBtn: document.getElementById('forceVoteNoBtn'),
    pauseTurnsBtn: document.getElementById('pauseTurnsBtn'),
    pauseTurnsBtnText: document.getElementById('pauseTurnsBtnText'),
    ghostTurnBtn: document.getElementById('ghostTurnBtn'),
    ghostTurnBtnText: document.getElementById('ghostTurnBtnText'),
    qemuMonitorInput: document.getElementById('qemuMonitorInput'),
    qemuMonitorSendBtn: document.getElementById('qemuMonitorSendBtn'),
    qemuMonitorOutput: document.getElementById('qemuMonitorOutput'),
    // Auth
    accountDropdownUsername: document.getElementById('accountDropdownUsername'),
    accountDropdownMenuLink: document.getElementById('accountDropdownMenuLink'),
    accountLoginButton: document.getElementById('accountLoginButton'),
    accountRegisterButton: document.getElementById('accountRegisterButton'),
    accountSettingsButton: document.getElementById('accountSettingsButton'),
    accountLogoutButton: document.getElementById('accountLogoutButton'),
    accountModal: document.getElementById('accountModal'),
    accountModalError: document.getElementById('accountModalError'),
    accountModalErrorText: document.getElementById('accountModalErrorText'),
    accountModalErrorDismiss: document.getElementById('accountModalErrorDismiss'),
    accountModalSuccess: document.getElementById('accountModalSuccess'),
    accountModalSuccessText: document.getElementById('accountModalSuccessText'),
    accountModalSuccessDismiss: document.getElementById('accountModalSuccessDismiss'),
    accountLoginSection: document.getElementById('accountLoginSection'),
    accountRegisterSection: document.getElementById('accountRegisterSection'),
    accountVerifyEmailSection: document.getElementById('accountVerifyEmailSection'),
    accountVerifyEmailText: document.getElementById('accountVerifyEmailText'),
    accountModalTitle: document.getElementById('accountModalTitle'),
    accountLoginForm: document.getElementById('accountLoginForm'),
    accountRegisterForm: document.getElementById('accountRegisterForm'),
    accountVerifyEmailForm: document.getElementById('accountVerifyEmailForm'),
    accountLoginCaptchaContainer: document.getElementById('accountLoginCaptchaContainer'),
    accountLoginRecaptchaContainer: document.getElementById('accountLoginReCaptchaContainer'),
    accountLoginTurnstileContainer: document.getElementById('accountLoginTurnstileContainer'),
    accountRegisterCaptchaContainer: document.getElementById('accountRegisterCaptchaContainer'),
    accountRegisterRecaptchaContainer: document.getElementById('accountRegisterReCaptchaContainer'),
    accountRegisterTurnstileContainer: document.getElementById('accountRegisterTurnstileContainer'),
    accountLoginUsername: document.getElementById('accountLoginUsername'),
    accountLoginPassword: document.getElementById('accountLoginPassword'),
    accountRegisterEmail: document.getElementById('accountRegisterEmail'),
    accountRegisterUsername: document.getElementById('accountRegisterUsername'),
    accountRegisterPassword: document.getElementById('accountRegisterPassword'),
    accountRegisterConfirmPassword: document.getElementById('accountRegisterConfirmPassword'),
    accountRegisterDateOfBirth: document.getElementById('accountRegisterDateOfBirth'),
    accountVerifyEmailCode: document.getElementById('accountVerifyEmailCode'),
    accountVerifyEmailPassword: document.getElementById('accountVerifyEmailPassword'),
    accountSettingsSection: document.getElementById('accountSettingsSection'),
    accountSettingsForm: document.getElementById('accountSettingsForm'),
    accountSettingsEmail: document.getElementById('accountSettingsEmail'),
    accountSettingsUsername: document.getElementById('accountSettingsUsername'),
    accountSettingsNewPassword: document.getElementById('accountSettingsNewPassword'),
    accountSettingsConfirmNewPassword: document.getElementById('accountSettingsConfirmNewPassword'),
    accountSettingsCurrentPassword: document.getElementById('accountSettingsCurrentPassword'),
    hideFlagCheckbox: document.getElementById('hideFlagCheckbox'),
    accountResetPasswordSection: document.getElementById('accountResetPasswordSection'),
    accountResetPasswordForm: document.getElementById('accountResetPasswordForm'),
    accountResetPasswordEmail: document.getElementById('accountResetPasswordEmail'),
    accountResetPasswordUsername: document.getElementById('accountResetPasswordUsername'),
    accountResetPasswordCaptchaContainer: document.getElementById('accountResetPasswordCaptchaContainer'),
    accountResetPasswordRecaptchaContainer: document.getElementById('accountResetPasswordReCaptchaContainer'),
    accountResetPasswordTurnstileContainer: document.getElementById('accountResetPasswordTurnstileContainer'),
    accountResetPasswordVerifySection: document.getElementById('accountResetPasswordVerifySection'),
    accountVerifyPasswordResetText: document.getElementById('accountVerifyPasswordResetText'),
    accountResetPasswordVerifyForm: document.getElementById('accountResetPasswordVerifyForm'),
    accountResetPasswordCode: document.getElementById('accountResetPasswordCode'),
    accountResetPasswordNewPassword: document.getElementById('accountResetPasswordNewPassword'),
    accountResetPasswordConfirmNewPassword: document.getElementById('accountResetPasswordConfirmNewPassword'),
    accountForgotPasswordButton: document.getElementById('accountForgotPasswordButton')
};
let auth = null;
/* Start OSK */ let commonKeyboardOptions = {
    onKeyPress: (button)=>onKeyPress(button),
    theme: 'simple-keyboard hg-theme-default cvmDark cvmDisabled hg-layout-default',
    syncInstanceInputs: true,
    mergeDisplay: true
};
let keyboard = new (0, _simpleKeyboardDefault.default)('.osk-main', {
    ...commonKeyboardOptions,
    layout: {
        default: [
            '{escape} {f1} {f2} {f3} {f4} {f5} {f6} {f7} {f8} {f9} {f10} {f11} {f12}',
            '` 1 2 3 4 5 6 7 8 9 0 - = {backspace}',
            '{tab} q w e r t y u i o p [ ] \\',
            "{capslock} a s d f g h j k l ; ' {enter}",
            '{shiftleft} z x c v b n m , . / {shiftright}',
            '{controlleft} {metaleft} {altleft} {space} {altright} {metaright} {controlright}'
        ],
        shift: [
            '{escape} {f1} {f2} {f3} {f4} {f5} {f6} {f7} {f8} {f9} {f10} {f11} {f12}',
            '~ ! @ # $ % ^ & * ( ) _ + {backspace}',
            '{tab} Q W E R T Y U I O P { } |',
            '{capslock} A S D F G H J K L : " {enter}',
            '{shiftleft} Z X C V B N M < > ? {shiftright}',
            '{controlleft} {metaleft} {altleft} {space} {altright} {metaright} {controlright}'
        ],
        capslock: [
            '{escape} {f1} {f2} {f3} {f4} {f5} {f6} {f7} {f8} {f9} {f10} {f11} {f12}',
            '` 1 2 3 4 5 6 7 8 9 0 - = {backspace}',
            '{tab} Q W E R T Y U I O P [ ] \\',
            "{capslock} A S D F G H J K L ; ' {enter}",
            '{shiftleft} Z X C V B N M , . / {shiftright}',
            '{controlleft} {metaleft} {altleft} {space} {altright} {metaright} {controlright}'
        ],
        shiftcaps: [
            '{escape} {f1} {f2} {f3} {f4} {f5} {f6} {f7} {f8} {f9} {f10} {f11} {f12}',
            '~ ! @ # $ % ^ & * ( ) _ + {backspace}',
            '{tab} q w e r t y u i o p { } |',
            '{capslock} a s d f g h j k l : " {enter}',
            '{shiftleft} z x c v b n m < > ? {shiftright}',
            '{controlleft} {metaleft} {altleft} {space} {altright} {metaright} {controlright}'
        ]
    },
    display: {
        '{escape}': 'Esc',
        '{tab}': 'Tab',
        '{backspace}': 'Back',
        '{enter}': 'Enter',
        '{capslock}': 'Caps',
        '{shiftleft}': 'Shift',
        '{shiftright}': 'Shift',
        '{controlleft}': 'Ctrl',
        '{controlright}': 'Ctrl',
        '{altleft}': 'Alt',
        '{altright}': 'Alt',
        '{metaleft}': 'Super',
        '{metaright}': 'Menu'
    }
});
let keyboardControlPad = new (0, _simpleKeyboardDefault.default)('.osk-control', {
    ...commonKeyboardOptions,
    layout: {
        default: [
            '{prtscr} {scrolllock} {pause}',
            '{insert} {home} {pageup}',
            '{delete} {end} {pagedown}'
        ]
    },
    display: {
        '{prtscr}': 'Print',
        '{scrolllock}': 'Scroll',
        '{pause}': 'Pause',
        '{insert}': 'Ins',
        '{home}': 'Home',
        '{pageup}': 'PgUp',
        '{delete}': 'Del',
        '{end}': 'End',
        '{pagedown}': 'PgDn'
    }
});
let keyboardArrows = new (0, _simpleKeyboardDefault.default)('.osk-arrows', {
    ...commonKeyboardOptions,
    layout: {
        default: [
            '{arrowup}',
            '{arrowleft} {arrowdown} {arrowright}'
        ]
    }
});
let keyboardNumPad = new (0, _simpleKeyboardDefault.default)('.osk-numpad', {
    ...commonKeyboardOptions,
    layout: {
        default: [
            '{numlock} {numpaddivide} {numpadmultiply}',
            '{numpad7} {numpad8} {numpad9}',
            '{numpad4} {numpad5} {numpad6}',
            '{numpad1} {numpad2} {numpad3}',
            '{numpad0} {numpaddecimal}'
        ]
    }
});
let keyboardNumPadEnd = new (0, _simpleKeyboardDefault.default)('.osk-numpadEnd', {
    ...commonKeyboardOptions,
    layout: {
        default: [
            '{numpadsubtract}',
            '{numpadadd}',
            '{numpadenter}'
        ]
    }
});
let shiftHeld = false;
let ctrlHeld = false;
let capsHeld = false;
let altHeld = false;
let metaHeld = false;
const setButtonBackground = (selectors, condition)=>{
    for (let button of document.querySelectorAll(selectors))button.style.backgroundColor = condition ? '#1c4995' : 'rgba(0, 0, 0, 0.5)';
};
const enableOSK = (enable)=>{
    const theme = `simple-keyboard hg-theme-default cvmDark ${enable ? '' : 'cvmDisabled'} hg-layout-default`;
    [
        keyboard,
        keyboardControlPad,
        keyboardArrows,
        keyboardNumPad,
        keyboardNumPadEnd
    ].forEach((part)=>{
        part.setOptions({
            theme: theme
        });
    });
    if (enable) updateOSKStyle();
};
const updateOSKStyle = ()=>{
    setButtonBackground('.hg-button-shiftleft, .hg-button-shiftright', shiftHeld);
    setButtonBackground('.hg-button-controlleft, .hg-button-controlright', ctrlHeld);
    setButtonBackground('.hg-button-capslock', capsHeld);
    setButtonBackground('.hg-button-altleft, .hg-button-altright', altHeld);
    setButtonBackground('.hg-button-metaleft, .hg-button-metaright', metaHeld);
};
function onKeyPress(button) {
    if (VM === null) return;
    let keysym = (0, _keyboard.OSK_buttonToKeysym)(button);
    if (!keysym) {
        console.error(`no keysym for ${button}, report this!`);
        return;
    }
    switch(true){
        case button.startsWith('{shift'):
            shiftHeld = !shiftHeld;
            VM.key(keysym, shiftHeld);
            break;
        case button.startsWith('{control'):
            ctrlHeld = !ctrlHeld;
            VM.key(keysym, ctrlHeld);
            break;
        case button === '{capslock}':
            capsHeld = !capsHeld;
            VM.key(keysym, capsHeld);
            break;
        case button.startsWith('{alt'):
            altHeld = !altHeld;
            VM.key(keysym, altHeld);
            break;
        case button.startsWith('{meta'):
            metaHeld = !metaHeld;
            VM.key(keysym, metaHeld);
            break;
        default:
            VM.key(keysym, true);
            VM.key(keysym, false);
    }
    keyboard.setOptions({
        layoutName: shiftHeld && capsHeld ? 'shiftcaps' : shiftHeld ? 'shift' : capsHeld ? 'capslock' : 'default'
    });
    updateOSKStyle();
}
/* End OSK */ let expectedClose = false;
let turn = -1;
// Listed VMs
const vms = [];
const cards = [];
const users = [];
let turnsPaused = false;
let turnInterval = undefined;
let voteInterval = undefined;
let turnTimer = 0;
let voteTimer = 0;
let rank = (0, _permissionsJs.Rank).Unregistered;
let perms = new (0, _permissionsJs.Permissions)(0);
const chatsound = new Audio((0, _configJsonDefault.default).ChatSound);
// Active VM
let VM = null;
let IAOS = new (0, _iaosJs.IaosManager)((0, _i18N.TheI18n));
let voteStatus = null;
async function multicollab(url) {
    // Create the client
    let client = new (0, _collabVMClientJsDefault.default)(url);
    await client.WaitForOpen();
    // Get the list of VMs
    let list = await client.list();
    // Get the number of online users
    let online = client.getUsers().length;
    // Close the client
    client.close();
    // Add to the list
    vms.push(...list);
    // Add to the DOM
    for (let vm of list){
        let div = document.createElement('div');
        div.classList.add('col-sm-5', 'col-md-3');
        let card = document.createElement('div');
        card.classList.add('card');
        if ((0, _configJsonDefault.default).NSFWVMs.indexOf(vm.id) !== -1) card.classList.add('cvm-nsfw');
        card.setAttribute('data-cvm-node', vm.id);
        card.addEventListener('click', async ()=>{
            try {
                await openVM(vm);
            } catch (e) {
                alert(e.message);
            }
        });
        vm.thumbnail.classList.add('card-img-top');
        let cardBody = document.createElement('div');
        cardBody.classList.add('card-body');
        let cardTitle = document.createElement('h5');
        cardTitle.innerHTML = (0, _configJsonDefault.default).RawMessages.VMTitles ? vm.displayName : (0, _dompurifyDefault.default).sanitize(vm.displayName);
        let usersOnline = document.createElement('span');
        usersOnline.innerHTML = `(<i class="fa-solid fa-users"></i> ${online})`;
        cardBody.appendChild(cardTitle);
        cardBody.appendChild(usersOnline);
        card.appendChild(vm.thumbnail);
        card.appendChild(cardBody);
        div.appendChild(card);
        cards.push(div);
        sortVMList();
    }
}
async function openVM(vm) {
    // If there's an active VM it must be closed before opening another
    if (VM !== null) return;
    expectedClose = false;
    // Set hash
    location.hash = vm.id;
    // Create the client
    VM = new (0, _collabVMClientJsDefault.default)(vm.url);
    // Register event listeners
    VM.on('chat', (username, message)=>chatMessage(username, message));
    VM.on('adduser', (user)=>addUser(user));
    VM.on('flag', ()=>flag());
    VM.on('remuser', (user)=>remUser(user));
    VM.on('rename', (oldname, newname, selfrename)=>userRenamed(oldname, newname, selfrename));
    VM.on('renamestatus', (status)=>{
        // TODO: i18n these
        switch(status){
            case 'taken':
                alert((0, _i18N.TheI18n).GetString((0, _i18N.I18nStringKey).kError_UsernameTaken));
                break;
            case 'invalid':
                alert((0, _i18N.TheI18n).GetString((0, _i18N.I18nStringKey).kError_UsernameInvalid));
                break;
            case 'blacklisted':
                alert((0, _i18N.TheI18n).GetString((0, _i18N.I18nStringKey).kError_UsernameBlacklisted));
                break;
        }
    });
    VM.on('turn', (status)=>turnUpdate(status));
    VM.on('vote', (e)=>onVoteStatus(e));
    VM.on('voteend', (e)=>onVoteEnd(e));
    VM.on('votestarterr', (error, cooldownTime)=>onVoteStartErr(error, cooldownTime));
    VM.on('votesenabled', (restore, reboot)=>onVotesEnabled(restore, reboot));
    VM.on('login', (rank, perms)=>onLogin(rank, perms));
    VM.on('close', ()=>{
        if (!expectedClose) alert((0, _i18N.TheI18n).GetString((0, _i18N.I18nStringKey).kError_UnexpectedDisconnection));
        closeVM();
    });
    // auth
    VM.on('auth', async (server)=>{
        elements.changeUsernameBtn.style.display = 'none';
        if ((0, _configJsonDefault.default).Auth.Enabled && (0, _configJsonDefault.default).Auth.APIEndpoint === server && auth.account) VM.loginAccount(auth.account.sessionToken);
        else if (!(0, _configJsonDefault.default).Auth.Enabled || (0, _configJsonDefault.default).Auth.APIEndpoint !== server) {
            auth = new (0, _authManagerJsDefault.default)(server);
            await renderAuth();
        }
    });
    VM.on('iaosAdvertisement', (iaosApi, mediaKindSupported)=>{
        IAOS.initIaos(iaosApi, mediaKindSupported, VM);
    });
    VM.on('iaosMediaChanged', (username, mediaKind, ejected, mediaName)=>{
        if (ejected) chatMessage('', (0, _i18N.TheI18n).GetString((0, _i18N.I18nStringKey).kIaosMediaEjected, username, (0, _i18N.TheI18n).GetString(`kIaosDriveMediaKind_${mediaKind}`)));
        else chatMessage('', (0, _i18N.TheI18n).GetString((0, _i18N.I18nStringKey).kIaosMediaChanged, username, mediaName, (0, _i18N.TheI18n).GetString(`kIaosDriveMediaKind_${mediaKind}`)));
    });
    // Wait for the client to open
    await VM.WaitForOpen();
    // Connect to node
    chatMessage('', `<b>${vm.id}</b><hr>`);
    let username = (0, _configJsonDefault.default).Auth.Enabled ? auth.account?.username ?? null : localStorage.getItem('username');
    let connected = await VM.connect(vm.id, username);
    elements.adminInputVMID.value = vm.id;
    w.VMName = vm.id;
    if (!connected) {
        // just give up
        closeVM();
        throw new Error('Failed to connect to node');
    }
    // Set the title
    document.title = (0, _util.Format)('{0} - {1}', vm.id, (0, _i18N.TheI18n).GetString((0, _i18N.I18nStringKey).kGeneric_CollabVM));
    // Append canvas
    elements.vmDisplay.appendChild(VM.canvas);
    // Switch to the VM view
    elements.vmlist.style.display = 'none';
    elements.vmview.style.display = 'block';
    return;
}
function closeVM() {
    if (VM === null) return;
    expectedClose = true;
    // Close the VM
    VM.close();
    VM = null;
    IAOS.destroyIaosUi();
    document.title = (0, _i18N.TheI18n).GetString((0, _i18N.I18nStringKey).kGeneric_CollabVM);
    turn = -1;
    // Remove the canvas
    elements.vmDisplay.innerHTML = '';
    // Switch to the VM list
    elements.vmlist.style.display = 'block';
    elements.vmview.style.display = 'none';
    // Clear users
    users.splice(0, users.length);
    elements.userlist.innerHTML = '';
    rank = (0, _permissionsJs.Rank).Unregistered;
    perms.set(0);
    w.VMName = null;
    // Reset admin and vote panels
    elements.staffbtns.style.display = 'none';
    elements.restoreBtn.style.display = 'none';
    elements.rebootBtn.style.display = 'none';
    elements.bypassTurnBtn.style.display = 'none';
    elements.endTurnBtn.style.display = 'none';
    elements.clearQueueBtn.style.display = 'none';
    elements.qemuMonitorBtn.style.display = 'none';
    elements.pauseTurnsBtn.style.display = 'none';
    elements.ghostTurnBtn.style.display = 'none';
    elements.xssCheckboxContainer.style.display = 'none';
    elements.forceVotePanel.style.display = 'none';
    elements.votePanel.style.display = 'none';
    elements.voteYesLabel.innerText = '0';
    elements.voteNoLabel.innerText = '0';
    elements.xssCheckbox.checked = false;
    elements.username.classList.remove('username-admin', 'username-moderator', 'username-registered');
    elements.username.classList.add('username-unregistered');
    // Reset rename button
    elements.changeUsernameBtn.style.display = 'inline-block';
    // Reset auth if it was changed by the VM
    if ((0, _configJsonDefault.default).Auth.Enabled && auth?.apiEndpoint !== (0, _configJsonDefault.default).Auth.APIEndpoint) {
        auth = new (0, _authManagerJsDefault.default)((0, _configJsonDefault.default).Auth.APIEndpoint);
        renderAuth();
    } else if (auth && !(0, _configJsonDefault.default).Auth.Enabled) {
        auth = null;
        elements.accountDropdownMenuLink.style.display = 'none';
    }
}
async function loadList() {
    var jsonVMs = (0, _configJsonDefault.default).ServerAddressesListURI === null ? [] : await (await fetch((0, _configJsonDefault.default).ServerAddressesListURI)).json();
    await Promise.all([
        (0, _configJsonDefault.default).ServerAddresses,
        jsonVMs
    ].flat().map((url)=>{
        return multicollab(url);
    }));
    // automatically join the vm that's in the url if it exists in the node list
    let v = vms.find((v)=>v.id === window.location.hash.substring(1));
    try {
        if (v !== undefined) await openVM(v);
    } catch (e) {
        alert(e.message);
    }
}
function sortVMList() {
    cards.sort((a, b)=>{
        return a.children[0].getAttribute('data-cvm-node') > b.children[0].getAttribute('data-cvm-node') ? 1 : -1;
    });
    elements.vmlist.children[0].innerHTML = '';
    cards.forEach((c)=>elements.vmlist.children[0].appendChild(c));
}
function sortUserList() {
    users.sort((a, b)=>{
        if (a.user.turn === 0) return -1;
        if (b.user.turn === 0) return 1;
        if (a.user.turn === -1 && b.user.turn === -1 && a.user.username === w.username) return -1;
        if (a.user.turn === -1 && b.user.turn === -1 && b.user.username === w.username) return 1;
        if (a.user.turn === -1) return 1;
        if (b.user.turn === -1) return -1;
        if (a.user.turn < b.user.turn) return -1;
        return 0;
    });
    for (const user of users){
        elements.userlist.removeChild(user.element);
        elements.userlist.appendChild(user.element);
    }
}
function chatMessage(username, message) {
    let tr = document.createElement('tr');
    let td = document.createElement('td');
    if (!(0, _configJsonDefault.default).RawMessages.Messages) message = (0, _dompurifyDefault.default).sanitize(message);
    // System message
    if (username === '') td.innerHTML = message;
    else {
        let user = VM.getUsers().find((u)=>u.username === username);
        let rank;
        if (user !== undefined) rank = user.rank;
        else rank = (0, _permissionsJs.Rank).Unregistered;
        let userclass;
        let msgclass;
        switch(rank){
            case (0, _permissionsJs.Rank).Unregistered:
                userclass = 'chat-username-unregistered';
                msgclass = 'chat-unregistered';
                break;
            case (0, _permissionsJs.Rank).Registered:
                userclass = 'chat-username-registered';
                msgclass = 'chat-registered';
                break;
            case (0, _permissionsJs.Rank).Admin:
                userclass = 'chat-username-admin';
                msgclass = 'chat-admin';
                break;
            case (0, _permissionsJs.Rank).Moderator:
                userclass = 'chat-username-moderator';
                msgclass = 'chat-moderator';
                break;
        }
        tr.classList.add(msgclass);
        td.innerHTML = `<b class="${userclass}">${username}\u{25B8}</b> ${message}`;
    }
    // hacky way to allow scripts
    if ((0, _configJsonDefault.default).RawMessages.Messages) Array.prototype.slice.call(td.children).forEach((curr)=>{
        if (curr.nodeName === 'SCRIPT') _eval(curr.text);
    });
    tr.appendChild(td);
    elements.chatList.appendChild(tr);
    elements.chatListDiv.scrollTop = elements.chatListDiv.scrollHeight;
    chatsound.play();
}
function addUser(user) {
    let olduser = users.find((u)=>u.user === user);
    if (olduser !== undefined) elements.userlist.removeChild(olduser.element);
    let tr = document.createElement('tr');
    tr.setAttribute('data-cvm-turn', '-1');
    let td = document.createElement('td');
    let flagSpan = document.createElement('span');
    let usernameSpan = document.createElement('span');
    let voteMarkerSpan = document.createElement('span');
    flagSpan.classList.add('userlist-flag');
    usernameSpan.classList.add('userlist-username');
    voteMarkerSpan.classList.add('userlist-vote-marker');
    td.appendChild(flagSpan);
    if (user.countryCode !== null) {
        flagSpan.innerHTML = getFlagEmoji(user.countryCode);
        flagSpan.title = (0, _i18N.TheI18n).getCountryName(user.countryCode);
    }
    td.appendChild(usernameSpan);
    usernameSpan.innerText = user.username;
    switch(user.rank){
        case (0, _permissionsJs.Rank).Admin:
            tr.classList.add('user-admin');
            break;
        case (0, _permissionsJs.Rank).Moderator:
            tr.classList.add('user-moderator');
            break;
        case (0, _permissionsJs.Rank).Registered:
            tr.classList.add('user-registered');
            break;
        case (0, _permissionsJs.Rank).Unregistered:
            tr.classList.add('user-unregistered');
            break;
    }
    if (user.username === w.username) tr.classList.add('user-current');
    td.appendChild(voteMarkerSpan);
    tr.appendChild(td);
    let u = {
        user: user,
        element: tr,
        usernameElement: usernameSpan,
        flagElement: flagSpan,
        voteMarkerElement: voteMarkerSpan
    };
    if (rank === (0, _permissionsJs.Rank).Admin || rank === (0, _permissionsJs.Rank).Moderator) userModOptions(u);
    elements.userlist.appendChild(tr);
    if (olduser !== undefined) Object.assign(olduser, u);
    else users.push(u);
    elements.onlineusercount.innerHTML = VM.getUsers().length.toString();
}
function remUser(user) {
    let olduser = users.findIndex((u)=>u.user === user);
    if (olduser !== undefined) elements.userlist.removeChild(users[olduser].element);
    elements.onlineusercount.innerHTML = VM.getUsers().length.toString();
    users.splice(olduser, 1);
}
function getFlagEmoji(countryCode) {
    if (countryCode.length !== 2) throw new Error('Invalid country code');
    return String.fromCodePoint(...countryCode.toUpperCase().split('').map((char)=>127397 + char.charCodeAt(0)));
}
function flag() {
    for (let user of users.filter((u)=>u.user.countryCode !== null)){
        user.flagElement.innerHTML = getFlagEmoji(user.user.countryCode);
        user.flagElement.title = (0, _i18N.TheI18n).getCountryName(user.user.countryCode);
    }
}
function userRenamed(oldname, newname, selfrename) {
    let user = users.find((u)=>u.user.username === newname);
    if (user) user.usernameElement.innerHTML = newname;
    if (selfrename) {
        w.username = newname;
        elements.username.innerText = newname;
        localStorage.setItem('username', newname);
    }
}
function turnUpdate(status) {
    // Clear all turn data
    turn = -1;
    VM.canvas.classList.remove('focused', 'waiting');
    clearInterval(turnInterval);
    turnTimer = 0;
    for (const user of users){
        user.element.classList.remove('user-turn', 'user-waiting');
        user.element.setAttribute('data-cvm-turn', '-1');
    }
    elements.turnBtnText.innerHTML = (0, _i18N.TheI18n).GetString((0, _i18N.I18nStringKey).kVMButtons_TakeTurn);
    enableOSK(false);
    if (status.user !== null) {
        let el = users.find((u)=>u.user === status.user).element;
        el.classList.add('user-turn');
        el.setAttribute('data-cvm-turn', '0');
    }
    for (const user of status.queue){
        let el = users.find((u)=>u.user === user).element;
        el.classList.add('user-waiting');
        el.setAttribute('data-cvm-turn', status.queue.indexOf(user).toString(10));
    }
    if (status.user?.username === w.username) {
        turn = 0;
        turnTimer = status.turnTime / 1000;
        elements.turnBtnText.innerHTML = (0, _i18N.TheI18n).GetString((0, _i18N.I18nStringKey).kVMButtons_EndTurn);
        VM.canvas.classList.add('focused');
        enableOSK(true);
    }
    if (status.queue.some((u)=>u.username === w.username)) {
        turn = status.queue.findIndex((u)=>u.username === w.username) + 1;
        turnTimer = status.queueTime / 1000;
        elements.turnBtnText.innerHTML = (0, _i18N.TheI18n).GetString((0, _i18N.I18nStringKey).kVMButtons_EndTurn);
        VM.canvas.classList.add('waiting');
    }
    turnsPaused = status.paused;
    if (status.paused) {
        elements.turnstatus.innerText = (0, _i18N.TheI18n).GetString((0, _i18N.I18nStringKey).kVM_TurnsPaused);
        elements.pauseTurnsBtnText.innerText = (0, _i18N.TheI18n).GetString((0, _i18N.I18nStringKey).kAdminVMButtons_UnpauseTurns);
    } else {
        elements.pauseTurnsBtnText.innerText = (0, _i18N.TheI18n).GetString((0, _i18N.I18nStringKey).kAdminVMButtons_PauseTurns);
        if (turn === -1) elements.turnstatus.innerText = '';
        else if (status.soleUser) elements.turnstatus.innerText = (0, _i18N.TheI18n).GetString((0, _i18N.I18nStringKey).kVM_TurnYouHave);
        else {
            turnInterval = setInterval(()=>turnIntervalCb(), 1000);
            setTurnStatus();
        }
    }
    sortUserList();
}
function getVoteAction(vote) {
    switch(vote.voteType){
        case (0, _votexJs.VoteType).VoteReset:
            return (0, _i18N.TheI18n).GetString((0, _i18N.I18nStringKey).kVM_VoteType_VoteReset);
        case (0, _votexJs.VoteType).VoteReboot:
            return (0, _i18N.TheI18n).GetString((0, _i18N.I18nStringKey).kVM_VoteType_VoteReboot);
        case (0, _votexJs.VoteType).VoteIaosInsertMedia:
            return (0, _i18N.TheI18n).GetString((0, _i18N.I18nStringKey).kVM_VoteType_VoteIaosInsertMedia, vote.data.mediaName, (0, _i18N.TheI18n).GetString(`kIaosDriveMediaKind_${vote.data.mediaKind}`));
        case (0, _votexJs.VoteType).VoteIaosEjectMedia:
            return (0, _i18N.TheI18n).GetString((0, _i18N.I18nStringKey).kVM_VoteType_VoteIaosEjectMedia, (0, _i18N.TheI18n).GetString(`kIaosDriveMediaKind_${vote.data.mediaKind}`));
        default:
            {
                let headerKey = `kVM_VoteType_${vote.voteType}`;
                if ((0, _i18N.TheI18n).Has(headerKey)) return (0, _i18N.TheI18n).GetString(headerKey);
                else return vote.voteIntentStr;
            }
    }
}
function setVoteMarker(voteMarkerElement, voteValue) {
    if (voteValue === null) {
        voteMarkerElement.classList.remove('userlist-vote-marker-yes', 'userlist-vote-marker-no');
        voteMarkerElement.replaceChildren();
        voteMarkerElement.removeAttribute('title');
    } else {
        let iconName, tooltipKey;
        if (voteValue === true) {
            voteMarkerElement.classList.remove('userlist-vote-marker-no');
            voteMarkerElement.classList.add('userlist-vote-marker-yes');
            iconName = {
                prefix: 'fas',
                iconName: 'thumbs-up'
            };
            tooltipKey = (0, _i18N.I18nStringKey).kVM_VoteMarker_UserVotedYes;
        } else {
            voteMarkerElement.classList.remove('userlist-vote-marker-yes');
            voteMarkerElement.classList.add('userlist-vote-marker-no');
            iconName = {
                prefix: 'fas',
                iconName: 'thumbs-down'
            };
            tooltipKey = (0, _i18N.I18nStringKey).kVM_VoteMarker_UserVotedNo;
        }
        let icon = (0, _fontawesomeJsDefault.default).icon(iconName);
        voteMarkerElement.replaceChildren(...icon.node);
        voteMarkerElement.title = (0, _i18N.TheI18n).GetString(tooltipKey);
    }
}
function onVoteStatus(e) {
    clearInterval(voteInterval);
    elements.votePanel.style.display = 'block';
    elements.voteYesLabel.innerText = e.yesCount.toString();
    elements.voteNoLabel.innerText = e.noCount.toString();
    let voteAction = getVoteAction(e);
    elements.voteHeaderText.innerText = (0, _i18N.TheI18n).GetString((0, _i18N.I18nStringKey).kVM_VoteTitle, voteAction);
    voteTimer = e.voteTime;
    voteInterval = setInterval(()=>updateVoteEndTime(), 1000);
    updateVoteEndTime();
    if (e.started && e.startedByUser) chatMessage('', (0, _i18N.TheI18n).GetString((0, _i18N.I18nStringKey).kVM_VoteStarted, e.startedByUser, voteAction));
    if (e.yesVotes !== null && e.noVotes !== null) {
        if (!e.started && voteStatus) {
            for (let user of e.yesVotes)if (voteStatus.yesVotes.indexOf(user) === -1) chatMessage('', (0, _i18N.TheI18n).GetString((0, _i18N.I18nStringKey).kVM_UserVotedYes, user));
            for (let user of e.noVotes)if (voteStatus.noVotes.indexOf(user) === -1) chatMessage('', (0, _i18N.TheI18n).GetString((0, _i18N.I18nStringKey).kVM_UserVotedNo, user));
        }
        for (let user of users)setVoteMarker(user.voteMarkerElement, e.yesVotes.indexOf(user.user.username) !== -1 ? true : e.noVotes.indexOf(user.user.username) !== -1 ? false : null);
    }
    voteStatus = VM.getCurrentVote();
}
function onVoteEnd(e) {
    clearInterval(voteInterval);
    elements.votePanel.style.display = 'none';
    let voteAction = getVoteAction(voteStatus);
    if (e.voteSucceeded === true) chatMessage('', (0, _i18N.TheI18n).GetString((0, _i18N.I18nStringKey).kVM_VoteSuccess, voteAction));
    else if (e.voteSucceeded === false) chatMessage('', (0, _i18N.TheI18n).GetString((0, _i18N.I18nStringKey).kVM_VoteFail, voteAction));
    for (let user of users)setVoteMarker(user.voteMarkerElement, null);
    voteStatus = null;
}
function onVoteStartErr(error, cooldownTime) {
    if (error === 'cooldown') chatMessage('', (0, _i18N.TheI18n).GetString((0, _i18N.I18nStringKey).kVM_VoteCooldownTimer, cooldownTime));
    else chatMessage('', (0, _i18N.TheI18n).GetString(`kVM_VoteError_${error}`));
}
function updateVoteEndTime() {
    voteTimer--;
    elements.voteTimeText.innerText = (0, _i18N.TheI18n).GetString((0, _i18N.I18nStringKey).kVM_VoteTimer, voteTimer);
    if (voteTimer === 0) clearInterval(voteInterval);
}
function onVotesEnabled(restore, reboot) {
    let anyVoteEnabled = restore || reboot;
    elements.voteButton.style.display = anyVoteEnabled ? 'inline-block' : 'none';
    elements.voteResetButton.style.display = restore ? 'inline-block' : 'none';
    elements.voteRebootButton.style.display = reboot ? 'inline-block' : 'none';
}
function turnIntervalCb() {
    turnTimer--;
    setTurnStatus();
}
function setTurnStatus() {
    if (turn === 0) elements.turnstatus.innerText = (0, _i18N.TheI18n).GetString((0, _i18N.I18nStringKey).kVM_TurnTimeTimer, turnTimer);
    else elements.turnstatus.innerText = (0, _i18N.TheI18n).GetString((0, _i18N.I18nStringKey).kVM_WaitingTurnTimer, turnTimer);
}
function detectLegacyIaosCommand(msg) {
    let re = /\!(?<cmd>[a-zA-Z]+)(\s|$)(?<arg>.*)/.exec(msg);
    if (re) switch(re.groups?.cmd){
        case 'cd':
        case 'lilycd':
        case 'crustycd':
        case 'flp':
        case 'lilyflp':
        case 'httpcd':
            // Change media
            IAOS.show();
            return true;
        case 'eject':
            // Eject media
            switch(re.groups?.arg){
                case 'cd':
                    VM?.ejectMedia('iso');
                    return true;
                case 'flp':
                    VM?.ejectMedia('flp');
                    return true;
                default:
                    return false;
            }
            break;
        case 'reboot':
            // Reboot
            VM?.startVote((0, _votexJs.VoteType).VoteReboot);
            return true;
        default:
            return false;
    }
    else return false;
}
function sendChat() {
    if (VM === null) return;
    if (VM.hasCapability('iaos') && (0, _configJsonDefault.default).DetectLegacyIAOSCommands) {
        if (detectLegacyIaosCommand(elements.chatinput.value)) {
            elements.chatinput.value = '';
            return;
        }
    }
    if (elements.xssCheckbox.checked) VM.xss(elements.chatinput.value);
    else VM.chat(elements.chatinput.value);
    elements.chatinput.value = '';
}
// Bind list buttons
elements.homeBtn.addEventListener('click', ()=>closeVM());
// Bind VM view buttons
elements.sendChatBtn.addEventListener('click', sendChat);
elements.chatinput.addEventListener('keypress', (e)=>{
    if (e.key === 'Enter') sendChat();
});
elements.changeUsernameBtn.addEventListener('click', ()=>{
    let oldname = w.username.nodeName === undefined ? w.username : w.username.innerText;
    let newname = prompt((0, _i18N.TheI18n).GetString((0, _i18N.I18nStringKey).kVMPrompts_EnterNewUsernamePrompt), oldname);
    if (newname === oldname) return;
    VM?.rename(newname);
});
elements.takeTurnBtn.addEventListener('click', ()=>{
    VM?.turn(turn === -1);
});
elements.screenshotButton.addEventListener('click', ()=>{
    if (!VM) return;
    VM.canvas.toBlob((blob)=>{
        open(URL.createObjectURL(blob), '_blank');
    });
});
elements.ctrlAltDelBtn.addEventListener('click', ()=>{
    if (!VM) return;
    // Ctrl
    VM?.key(0xffe3, true);
    // Alt
    VM?.key(0xffe9, true);
    // Del
    VM?.key(0xffff, true);
    // Ctrl
    VM?.key(0xffe3, false);
    // Alt
    VM?.key(0xffe9, false);
    // Del
    VM?.key(0xffff, false);
});
elements.voteResetButton.addEventListener('click', ()=>VM?.startVote((0, _votexJs.VoteType).VoteReset));
elements.voteRebootButton.addEventListener('click', ()=>VM?.startVote((0, _votexJs.VoteType).VoteReboot));
elements.voteYesBtn.addEventListener('click', ()=>VM?.vote(true));
elements.voteNoBtn.addEventListener('click', ()=>VM?.vote(false));
// Login
let usernameClick = false;
const loginModal = new _bootstrap.Modal(elements.loginModal);
elements.loginModal.addEventListener('shown.bs.modal', ()=>elements.adminPassword.focus());
elements.username.addEventListener('click', ()=>{
    if (auth) return;
    if (!usernameClick) {
        usernameClick = true;
        setInterval(()=>usernameClick = false, 1000);
        return;
    }
    loginModal.show();
});
elements.loginButton.addEventListener('click', ()=>doLogin());
elements.adminPassword.addEventListener('keypress', (e)=>e.key === 'Enter' && doLogin());
elements.incorrectPasswordDismissBtn.addEventListener('click', ()=>elements.badPasswordAlert.style.display = 'none');
function doLogin() {
    let adminPass = elements.adminPassword.value;
    if (adminPass === '') return;
    VM?.login(adminPass);
    elements.adminPassword.value = '';
    let u = VM?.on('login', ()=>{
        u();
        loginModal.hide();
        elements.badPasswordAlert.style.display = 'none';
    });
    let _u = VM?.on('badpw', ()=>{
        _u();
        elements.badPasswordAlert.style.display = 'block';
    });
}
function onLogin(_rank, _perms) {
    rank = _rank;
    perms = _perms;
    elements.username.classList.remove('username-unregistered', 'username-registered');
    if (rank === (0, _permissionsJs.Rank).Admin) elements.username.classList.add('username-admin');
    if (rank === (0, _permissionsJs.Rank).Moderator) elements.username.classList.add('username-moderator');
    if (rank === (0, _permissionsJs.Rank).Registered) elements.username.classList.add('username-registered');
    elements.staffbtns.style.display = 'block';
    if (_perms.restore) elements.restoreBtn.style.display = 'inline-block';
    if (_perms.reboot) elements.rebootBtn.style.display = 'inline-block';
    if (_perms.bypassturn) {
        elements.bypassTurnBtn.style.display = 'inline-block';
        elements.endTurnBtn.style.display = 'inline-block';
        elements.clearQueueBtn.style.display = 'inline-block';
    }
    if (_rank === (0, _permissionsJs.Rank).Admin) {
        elements.qemuMonitorBtn.style.display = 'inline-block';
        elements.pauseTurnsBtn.style.display = 'inline-block';
        elements.ghostTurnBtn.style.display = 'inline-block';
    }
    if (_perms.xss) elements.xssCheckboxContainer.style.display = 'inline-block';
    if (_perms.forcevote) elements.forceVotePanel.style.display = 'block';
    if (rank !== (0, _permissionsJs.Rank).Registered) for (const user of users)userModOptions(user);
}
function userModOptions(user) {
    let tr = user.element;
    let td = tr.children[0];
    tr.classList.add('dropdown');
    td.classList.add('dropdown-toggle');
    td.setAttribute('data-bs-toggle', 'dropdown');
    td.setAttribute('role', 'button');
    td.setAttribute('aria-expanded', 'false');
    let ul = document.createElement('ul');
    ul.classList.add('dropdown-menu', 'dropdown-menu-dark', 'table-dark', 'text-light');
    if (perms.bypassturn) addUserDropdownItem(ul, (0, _i18N.TheI18n).GetString((0, _i18N.I18nStringKey).kVMButtons_EndTurn), ()=>VM.endTurn(user.user.username), 'mod-end-turn-btn');
    if (perms.ban) addUserDropdownItem(ul, (0, _i18N.TheI18n).GetString((0, _i18N.I18nStringKey).kAdminVMButtons_Ban), ()=>VM.ban(user.user.username), 'mod-ban-btn');
    if (perms.kick) addUserDropdownItem(ul, (0, _i18N.TheI18n).GetString((0, _i18N.I18nStringKey).kAdminVMButtons_Kick), ()=>VM.kick(user.user.username), 'mod-kick-btn');
    if (perms.rename) addUserDropdownItem(ul, (0, _i18N.TheI18n).GetString((0, _i18N.I18nStringKey).kVMButtons_ChangeUsername), ()=>{
        let newname = prompt((0, _i18N.TheI18n).GetString((0, _i18N.I18nStringKey).kVMPrompts_AdminChangeUsernamePrompt, user.user.username));
        if (!newname) return;
        VM.renameUser(user.user.username, newname);
    }, 'mod-rename-btn');
    if (perms.mute) {
        addUserDropdownItem(ul, (0, _i18N.TheI18n).GetString((0, _i18N.I18nStringKey).kAdminVMButtons_TempMute), ()=>VM.mute(user.user.username, (0, _muteStateJsDefault.default).Temp), 'mod-temp-mute-btn');
        addUserDropdownItem(ul, (0, _i18N.TheI18n).GetString((0, _i18N.I18nStringKey).kAdminVMButtons_IndefMute), ()=>VM.mute(user.user.username, (0, _muteStateJsDefault.default).Perma), 'mod-indef-mute-btn');
        addUserDropdownItem(ul, (0, _i18N.TheI18n).GetString((0, _i18N.I18nStringKey).kAdminVMButtons_Unmute), ()=>VM.mute(user.user.username, (0, _muteStateJsDefault.default).Unmuted), 'mod-unmute-btn');
    }
    if (perms.grabip) addUserDropdownItem(ul, (0, _i18N.TheI18n).GetString((0, _i18N.I18nStringKey).kAdminVMButtons_GetIP), async ()=>{
        let ip = await VM.getip(user.user.username);
        alert(ip);
    }, 'mod-get-ip-btn');
    tr.appendChild(ul);
}
function addUserDropdownItem(ul, text, func, classname) {
    let li = document.createElement('li');
    let a = document.createElement('a');
    a.href = '#';
    a.classList.add('dropdown-item', classname);
    a.innerHTML = text;
    a.addEventListener('click', ()=>func());
    li.appendChild(a);
    ul.appendChild(li);
}
// Admin buttons
elements.restoreBtn.addEventListener('click', ()=>window.confirm((0, _i18N.TheI18n).GetString((0, _i18N.I18nStringKey).kVMPrompts_AdminRestoreVMPrompt)) && VM?.restore());
elements.rebootBtn.addEventListener('click', ()=>VM?.reboot());
elements.clearQueueBtn.addEventListener('click', ()=>VM?.clearQueue());
elements.bypassTurnBtn.addEventListener('click', ()=>VM?.bypassTurn());
elements.endTurnBtn.addEventListener('click', ()=>{
    let user = VM?.getUsers().find((u)=>u.turn === 0);
    if (user) VM?.endTurn(user.username);
});
elements.forceVoteNoBtn.addEventListener('click', ()=>VM?.forceVote(false));
elements.forceVoteYesBtn.addEventListener('click', ()=>VM?.forceVote(true));
elements.pauseTurnsBtn.addEventListener('click', ()=>VM?.pauseTurns(turnsPaused));
elements.ghostTurnBtn.addEventListener('click', ()=>{
    w.collabvm.ghostTurn = !w.collabvm.ghostTurn;
    if (w.collabvm.ghostTurn) elements.ghostTurnBtnText.innerText = (0, _i18N.TheI18n).GetString((0, _i18N.I18nStringKey).kAdminVMButtons_GhostTurnOn);
    else elements.ghostTurnBtnText.innerText = (0, _i18N.TheI18n).GetString((0, _i18N.I18nStringKey).kAdminVMButtons_GhostTurnOff);
});
async function sendQEMUCommand() {
    if (!elements.qemuMonitorInput.value) return;
    let cmd = elements.qemuMonitorInput.value;
    elements.qemuMonitorOutput.innerHTML += `&gt; ${cmd}\n`;
    elements.qemuMonitorInput.value = '';
    let response = await VM?.qemuMonitor(cmd);
    elements.qemuMonitorOutput.innerHTML += `${response}\n`;
    elements.qemuMonitorOutput.scrollTop = elements.qemuMonitorOutput.scrollHeight;
}
elements.qemuMonitorSendBtn.addEventListener('click', ()=>sendQEMUCommand());
elements.qemuMonitorInput.addEventListener('keypress', (e)=>e.key === 'Enter' && sendQEMUCommand());
elements.osk.addEventListener('click', ()=>elements.oskContainer.classList.toggle('d-none'));
// Auth stuff
async function renderAuth() {
    if (auth === null) throw new Error('Cannot renderAuth when auth is null.');
    await auth.getAPIInformation();
    elements.accountDropdownUsername.innerText = (0, _i18N.TheI18n).GetString((0, _i18N.I18nStringKey).kNotLoggedIn);
    elements.accountDropdownMenuLink.style.display = 'block';
    if (!auth.info.registrationOpen) elements.accountRegisterButton.style.display = 'none';
    else elements.accountRegisterButton.style.display = 'block';
    elements.accountLoginButton.style.display = 'block';
    elements.accountSettingsButton.style.display = 'none';
    elements.accountLogoutButton.style.display = 'none';
    for (let element of document.querySelectorAll('[id^=accountRegisterCaptcha-], [id^=accountLoginCaptcha-], [id^=accountResetPasswordCaptcha-]')){
        hcaptcha.remove(element.parentElement.getAttribute('data-hcaptcha-widget-id'));
        element.remove();
    }
    for (let element of document.querySelectorAll('[id^=accountRegisterTurnstile-], [id^=accountLoginTurnstile-], [id^=accountResetPasswordTurnstile-]')){
        turnstile.remove(element.parentElement.getAttribute('data-turnstile-widget-id'));
        element.remove();
    }
    for (let element of document.querySelectorAll('[id^=accountRegisterRecaptcha-], [id^=accountLoginRecaptcha-], [id^=accountResetPasswordRecaptcha-]')){
        grecaptcha.reset(parseInt(element.parentElement.getAttribute('data-recaptcha-widget-id')));
        element.remove();
    }
    if (auth.info.hcaptcha?.required) {
        const hconfig = {
            sitekey: auth.info.hcaptcha.siteKey
        };
        let renderHcaptcha = ()=>{
            let uuid = Math.random().toString(36).substring(7);
            let accountRegisterCaptcha = document.createElement('div');
            accountRegisterCaptcha.id = `accountRegisterCaptcha-${uuid}`;
            elements.accountRegisterCaptchaContainer.appendChild(accountRegisterCaptcha);
            let accountLoginCaptcha = document.createElement('div');
            accountLoginCaptcha.id = `accountLoginCaptcha-${uuid}`;
            elements.accountLoginCaptchaContainer.appendChild(accountLoginCaptcha);
            let accountResetPasswordCaptcha = document.createElement('div');
            accountResetPasswordCaptcha.id = `accountResetPasswordCaptcha-${uuid}`;
            elements.accountResetPasswordCaptchaContainer.appendChild(accountResetPasswordCaptcha);
            const hCaptchaRegisterWidgetId = hcaptcha.render(accountRegisterCaptcha, hconfig);
            const hCaptchaLoginWidgetId = hcaptcha.render(accountLoginCaptcha, hconfig);
            const hCaptchaResetPasswordWidgetId = hcaptcha.render(accountResetPasswordCaptcha, hconfig);
            elements.accountRegisterCaptchaContainer.setAttribute('data-hcaptcha-widget-id', hCaptchaRegisterWidgetId);
            elements.accountLoginCaptchaContainer.setAttribute('data-hcaptcha-widget-id', hCaptchaLoginWidgetId);
            elements.accountResetPasswordCaptchaContainer.setAttribute('data-hcaptcha-widget-id', hCaptchaResetPasswordWidgetId);
        };
        if (typeof hcaptcha === 'undefined') {
            let script = document.createElement('script');
            script.src = 'https://js.hcaptcha.com/1/api.js?render=explicit&recaptchacompat=off&onload=hCaptchaLoad';
            window.hCaptchaLoad = renderHcaptcha;
            document.head.appendChild(script);
        } else renderHcaptcha();
    }
    if (auth.info?.turnstile?.required) {
        const turnstileConfig = {
            sitekey: auth.info.turnstile.siteKey
        };
        let renderTurnstile = ()=>{
            let uuid = Math.random().toString(36).substring(7);
            let accountRegisterTurnstile = document.createElement('div');
            accountRegisterTurnstile.id = `accountRegisterTurnstile-${uuid}`;
            elements.accountRegisterTurnstileContainer.appendChild(accountRegisterTurnstile);
            let accountLoginTurnstile = document.createElement('div');
            accountLoginTurnstile.id = `accountLoginTurnstile-${uuid}`;
            elements.accountLoginTurnstileContainer.appendChild(accountLoginTurnstile);
            let accountResetPasswordTurnstile = document.createElement('div');
            accountResetPasswordTurnstile.id = `accountResetPasswordTurnstile-${uuid}`;
            elements.accountResetPasswordTurnstileContainer.appendChild(accountResetPasswordTurnstile);
            const turnstileRegisterWidgetId = turnstile.render(accountRegisterTurnstile, turnstileConfig);
            const turnstileLoginWidgetId = turnstile.render(accountLoginTurnstile, turnstileConfig);
            const turnstileResetPasswordWidgetId = turnstile.render(accountResetPasswordTurnstile, turnstileConfig);
            elements.accountRegisterTurnstileContainer.setAttribute('data-turnstile-widget-id', turnstileRegisterWidgetId);
            elements.accountLoginTurnstileContainer.setAttribute('data-turnstile-widget-id', turnstileLoginWidgetId);
            elements.accountResetPasswordTurnstileContainer.setAttribute('data-turnstile-widget-id', turnstileResetPasswordWidgetId);
        };
        if (typeof turnstile === 'undefined') {
            let script = document.createElement('script');
            script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload=turnstileLoad';
            window.turnstileLoad = renderTurnstile;
            document.head.appendChild(script);
        } else renderTurnstile();
    }
    if (auth.info?.recaptcha?.required) {
        const recaptchaConfig = {
            sitekey: auth.info.recaptcha.siteKey
        };
        let renderRecaptcha = ()=>{
            let uuid = Math.random().toString(36).substring(7);
            let accountRegisterRecaptcha = document.createElement('div');
            accountRegisterRecaptcha.id = `accountRegisterRecaptcha-${uuid}`;
            elements.accountRegisterRecaptchaContainer.appendChild(accountRegisterRecaptcha);
            let accountLoginRecaptcha = document.createElement('div');
            accountLoginRecaptcha.id = `accountLoginRecaptcha-${uuid}`;
            elements.accountLoginRecaptchaContainer.appendChild(accountLoginRecaptcha);
            let accountResetPasswordRecaptcha = document.createElement('div');
            accountResetPasswordRecaptcha.id = `accountResetPasswordRecaptcha-${uuid}`;
            elements.accountResetPasswordRecaptchaContainer.appendChild(accountResetPasswordRecaptcha);
            const RecaptchaRegisterWidgetId = grecaptcha.render(accountRegisterRecaptcha, recaptchaConfig);
            const RecaptchaLoginWidgetId = grecaptcha.render(accountLoginRecaptcha, recaptchaConfig);
            const RecaptchaResetPasswordWidgetId = grecaptcha.render(accountResetPasswordRecaptcha, recaptchaConfig);
            elements.accountRegisterRecaptchaContainer.setAttribute('data-recaptcha-widget-id', RecaptchaRegisterWidgetId.toString());
            elements.accountLoginRecaptchaContainer.setAttribute('data-recaptcha-widget-id', RecaptchaLoginWidgetId.toString());
            elements.accountResetPasswordRecaptchaContainer.setAttribute('data-recaptcha-widget-id', RecaptchaResetPasswordWidgetId.toString());
        };
        if (typeof grecaptcha === 'undefined') {
            let script = document.createElement('script');
            script.src = 'https://www.google.com/recaptcha/api.js?render=explicit&onload=recaptchaLoad';
            window.recaptchaLoad = renderRecaptcha;
            document.head.appendChild(script);
        } else grecaptcha.ready(renderRecaptcha);
    }
    var token = localStorage.getItem('collabvm_session_' + new URL(auth.apiEndpoint).host);
    if (token) {
        var result = await auth.loadSession(token);
        if (result.success) loadAccount();
        else localStorage.removeItem('collabvm_session_' + new URL(auth.apiEndpoint).host);
    }
}
function loadAccount() {
    if (auth === null || auth.account === null) throw new Error('Cannot loadAccount when auth or auth.account is null.');
    elements.accountDropdownUsername.innerText = auth.account.username;
    elements.accountLoginButton.style.display = 'none';
    elements.accountRegisterButton.style.display = 'none';
    elements.accountSettingsButton.style.display = 'block';
    elements.accountLogoutButton.style.display = 'block';
    if (VM) VM.loginAccount(auth.account.sessionToken);
}
const accountModal = new _bootstrap.Modal(elements.accountModal);
elements.accountModalErrorDismiss.addEventListener('click', ()=>elements.accountModalError.style.display = 'none');
elements.accountModalSuccessDismiss.addEventListener('click', ()=>elements.accountModalSuccess.style.display = 'none');
elements.accountLoginButton.addEventListener('click', ()=>{
    elements.accountModalTitle.innerText = (0, _i18N.TheI18n).GetString((0, _i18N.I18nStringKey).kGeneric_Login);
    elements.accountRegisterSection.style.display = 'none';
    elements.accountVerifyEmailSection.style.display = 'none';
    elements.accountLoginSection.style.display = 'block';
    elements.accountSettingsSection.style.display = 'none';
    elements.accountResetPasswordSection.style.display = 'none';
    elements.accountResetPasswordVerifySection.style.display = 'none';
    accountModal.show();
});
elements.accountRegisterButton.addEventListener('click', ()=>{
    elements.accountModalTitle.innerText = (0, _i18N.TheI18n).GetString((0, _i18N.I18nStringKey).kGeneric_Register);
    elements.accountRegisterSection.style.display = 'block';
    elements.accountVerifyEmailSection.style.display = 'none';
    elements.accountLoginSection.style.display = 'none';
    elements.accountSettingsSection.style.display = 'none';
    elements.accountResetPasswordSection.style.display = 'none';
    elements.accountResetPasswordVerifySection.style.display = 'none';
    accountModal.show();
});
elements.accountSettingsButton.addEventListener('click', ()=>{
    elements.accountModalTitle.innerText = (0, _i18N.TheI18n).GetString((0, _i18N.I18nStringKey).kAccountModal_AccountSettings);
    elements.accountRegisterSection.style.display = 'none';
    elements.accountVerifyEmailSection.style.display = 'none';
    elements.accountLoginSection.style.display = 'none';
    elements.accountSettingsSection.style.display = 'block';
    elements.accountResetPasswordSection.style.display = 'none';
    elements.accountResetPasswordVerifySection.style.display = 'none';
    // Fill fields
    elements.accountSettingsUsername.value = auth.account.username;
    elements.accountSettingsEmail.value = auth.account.email;
    accountModal.show();
});
elements.accountLogoutButton.addEventListener('click', async ()=>{
    if (!auth?.account) return;
    await auth.logout();
    localStorage.removeItem('collabvm_session_' + new URL(auth.apiEndpoint).host);
    if (VM) closeVM();
    renderAuth();
});
elements.accountForgotPasswordButton.addEventListener('click', ()=>{
    elements.accountModalTitle.innerText = (0, _i18N.TheI18n).GetString((0, _i18N.I18nStringKey).kAccountModal_ResetPassword);
    elements.accountLoginSection.style.display = 'none';
    elements.accountResetPasswordSection.style.display = 'block';
});
// i dont know if theres a better place to put this
let accountBeingVerified;
elements.accountLoginForm.addEventListener('submit', async (e)=>{
    e.preventDefault();
    var hcaptchaToken = undefined;
    var hcaptchaID = undefined;
    if (auth.info.hcaptcha?.required) {
        hcaptchaID = elements.accountLoginCaptchaContainer.getAttribute('data-hcaptcha-widget-id');
        var response = hcaptcha.getResponse(hcaptchaID);
        if (response === '') {
            elements.accountModalErrorText.innerHTML = (0, _i18N.TheI18n).GetString((0, _i18N.I18nStringKey).kMissingCaptcha);
            elements.accountModalError.style.display = 'block';
            return false;
        }
        hcaptchaToken = response;
    }
    var turnstileToken = undefined;
    var turnstileID = undefined;
    if (auth.info.turnstile?.required) {
        turnstileID = elements.accountLoginTurnstileContainer.getAttribute('data-turnstile-widget-id');
        var response = turnstile.getResponse(turnstileID) || '';
        if (response === '') {
            elements.accountModalErrorText.innerHTML = (0, _i18N.TheI18n).GetString((0, _i18N.I18nStringKey).kMissingCaptcha);
            elements.accountModalError.style.display = 'block';
            return false;
        }
        turnstileToken = response;
    }
    var recaptchaToken = undefined;
    var recaptchaID = undefined;
    if (auth.info.recaptcha?.required) {
        recaptchaID = parseInt(elements.accountLoginRecaptchaContainer.getAttribute('data-recaptcha-widget-id'));
        var response = grecaptcha.getResponse(recaptchaID);
        if (response === '') {
            elements.accountModalErrorText.innerHTML = (0, _i18N.TheI18n).GetString((0, _i18N.I18nStringKey).kMissingCaptcha);
            elements.accountModalError.style.display = 'block';
            return false;
        }
        recaptchaToken = response;
    }
    var username = elements.accountLoginUsername.value;
    var password = elements.accountLoginPassword.value;
    var result = await auth.login(username, password, hcaptchaToken, turnstileToken, recaptchaToken);
    if (auth.info.hcaptcha?.required) hcaptcha.reset(hcaptchaID);
    if (auth.info.turnstile?.required) turnstile.reset(turnstileID);
    if (auth.info.recaptcha?.required) grecaptcha.reset(recaptchaID);
    if (result.success) {
        elements.accountLoginUsername.value = '';
        elements.accountLoginPassword.value = '';
        if (result.verificationRequired) {
            accountBeingVerified = result.username;
            elements.accountVerifyEmailText.innerText = (0, _i18N.TheI18n).GetString((0, _i18N.I18nStringKey).kAccountModal_VerifyText, result.email);
            elements.accountLoginSection.style.display = 'none';
            elements.accountVerifyEmailSection.style.display = 'block';
            return false;
        }
        localStorage.setItem('collabvm_session_' + new URL(auth.apiEndpoint).host, result.token);
        loadAccount();
        accountModal.hide();
    } else {
        elements.accountModalErrorText.innerHTML = result.error;
        elements.accountModalError.style.display = 'block';
    }
    return false;
});
elements.accountRegisterForm.addEventListener('submit', async (e)=>{
    e.preventDefault();
    var hcaptchaToken = undefined;
    var hcaptchaID = undefined;
    if (auth.info.hcaptcha?.required) {
        hcaptchaID = elements.accountRegisterCaptchaContainer.getAttribute('data-hcaptcha-widget-id');
        var response = hcaptcha.getResponse(hcaptchaID);
        if (response === '') {
            elements.accountModalErrorText.innerHTML = (0, _i18N.TheI18n).GetString((0, _i18N.I18nStringKey).kMissingCaptcha);
            elements.accountModalError.style.display = 'block';
            return false;
        }
        hcaptchaToken = response;
    }
    var turnstileToken = undefined;
    var turnstileID = undefined;
    if (auth.info.turnstile?.required) {
        turnstileID = elements.accountRegisterTurnstileContainer.getAttribute('data-turnstile-widget-id');
        var response = turnstile.getResponse(turnstileID) || '';
        if (response === '') {
            elements.accountModalErrorText.innerHTML = (0, _i18N.TheI18n).GetString((0, _i18N.I18nStringKey).kMissingCaptcha);
            elements.accountModalError.style.display = 'block';
            return false;
        }
        turnstileToken = response;
    }
    var recaptchaToken = undefined;
    var recaptchaID = undefined;
    if (auth.info.recaptcha?.required) {
        recaptchaID = parseInt(elements.accountRegisterRecaptchaContainer.getAttribute('data-recaptcha-widget-id'));
        var response = grecaptcha.getResponse(recaptchaID);
        if (response === '') {
            elements.accountModalErrorText.innerHTML = (0, _i18N.TheI18n).GetString((0, _i18N.I18nStringKey).kMissingCaptcha);
            elements.accountModalError.style.display = 'block';
            return false;
        }
        recaptchaToken = response;
    }
    var username = elements.accountRegisterUsername.value;
    var password = elements.accountRegisterPassword.value;
    var email = elements.accountRegisterEmail.value;
    var dob = (0, _dayjsDefault.default)(elements.accountRegisterDateOfBirth.valueAsDate);
    if (password !== elements.accountRegisterConfirmPassword.value) {
        elements.accountModalErrorText.innerHTML = (0, _i18N.TheI18n).GetString((0, _i18N.I18nStringKey).kPasswordsMustMatch);
        elements.accountModalError.style.display = 'block';
        return false;
    }
    var result = await auth.register(username, password, email, dob, hcaptchaToken, turnstileToken, recaptchaToken);
    if (auth.info.hcaptcha?.required) hcaptcha.reset(hcaptchaID);
    if (auth.info.turnstile?.required) turnstile.reset(turnstileID);
    if (auth.info.recaptcha?.required) grecaptcha.reset(recaptchaID);
    if (result.success) {
        elements.accountRegisterUsername.value = '';
        elements.accountRegisterEmail.value = '';
        elements.accountRegisterPassword.value = '';
        elements.accountRegisterConfirmPassword.value = '';
        elements.accountRegisterDateOfBirth.value = '';
        if (result.verificationRequired) {
            accountBeingVerified = result.username;
            elements.accountVerifyEmailText.innerText = (0, _i18N.TheI18n).GetString((0, _i18N.I18nStringKey).kAccountModal_VerifyText, result.email);
            elements.accountRegisterSection.style.display = 'none';
            elements.accountVerifyEmailSection.style.display = 'block';
            return false;
        }
        localStorage.setItem('collabvm_session_' + new URL(auth.apiEndpoint).host, result.sessionToken);
        await auth.loadSession(result.sessionToken);
        loadAccount();
        accountModal.hide();
    } else {
        elements.accountModalErrorText.innerHTML = result.error;
        elements.accountModalError.style.display = 'block';
    }
    return false;
});
elements.accountVerifyEmailForm.addEventListener('submit', async (e)=>{
    e.preventDefault();
    var username = accountBeingVerified;
    var code = elements.accountVerifyEmailCode.value;
    var password = elements.accountVerifyEmailPassword.value;
    var result = await auth.verifyEmail(username, password, code);
    if (result.success) {
        elements.accountVerifyEmailCode.value = '';
        elements.accountVerifyEmailPassword.value = '';
        localStorage.setItem('collabvm_session_' + new URL(auth.apiEndpoint).host, result.sessionToken);
        await auth.loadSession(result.sessionToken);
        loadAccount();
        accountModal.hide();
    } else {
        elements.accountModalErrorText.innerHTML = result.error;
        elements.accountModalError.style.display = 'block';
    }
    return false;
});
elements.accountSettingsForm.addEventListener('submit', async (e)=>{
    e.preventDefault();
    var oldUsername = auth.account.username;
    var oldEmail = auth.account.email;
    var username = elements.accountSettingsUsername.value === auth.account.username ? undefined : elements.accountSettingsUsername.value;
    var email = elements.accountSettingsEmail.value === auth.account.email ? undefined : elements.accountSettingsEmail.value;
    var password = elements.accountSettingsNewPassword.value === '' ? undefined : elements.accountSettingsNewPassword.value;
    var currentPassword = elements.accountSettingsCurrentPassword.value;
    if (password && password !== elements.accountSettingsConfirmNewPassword.value) {
        elements.accountModalErrorText.innerHTML = (0, _i18N.TheI18n).GetString((0, _i18N.I18nStringKey).kPasswordsMustMatch);
        elements.accountModalError.style.display = 'block';
        return false;
    }
    localStorage.setItem('collabvm-hide-flag', JSON.stringify(elements.hideFlagCheckbox.checked));
    if (!password && !email && !username) {
        accountModal.hide();
        return false;
    }
    var result = await auth.updateAccount(currentPassword, email, username, password);
    if (result.success) {
        elements.accountSettingsNewPassword.value = '';
        elements.accountSettingsConfirmNewPassword.value = '';
        elements.accountSettingsCurrentPassword.value = '';
        if (result.verificationRequired) {
            renderAuth();
            accountBeingVerified = username ?? oldUsername;
            elements.accountVerifyEmailText.innerText = (0, _i18N.TheI18n).GetString((0, _i18N.I18nStringKey).kAccountModal_VerifyText, email ?? oldEmail);
            elements.accountSettingsSection.style.display = 'none';
            elements.accountVerifyEmailSection.style.display = 'block';
            return false;
        } else if (result.sessionExpired) {
            accountModal.hide();
            localStorage.removeItem('collabvm_session_' + new URL(auth.apiEndpoint).host);
            if (VM) closeVM();
            renderAuth();
        } else accountModal.hide();
    } else {
        elements.accountModalErrorText.innerHTML = result.error;
        elements.accountModalError.style.display = 'block';
    }
    return false;
});
let resetPasswordUsername;
let resetPasswordEmail;
elements.accountResetPasswordForm.addEventListener('submit', async (e)=>{
    e.preventDefault();
    var hcaptchaToken = undefined;
    var hcaptchaID = undefined;
    if (auth.info.hcaptcha?.required) {
        hcaptchaID = elements.accountResetPasswordCaptchaContainer.getAttribute('data-hcaptcha-widget-id');
        var response = hcaptcha.getResponse(hcaptchaID);
        if (response === '') {
            elements.accountModalErrorText.innerHTML = (0, _i18N.TheI18n).GetString((0, _i18N.I18nStringKey).kMissingCaptcha);
            elements.accountModalError.style.display = 'block';
            return false;
        }
        hcaptchaToken = response;
    }
    var turnstileToken = undefined;
    var turnstileID = undefined;
    if (auth.info.turnstile?.required) {
        turnstileID = elements.accountResetPasswordTurnstileContainer.getAttribute('data-turnstile-widget-id');
        var response = turnstile.getResponse(turnstileID) || '';
        if (response === '') {
            elements.accountModalErrorText.innerHTML = (0, _i18N.TheI18n).GetString((0, _i18N.I18nStringKey).kMissingCaptcha);
            elements.accountModalError.style.display = 'block';
            return false;
        }
        turnstileToken = response;
    }
    var recaptchaToken = undefined;
    var recaptchaID = undefined;
    if (auth.info.recaptcha?.required) {
        recaptchaID = parseInt(elements.accountResetPasswordRecaptchaContainer.getAttribute('data-recaptcha-widget-id'));
        var response = grecaptcha.getResponse(recaptchaID);
        if (response === '') {
            elements.accountModalErrorText.innerHTML = (0, _i18N.TheI18n).GetString((0, _i18N.I18nStringKey).kMissingCaptcha);
            elements.accountModalError.style.display = 'block';
            return false;
        }
        recaptchaToken = response;
    }
    var username = elements.accountResetPasswordUsername.value;
    var email = elements.accountResetPasswordEmail.value;
    var result = await auth.sendPasswordResetEmail(username, email, hcaptchaToken, turnstileToken, recaptchaToken);
    if (auth.info.hcaptcha?.required) hcaptcha.reset(hcaptchaID);
    if (auth.info.turnstile?.required) turnstile.reset(turnstileID);
    if (auth.info.recaptcha?.required) grecaptcha.reset(recaptchaID);
    if (result.success) {
        resetPasswordUsername = username;
        resetPasswordEmail = email;
        elements.accountResetPasswordUsername.value = '';
        elements.accountResetPasswordEmail.value = '';
        elements.accountVerifyPasswordResetText.innerText = (0, _i18N.TheI18n).GetString((0, _i18N.I18nStringKey).kAccountModal_VerifyPasswordResetText, email);
        elements.accountResetPasswordSection.style.display = 'none';
        elements.accountResetPasswordVerifySection.style.display = 'block';
    } else {
        elements.accountModalErrorText.innerHTML = result.error;
        elements.accountModalError.style.display = 'block';
    }
    return false;
});
elements.accountResetPasswordVerifyForm.addEventListener('submit', async (e)=>{
    e.preventDefault();
    var code = elements.accountResetPasswordCode.value;
    var password = elements.accountResetPasswordNewPassword.value;
    if (password !== elements.accountResetPasswordConfirmNewPassword.value) {
        elements.accountModalErrorText.innerHTML = (0, _i18N.TheI18n).GetString((0, _i18N.I18nStringKey).kPasswordsMustMatch);
        elements.accountModalError.style.display = 'block';
        return false;
    }
    var result = await auth.resetPassword(resetPasswordUsername, resetPasswordEmail, code, password);
    if (result.success) {
        elements.accountResetPasswordCode.value = '';
        elements.accountResetPasswordNewPassword.value = '';
        elements.accountResetPasswordConfirmNewPassword.value = '';
        elements.accountModalSuccessText.innerHTML = (0, _i18N.TheI18n).GetString((0, _i18N.I18nStringKey).kAccountModal_PasswordResetSuccess);
        elements.accountModalSuccess.style.display = 'block';
        elements.accountResetPasswordVerifySection.style.display = 'none';
        elements.accountLoginSection.style.display = 'block';
    } else {
        elements.accountModalErrorText.innerHTML = result.error;
        elements.accountModalError.style.display = 'block';
    }
    return false;
});
let theme = new (0, _themeJs.ThemeMgr)((0, _i18N.TheI18n));
// Public API
w.collabvm = {
    openVM: openVM,
    closeVM: closeVM,
    loadList: loadList,
    multicollab: multicollab,
    getVM: ()=>VM,
    ghostTurn: false
};
// Multicollab will stay in the global scope for backwards compatibility
w.multicollab = multicollab;
// Same goes for GetAdmin
w.GetAdmin = ()=>{
    if (VM === null) return;
    return {
        adminInstruction: (...args)=>{
            args.unshift('admin');
            VM?.send(...args);
        },
        restore: ()=>VM.restore(),
        reboot: ()=>VM.reboot(),
        clearQueue: ()=>VM.clearQueue(),
        bypassTurn: ()=>VM.bypassTurn(),
        endTurn: (username)=>VM.endTurn(username),
        ban: (username)=>VM.ban(username),
        kick: (username)=>VM.kick(username),
        renameUser: (oldname, newname)=>VM.renameUser(oldname, newname),
        mute: (username, state)=>VM.mute(username, state),
        getip: (username)=>VM.getip(username),
        qemuMonitor: (cmd)=>{
            VM?.qemuMonitor(cmd);
            return;
        },
        globalXss: (msg)=>VM.xss(msg),
        forceVote: (result)=>VM.forceVote(result)
    };
};
// more backwards compatibility
w.cvmEvents = {
    on: (event, cb)=>{
        if (VM === null) return;
        VM.on('message', (...args)=>cb(...args));
    }
};
w.VMName = null;
document.addEventListener('DOMContentLoaded', async ()=>{
    // Initalize the i18n system
    await (0, _i18N.TheI18n).Init();
    (0, _i18N.TheI18n).on('languageChanged', (lang)=>{
        // Update all dynamic text
        if (VM) {
            document.title = (0, _util.Format)('{0} - {1}', VM.getNode(), (0, _i18N.TheI18n).GetString((0, _i18N.I18nStringKey).kGeneric_CollabVM));
            if (turn !== -1) {
                if (turn === 0) elements.turnstatus.innerText = (0, _i18N.TheI18n).GetString((0, _i18N.I18nStringKey).kVM_TurnTimeTimer, turnTimer);
                else elements.turnstatus.innerText = (0, _i18N.TheI18n).GetString((0, _i18N.I18nStringKey).kVM_WaitingTurnTimer, turnTimer);
                elements.turnBtnText.innerText = (0, _i18N.TheI18n).GetString((0, _i18N.I18nStringKey).kVMButtons_EndTurn);
            } else elements.turnBtnText.innerText = (0, _i18N.TheI18n).GetString((0, _i18N.I18nStringKey).kVMButtons_TakeTurn);
            if (voteStatus) {
                elements.voteTimeText.innerText = (0, _i18N.TheI18n).GetString((0, _i18N.I18nStringKey).kVM_VoteTimer, voteTimer);
                elements.voteHeaderText.innerText = (0, _i18N.TheI18n).GetString((0, _i18N.I18nStringKey).kVM_VoteTitle, getVoteAction(voteStatus));
            }
        } else document.title = (0, _i18N.TheI18n).GetString((0, _i18N.I18nStringKey).kGeneric_CollabVM);
        if (!auth || !auth.account) elements.accountDropdownUsername.innerText = (0, _i18N.TheI18n).GetString((0, _i18N.I18nStringKey).kNotLoggedIn);
        if (w.collabvm.ghostTurn) elements.ghostTurnBtnText.innerText = (0, _i18N.TheI18n).GetString((0, _i18N.I18nStringKey).kAdminVMButtons_GhostTurnOn);
        else elements.ghostTurnBtnText.innerText = (0, _i18N.TheI18n).GetString((0, _i18N.I18nStringKey).kAdminVMButtons_GhostTurnOff);
        for (const user of users)if (user.user.countryCode !== null) user.flagElement.title = (0, _i18N.TheI18n).getCountryName(user.user.countryCode);
    });
    // Load theme
    theme.init();
    // Initialize authentication if enabled
    if ((0, _configJsonDefault.default).Auth.Enabled) {
        auth = new (0, _authManagerJsDefault.default)((0, _configJsonDefault.default).Auth.APIEndpoint);
        renderAuth();
    }
    var hideFlag = JSON.parse(localStorage.getItem('collabvm-hide-flag'));
    if (hideFlag === null) hideFlag = false;
    elements.hideFlagCheckbox.checked = hideFlag;
    document.title = (0, _i18N.TheI18n).GetString((0, _i18N.I18nStringKey).kGeneric_CollabVM);
    // Load all VMs
    loadList();
    // Welcome modal
    let welcomeModal = new _bootstrap.Modal(document.getElementById('welcomeModal'));
    let welcomeModalVersion = window.localStorage.getItem((0, _configJsonDefault.default).WelcomeModalLocalStorageKey);
    if (welcomeModalVersion !== (0, _configJsonDefault.default).WelcomeModalVersion) {
        let welcomeModalDismissBtn = document.getElementById('welcomeModalDismiss');
        welcomeModalDismissBtn.addEventListener('click', ()=>{
            window.localStorage.setItem((0, _configJsonDefault.default).WelcomeModalLocalStorageKey, (0, _configJsonDefault.default).WelcomeModalVersion);
        }, {
            once: true
        });
        welcomeModalDismissBtn.disabled = true;
        welcomeModal.show();
        setTimeout(()=>{
            welcomeModalDismissBtn.disabled = false;
        }, 5000);
    }
    elements.rulesBtn.addEventListener('click', ()=>welcomeModal.show());
});

},{"./protocol/CollabVMClient.js":"bqIRy","../../config.json":"gftTB","./protocol/Permissions.js":"7RX6R","simple-keyboard":"k1vpP","./keyboard":"azIsI","simple-keyboard/build/css/index.css":"3BuqE","bootstrap":"hjCRY","./protocol/MuteState.js":"l9T3F","./i18n":"XesfG","./util":"lvd4m","./AuthManager.js":"hLEFX","dayjs":"7jGxJ","dompurify":"1IHUz","./iaos/iaos.js":"QCduq","../../collab-vm-1.2-binary-protocol/src/votex.js":"9l40Z","./fontawesome.js":"5qw8m","./theme.js":"7TAJc","@parcel/transformer-js/src/esmodule-helpers.js":"jnFvT"}],"bqIRy":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
var _nanoevents = require("nanoevents");
var _guacutilsJs = require("./Guacutils.js");
var _userJs = require("./User.js");
var _permissionsJs = require("./Permissions.js");
var _mouseJs = require("./mouse.js");
var _mouseJsDefault = parcelHelpers.interopDefault(_mouseJs);
var _keyboardJs = require("../keyboard.js");
var _keyboardJsDefault = parcelHelpers.interopDefault(_keyboardJs);
var _msgpackr = require("msgpackr");
// TODO: Properly workspaceify this
var _indexJs = require("../../../collab-vm-1.2-binary-protocol/src/index.js");
const w = window;
var SpecialTurnTimes = /*#__PURE__*/ function(SpecialTurnTimes) {
    SpecialTurnTimes[SpecialTurnTimes["OneUser"] = 2147483647] = "OneUser";
    SpecialTurnTimes[SpecialTurnTimes["Paused"] = 2147483646] = "Paused";
    return SpecialTurnTimes;
}(SpecialTurnTimes || {});
const DefaultCapabilities = [
    'bin',
    'iaos',
    'votex'
];
class CollabVMClient {
    // Fields
    socket;
    canvas;
    // A secondary canvas that is not scaled
    unscaledCanvas;
    canvasScale = {
        width: 0,
        height: 0
    };
    actualScreenSize = {
        width: 0,
        height: 0
    };
    unscaledCtx;
    ctx;
    url;
    connectedToVM = false;
    users = [];
    username = null;
    mouse = new (0, _mouseJsDefault.default)();
    rank = (0, _permissionsJs.Rank).Unregistered;
    perms = new (0, _permissionsJs.Permissions)(0);
    currentVote = null;
    node = null;
    auth = false;
    enabledCapabilities = [];
    // events that are used internally and not exposed
    internalEmitter;
    // public events
    publicEmitter;
    unsubscribeCallbacks = [];
    constructor(url){
        // Save the URL
        this.url = url;
        // Create the events
        this.internalEmitter = (0, _nanoevents.createNanoEvents)();
        this.publicEmitter = (0, _nanoevents.createNanoEvents)();
        // Create the canvas
        this.canvas = document.createElement('canvas');
        this.unscaledCanvas = document.createElement('canvas');
        // Set tab index so it can be focused
        this.canvas.tabIndex = -1;
        // Get the 2D context
        this.ctx = this.canvas.getContext('2d');
        this.unscaledCtx = this.unscaledCanvas.getContext('2d');
        // Bind canvas click
        this.canvas.addEventListener('click', (e)=>{
            if (this.users.find((u)=>u.username === this.username)?.turn === -1) this.turn(true);
        });
        // Bind keyboard and mouse
        this.canvas.addEventListener('mousedown', (e)=>{
            if (!this.shouldSendInput()) return;
            this.mouse.initFromMouseEvent(e);
            this.sendmouse(this.mouse.x, this.mouse.y, this.mouse.makeMask());
        }, {
            capture: true
        });
        this.canvas.addEventListener('mouseup', (e)=>{
            if (!this.shouldSendInput()) return;
            this.mouse.initFromMouseEvent(e);
            this.sendmouse(this.mouse.x, this.mouse.y, this.mouse.makeMask());
        }, {
            capture: true
        });
        this.canvas.addEventListener('mousemove', (e)=>{
            if (!this.shouldSendInput()) return;
            this.mouse.initFromMouseEvent(e);
            this.sendmouse(this.mouse.x, this.mouse.y, this.mouse.makeMask());
        }, {
            capture: true
        });
        this.canvas.addEventListener('keydown', (e)=>{
            e.preventDefault();
            if (!this.shouldSendInput()) return;
            let keysym = (0, _keyboardJsDefault.default)(e.keyCode, e.key, e.location);
            if (keysym === null) return;
            this.key(keysym, true);
        }, {
            capture: true
        });
        this.canvas.addEventListener('keyup', (e)=>{
            e.preventDefault();
            if (!this.shouldSendInput()) return;
            let keysym = (0, _keyboardJsDefault.default)(e.keyCode, e.key, e.location);
            if (keysym === null) return;
            this.key(keysym, false);
        }, {
            capture: true
        });
        this.canvas.addEventListener('wheel', (ev)=>{
            ev.preventDefault();
            if (!this.shouldSendInput()) return;
            this.mouse.initFromWheelEvent(ev);
            this.sendmouse(this.mouse.x, this.mouse.y, this.mouse.makeMask());
            // this is a very, very ugly hack but it seems to work so /shrug
            if (this.mouse.scrollUp) this.mouse.scrollUp = false;
            else if (this.mouse.scrollDown) this.mouse.scrollDown = false;
            this.sendmouse(this.mouse.x, this.mouse.y, this.mouse.makeMask());
        }, {
            capture: true
        });
        window.addEventListener('resize', (e)=>this.onWindowResize(e));
        this.canvas.addEventListener('contextmenu', (e)=>e.preventDefault());
        // Create the WebSocket
        this.socket = new WebSocket(url, 'guacamole');
        this.socket.binaryType = 'arraybuffer';
        // Add the event listeners
        this.socket.addEventListener('open', ()=>this.onOpen());
        this.socket.addEventListener('message', (event)=>this.onMessage(event));
        this.socket.addEventListener('close', ()=>this.publicEmitter.emit('close'));
    }
    // Fires when the WebSocket connection is opened
    onOpen() {
        this.internalEmitter.emit('open');
    }
    onBinaryMessage(data) {
        let msg;
        try {
            msg = _msgpackr.decode(data);
        } catch  {
            console.error('Server sent invalid binary message');
            return;
        }
        if (msg.type === undefined) return;
        switch(msg.type){
            case (0, _indexJs.CollabVMProtocolMessageType).rect:
                {
                    if (!msg.rect || msg.rect.x === undefined || msg.rect.y === undefined || msg.rect.data === undefined) return;
                    let blob = new Blob([
                        new Uint8Array(msg.rect.data)
                    ], {
                        type: 'image/jpeg'
                    });
                    let url = URL.createObjectURL(blob);
                    let img = new Image();
                    img.addEventListener('load', ()=>{
                        this.loadRectangle(img, msg.rect.x, msg.rect.y);
                        URL.revokeObjectURL(url);
                    });
                    img.src = url;
                    break;
                }
            case (0, _indexJs.CollabVMProtocolMessageType).iaosAdvertisement:
                if (!msg.iaosAdvertisement || msg.iaosAdvertisement.api === undefined || msg.iaosAdvertisement.mediaKindSupported === undefined) return;
                this.publicEmitter.emit('iaosAdvertisement', msg.iaosAdvertisement.api, msg.iaosAdvertisement.mediaKindSupported);
                break;
            case (0, _indexJs.CollabVMProtocolMessageType).iaosMediaChanged:
                if (!msg.iaosMediaChanged || msg.iaosMediaChanged.username === undefined || msg.iaosMediaChanged.mediaKind === undefined) return;
                this.publicEmitter.emit('iaosMediaChanged', msg.iaosMediaChanged.username, msg.iaosMediaChanged.mediaKind, msg.iaosMediaChanged.ejected, msg.iaosMediaChanged.mediaName);
                break;
            case (0, _indexJs.CollabVMProtocolMessageType).voteStatus:
                {
                    if (!msg.voteStatus) return;
                    let e = {
                        started: msg.voteStatus.started,
                        voteType: msg.voteStatus.voteType,
                        voteIntentStr: msg.voteStatus.voteIntentStr,
                        voteTime: msg.voteStatus.voteTime,
                        startedByUser: msg.voteStatus.startedByUser,
                        yesVotes: msg.voteStatus.yesVotes,
                        noVotes: msg.voteStatus.noVotes,
                        yesCount: msg.voteStatus.yesVotes.length,
                        noCount: msg.voteStatus.noVotes.length,
                        data: msg.voteStatus.data
                    };
                    this.currentVote = e;
                    this.publicEmitter.emit('vote', e);
                    break;
                }
            case (0, _indexJs.CollabVMProtocolMessageType).voteEnded:
                if (!msg.voteEnded) return;
                this.currentVote = null;
                this.publicEmitter.emit('voteend', {
                    voteType: msg.voteEnded.voteType,
                    voteIntentStr: msg.voteEnded.voteIntentStr,
                    voteSucceeded: msg.voteEnded.voteSucceeded
                });
                break;
            case (0, _indexJs.CollabVMProtocolMessageType).voteStartFailed:
                if (!msg.voteStartFailed) return;
                this.publicEmitter.emit('votestarterr', msg.voteStartFailed.error, msg.voteStartFailed.cooldownTime);
                break;
            case (0, _indexJs.CollabVMProtocolMessageType).votesEnabled:
                if (!msg.votesEnabled) return;
                this.publicEmitter.emit('votesenabled', msg.votesEnabled.votesEnabled.indexOf((0, _indexJs.VoteType).VoteReset) !== -1, msg.votesEnabled.votesEnabled.indexOf((0, _indexJs.VoteType).VoteReboot) !== -1);
        }
    }
    // Fires on WebSocket message
    onMessage(event) {
        if (event.data instanceof ArrayBuffer) {
            this.onBinaryMessage(event.data);
            return;
        }
        let msgArr;
        try {
            msgArr = _guacutilsJs.decode(event.data);
        } catch (e) {
            console.error(`Server sent invalid message (${e})`);
            return;
        }
        this.publicEmitter.emit('message', ...msgArr);
        switch(msgArr[0]){
            case 'nop':
                // Send a NOP back
                this.send('nop');
                break;
            case 'cap':
                // Save capabilities
                this.enabledCapabilities = msgArr.slice(1);
                break;
            case 'list':
                // pass msgarr to the emitter for processing by list()
                this.internalEmitter.emit('list', msgArr.slice(1));
                break;
            case 'connect':
                this.connectedToVM = msgArr[1] === '1';
                this.internalEmitter.emit('connect', this.connectedToVM);
                if (this.enabledCapabilities.indexOf('votex') === -1) this.publicEmitter.emit('votesenabled', msgArr[3] === '1', false);
                break;
            case 'size':
                if (msgArr[1] !== '0') return;
                this.recalculateCanvasScale(parseInt(msgArr[2]), parseInt(msgArr[3]));
                this.unscaledCanvas.width = this.actualScreenSize.width;
                this.unscaledCanvas.height = this.actualScreenSize.height;
                this.canvas.width = this.canvasScale.width;
                this.canvas.height = this.canvasScale.height;
                break;
            case 'png':
                {
                    // Despite the opcode name, this is actually JPEG, because old versions of the server used PNG and yknow backwards compatibility
                    let img = new Image();
                    var x = parseInt(msgArr[3]);
                    var y = parseInt(msgArr[4]);
                    img.addEventListener('load', ()=>{
                        this.loadRectangle(img, x, y);
                    });
                    img.src = 'data:image/jpeg;base64,' + msgArr[5];
                    break;
                }
            case 'chat':
                for(let i = 1; i < msgArr.length; i += 2)this.publicEmitter.emit('chat', msgArr[i], msgArr[i + 1]);
                break;
            case 'adduser':
                for(let i = 2; i < msgArr.length; i += 2){
                    let _user = this.users.find((u)=>u.username === msgArr[i]);
                    if (_user !== undefined) _user.rank = parseInt(msgArr[i + 1]);
                    else {
                        _user = new (0, _userJs.User)(msgArr[i], parseInt(msgArr[i + 1]));
                        this.users.push(_user);
                    }
                    this.publicEmitter.emit('adduser', _user);
                }
                break;
            case 'remuser':
                for(let i = 2; i < msgArr.length; i++){
                    let _user = this.users.find((u)=>u.username === msgArr[i]);
                    if (_user === undefined) continue;
                    this.users.splice(this.users.indexOf(_user), 1);
                    this.publicEmitter.emit('remuser', _user);
                }
                break;
            case 'rename':
                {
                    let selfrename = false;
                    let oldusername = null;
                    // We've been renamed
                    if (msgArr[1] === '0') {
                        selfrename = true;
                        oldusername = this.username;
                        // msgArr[2] is the status of the rename
                        // Anything other than 0 is an error, however the server will still rename us to a guest name
                        switch(msgArr[2]){
                            case '1':
                                // The username we wanted was taken
                                this.publicEmitter.emit('renamestatus', 'taken');
                                break;
                            case '2':
                                // The username we wanted was invalid
                                this.publicEmitter.emit('renamestatus', 'invalid');
                                break;
                            case '3':
                                // The username we wanted is blacklisted
                                this.publicEmitter.emit('renamestatus', 'blacklisted');
                                break;
                        }
                        this.username = msgArr[3];
                    } else oldusername = msgArr[2];
                    let _user = this.users.find((u)=>u.username === oldusername);
                    if (_user) _user.username = msgArr[3];
                    this.publicEmitter.emit('rename', oldusername, msgArr[3], selfrename);
                    break;
                }
            case 'turn':
                {
                    // Reset all turn data
                    for (let user of this.users)user.turn = -1;
                    let turnTime = parseInt(msgArr[1]);
                    let queuedUsers = parseInt(msgArr[2]);
                    if (queuedUsers === 0) {
                        this.publicEmitter.emit('turn', {
                            paused: turnTime == 2147483646,
                            soleUser: false,
                            user: null,
                            queue: [],
                            turnTime: null,
                            queueTime: null
                        });
                        return;
                    }
                    let currentTurn = this.users.find((u)=>u.username === msgArr[3]);
                    currentTurn.turn = 0;
                    let queue = [];
                    if (queuedUsers > 1) for(let i = 1; i < queuedUsers; i++){
                        let user = this.users.find((u)=>u.username === msgArr[i + 3]);
                        queue.push(user);
                        user.turn = i;
                    }
                    this.publicEmitter.emit('turn', {
                        paused: turnTime == 2147483646,
                        soleUser: turnTime == 2147483647,
                        user: currentTurn,
                        queue: queue,
                        turnTime: currentTurn.username === this.username ? turnTime : null,
                        queueTime: queue.some((u)=>u.username === this.username) ? parseInt(msgArr[msgArr.length - 1]) : null
                    });
                    break;
                }
            case 'vote':
                {
                    let started = false;
                    switch(msgArr[1]){
                        case '0':
                            // Vote started
                            started = true;
                        case '1':
                            // Vote updated
                            let timeToEnd = parseInt(msgArr[2]);
                            let yesVotes = parseInt(msgArr[3]);
                            let noVotes = parseInt(msgArr[4]);
                            // Some server implementations dont send data for status 0, and some do
                            if (Number.isNaN(timeToEnd)) timeToEnd = 0;
                            if (Number.isNaN(yesVotes)) yesVotes = 0;
                            if (Number.isNaN(noVotes)) noVotes = 0;
                            this.currentVote = {
                                started,
                                voteType: (0, _indexJs.VoteType).VoteReset,
                                voteIntentStr: 'reset the VM',
                                voteTime: timeToEnd / 1000,
                                startedByUser: null,
                                yesVotes: null,
                                noVotes: null,
                                yesCount: yesVotes,
                                noCount: noVotes
                            };
                            this.publicEmitter.emit('vote', this.currentVote);
                            break;
                        case '2':
                            // Vote ended
                            this.currentVote = null;
                            this.publicEmitter.emit('voteend', {
                                voteType: (0, _indexJs.VoteType).VoteReset,
                                voteIntentStr: 'reset the VM',
                                voteSucceeded: null
                            });
                            break;
                        case '3':
                            // Cooldown
                            this.publicEmitter.emit('votestarterr', 'cooldown', parseInt(msgArr[2]));
                            break;
                    }
                    break;
                }
            // auth stuff
            case 'auth':
                this.publicEmitter.emit('auth', msgArr[1]);
                this.auth = true;
                break;
            case 'login':
                if (msgArr[1] === '1') {
                    this.rank = (0, _permissionsJs.Rank).Registered;
                    this.publicEmitter.emit('login', (0, _permissionsJs.Rank).Registered, new (0, _permissionsJs.Permissions)(0));
                }
                this.publicEmitter.emit('accountlogin', msgArr[1] === '1');
                break;
            case 'admin':
                switch(msgArr[1]){
                    case '0':
                        // Login
                        switch(msgArr[2]){
                            case '0':
                                this.publicEmitter.emit('badpw');
                                return;
                            case '1':
                                this.perms.set(65535);
                                this.rank = (0, _permissionsJs.Rank).Admin;
                                break;
                            case '3':
                                this.perms.set(parseInt(msgArr[3]));
                                this.rank = (0, _permissionsJs.Rank).Moderator;
                                break;
                        }
                        this.publicEmitter.emit('login', this.rank, this.perms);
                        break;
                    case '19':
                        // IP
                        this.internalEmitter.emit('ip', msgArr[2], msgArr[3]);
                        break;
                    case '2':
                        // QEMU
                        this.internalEmitter.emit('qemu', msgArr[2]);
                        break;
                }
                break;
            case 'flag':
                for(let i = 1; i < msgArr.length; i += 2){
                    let user = this.users.find((u)=>u.username === msgArr[i]);
                    if (user) user.countryCode = msgArr[i + 1];
                }
                this.publicEmitter.emit('flag');
                break;
        }
    }
    loadRectangle(img, x, y) {
        if (this.actualScreenSize.width !== this.canvasScale.width || this.actualScreenSize.height !== this.canvasScale.height) this.unscaledCtx.drawImage(img, x, y);
        // Scale the image to the canvas
        this.ctx.drawImage(img, 0, 0, img.width, img.height, x / this.actualScreenSize.width * this.canvas.width, y / this.actualScreenSize.height * this.canvas.height, img.width / this.actualScreenSize.width * this.canvas.width, img.height / this.actualScreenSize.height * this.canvas.height);
    }
    onWindowResize(e) {
        if (!this.connectedToVM) return;
        // If the canvas is the same size as the screen, don't bother redrawing
        if (window.innerWidth >= this.actualScreenSize.width && this.canvas.width === this.actualScreenSize.width) return;
        if (this.actualScreenSize.width === this.canvasScale.width && this.actualScreenSize.height === this.canvasScale.height) this.unscaledCtx.drawImage(this.canvas, 0, 0);
        this.recalculateCanvasScale(this.actualScreenSize.width, this.actualScreenSize.height);
        this.canvas.width = this.canvasScale.width;
        this.canvas.height = this.canvasScale.height;
        this.ctx.drawImage(this.unscaledCanvas, 0, 0, this.actualScreenSize.width, this.actualScreenSize.height, 0, 0, this.canvas.width, this.canvas.height);
    }
    recalculateCanvasScale(width, height) {
        this.actualScreenSize.width = width;
        this.actualScreenSize.height = height;
        // If the screen is bigger than the canvas, don't downscale
        if (window.innerWidth >= this.actualScreenSize.width) {
            this.canvasScale.width = this.actualScreenSize.width;
            this.canvasScale.height = this.actualScreenSize.height;
        } else {
            // If the canvas is bigger than the screen, downscale
            this.canvasScale.width = window.innerWidth;
            this.canvasScale.height = window.innerWidth / this.actualScreenSize.width * this.actualScreenSize.height;
        }
    }
    async WaitForOpen() {
        return new Promise((res)=>{
            // TODO: should probably reject on close
            let unsub = this.onInternal('open', ()=>{
                unsub();
                res();
            });
        });
    }
    // Sends a message to the server
    send(...args) {
        let guacElements = [
            ...args
        ].map((el)=>{
            // This catches cases where the thing already is a string
            if (typeof el == 'string') return el;
            return el.toString();
        });
        this.socket.send(_guacutilsJs.encode(...guacElements));
    }
    // Send a binary message to the server
    sendBinary(msg) {
        this.socket.send(_msgpackr.encode(msg));
    }
    // Get a list of all VMs
    list() {
        return new Promise((res, rej)=>{
            let u = this.onInternal('list', (list)=>{
                u();
                let vms = [];
                for(let i = 0; i < list.length; i += 3){
                    let th = new Image();
                    th.src = 'data:image/jpeg;base64,' + list[i + 2];
                    vms.push({
                        url: this.url,
                        id: list[i],
                        displayName: list[i + 1],
                        thumbnail: th
                    });
                }
                res(vms);
            });
            this.send('list');
        });
    }
    // Connect to a node
    connect(id, username = null) {
        return new Promise((res)=>{
            let u = this.onInternal('connect', (success)=>{
                u();
                res(success);
            });
            if (localStorage.getItem('collabvm-hide-flag') === 'true') this.send('noflag');
            if (username === null) this.send('rename');
            else this.send('rename', username);
            if (DefaultCapabilities.length > 0) this.send('cap', ...DefaultCapabilities);
            this.send('connect', id);
            this.node = id;
        });
    }
    // Close the connection
    close() {
        this.connectedToVM = false;
        // call all unsubscribe callbacks explicitly
        for (let cb of this.unsubscribeCallbacks)cb();
        this.unsubscribeCallbacks = [];
        if (this.socket.readyState === WebSocket.OPEN) this.socket.close();
    }
    // Get users
    getUsers() {
        // Return a copy of the array
        return this.users.slice();
    }
    // Send a chat message
    chat(message) {
        this.send('chat', message);
    }
    // Rename
    rename(username = null) {
        if (username) this.send('rename', username);
        else this.send('rename');
    }
    // Take or drop turn
    turn(taketurn) {
        this.send('turn', taketurn ? '1' : '0');
    }
    // Send mouse instruction
    sendmouse(_x, _y, mask) {
        let x = Math.round(_x / this.canvas.width * this.actualScreenSize.width);
        let y = Math.round(_y / this.canvas.height * this.actualScreenSize.height);
        this.send('mouse', x, y, mask);
    }
    // Send key
    key(keysym, down) {
        this.send('key', keysym, down ? '1' : '0');
    }
    // Get vote status
    getCurrentVote() {
        return this.currentVote;
    }
    // Start a vote
    startVote(voteType) {
        if (this.enabledCapabilities.indexOf('votex') !== -1) this.sendBinary({
            type: (0, _indexJs.CollabVMProtocolMessageType).voteStart,
            voteStart: {
                voteType
            }
        });
        else {
            if (voteType !== (0, _indexJs.VoteType).VoteReset) throw new Error('Tried to start a vote other than reset without votex capability enabled.');
            this.send('vote', '1');
        }
    }
    // Cast a vote
    vote(vote) {
        this.send('vote', vote ? '1' : '0');
    }
    // Try to login using the specified password
    login(password) {
        this.send('admin', (0, _permissionsJs.AdminOpcode).Login, password);
    }
    /* Admin commands */ // Restore
    restore() {
        if (!this.node) return;
        this.send('admin', (0, _permissionsJs.AdminOpcode).Restore, this.node);
    }
    // Reboot
    reboot() {
        if (!this.node) return;
        this.send('admin', (0, _permissionsJs.AdminOpcode).Reboot, this.node);
    }
    // Clear turn queue
    clearQueue() {
        if (!this.node) return;
        this.send('admin', (0, _permissionsJs.AdminOpcode).ClearTurns, this.node);
    }
    // Bypass turn
    bypassTurn() {
        this.send('admin', (0, _permissionsJs.AdminOpcode).BypassTurn);
    }
    // End turn
    endTurn(user) {
        this.send('admin', (0, _permissionsJs.AdminOpcode).EndTurn, user);
    }
    // Ban
    ban(user) {
        this.send('admin', (0, _permissionsJs.AdminOpcode).BanUser, user);
    }
    // Kick
    kick(user) {
        this.send('admin', (0, _permissionsJs.AdminOpcode).KickUser, user);
    }
    // Rename user
    renameUser(oldname, newname) {
        this.send('admin', (0, _permissionsJs.AdminOpcode).RenameUser, oldname, newname);
    }
    // Mute user
    mute(user, state) {
        this.send('admin', (0, _permissionsJs.AdminOpcode).MuteUser, user, state);
    }
    // Grab IP
    getip(user) {
        if (this.users.find((u)=>u.username === user) === undefined) return false;
        return new Promise((res)=>{
            let unsubscribe = this.onInternal('ip', (username, ip)=>{
                if (username !== user) return;
                unsubscribe();
                res(ip);
            });
            this.send('admin', (0, _permissionsJs.AdminOpcode).GetIP, user);
        });
    }
    // QEMU Monitor
    qemuMonitor(cmd) {
        return new Promise((res)=>{
            let unsubscribe = this.onInternal('qemu', (output)=>{
                unsubscribe();
                res(output);
            });
            this.send('admin', (0, _permissionsJs.AdminOpcode).MonitorCommand, this.node, cmd);
        });
    }
    // XSS
    xss(msg) {
        this.send('admin', (0, _permissionsJs.AdminOpcode).ChatXSS, msg);
    }
    // Force vote
    forceVote(result) {
        this.send('admin', (0, _permissionsJs.AdminOpcode).ForceVote, result ? '1' : '0');
    }
    // Toggle turns
    pauseTurns(enabled) {
        this.send('admin', (0, _permissionsJs.AdminOpcode).ToggleTurns, enabled ? '1' : '0');
    }
    // Indefinite turn (deprecated)
    indefiniteTurn() {
        this.send('admin', (0, _permissionsJs.AdminOpcode).IndefiniteTurn);
    }
    // Hide screen
    hideScreen(hidden) {
        this.send('admin', (0, _permissionsJs.AdminOpcode).HideScreen, hidden ? '1' : '0');
    }
    // Login to account
    loginAccount(token) {
        this.send('login', token);
    }
    usesAccountAuth() {
        return this.auth;
    }
    getNode() {
        return this.node;
    }
    insertMedia(mediaId) {
        this.sendBinary({
            type: (0, _indexJs.CollabVMProtocolMessageType).iaosChangeMedia,
            iaosChangeMedia: {
                id: mediaId
            }
        });
    }
    ejectMedia(kind) {
        this.sendBinary({
            type: (0, _indexJs.CollabVMProtocolMessageType).iaosEjectMedia,
            iaosEjectMedia: {
                kind
            }
        });
    }
    onInternal(event, callback) {
        return this.internalEmitter.on(event, callback);
    }
    shouldSendInput() {
        return this.users.find((u)=>u.username === this.username)?.turn === 0 || w.collabvm.ghostTurn && this.rank === (0, _permissionsJs.Rank).Admin;
    }
    on(event, callback) {
        let unsub = this.publicEmitter.on(event, callback);
        this.unsubscribeCallbacks.push(unsub);
        return unsub;
    }
    hasCapability(capability) {
        return this.enabledCapabilities.indexOf(capability) !== -1;
    }
}
exports.default = CollabVMClient;

},{"nanoevents":"af4hE","./Guacutils.js":"i3sao","./User.js":"9q8eg","./Permissions.js":"7RX6R","./mouse.js":"83jpk","../keyboard.js":"azIsI","msgpackr":"gnkHU","../../../collab-vm-1.2-binary-protocol/src/index.js":"5kHp7","@parcel/transformer-js/src/esmodule-helpers.js":"jnFvT"}],"i3sao":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
parcelHelpers.export(exports, "decode", ()=>decode);
parcelHelpers.export(exports, "encode", ()=>encode);
function decode(string) {
    let pos = -1;
    let sections = [];
    for(;;){
        let len = string.indexOf('.', pos + 1);
        if (len === -1) break;
        pos = parseInt(string.slice(pos + 1, len)) + len + 1;
        // don't allow funky protocol length
        if (pos > string.length) return [];
        sections.push(string.slice(len + 1, pos));
        const sep = string.slice(pos, pos + 1);
        if (sep === ',') continue;
        else if (sep === ';') break;
        else return [];
    }
    return sections;
}
function encode(...string) {
    let command = '';
    for(let i = 0; i < string.length; i++){
        let current = string[i];
        command += current.toString().length + '.' + current;
        command += i < string.length - 1 ? ',' : ';';
    }
    return command;
}

},{"@parcel/transformer-js/src/esmodule-helpers.js":"jnFvT"}],"9q8eg":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
parcelHelpers.export(exports, "User", ()=>User);
var _permissionsJs = require("./Permissions.js");
class User {
    username;
    rank;
    // -1 means not in the turn queue, 0 means the current turn, anything else is the position in the queue
    turn;
    countryCode = null;
    constructor(username, rank = (0, _permissionsJs.Rank).Unregistered){
        this.username = username;
        this.rank = rank;
        this.turn = -1;
    }
}

},{"./Permissions.js":"7RX6R","@parcel/transformer-js/src/esmodule-helpers.js":"jnFvT"}],"7RX6R":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
parcelHelpers.export(exports, "Permissions", ()=>Permissions);
parcelHelpers.export(exports, "Rank", ()=>Rank);
parcelHelpers.export(exports, "AdminOpcode", ()=>AdminOpcode);
class Permissions {
    restore = false;
    reboot = false;
    ban = false;
    forcevote = false;
    mute = false;
    kick = false;
    bypassturn = false;
    rename = false;
    grabip = false;
    xss = false;
    constructor(mask){
        this.set(mask);
    }
    set(mask) {
        this.restore = (mask & 1) !== 0;
        this.reboot = (mask & 2) !== 0;
        this.ban = (mask & 4) !== 0;
        this.forcevote = (mask & 8) !== 0;
        this.mute = (mask & 16) !== 0;
        this.kick = (mask & 32) !== 0;
        this.bypassturn = (mask & 64) !== 0;
        this.rename = (mask & 128) !== 0;
        this.grabip = (mask & 256) !== 0;
        this.xss = (mask & 512) !== 0;
    }
}
var Rank = /*#__PURE__*/ function(Rank) {
    Rank[Rank["Unregistered"] = 0] = "Unregistered";
    Rank[Rank["Registered"] = 1] = "Registered";
    Rank[Rank["Admin"] = 2] = "Admin";
    Rank[Rank["Moderator"] = 3] = "Moderator";
    return Rank;
}({});
var AdminOpcode = /*#__PURE__*/ function(AdminOpcode) {
    AdminOpcode[AdminOpcode["Login"] = 2] = "Login";
    AdminOpcode[AdminOpcode["MonitorCommand"] = 5] = "MonitorCommand";
    AdminOpcode[AdminOpcode["Restore"] = 8] = "Restore";
    AdminOpcode[AdminOpcode["Reboot"] = 10] = "Reboot";
    AdminOpcode[AdminOpcode["BanUser"] = 12] = "BanUser";
    AdminOpcode[AdminOpcode["ForceVote"] = 13] = "ForceVote";
    AdminOpcode[AdminOpcode["MuteUser"] = 14] = "MuteUser";
    AdminOpcode[AdminOpcode["KickUser"] = 15] = "KickUser";
    AdminOpcode[AdminOpcode["EndTurn"] = 16] = "EndTurn";
    AdminOpcode[AdminOpcode["ClearTurns"] = 17] = "ClearTurns";
    AdminOpcode[AdminOpcode["RenameUser"] = 18] = "RenameUser";
    AdminOpcode[AdminOpcode["GetIP"] = 19] = "GetIP";
    AdminOpcode[AdminOpcode["BypassTurn"] = 20] = "BypassTurn";
    AdminOpcode[AdminOpcode["ChatXSS"] = 21] = "ChatXSS";
    AdminOpcode[AdminOpcode["ToggleTurns"] = 22] = "ToggleTurns";
    AdminOpcode[AdminOpcode["IndefiniteTurn"] = 23] = "IndefiniteTurn";
    AdminOpcode[AdminOpcode["HideScreen"] = 24] = "HideScreen";
    return AdminOpcode;
}({});

},{"@parcel/transformer-js/src/esmodule-helpers.js":"jnFvT"}],"83jpk":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
function maskContains(mask, bit) {
    return (mask & bit) == bit;
}
class Mouse {
    left = false;
    middle = false;
    right = false;
    scrollDown = false;
    scrollUp = false;
    x = 0;
    y = 0;
    constructor(){}
    makeMask() {
        var mask = 0;
        if (this.left) mask |= 1;
        if (this.middle) mask |= 2;
        if (this.right) mask |= 4;
        if (this.scrollUp) mask |= 8;
        if (this.scrollDown) mask |= 16;
        return mask;
    }
    initFromMouseEvent(e) {
        this.left = maskContains(e.buttons, 1);
        this.right = maskContains(e.buttons, 2);
        this.middle = maskContains(e.buttons, 4);
        this.x = e.offsetX;
        this.y = e.offsetY;
    }
    // don't think there's a good way of shoehorning this in processEvent so ..
    // (I guess could union e to be MouseEvent|WheelEvent and put this in there, but it'd be a
    // completely unnesscary runtime check for a one-event situation, so having it be seperate
    // and even call the MouseEvent implementation is more than good enough)
    initFromWheelEvent(ev) {
        this.initFromMouseEvent(ev);
        // Now do the actual wheel handling
        if (ev.deltaY < 0) this.scrollUp = true;
        else if (ev.deltaY > 0) this.scrollDown = true;
    }
}
exports.default = Mouse;

},{"@parcel/transformer-js/src/esmodule-helpers.js":"jnFvT"}],"azIsI":[function(require,module,exports,__globalThis) {
// Pulled a bunch of functions out of the guac source code to get a keysym
// and then a wrapper
// shitty but it works so /shrug
// THIS SUCKS SO BAD AND I HATE IT PLEASE REWRITE ALL OF THIS
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
parcelHelpers.export(exports, "default", ()=>GetKeysym);
parcelHelpers.export(exports, "OSK_buttonToKeysym", ()=>OSK_buttonToKeysym);
function GetKeysym(keyCode, key, location) {
    let keysym = keysym_from_key_identifier(key, location) || keysym_from_keycode(keyCode, location);
    return keysym;
}
function keysym_from_key_identifier(identifier, location) {
    if (!identifier) return null;
    let typedCharacter;
    // If identifier is U+xxxx, decode Unicode character
    const unicodePrefixLocation = identifier.indexOf('U+');
    if (unicodePrefixLocation >= 0) {
        const hex = identifier.substring(unicodePrefixLocation + 2);
        typedCharacter = String.fromCharCode(parseInt(hex, 16));
    } else if (identifier.length === 1) typedCharacter = identifier;
    else return get_keysym(keyidentifier_keysym[identifier], location);
    if (!typedCharacter) return null;
    const codepoint = typedCharacter.charCodeAt(0);
    return keysym_from_charcode(codepoint);
}
function get_keysym(keysyms, location) {
    if (!keysyms) return null;
    return keysyms[location] || keysyms[0];
}
function keysym_from_charcode(codepoint) {
    if (isControlCharacter(codepoint)) return 0xff00 | codepoint;
    if (codepoint >= 0x0000 && codepoint <= 0x00ff) return codepoint;
    if (codepoint >= 0x0100 && codepoint <= 0x10ffff) return 0x01000000 | codepoint;
    return null;
}
function isControlCharacter(codepoint) {
    return codepoint <= 0x1f || codepoint >= 0x7f && codepoint <= 0x9f;
}
function keysym_from_keycode(keyCode, location) {
    return get_keysym(keycodeKeysyms[keyCode], location);
}
function key_identifier_sane(keyCode, keyIdentifier) {
    if (!keyIdentifier) return false;
    const unicodePrefixLocation = keyIdentifier.indexOf('U+');
    if (unicodePrefixLocation === -1) return true;
    const codepoint = parseInt(keyIdentifier.substring(unicodePrefixLocation + 2), 16);
    if (keyCode !== codepoint) return true;
    if (keyCode >= 65 && keyCode <= 90 || keyCode >= 48 && keyCode <= 57) return true;
    return false;
}
function OSK_buttonToKeysym(button) {
    const keyMapping = OSK_keyMappings.find((mapping)=>mapping.includes(button));
    if (keyMapping) {
        const [, keyCode, keyIdentifier, key, location] = keyMapping;
        return GetKeysym(keyCode, key, location);
    }
    return null;
}
const keycodeKeysyms = {
    8: [
        0xff08
    ],
    9: [
        0xff09
    ],
    12: [
        0xff0b,
        0xff0b,
        0xff0b,
        0xffb5
    ],
    13: [
        0xff0d
    ],
    16: [
        0xffe1,
        0xffe1,
        0xffe2
    ],
    17: [
        0xffe3,
        0xffe3,
        0xffe4
    ],
    18: [
        0xffe9,
        0xffe9,
        0xfe03
    ],
    19: [
        0xff13
    ],
    20: [
        0xffe5
    ],
    27: [
        0xff1b
    ],
    32: [
        0x0020
    ],
    33: [
        0xff55,
        0xff55,
        0xff55,
        0xffb9
    ],
    34: [
        0xff56,
        0xff56,
        0xff56,
        0xffb3
    ],
    35: [
        0xff57,
        0xff57,
        0xff57,
        0xffb1
    ],
    36: [
        0xff50,
        0xff50,
        0xff50,
        0xffb7
    ],
    37: [
        0xff51,
        0xff51,
        0xff51,
        0xffb4
    ],
    38: [
        0xff52,
        0xff52,
        0xff52,
        0xffb8
    ],
    39: [
        0xff53,
        0xff53,
        0xff53,
        0xffb6
    ],
    40: [
        0xff54,
        0xff54,
        0xff54,
        0xffb2
    ],
    45: [
        0xff63,
        0xff63,
        0xff63,
        0xffb0
    ],
    46: [
        0xffff,
        0xffff,
        0xffff,
        0xffae
    ],
    91: [
        0xffeb
    ],
    92: [
        0xff67
    ],
    93: null,
    96: [
        0xffb0
    ],
    97: [
        0xffb1
    ],
    98: [
        0xffb2
    ],
    99: [
        0xffb3
    ],
    100: [
        0xffb4
    ],
    101: [
        0xffb5
    ],
    102: [
        0xffb6
    ],
    103: [
        0xffb7
    ],
    104: [
        0xffb8
    ],
    105: [
        0xffb9
    ],
    106: [
        0xffaa
    ],
    107: [
        0xffab
    ],
    109: [
        0xffad
    ],
    110: [
        0xffae
    ],
    111: [
        0xffaf
    ],
    112: [
        0xffbe
    ],
    113: [
        0xffbf
    ],
    114: [
        0xffc0
    ],
    115: [
        0xffc1
    ],
    116: [
        0xffc2
    ],
    117: [
        0xffc3
    ],
    118: [
        0xffc4
    ],
    119: [
        0xffc5
    ],
    120: [
        0xffc6
    ],
    121: [
        0xffc7
    ],
    122: [
        0xffc8
    ],
    123: [
        0xffc9
    ],
    144: [
        0xff7f
    ],
    145: [
        0xff14
    ],
    225: [
        0xfe03
    ] // altgraph (iso_level3_shift)
};
const keyidentifier_keysym = {
    Again: [
        0xff66
    ],
    AllCandidates: [
        0xff3d
    ],
    Alphanumeric: [
        0xff30
    ],
    Alt: [
        0xffe9,
        0xffe9,
        0xfe03
    ],
    Attn: [
        0xfd0e
    ],
    AltGraph: [
        0xfe03
    ],
    ArrowDown: [
        0xff54
    ],
    ArrowLeft: [
        0xff51
    ],
    ArrowRight: [
        0xff53
    ],
    ArrowUp: [
        0xff52
    ],
    Backspace: [
        0xff08
    ],
    CapsLock: [
        0xffe5
    ],
    Cancel: [
        0xff69
    ],
    Clear: [
        0xff0b
    ],
    Convert: [
        0xff21
    ],
    Copy: [
        0xfd15
    ],
    Crsel: [
        0xfd1c
    ],
    CrSel: [
        0xfd1c
    ],
    CodeInput: [
        0xff37
    ],
    Compose: [
        0xff20
    ],
    Control: [
        0xffe3,
        0xffe3,
        0xffe4
    ],
    ContextMenu: [
        0xff67
    ],
    DeadGrave: [
        0xfe50
    ],
    DeadAcute: [
        0xfe51
    ],
    DeadCircumflex: [
        0xfe52
    ],
    DeadTilde: [
        0xfe53
    ],
    DeadMacron: [
        0xfe54
    ],
    DeadBreve: [
        0xfe55
    ],
    DeadAboveDot: [
        0xfe56
    ],
    DeadUmlaut: [
        0xfe57
    ],
    DeadAboveRing: [
        0xfe58
    ],
    DeadDoubleacute: [
        0xfe59
    ],
    DeadCaron: [
        0xfe5a
    ],
    DeadCedilla: [
        0xfe5b
    ],
    DeadOgonek: [
        0xfe5c
    ],
    DeadIota: [
        0xfe5d
    ],
    DeadVoicedSound: [
        0xfe5e
    ],
    DeadSemivoicedSound: [
        0xfe5f
    ],
    Delete: [
        0xffff
    ],
    Down: [
        0xff54
    ],
    End: [
        0xff57
    ],
    Enter: [
        0xff0d
    ],
    EraseEof: [
        0xfd06
    ],
    Escape: [
        0xff1b
    ],
    Execute: [
        0xff62
    ],
    Exsel: [
        0xfd1d
    ],
    ExSel: [
        0xfd1d
    ],
    F1: [
        0xffbe
    ],
    F2: [
        0xffbf
    ],
    F3: [
        0xffc0
    ],
    F4: [
        0xffc1
    ],
    F5: [
        0xffc2
    ],
    F6: [
        0xffc3
    ],
    F7: [
        0xffc4
    ],
    F8: [
        0xffc5
    ],
    F9: [
        0xffc6
    ],
    F10: [
        0xffc7
    ],
    F11: [
        0xffc8
    ],
    F12: [
        0xffc9
    ],
    F13: [
        0xffca
    ],
    F14: [
        0xffcb
    ],
    F15: [
        0xffcc
    ],
    F16: [
        0xffcd
    ],
    F17: [
        0xffce
    ],
    F18: [
        0xffcf
    ],
    F19: [
        0xffd0
    ],
    F20: [
        0xffd1
    ],
    F21: [
        0xffd2
    ],
    F22: [
        0xffd3
    ],
    F23: [
        0xffd4
    ],
    F24: [
        0xffd5
    ],
    Find: [
        0xff68
    ],
    GroupFirst: [
        0xfe0c
    ],
    GroupLast: [
        0xfe0e
    ],
    GroupNext: [
        0xfe08
    ],
    GroupPrevious: [
        0xfe0a
    ],
    FullWidth: null,
    HalfWidth: null,
    HangulMode: [
        0xff31
    ],
    Hankaku: [
        0xff29
    ],
    HanjaMode: [
        0xff34
    ],
    Help: [
        0xff6a
    ],
    Hiragana: [
        0xff25
    ],
    HiraganaKatakana: [
        0xff27
    ],
    Home: [
        0xff50
    ],
    Hyper: [
        0xffed,
        0xffed,
        0xffee
    ],
    Insert: [
        0xff63
    ],
    JapaneseHiragana: [
        0xff25
    ],
    JapaneseKatakana: [
        0xff26
    ],
    JapaneseRomaji: [
        0xff24
    ],
    JunjaMode: [
        0xff38
    ],
    KanaMode: [
        0xff2d
    ],
    KanjiMode: [
        0xff21
    ],
    Katakana: [
        0xff26
    ],
    Left: [
        0xff51
    ],
    Meta: [
        0xffe7,
        0xffe7,
        0xffe8
    ],
    ModeChange: [
        0xff7e
    ],
    NumLock: [
        0xff7f
    ],
    PageDown: [
        0xff56
    ],
    PageUp: [
        0xff55
    ],
    Pause: [
        0xff13
    ],
    Play: [
        0xfd16
    ],
    PreviousCandidate: [
        0xff3e
    ],
    PrintScreen: [
        0xfd1d
    ],
    Redo: [
        0xff66
    ],
    Right: [
        0xff53
    ],
    RomanCharacters: null,
    Scroll: [
        0xff14
    ],
    Select: [
        0xff60
    ],
    Separator: [
        0xffac
    ],
    Shift: [
        0xffe1,
        0xffe1,
        0xffe2
    ],
    SingleCandidate: [
        0xff3c
    ],
    Super: [
        0xffeb,
        0xffeb,
        0xffec
    ],
    Tab: [
        0xff09
    ],
    Up: [
        0xff52
    ],
    Undo: [
        0xff65
    ],
    Win: [
        0xffeb
    ],
    Zenkaku: [
        0xff28
    ],
    ZenkakuHankaku: [
        0xff2a
    ]
};
const OSK_keyMappings = [
    [
        '!',
        49,
        'Digit1',
        '!',
        0
    ],
    [
        '#',
        51,
        'Digit3',
        '#',
        0
    ],
    [
        '$',
        52,
        'Digit4',
        '$',
        0
    ],
    [
        '%',
        53,
        'Digit5',
        '%',
        0
    ],
    [
        '&',
        55,
        'Digit7',
        '&',
        0
    ],
    [
        "'",
        222,
        'Quote',
        "'",
        0
    ],
    [
        '(',
        57,
        'Digit9',
        '(',
        0
    ],
    [
        ')',
        48,
        'Digit0',
        ')',
        0
    ],
    [
        '*',
        56,
        'Digit8',
        '*',
        0
    ],
    [
        '+',
        187,
        'Equal',
        '+',
        0
    ],
    [
        ',',
        188,
        'Comma',
        ',',
        0
    ],
    [
        '-',
        189,
        'Minus',
        '-',
        0
    ],
    [
        '.',
        190,
        'Period',
        '.',
        0
    ],
    [
        '/',
        191,
        'Slash',
        '/',
        0
    ],
    [
        '0',
        48,
        'Digit0',
        '0',
        0
    ],
    [
        '1',
        49,
        'Digit1',
        '1',
        0
    ],
    [
        '2',
        50,
        'Digit2',
        '2',
        0
    ],
    [
        '3',
        51,
        'Digit3',
        '3',
        0
    ],
    [
        '4',
        52,
        'Digit4',
        '4',
        0
    ],
    [
        '5',
        53,
        'Digit5',
        '5',
        0
    ],
    [
        '6',
        54,
        'Digit6',
        '6',
        0
    ],
    [
        '7',
        55,
        'Digit7',
        '7',
        0
    ],
    [
        '8',
        56,
        'Digit8',
        '8',
        0
    ],
    [
        '9',
        57,
        'Digit9',
        '9',
        0
    ],
    [
        ':',
        186,
        'Semicolon',
        ':',
        0
    ],
    [
        ';',
        186,
        'Semicolon',
        ';',
        0
    ],
    [
        '<',
        188,
        'Comma',
        '<',
        0
    ],
    [
        '=',
        187,
        'Equal',
        '=',
        0
    ],
    [
        '>',
        190,
        'Period',
        '>',
        0
    ],
    [
        '?',
        191,
        'Slash',
        '?',
        0
    ],
    [
        '@',
        50,
        'Digit2',
        '@',
        0
    ],
    [
        'A',
        65,
        'KeyA',
        'A',
        0
    ],
    [
        'B',
        66,
        'KeyB',
        'B',
        0
    ],
    [
        'C',
        67,
        'KeyC',
        'C',
        0
    ],
    [
        'D',
        68,
        'KeyD',
        'D',
        0
    ],
    [
        'E',
        69,
        'KeyE',
        'E',
        0
    ],
    [
        'F',
        70,
        'KeyF',
        'F',
        0
    ],
    [
        'G',
        71,
        'KeyG',
        'G',
        0
    ],
    [
        'H',
        72,
        'KeyH',
        'H',
        0
    ],
    [
        'I',
        73,
        'KeyI',
        'I',
        0
    ],
    [
        'J',
        74,
        'KeyJ',
        'J',
        0
    ],
    [
        'K',
        75,
        'KeyK',
        'K',
        0
    ],
    [
        'L',
        76,
        'KeyL',
        'L',
        0
    ],
    [
        'M',
        77,
        'KeyM',
        'M',
        0
    ],
    [
        'N',
        78,
        'KeyN',
        'N',
        0
    ],
    [
        'O',
        79,
        'KeyO',
        'O',
        0
    ],
    [
        'P',
        80,
        'KeyP',
        'P',
        0
    ],
    [
        'Q',
        81,
        'KeyQ',
        'Q',
        0
    ],
    [
        'R',
        82,
        'KeyR',
        'R',
        0
    ],
    [
        'S',
        83,
        'KeyS',
        'S',
        0
    ],
    [
        'T',
        84,
        'KeyT',
        'T',
        0
    ],
    [
        'U',
        85,
        'KeyU',
        'U',
        0
    ],
    [
        'V',
        86,
        'KeyV',
        'V',
        0
    ],
    [
        'W',
        87,
        'KeyW',
        'W',
        0
    ],
    [
        'X',
        88,
        'KeyX',
        'X',
        0
    ],
    [
        'Y',
        89,
        'KeyY',
        'Y',
        0
    ],
    [
        'Z',
        90,
        'KeyZ',
        'Z',
        0
    ],
    [
        '[',
        219,
        'BracketLeft',
        '[',
        0
    ],
    [
        '\\',
        220,
        'Backslash',
        '\\',
        0
    ],
    [
        ']',
        221,
        'BracketRight',
        ']',
        0
    ],
    [
        '^',
        54,
        'Digit6',
        '^',
        0
    ],
    [
        '_',
        189,
        'Minus',
        '_',
        0
    ],
    [
        '`',
        192,
        'Backquote',
        '`',
        0
    ],
    [
        'a',
        65,
        'KeyA',
        'a',
        0
    ],
    [
        'b',
        66,
        'KeyB',
        'b',
        0
    ],
    [
        'c',
        67,
        'KeyC',
        'c',
        0
    ],
    [
        'd',
        68,
        'KeyD',
        'd',
        0
    ],
    [
        'e',
        69,
        'KeyE',
        'e',
        0
    ],
    [
        'f',
        70,
        'KeyF',
        'f',
        0
    ],
    [
        'g',
        71,
        'KeyG',
        'g',
        0
    ],
    [
        'h',
        72,
        'KeyH',
        'h',
        0
    ],
    [
        'i',
        73,
        'KeyI',
        'i',
        0
    ],
    [
        'j',
        74,
        'KeyJ',
        'j',
        0
    ],
    [
        'k',
        75,
        'KeyK',
        'k',
        0
    ],
    [
        'l',
        76,
        'KeyL',
        'l',
        0
    ],
    [
        'm',
        77,
        'KeyM',
        'm',
        0
    ],
    [
        'n',
        78,
        'KeyN',
        'n',
        0
    ],
    [
        'o',
        79,
        'KeyO',
        'o',
        0
    ],
    [
        'p',
        80,
        'KeyP',
        'p',
        0
    ],
    [
        'q',
        81,
        'KeyQ',
        'q',
        0
    ],
    [
        'r',
        82,
        'KeyR',
        'r',
        0
    ],
    [
        's',
        83,
        'KeyS',
        's',
        0
    ],
    [
        't',
        84,
        'KeyT',
        't',
        0
    ],
    [
        'u',
        85,
        'KeyU',
        'u',
        0
    ],
    [
        'v',
        86,
        'KeyV',
        'v',
        0
    ],
    [
        'w',
        87,
        'KeyW',
        'w',
        0
    ],
    [
        'x',
        88,
        'KeyX',
        'x',
        0
    ],
    [
        'y',
        89,
        'KeyY',
        'y',
        0
    ],
    [
        'z',
        90,
        'KeyZ',
        'z',
        0
    ],
    [
        '{',
        219,
        'BracketLeft',
        '{',
        0
    ],
    [
        '{altleft}',
        18,
        'AltLeft',
        'AltLeft',
        1
    ],
    [
        '{altright}',
        18,
        'AltRight',
        'AltRight',
        2
    ],
    [
        '{arrowdown}',
        40,
        'ArrowDown',
        'ArrowDown',
        0
    ],
    [
        '{arrowleft}',
        37,
        'ArrowLeft',
        'ArrowLeft',
        0
    ],
    [
        '{arrowright}',
        39,
        'ArrowRight',
        'ArrowRight',
        0
    ],
    [
        '{arrowup}',
        38,
        'ArrowUp',
        'ArrowUp',
        0
    ],
    [
        '{backspace}',
        8,
        'Backspace',
        'Backspace',
        0
    ],
    [
        '{capslock}',
        20,
        'CapsLock',
        'CapsLock',
        0
    ],
    [
        '{controlleft}',
        17,
        'ControlLeft',
        'ControlLeft',
        1
    ],
    [
        '{controlright}',
        17,
        'ControlRight',
        'ControlRight',
        2
    ],
    [
        '{delete}',
        46,
        'Delete',
        'Delete',
        0
    ],
    [
        '{end}',
        35,
        'End',
        'End',
        0
    ],
    [
        '{enter}',
        13,
        'Enter',
        'Enter',
        0
    ],
    [
        '{escape}',
        27,
        'Escape',
        'Escape',
        0
    ],
    [
        '{f10}',
        121,
        'F10',
        'F10',
        0
    ],
    [
        '{f11}',
        122,
        'F11',
        'F11',
        0
    ],
    [
        '{f12}',
        123,
        'F12',
        'F12',
        0
    ],
    [
        '{f1}',
        112,
        'F1',
        'F1',
        0
    ],
    [
        '{f2}',
        113,
        'F2',
        'F2',
        0
    ],
    [
        '{f3}',
        114,
        'F3',
        'F3',
        0
    ],
    [
        '{f4}',
        115,
        'F4',
        'F4',
        0
    ],
    [
        '{f5}',
        116,
        'F5',
        'F5',
        0
    ],
    [
        '{f6}',
        117,
        'F6',
        'F6',
        0
    ],
    [
        '{f7}',
        118,
        'F7',
        'F7',
        0
    ],
    [
        '{f8}',
        119,
        'F8',
        'F8',
        0
    ],
    [
        '{f9}',
        120,
        'F9',
        'F9',
        0
    ],
    [
        '{home}',
        36,
        'Home',
        'Home',
        0
    ],
    [
        '{insert}',
        45,
        'Insert',
        'Insert',
        0
    ],
    [
        '{metaleft}',
        91,
        'OSLeft',
        'OSLeft',
        1
    ],
    [
        '{metaright}',
        92,
        'OSRight',
        'OSRight',
        2
    ],
    [
        '{numlock}',
        144,
        'NumLock',
        'NumLock',
        0
    ],
    [
        '{numpad0}',
        96,
        'Numpad0',
        'Numpad0',
        3
    ],
    [
        '{numpad1}',
        97,
        'Numpad1',
        'Numpad1',
        3
    ],
    [
        '{numpad2}',
        98,
        'Numpad2',
        'Numpad2',
        3
    ],
    [
        '{numpad3}',
        99,
        'Numpad3',
        'Numpad3',
        3
    ],
    [
        '{numpad4}',
        100,
        'Numpad4',
        'Numpad4',
        3
    ],
    [
        '{numpad5}',
        101,
        'Numpad5',
        'Numpad5',
        3
    ],
    [
        '{numpad6}',
        102,
        'Numpad6',
        'Numpad6',
        3
    ],
    [
        '{numpad7}',
        103,
        'Numpad7',
        'Numpad7',
        3
    ],
    [
        '{numpad8}',
        104,
        'Numpad8',
        'Numpad8',
        3
    ],
    [
        '{numpad9}',
        105,
        'Numpad9',
        'Numpad9',
        3
    ],
    [
        '{numpadadd}',
        107,
        'NumpadAdd',
        'NumpadAdd',
        3
    ],
    [
        '{numpaddecimal}',
        110,
        'NumpadDecimal',
        'NumpadDecimal',
        3
    ],
    [
        '{numpaddivide}',
        111,
        'NumpadDivide',
        'NumpadDivide',
        3
    ],
    [
        '{numpadenter}',
        13,
        'NumpadEnter',
        'NumpadEnter',
        3
    ],
    [
        '{numpadmultiply}',
        106,
        'NumpadMultiply',
        'NumpadMultiply',
        3
    ],
    [
        '{numpadsubtract}',
        109,
        'NumpadSubtract',
        'NumpadSubtract',
        3
    ],
    [
        '{pagedown}',
        34,
        'PageDown',
        'PageDown',
        0
    ],
    [
        '{pageup}',
        33,
        'PageUp',
        'PageUp',
        0
    ],
    [
        '{pause}',
        19,
        'Pause',
        'Pause',
        0
    ],
    [
        '{prtscr}',
        44,
        'PrintScreen',
        'PrintScreen',
        0
    ],
    [
        '{scrolllock}',
        145,
        'ScrollLock',
        'ScrollLock',
        0
    ],
    [
        '{shiftleft}',
        16,
        'ShiftLeft',
        'ShiftLeft',
        1
    ],
    [
        '{shiftright}',
        16,
        'ShiftRight',
        'ShiftRight',
        2
    ],
    [
        '{space}',
        32,
        'Space',
        'Space',
        0
    ],
    [
        '{tab}',
        9,
        'Tab',
        'Tab',
        0
    ],
    [
        '|',
        220,
        'Backslash',
        '|',
        0
    ],
    [
        '}',
        221,
        'BracketRight',
        '}',
        0
    ],
    [
        '~',
        192,
        'Backquote',
        '~',
        0
    ],
    [
        '"',
        222,
        'Quote',
        '"',
        0
    ]
];

},{"@parcel/transformer-js/src/esmodule-helpers.js":"jnFvT"}],"gnkHU":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
parcelHelpers.export(exports, "Packr", ()=>(0, _packJs.Packr));
parcelHelpers.export(exports, "Encoder", ()=>(0, _packJs.Encoder));
parcelHelpers.export(exports, "addExtension", ()=>(0, _packJs.addExtension));
parcelHelpers.export(exports, "pack", ()=>(0, _packJs.pack));
parcelHelpers.export(exports, "encode", ()=>(0, _packJs.encode));
parcelHelpers.export(exports, "NEVER", ()=>(0, _packJs.NEVER));
parcelHelpers.export(exports, "ALWAYS", ()=>(0, _packJs.ALWAYS));
parcelHelpers.export(exports, "DECIMAL_ROUND", ()=>(0, _packJs.DECIMAL_ROUND));
parcelHelpers.export(exports, "DECIMAL_FIT", ()=>(0, _packJs.DECIMAL_FIT));
parcelHelpers.export(exports, "REUSE_BUFFER_MODE", ()=>(0, _packJs.REUSE_BUFFER_MODE));
parcelHelpers.export(exports, "RESET_BUFFER_MODE", ()=>(0, _packJs.RESET_BUFFER_MODE));
parcelHelpers.export(exports, "RESERVE_START_SPACE", ()=>(0, _packJs.RESERVE_START_SPACE));
parcelHelpers.export(exports, "Unpackr", ()=>(0, _unpackJs.Unpackr));
parcelHelpers.export(exports, "Decoder", ()=>(0, _unpackJs.Decoder));
parcelHelpers.export(exports, "C1", ()=>(0, _unpackJs.C1));
parcelHelpers.export(exports, "unpack", ()=>(0, _unpackJs.unpack));
parcelHelpers.export(exports, "unpackMultiple", ()=>(0, _unpackJs.unpackMultiple));
parcelHelpers.export(exports, "decode", ()=>(0, _unpackJs.decode));
parcelHelpers.export(exports, "FLOAT32_OPTIONS", ()=>(0, _unpackJs.FLOAT32_OPTIONS));
parcelHelpers.export(exports, "clearSource", ()=>(0, _unpackJs.clearSource));
parcelHelpers.export(exports, "roundFloat32", ()=>(0, _unpackJs.roundFloat32));
parcelHelpers.export(exports, "isNativeAccelerationEnabled", ()=>(0, _unpackJs.isNativeAccelerationEnabled));
parcelHelpers.export(exports, "decodeIter", ()=>(0, _iteratorsJs.decodeIter));
parcelHelpers.export(exports, "encodeIter", ()=>(0, _iteratorsJs.encodeIter));
parcelHelpers.export(exports, "useRecords", ()=>useRecords);
parcelHelpers.export(exports, "mapsAsObjects", ()=>mapsAsObjects);
var _packJs = require("./pack.js");
var _unpackJs = require("./unpack.js");
var _iteratorsJs = require("./iterators.js");
const useRecords = false;
const mapsAsObjects = true;

},{"./pack.js":"46ndd","./unpack.js":"89v90","./iterators.js":"6eK7Y","@parcel/transformer-js/src/esmodule-helpers.js":"jnFvT"}],"46ndd":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
parcelHelpers.export(exports, "FLOAT32_OPTIONS", ()=>(0, _unpackJs.FLOAT32_OPTIONS));
parcelHelpers.export(exports, "RECORD_SYMBOL", ()=>RECORD_SYMBOL);
parcelHelpers.export(exports, "Packr", ()=>Packr);
parcelHelpers.export(exports, "addExtension", ()=>addExtension);
parcelHelpers.export(exports, "setWriteStructSlots", ()=>setWriteStructSlots);
parcelHelpers.export(exports, "pack", ()=>pack);
parcelHelpers.export(exports, "encode", ()=>encode);
parcelHelpers.export(exports, "Encoder", ()=>Encoder);
parcelHelpers.export(exports, "NEVER", ()=>NEVER);
parcelHelpers.export(exports, "ALWAYS", ()=>ALWAYS);
parcelHelpers.export(exports, "DECIMAL_ROUND", ()=>DECIMAL_ROUND);
parcelHelpers.export(exports, "DECIMAL_FIT", ()=>DECIMAL_FIT);
parcelHelpers.export(exports, "REUSE_BUFFER_MODE", ()=>REUSE_BUFFER_MODE);
parcelHelpers.export(exports, "RESET_BUFFER_MODE", ()=>RESET_BUFFER_MODE);
parcelHelpers.export(exports, "RESERVE_START_SPACE", ()=>RESERVE_START_SPACE);
var _unpackJs = require("./unpack.js");
var Buffer = require("d39b59f28483d155").Buffer;
let textEncoder;
try {
    textEncoder = new TextEncoder();
} catch (error) {}
let extensions, extensionClasses;
const hasNodeBuffer = typeof Buffer !== 'undefined';
const ByteArrayAllocate = hasNodeBuffer ? function(length) {
    return Buffer.allocUnsafeSlow(length);
} : Uint8Array;
const ByteArray = hasNodeBuffer ? Buffer : Uint8Array;
const MAX_BUFFER_SIZE = hasNodeBuffer ? 0x100000000 : 0x7fd00000;
let target, keysTarget;
let targetView;
let position = 0;
let safeEnd;
let bundledStrings = null;
let writeStructSlots;
const MAX_BUNDLE_SIZE = 0x5500 // maximum characters such that the encoded bytes fits in 16 bits.
;
const hasNonLatin = /[\u0080-\uFFFF]/;
const RECORD_SYMBOL = Symbol('record-id');
class Packr extends (0, _unpackJs.Unpackr) {
    constructor(options){
        super(options);
        this.offset = 0;
        let typeBuffer;
        let start;
        let hasSharedUpdate;
        let structures;
        let referenceMap;
        let encodeUtf8 = ByteArray.prototype.utf8Write ? function(string, position) {
            return target.utf8Write(string, position, target.byteLength - position);
        } : textEncoder && textEncoder.encodeInto ? function(string, position) {
            return textEncoder.encodeInto(string, target.subarray(position)).written;
        } : false;
        let packr = this;
        if (!options) options = {};
        let isSequential = options && options.sequential;
        let hasSharedStructures = options.structures || options.saveStructures;
        let maxSharedStructures = options.maxSharedStructures;
        if (maxSharedStructures == null) maxSharedStructures = hasSharedStructures ? 32 : 0;
        if (maxSharedStructures > 8160) throw new Error('Maximum maxSharedStructure is 8160');
        if (options.structuredClone && options.moreTypes == undefined) this.moreTypes = true;
        let maxOwnStructures = options.maxOwnStructures;
        if (maxOwnStructures == null) maxOwnStructures = hasSharedStructures ? 32 : 64;
        if (!this.structures && options.useRecords != false) this.structures = [];
        // two byte record ids for shared structures
        let useTwoByteRecords = maxSharedStructures > 32 || maxOwnStructures + maxSharedStructures > 64;
        let sharedLimitId = maxSharedStructures + 0x40;
        let maxStructureId = maxSharedStructures + maxOwnStructures + 0x40;
        if (maxStructureId > 8256) throw new Error('Maximum maxSharedStructure + maxOwnStructure is 8192');
        let recordIdsToRemove = [];
        let transitionsCount = 0;
        let serializationsSinceTransitionRebuild = 0;
        this.pack = this.encode = function(value, encodeOptions) {
            if (!target) {
                target = new ByteArrayAllocate(8192);
                targetView = target.dataView || (target.dataView = new DataView(target.buffer, 0, 8192));
                position = 0;
            }
            safeEnd = target.length - 10;
            if (safeEnd - position < 0x800) {
                // don't start too close to the end,
                target = new ByteArrayAllocate(target.length);
                targetView = target.dataView || (target.dataView = new DataView(target.buffer, 0, target.length));
                safeEnd = target.length - 10;
                position = 0;
            } else position = position + 7 & 0x7ffffff8 // Word align to make any future copying of this buffer faster
            ;
            start = position;
            if (encodeOptions & RESERVE_START_SPACE) position += encodeOptions & 0xff;
            referenceMap = packr.structuredClone ? new Map() : null;
            if (packr.bundleStrings && typeof value !== 'string') {
                bundledStrings = [];
                bundledStrings.size = Infinity // force a new bundle start on first string
                ;
            } else bundledStrings = null;
            structures = packr.structures;
            if (structures) {
                if (structures.uninitialized) structures = packr._mergeStructures(packr.getStructures());
                let sharedLength = structures.sharedLength || 0;
                if (sharedLength > maxSharedStructures) //if (maxSharedStructures <= 32 && structures.sharedLength > 32) // TODO: could support this, but would need to update the limit ids
                throw new Error('Shared structures is larger than maximum shared structures, try increasing maxSharedStructures to ' + structures.sharedLength);
                if (!structures.transitions) {
                    // rebuild our structure transitions
                    structures.transitions = Object.create(null);
                    for(let i = 0; i < sharedLength; i++){
                        let keys = structures[i];
                        if (!keys) continue;
                        let nextTransition, transition = structures.transitions;
                        for(let j = 0, l = keys.length; j < l; j++){
                            let key = keys[j];
                            nextTransition = transition[key];
                            if (!nextTransition) nextTransition = transition[key] = Object.create(null);
                            transition = nextTransition;
                        }
                        transition[RECORD_SYMBOL] = i + 0x40;
                    }
                    this.lastNamedStructuresLength = sharedLength;
                }
                if (!isSequential) structures.nextId = sharedLength + 0x40;
            }
            if (hasSharedUpdate) hasSharedUpdate = false;
            let encodingError;
            try {
                // readOnlyStructures: skip the random-access struct write path so NO new struct is
                // minted. randomAccessStructure stays true (the struct READ path and the struct-safe
                // integer boundary are preserved, so existing struct data still decodes), but objects
                // fall through to the normal pack()->writeObject->writeRecord path and are written as
                // classic shared-structure records (byte range 0x40-0x7f, disjoint from struct headers
                // at 0x20-0x3f) — the bounded, width-agnostic encoding used before struct mode.
                if (packr.randomAccessStructure && !packr.readOnlyStructures && value && typeof value === 'object') {
                    if (value.constructor === Object) writeStruct(value); // simple object
                    else if (value.constructor !== Map && !Array.isArray(value) && !extensionClasses.some((extClass)=>value instanceof extClass)) // allow user classes, if they don't need special handling (but do use toJSON if available)
                    writeStruct(value.toJSON ? value.toJSON() : value);
                    else pack(value);
                } else pack(value);
                let lastBundle = bundledStrings;
                if (bundledStrings) writeBundles(start, pack, 0);
                if (referenceMap && referenceMap.idsToInsert) {
                    let idsToInsert = referenceMap.idsToInsert.sort((a, b)=>a.offset > b.offset ? 1 : -1);
                    let i = idsToInsert.length;
                    let incrementPosition = -1;
                    while(lastBundle && i > 0){
                        let insertionPoint = idsToInsert[--i].offset + start;
                        if (insertionPoint < lastBundle.stringsPosition + start && incrementPosition === -1) incrementPosition = 0;
                        if (insertionPoint > lastBundle.position + start) {
                            if (incrementPosition >= 0) incrementPosition += 6;
                        } else {
                            if (incrementPosition >= 0) {
                                // update the bundle reference now
                                targetView.setUint32(lastBundle.position + start, targetView.getUint32(lastBundle.position + start) + incrementPosition);
                                incrementPosition = -1; // reset
                            }
                            lastBundle = lastBundle.previous;
                            i++;
                        }
                    }
                    if (incrementPosition >= 0 && lastBundle) // update the bundle reference now
                    targetView.setUint32(lastBundle.position + start, targetView.getUint32(lastBundle.position + start) + incrementPosition);
                    position += idsToInsert.length * 6;
                    if (position > safeEnd) makeRoom(position);
                    packr.offset = position;
                    let serialized = insertIds(target.subarray(start, position), idsToInsert);
                    referenceMap = null;
                    return serialized;
                }
                packr.offset = position // update the offset so next serialization doesn't write over our buffer, but can continue writing to same buffer sequentially
                ;
                if (encodeOptions & REUSE_BUFFER_MODE) {
                    target.start = start;
                    target.end = position;
                    return target;
                }
                return target.subarray(start, position) // position can change if we call pack again in saveStructures, so we get the buffer now
                ;
            } catch (error) {
                encodingError = error;
                throw error;
            } finally{
                if (structures) {
                    resetStructures();
                    if (hasSharedUpdate && packr.saveStructures) {
                        let sharedLength = structures.sharedLength || 0;
                        // we can't rely on start/end with REUSE_BUFFER_MODE since they will (probably) change when we save
                        let returnBuffer = target.subarray(start, position);
                        let newSharedData = prepareStructures(structures, packr);
                        if (!encodingError) {
                            if (packr.saveStructures(newSharedData, newSharedData.isCompatible) === false) {
                                // The save was declined (a concurrent writer updated the shared structures,
                                // or the store transaction did not durably commit). Our in-memory
                                // structures + transition trie may now reference record ids that were
                                // never persisted; re-packing as-is would re-emit the same record pointing
                                // at an unpersisted structure (-> "Record id is not defined" on decode).
                                // Mark structures uninitialized so the re-pack reloads durable structures
                                // via getStructures, rebuilds the transition trie, and re-mints + re-saves.
                                structures.uninitialized = true;
                                return packr.pack(value, encodeOptions);
                            }
                            packr.lastNamedStructuresLength = sharedLength;
                            // don't keep large buffers around
                            if (target.length > 0x40000000) target = null;
                            return returnBuffer;
                        }
                    }
                }
                // don't keep large buffers around, they take too much memory and cause problems (limit at 1GB)
                if (target.length > 0x40000000) target = null;
                if (encodeOptions & RESET_BUFFER_MODE) position = start;
            }
        };
        const resetStructures = ()=>{
            if (serializationsSinceTransitionRebuild < 10) serializationsSinceTransitionRebuild++;
            let sharedLength = structures.sharedLength || 0;
            if (structures.length > sharedLength && !isSequential) structures.length = sharedLength;
            if (transitionsCount > 10000) {
                // force a rebuild occasionally after a lot of transitions so it can get cleaned up
                structures.transitions = null;
                serializationsSinceTransitionRebuild = 0;
                transitionsCount = 0;
                if (recordIdsToRemove.length > 0) recordIdsToRemove = [];
            } else if (recordIdsToRemove.length > 0 && !isSequential) {
                for(let i = 0, l = recordIdsToRemove.length; i < l; i++)recordIdsToRemove[i][RECORD_SYMBOL] = 0;
                recordIdsToRemove = [];
            }
        };
        const packArray = (value)=>{
            var length = value.length;
            if (length < 0x10) target[position++] = 0x90 | length;
            else if (length < 0x10000) {
                target[position++] = 0xdc;
                target[position++] = length >> 8;
                target[position++] = length & 0xff;
            } else {
                target[position++] = 0xdd;
                targetView.setUint32(position, length);
                position += 4;
            }
            for(let i = 0; i < length; i++)pack(value[i]);
        };
        const pack = (value)=>{
            if (position > safeEnd) target = makeRoom(position);
            var type = typeof value;
            var length;
            if (type === 'string') {
                let strLength = value.length;
                if (bundledStrings && strLength >= 4 && strLength < 0x1000) {
                    if ((bundledStrings.size += strLength) > MAX_BUNDLE_SIZE) {
                        let extStart;
                        let maxBytes = (bundledStrings[0] ? bundledStrings[0].length * 3 + bundledStrings[1].length : 0) + 10;
                        if (position + maxBytes > safeEnd) target = makeRoom(position + maxBytes);
                        let lastBundle;
                        if (bundledStrings.position) {
                            lastBundle = bundledStrings;
                            target[position] = 0xc8 // ext 16
                            ;
                            position += 3 // reserve for the writing bundle size
                            ;
                            target[position++] = 0x62 // 'b'
                            ;
                            extStart = position - start;
                            position += 4 // reserve for writing bundle reference
                            ;
                            writeBundles(start, pack, 0) // write the last bundles
                            ;
                            targetView.setUint16(extStart + start - 3, position - start - extStart);
                        } else {
                            target[position++] = 0xd6 // fixext 4
                            ;
                            target[position++] = 0x62 // 'b'
                            ;
                            extStart = position - start;
                            position += 4 // reserve for writing bundle reference
                            ;
                        }
                        bundledStrings = [
                            '',
                            ''
                        ] // create new ones
                        ;
                        bundledStrings.previous = lastBundle;
                        bundledStrings.size = 0;
                        bundledStrings.position = extStart;
                    }
                    let twoByte = hasNonLatin.test(value);
                    bundledStrings[twoByte ? 0 : 1] += value;
                    target[position++] = 0xc1;
                    pack(twoByte ? -strLength : strLength);
                    return;
                }
                let headerSize;
                // first we estimate the header size, so we can write to the correct location
                if (strLength < 0x20) headerSize = 1;
                else if (strLength < 0x100) headerSize = 2;
                else if (strLength < 0x10000) headerSize = 3;
                else headerSize = 5;
                let maxBytes = strLength * 3;
                if (position + maxBytes > safeEnd) target = makeRoom(position + maxBytes);
                if (strLength < 0x40 || !encodeUtf8) {
                    let i, c1, c2, strPosition = position + headerSize;
                    for(i = 0; i < strLength; i++){
                        c1 = value.charCodeAt(i);
                        if (c1 < 0x80) target[strPosition++] = c1;
                        else if (c1 < 0x800) {
                            target[strPosition++] = c1 >> 6 | 0xc0;
                            target[strPosition++] = c1 & 0x3f | 0x80;
                        } else if ((c1 & 0xfc00) === 0xd800 && ((c2 = value.charCodeAt(i + 1)) & 0xfc00) === 0xdc00) {
                            c1 = 0x10000 + ((c1 & 0x03ff) << 10) + (c2 & 0x03ff);
                            i++;
                            target[strPosition++] = c1 >> 18 | 0xf0;
                            target[strPosition++] = c1 >> 12 & 0x3f | 0x80;
                            target[strPosition++] = c1 >> 6 & 0x3f | 0x80;
                            target[strPosition++] = c1 & 0x3f | 0x80;
                        } else {
                            target[strPosition++] = c1 >> 12 | 0xe0;
                            target[strPosition++] = c1 >> 6 & 0x3f | 0x80;
                            target[strPosition++] = c1 & 0x3f | 0x80;
                        }
                    }
                    length = strPosition - position - headerSize;
                } else length = encodeUtf8(value, position + headerSize);
                if (length < 0x20) target[position++] = 0xa0 | length;
                else if (length < 0x100) {
                    if (headerSize < 2) target.copyWithin(position + 2, position + 1, position + 1 + length);
                    target[position++] = 0xd9;
                    target[position++] = length;
                } else if (length < 0x10000) {
                    if (headerSize < 3) target.copyWithin(position + 3, position + 2, position + 2 + length);
                    target[position++] = 0xda;
                    target[position++] = length >> 8;
                    target[position++] = length & 0xff;
                } else {
                    if (headerSize < 5) target.copyWithin(position + 5, position + 3, position + 3 + length);
                    target[position++] = 0xdb;
                    targetView.setUint32(position, length);
                    position += 4;
                }
                position += length;
            } else if (type === 'number') {
                if (value >>> 0 === value) {
                    // positive uint
                    if (value < 0x20 || value < 0x80 && this.useRecords === false || value < 0x40 && !this.randomAccessStructure) target[position++] = value;
                    else if (value < 0x100) {
                        target[position++] = 0xcc;
                        target[position++] = value;
                    } else if (value < 0x10000) {
                        target[position++] = 0xcd;
                        target[position++] = value >> 8;
                        target[position++] = value & 0xff;
                    } else {
                        target[position++] = 0xce;
                        targetView.setUint32(position, value);
                        position += 4;
                    }
                } else if (value >> 0 === value) {
                    if (value >= -32) target[position++] = 0x100 + value;
                    else if (value >= -128) {
                        target[position++] = 0xd0;
                        target[position++] = value + 0x100;
                    } else if (value >= -32768) {
                        target[position++] = 0xd1;
                        targetView.setInt16(position, value);
                        position += 2;
                    } else {
                        target[position++] = 0xd2;
                        targetView.setInt32(position, value);
                        position += 4;
                    }
                } else {
                    let useFloat32;
                    if ((useFloat32 = this.useFloat32) > 0 && value < 0x100000000 && value >= -2147483648) {
                        target[position++] = 0xca;
                        targetView.setFloat32(position, value);
                        let xShifted;
                        if (useFloat32 < 4 || (xShifted = value * (0, _unpackJs.mult10)[(target[position] & 0x7f) << 1 | target[position + 1] >> 7]) >> 0 === xShifted) {
                            position += 4;
                            return;
                        } else position-- // move back into position for writing a double
                        ;
                    }
                    target[position++] = 0xcb;
                    targetView.setFloat64(position, value);
                    position += 8;
                }
            } else if (type === 'object' || type === 'function') {
                if (!value) target[position++] = 0xc0;
                else {
                    if (referenceMap) {
                        let referee = referenceMap.get(value);
                        if (referee) {
                            if (!referee.id) {
                                let idsToInsert = referenceMap.idsToInsert || (referenceMap.idsToInsert = []);
                                referee.id = idsToInsert.push(referee);
                            }
                            target[position++] = 0xd6 // fixext 4
                            ;
                            target[position++] = 0x70 // "p" for pointer
                            ;
                            targetView.setUint32(position, referee.id);
                            position += 4;
                            return;
                        } else referenceMap.set(value, {
                            offset: position - start
                        });
                    }
                    let constructor = value.constructor;
                    if (constructor === Object) writeObject(value);
                    else if (constructor === Array) packArray(value);
                    else if (constructor === Map) {
                        if (this.mapAsEmptyObject) target[position++] = 0x80;
                        else {
                            length = value.size;
                            if (length < 0x10) target[position++] = 0x80 | length;
                            else if (length < 0x10000) {
                                target[position++] = 0xde;
                                target[position++] = length >> 8;
                                target[position++] = length & 0xff;
                            } else {
                                target[position++] = 0xdf;
                                targetView.setUint32(position, length);
                                position += 4;
                            }
                            for (let [key, entryValue] of value){
                                pack(key);
                                pack(entryValue);
                            }
                        }
                    } else {
                        for(let i = 0, l = extensions.length; i < l; i++){
                            let extensionClass = extensionClasses[i];
                            if (value instanceof extensionClass) {
                                let extension = extensions[i];
                                if (extension.write) {
                                    if (extension.type) {
                                        target[position++] = 0xd4 // one byte "tag" extension
                                        ;
                                        target[position++] = extension.type;
                                        target[position++] = 0;
                                    }
                                    let writeResult = extension.write.call(this, value);
                                    if (writeResult === value) {
                                        if (Array.isArray(value)) packArray(value);
                                        else writeObject(value);
                                    } else pack(writeResult);
                                    return;
                                }
                                let currentTarget = target;
                                let currentTargetView = targetView;
                                let currentPosition = position;
                                target = null;
                                let result;
                                try {
                                    result = extension.pack.call(this, value, (size)=>{
                                        // restore target and use it
                                        target = currentTarget;
                                        currentTarget = null;
                                        position += size;
                                        if (position > safeEnd) makeRoom(position);
                                        return {
                                            target,
                                            targetView,
                                            position: position - size
                                        };
                                    }, pack);
                                } finally{
                                    // restore current target information (unless already restored)
                                    if (currentTarget) {
                                        target = currentTarget;
                                        targetView = currentTargetView;
                                        position = currentPosition;
                                        safeEnd = target.length - 10;
                                    }
                                }
                                if (result) {
                                    if (result.length + position > safeEnd) makeRoom(result.length + position);
                                    position = writeExtensionData(result, target, position, extension.type);
                                }
                                return;
                            }
                        }
                        // check isArray after extensions, because extensions can extend Array
                        if (Array.isArray(value)) packArray(value);
                        else {
                            // use this as an alternate mechanism for expressing how to serialize
                            if (value.toJSON) {
                                const json = value.toJSON();
                                // if for some reason value.toJSON returns itself it'll loop forever
                                if (json !== value) return pack(json);
                            }
                            // if there is a writeFunction, use it, otherwise just encode as undefined
                            if (type === 'function') return pack(this.writeFunction && this.writeFunction(value));
                            // no extension found, write as plain object
                            writeObject(value);
                        }
                    }
                }
            } else if (type === 'boolean') target[position++] = value ? 0xc3 : 0xc2;
            else if (type === 'bigint') {
                if (value < 0x8000000000000000 && value >= -9223372036854776000) {
                    // use a signed int as long as it fits
                    target[position++] = 0xd3;
                    targetView.setBigInt64(position, value);
                } else if (value < 0x10000000000000000 && value > 0) {
                    // if we can fit an unsigned int, use that
                    target[position++] = 0xcf;
                    targetView.setBigUint64(position, value);
                } else {
                    // overflow
                    if (this.largeBigIntToFloat) {
                        target[position++] = 0xcb;
                        targetView.setFloat64(position, Number(value));
                    } else if (this.largeBigIntToString) return pack(value.toString());
                    else if (this.useBigIntExtension || this.moreTypes) {
                        let empty = value < 0 ? BigInt(-1) : BigInt(0);
                        let array;
                        if (value >> BigInt(0x10000) === empty) {
                            let mask = BigInt(0x10000000000000000) - BigInt(1) // literal would overflow
                            ;
                            let chunks = [];
                            while(true){
                                chunks.push(value & mask);
                                if (value >> BigInt(63) === empty) break;
                                value >>= BigInt(64);
                            }
                            array = new Uint8Array(new BigUint64Array(chunks).buffer);
                            array.reverse();
                        } else {
                            let invert = value < 0;
                            let string = (invert ? ~value : value).toString(16);
                            if (string.length % 2) string = '0' + string;
                            else if (parseInt(string.charAt(0), 16) >= 8) string = '00' + string;
                            if (hasNodeBuffer) array = Buffer.from(string, 'hex');
                            else {
                                array = new Uint8Array(string.length / 2);
                                for(let i = 0; i < array.length; i++)array[i] = parseInt(string.slice(i * 2, i * 2 + 2), 16);
                            }
                            if (invert) for(let i = 0; i < array.length; i++)array[i] = ~array[i];
                        }
                        if (array.length + position > safeEnd) makeRoom(array.length + position);
                        position = writeExtensionData(array, target, position, 0x42);
                        return;
                    } else throw new RangeError(value + ' was too large to fit in MessagePack 64-bit integer format, use' + ' useBigIntExtension, or set largeBigIntToFloat to convert to float-64, or set' + ' largeBigIntToString to convert to string');
                }
                position += 8;
            } else if (type === 'undefined') {
                if (this.encodeUndefinedAsNil) target[position++] = 0xc0;
                else {
                    target[position++] = 0xd4 // a number of implementations use fixext1 with type 0, data 0 to denote undefined, so we follow suite
                    ;
                    target[position++] = 0;
                    target[position++] = 0;
                }
            } else throw new Error('Unknown type: ' + type);
        };
        const writePlainObject = this.variableMapSize || this.coercibleKeyAsNumber || this.skipValues ? (object)=>{
            // this method is slightly slower, but generates "preferred serialization" (optimally small for smaller objects)
            let keys;
            if (this.skipValues) {
                keys = [];
                for(let key in object)if ((typeof object.hasOwnProperty !== 'function' || object.hasOwnProperty(key)) && !this.skipValues.includes(object[key])) keys.push(key);
            } else keys = Object.keys(object);
            let length = keys.length;
            if (length < 0x10) target[position++] = 0x80 | length;
            else if (length < 0x10000) {
                target[position++] = 0xde;
                target[position++] = length >> 8;
                target[position++] = length & 0xff;
            } else {
                target[position++] = 0xdf;
                targetView.setUint32(position, length);
                position += 4;
            }
            let key;
            if (this.coercibleKeyAsNumber) for(let i = 0; i < length; i++){
                key = keys[i];
                let num = Number(key);
                pack(isNaN(num) ? key : num);
                pack(object[key]);
            }
            else for(let i = 0; i < length; i++){
                pack(key = keys[i]);
                pack(object[key]);
            }
        } : (object)=>{
            target[position++] = 0xde // always using map 16, so we can preallocate and set the length afterwards
            ;
            let objectOffset = position - start;
            position += 2;
            let size = 0;
            for(let key in object)if (typeof object.hasOwnProperty !== 'function' || object.hasOwnProperty(key)) {
                pack(key);
                pack(object[key]);
                size++;
            }
            if (size > 0xffff) throw new Error('Object is too large to serialize with fast 16-bit map size, use the "variableMapSize" option to serialize this object');
            target[objectOffset++ + start] = size >> 8;
            target[objectOffset + start] = size & 0xff;
        };
        const writeRecord = this.useRecords === false ? writePlainObject : options.progressiveRecords && !useTwoByteRecords ? (object)=>{
            let nextTransition, transition = structures.transitions || (structures.transitions = Object.create(null));
            let objectOffset = position++ - start;
            let wroteKeys;
            for(let key in object)if (typeof object.hasOwnProperty !== 'function' || object.hasOwnProperty(key)) {
                nextTransition = transition[key];
                if (nextTransition) transition = nextTransition;
                else {
                    // record doesn't exist, create full new record and insert it
                    let keys = Object.keys(object);
                    let lastTransition = transition;
                    transition = structures.transitions;
                    let newTransitions = 0;
                    for(let i = 0, l = keys.length; i < l; i++){
                        let key = keys[i];
                        nextTransition = transition[key];
                        if (!nextTransition) {
                            nextTransition = transition[key] = Object.create(null);
                            newTransitions++;
                        }
                        transition = nextTransition;
                    }
                    if (objectOffset + start + 1 == position) {
                        // first key, so we don't need to insert, we can just write record directly
                        position--;
                        newRecord(transition, keys, newTransitions);
                    } else insertNewRecord(transition, keys, objectOffset, newTransitions);
                    wroteKeys = true;
                    transition = lastTransition[key];
                }
                pack(object[key]);
            }
            if (!wroteKeys) {
                let recordId = transition[RECORD_SYMBOL];
                if (recordId) target[objectOffset + start] = recordId;
                else insertNewRecord(transition, Object.keys(object), objectOffset, 0);
            }
        } : (object)=>{
            let nextTransition, transition = structures.transitions || (structures.transitions = Object.create(null));
            let newTransitions = 0;
            for(let key in object)if (typeof object.hasOwnProperty !== 'function' || object.hasOwnProperty(key)) {
                nextTransition = transition[key];
                if (!nextTransition) {
                    nextTransition = transition[key] = Object.create(null);
                    newTransitions++;
                }
                transition = nextTransition;
            }
            let recordId = transition[RECORD_SYMBOL];
            if (recordId) {
                if (recordId >= 0x60 && useTwoByteRecords) {
                    target[position++] = ((recordId -= 0x60) & 0x1f) + 0x60;
                    target[position++] = recordId >> 5;
                } else target[position++] = recordId;
            } else newRecord(transition, transition.__keys__ || Object.keys(object), newTransitions);
            // now write the values
            for(let key in object)if (typeof object.hasOwnProperty !== 'function' || object.hasOwnProperty(key)) pack(object[key]);
        };
        // create reference to useRecords if useRecords is a function
        const checkUseRecords = typeof this.useRecords == 'function' && this.useRecords;
        const writeObject = checkUseRecords ? (object)=>{
            checkUseRecords(object) ? writeRecord(object) : writePlainObject(object);
        } : writeRecord;
        const makeRoom = (end)=>{
            let newSize;
            if (end > 0x1000000) {
                // special handling for really large buffers
                if (end - start > MAX_BUFFER_SIZE) throw new Error('Packed buffer would be larger than maximum buffer size');
                newSize = Math.min(MAX_BUFFER_SIZE, Math.round(Math.max((end - start) * (end > 0x4000000 ? 1.25 : 2), 0x400000) / 0x1000) * 0x1000);
            } else newSize = (Math.max(end - start << 2, target.length - 1) >> 12) + 1 << 12;
            let newBuffer = new ByteArrayAllocate(newSize);
            targetView = newBuffer.dataView || (newBuffer.dataView = new DataView(newBuffer.buffer, 0, newSize));
            end = Math.min(end, target.length);
            if (target.copy) target.copy(newBuffer, 0, start, end);
            else newBuffer.set(target.slice(start, end));
            position -= start;
            start = 0;
            safeEnd = newBuffer.length - 10;
            return target = newBuffer;
        };
        const newRecord = (transition, keys, newTransitions)=>{
            let recordId = structures.nextId;
            if (!recordId) recordId = 0x40;
            if (recordId < sharedLimitId && this.shouldShareStructure && !this.shouldShareStructure(keys)) {
                recordId = structures.nextOwnId;
                if (!(recordId < maxStructureId)) recordId = sharedLimitId;
                structures.nextOwnId = recordId + 1;
            } else {
                if (recordId >= maxStructureId) recordId = sharedLimitId;
                structures.nextId = recordId + 1;
            }
            let highByte = keys.highByte = recordId >= 0x60 && useTwoByteRecords ? recordId - 0x60 >> 5 : -1;
            transition[RECORD_SYMBOL] = recordId;
            transition.__keys__ = keys;
            structures[recordId - 0x40] = keys;
            if (recordId < sharedLimitId) {
                keys.isShared = true;
                structures.sharedLength = recordId - 0x3f;
                hasSharedUpdate = true;
                if (highByte >= 0) {
                    target[position++] = (recordId & 0x1f) + 0x60;
                    target[position++] = highByte;
                } else target[position++] = recordId;
            } else {
                if (highByte >= 0) {
                    target[position++] = 0xd5 // fixext 2
                    ;
                    target[position++] = 0x72 // "r" record defintion extension type
                    ;
                    target[position++] = (recordId & 0x1f) + 0x60;
                    target[position++] = highByte;
                } else {
                    target[position++] = 0xd4 // fixext 1
                    ;
                    target[position++] = 0x72 // "r" record defintion extension type
                    ;
                    target[position++] = recordId;
                }
                if (newTransitions) transitionsCount += serializationsSinceTransitionRebuild * newTransitions;
                // record the removal of the id, we can maintain our shared structure
                if (recordIdsToRemove.length >= maxOwnStructures) recordIdsToRemove.shift()[RECORD_SYMBOL] = 0 // we are cycling back through, and have to remove old ones
                ;
                recordIdsToRemove.push(transition);
                pack(keys);
            }
        };
        const insertNewRecord = (transition, keys, insertionOffset, newTransitions)=>{
            let mainTarget = target;
            let mainPosition = position;
            let mainSafeEnd = safeEnd;
            let mainStart = start;
            target = keysTarget;
            position = 0;
            start = 0;
            if (!target) keysTarget = target = new ByteArrayAllocate(8192);
            safeEnd = target.length - 10;
            newRecord(transition, keys, newTransitions);
            keysTarget = target;
            let keysPosition = position;
            target = mainTarget;
            position = mainPosition;
            safeEnd = mainSafeEnd;
            start = mainStart;
            if (keysPosition > 1) {
                let newEnd = position + keysPosition - 1;
                if (newEnd > safeEnd) makeRoom(newEnd);
                let insertionPosition = insertionOffset + start;
                target.copyWithin(insertionPosition + keysPosition, insertionPosition + 1, position);
                target.set(keysTarget.slice(0, keysPosition), insertionPosition);
                position = newEnd;
            } else target[insertionOffset + start] = keysTarget[0];
        };
        const writeStruct = (object)=>{
            let newPosition = writeStructSlots(object, target, start, position, structures, makeRoom, (value, newPosition, notifySharedUpdate)=>{
                if (notifySharedUpdate) return hasSharedUpdate = true;
                position = newPosition;
                let startTarget = target;
                pack(value);
                resetStructures();
                if (startTarget !== target) return {
                    position,
                    targetView,
                    target
                }; // indicate the buffer was re-allocated
                return position;
            }, this);
            if (newPosition === 0) return writeObject(object);
            position = newPosition;
        };
    }
    useBuffer(buffer) {
        // this means we are finished using our own buffer and we can write over it safely
        target = buffer;
        target.dataView || (target.dataView = new DataView(target.buffer, target.byteOffset, target.byteLength));
        targetView = target.dataView;
        position = 0;
    }
    set position(value) {
        position = value;
    }
    get position() {
        return position;
    }
    clearSharedData() {
        if (this.structures) this.structures = [];
        if (this.typedStructs) this.typedStructs = [];
    }
}
extensionClasses = [
    Date,
    Set,
    Error,
    RegExp,
    ArrayBuffer,
    Object.getPrototypeOf(Uint8Array.prototype).constructor /*TypedArray*/ ,
    DataView,
    (0, _unpackJs.C1Type)
];
extensions = [
    {
        pack (date, allocateForWrite, pack) {
            let seconds = date.getTime() / 1000;
            if ((this.useTimestamp32 || date.getMilliseconds() === 0) && seconds >= 0 && seconds < 0x100000000) {
                // Timestamp 32
                let { target, targetView, position } = allocateForWrite(6);
                target[position++] = 0xd6;
                target[position++] = 0xff;
                targetView.setUint32(position, seconds);
            } else if (seconds > 0 && seconds < 0x100000000) {
                // Timestamp 64
                let { target, targetView, position } = allocateForWrite(10);
                target[position++] = 0xd7;
                target[position++] = 0xff;
                targetView.setUint32(position, date.getMilliseconds() * 4000000 + (seconds / 1000 / 0x100000000 >> 0));
                targetView.setUint32(position + 4, seconds);
            } else if (isNaN(seconds)) {
                if (this.onInvalidDate) {
                    allocateForWrite(0);
                    return pack(this.onInvalidDate());
                }
                // Intentionally invalid timestamp
                let { target, targetView, position } = allocateForWrite(3);
                target[position++] = 0xd4;
                target[position++] = 0xff;
                target[position++] = 0xff;
            } else {
                // Timestamp 96
                let { target, targetView, position } = allocateForWrite(15);
                target[position++] = 0xc7;
                target[position++] = 12;
                target[position++] = 0xff;
                targetView.setUint32(position, date.getMilliseconds() * 1000000);
                targetView.setBigInt64(position + 4, BigInt(Math.floor(seconds)));
            }
        }
    },
    {
        pack (set, allocateForWrite, pack) {
            if (this.setAsEmptyObject) {
                allocateForWrite(0);
                return pack({});
            }
            let array = Array.from(set);
            let { target, position } = allocateForWrite(this.moreTypes ? 3 : 0);
            if (this.moreTypes) {
                target[position++] = 0xd4;
                target[position++] = 0x73 // 's' for Set
                ;
                target[position++] = 0;
            }
            pack(array);
        }
    },
    {
        pack (error, allocateForWrite, pack) {
            let { target, position } = allocateForWrite(this.moreTypes ? 3 : 0);
            if (this.moreTypes) {
                target[position++] = 0xd4;
                target[position++] = 0x65 // 'e' for error
                ;
                target[position++] = 0;
            }
            pack([
                error.name,
                error.message,
                error.cause
            ]);
        }
    },
    {
        pack (regex, allocateForWrite, pack) {
            let { target, position } = allocateForWrite(this.moreTypes ? 3 : 0);
            if (this.moreTypes) {
                target[position++] = 0xd4;
                target[position++] = 0x78 // 'x' for regeXp
                ;
                target[position++] = 0;
            }
            pack([
                regex.source,
                regex.flags
            ]);
        }
    },
    {
        pack (arrayBuffer, allocateForWrite) {
            if (this.moreTypes) writeExtBuffer(arrayBuffer, 0x10, allocateForWrite);
            else writeBuffer(hasNodeBuffer ? Buffer.from(arrayBuffer) : new Uint8Array(arrayBuffer), allocateForWrite);
        }
    },
    {
        pack (typedArray, allocateForWrite) {
            let constructor = typedArray.constructor;
            if (constructor !== ByteArray && this.moreTypes) writeExtBuffer(typedArray, (0, _unpackJs.typedArrays).indexOf(constructor.name), allocateForWrite);
            else writeBuffer(typedArray, allocateForWrite);
        }
    },
    {
        pack (arrayBuffer, allocateForWrite) {
            if (this.moreTypes) writeExtBuffer(arrayBuffer, 0x11, allocateForWrite);
            else writeBuffer(hasNodeBuffer ? Buffer.from(arrayBuffer) : new Uint8Array(arrayBuffer), allocateForWrite);
        }
    },
    {
        pack (c1, allocateForWrite) {
            let { target, position } = allocateForWrite(1);
            target[position] = 0xc1;
        }
    }
];
function writeExtBuffer(typedArray, type, allocateForWrite, encode) {
    let length = typedArray.byteLength;
    if (length + 1 < 0x100) {
        var { target, position } = allocateForWrite(4 + length);
        target[position++] = 0xc7;
        target[position++] = length + 1;
    } else if (length + 1 < 0x10000) {
        var { target, position } = allocateForWrite(5 + length);
        target[position++] = 0xc8;
        target[position++] = length + 1 >> 8;
        target[position++] = length + 1 & 0xff;
    } else {
        var { target, position, targetView } = allocateForWrite(7 + length);
        target[position++] = 0xc9;
        targetView.setUint32(position, length + 1) // plus one for the type byte
        ;
        position += 4;
    }
    target[position++] = 0x74 // "t" for typed array
    ;
    target[position++] = type;
    if (!typedArray.buffer) typedArray = new Uint8Array(typedArray);
    target.set(new Uint8Array(typedArray.buffer, typedArray.byteOffset, typedArray.byteLength), position);
}
function writeBuffer(buffer, allocateForWrite) {
    let length = buffer.byteLength;
    var target, position;
    if (length < 0x100) {
        var { target, position } = allocateForWrite(length + 2);
        target[position++] = 0xc4;
        target[position++] = length;
    } else if (length < 0x10000) {
        var { target, position } = allocateForWrite(length + 3);
        target[position++] = 0xc5;
        target[position++] = length >> 8;
        target[position++] = length & 0xff;
    } else {
        var { target, position, targetView } = allocateForWrite(length + 5);
        target[position++] = 0xc6;
        targetView.setUint32(position, length);
        position += 4;
    }
    target.set(buffer, position);
}
function writeExtensionData(result, target, position, type) {
    let length = result.length;
    switch(length){
        case 1:
            target[position++] = 0xd4;
            break;
        case 2:
            target[position++] = 0xd5;
            break;
        case 4:
            target[position++] = 0xd6;
            break;
        case 8:
            target[position++] = 0xd7;
            break;
        case 16:
            target[position++] = 0xd8;
            break;
        default:
            if (length < 0x100) {
                target[position++] = 0xc7;
                target[position++] = length;
            } else if (length < 0x10000) {
                target[position++] = 0xc8;
                target[position++] = length >> 8;
                target[position++] = length & 0xff;
            } else {
                target[position++] = 0xc9;
                target[position++] = length >> 24;
                target[position++] = length >> 16 & 0xff;
                target[position++] = length >> 8 & 0xff;
                target[position++] = length & 0xff;
            }
    }
    target[position++] = type;
    target.set(result, position);
    position += length;
    return position;
}
function insertIds(serialized, idsToInsert) {
    // insert the ids that need to be referenced for structured clones
    let nextId;
    let distanceToMove = idsToInsert.length * 6;
    let lastEnd = serialized.length - distanceToMove;
    while(nextId = idsToInsert.pop()){
        let offset = nextId.offset;
        let id = nextId.id;
        serialized.copyWithin(offset + distanceToMove, offset, lastEnd);
        distanceToMove -= 6;
        let position = offset + distanceToMove;
        serialized[position++] = 0xd6;
        serialized[position++] = 0x69 // 'i'
        ;
        serialized[position++] = id >> 24;
        serialized[position++] = id >> 16 & 0xff;
        serialized[position++] = id >> 8 & 0xff;
        serialized[position++] = id & 0xff;
        lastEnd = offset;
    }
    return serialized;
}
function writeBundles(start, pack, incrementPosition) {
    if (bundledStrings.length > 0) {
        targetView.setUint32(bundledStrings.position + start, position + incrementPosition - bundledStrings.position - start);
        bundledStrings.stringsPosition = position - start;
        let writeStrings = bundledStrings;
        bundledStrings = null;
        pack(writeStrings[0]);
        pack(writeStrings[1]);
    }
}
function addExtension(extension) {
    if (extension.Class) {
        if (!extension.pack && !extension.write) throw new Error('Extension has no pack or write function');
        if (extension.pack && !extension.type) throw new Error('Extension has no type (numeric code to identify the extension)');
        extensionClasses.unshift(extension.Class);
        extensions.unshift(extension);
    }
    (0, _unpackJs.addExtension)(extension);
}
function prepareStructures(structures, packr) {
    structures.isCompatible = (existingStructures)=>{
        let compatible = !existingStructures || (packr.lastNamedStructuresLength || 0) === existingStructures.length;
        if (!compatible) packr._mergeStructures(existingStructures);
        return compatible;
    };
    return structures;
}
function setWriteStructSlots(writeSlots, makeStructures) {
    writeStructSlots = writeSlots;
    prepareStructures = makeStructures;
}
let defaultPackr = new Packr({
    useRecords: false
});
const pack = defaultPackr.pack;
const encode = defaultPackr.pack;
const Encoder = Packr;
const { NEVER, ALWAYS, DECIMAL_ROUND, DECIMAL_FIT } = (0, _unpackJs.FLOAT32_OPTIONS);
const REUSE_BUFFER_MODE = 512;
const RESET_BUFFER_MODE = 1024;
const RESERVE_START_SPACE = 2048;

},{"d39b59f28483d155":"bCaf4","./unpack.js":"89v90","@parcel/transformer-js/src/esmodule-helpers.js":"jnFvT"}],"bCaf4":[function(require,module,exports,__globalThis) {
/*!
 * The buffer module from node.js, for the browser.
 *
 * @author   Feross Aboukhadijeh <https://feross.org>
 * @license  MIT
 */ /* eslint-disable no-proto */ 'use strict';
const base64 = require("9c62938f1dccc73c");
const ieee754 = require("aceacb6a4531a9d2");
const customInspectSymbol = typeof Symbol === 'function' && typeof Symbol['for'] === 'function' // eslint-disable-line dot-notation
 ? Symbol['for']('nodejs.util.inspect.custom') // eslint-disable-line dot-notation
 : null;
exports.Buffer = Buffer;
exports.SlowBuffer = SlowBuffer;
exports.INSPECT_MAX_BYTES = 50;
const K_MAX_LENGTH = 0x7fffffff;
exports.kMaxLength = K_MAX_LENGTH;
/**
 * If `Buffer.TYPED_ARRAY_SUPPORT`:
 *   === true    Use Uint8Array implementation (fastest)
 *   === false   Print warning and recommend using `buffer` v4.x which has an Object
 *               implementation (most compatible, even IE6)
 *
 * Browsers that support typed arrays are IE 10+, Firefox 4+, Chrome 7+, Safari 5.1+,
 * Opera 11.6+, iOS 4.2+.
 *
 * We report that the browser does not support typed arrays if the are not subclassable
 * using __proto__. Firefox 4-29 lacks support for adding new properties to `Uint8Array`
 * (See: https://bugzilla.mozilla.org/show_bug.cgi?id=695438). IE 10 lacks support
 * for __proto__ and has a buggy typed array implementation.
 */ Buffer.TYPED_ARRAY_SUPPORT = typedArraySupport();
if (!Buffer.TYPED_ARRAY_SUPPORT && typeof console !== 'undefined' && typeof console.error === 'function') console.error("This browser lacks typed array (Uint8Array) support which is required by `buffer` v5.x. Use `buffer` v4.x if you require old browser support.");
function typedArraySupport() {
    // Can typed array instances can be augmented?
    try {
        const arr = new Uint8Array(1);
        const proto = {
            foo: function() {
                return 42;
            }
        };
        Object.setPrototypeOf(proto, Uint8Array.prototype);
        Object.setPrototypeOf(arr, proto);
        return arr.foo() === 42;
    } catch (e) {
        return false;
    }
}
Object.defineProperty(Buffer.prototype, 'parent', {
    enumerable: true,
    get: function() {
        if (!Buffer.isBuffer(this)) return undefined;
        return this.buffer;
    }
});
Object.defineProperty(Buffer.prototype, 'offset', {
    enumerable: true,
    get: function() {
        if (!Buffer.isBuffer(this)) return undefined;
        return this.byteOffset;
    }
});
function createBuffer(length) {
    if (length > K_MAX_LENGTH) throw new RangeError('The value "' + length + '" is invalid for option "size"');
    // Return an augmented `Uint8Array` instance
    const buf = new Uint8Array(length);
    Object.setPrototypeOf(buf, Buffer.prototype);
    return buf;
}
/**
 * The Buffer constructor returns instances of `Uint8Array` that have their
 * prototype changed to `Buffer.prototype`. Furthermore, `Buffer` is a subclass of
 * `Uint8Array`, so the returned instances will have all the node `Buffer` methods
 * and the `Uint8Array` methods. Square bracket notation works as expected -- it
 * returns a single octet.
 *
 * The `Uint8Array` prototype remains unmodified.
 */ function Buffer(arg, encodingOrOffset, length) {
    // Common case.
    if (typeof arg === 'number') {
        if (typeof encodingOrOffset === 'string') throw new TypeError('The "string" argument must be of type string. Received type number');
        return allocUnsafe(arg);
    }
    return from(arg, encodingOrOffset, length);
}
Buffer.poolSize = 8192 // not used by this implementation
;
function from(value, encodingOrOffset, length) {
    if (typeof value === 'string') return fromString(value, encodingOrOffset);
    if (ArrayBuffer.isView(value)) return fromArrayView(value);
    if (value == null) throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type " + typeof value);
    if (isInstance(value, ArrayBuffer) || value && isInstance(value.buffer, ArrayBuffer)) return fromArrayBuffer(value, encodingOrOffset, length);
    if (typeof SharedArrayBuffer !== 'undefined' && (isInstance(value, SharedArrayBuffer) || value && isInstance(value.buffer, SharedArrayBuffer))) return fromArrayBuffer(value, encodingOrOffset, length);
    if (typeof value === 'number') throw new TypeError('The "value" argument must not be of type number. Received type number');
    const valueOf = value.valueOf && value.valueOf();
    if (valueOf != null && valueOf !== value) return Buffer.from(valueOf, encodingOrOffset, length);
    const b = fromObject(value);
    if (b) return b;
    if (typeof Symbol !== 'undefined' && Symbol.toPrimitive != null && typeof value[Symbol.toPrimitive] === 'function') return Buffer.from(value[Symbol.toPrimitive]('string'), encodingOrOffset, length);
    throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type " + typeof value);
}
/**
 * Functionally equivalent to Buffer(arg, encoding) but throws a TypeError
 * if value is a number.
 * Buffer.from(str[, encoding])
 * Buffer.from(array)
 * Buffer.from(buffer)
 * Buffer.from(arrayBuffer[, byteOffset[, length]])
 **/ Buffer.from = function(value, encodingOrOffset, length) {
    return from(value, encodingOrOffset, length);
};
// Note: Change prototype *after* Buffer.from is defined to workaround Chrome bug:
// https://github.com/feross/buffer/pull/148
Object.setPrototypeOf(Buffer.prototype, Uint8Array.prototype);
Object.setPrototypeOf(Buffer, Uint8Array);
function assertSize(size) {
    if (typeof size !== 'number') throw new TypeError('"size" argument must be of type number');
    else if (size < 0) throw new RangeError('The value "' + size + '" is invalid for option "size"');
}
function alloc(size, fill, encoding) {
    assertSize(size);
    if (size <= 0) return createBuffer(size);
    if (fill !== undefined) // Only pay attention to encoding if it's a string. This
    // prevents accidentally sending in a number that would
    // be interpreted as a start offset.
    return typeof encoding === 'string' ? createBuffer(size).fill(fill, encoding) : createBuffer(size).fill(fill);
    return createBuffer(size);
}
/**
 * Creates a new filled Buffer instance.
 * alloc(size[, fill[, encoding]])
 **/ Buffer.alloc = function(size, fill, encoding) {
    return alloc(size, fill, encoding);
};
function allocUnsafe(size) {
    assertSize(size);
    return createBuffer(size < 0 ? 0 : checked(size) | 0);
}
/**
 * Equivalent to Buffer(num), by default creates a non-zero-filled Buffer instance.
 * */ Buffer.allocUnsafe = function(size) {
    return allocUnsafe(size);
};
/**
 * Equivalent to SlowBuffer(num), by default creates a non-zero-filled Buffer instance.
 */ Buffer.allocUnsafeSlow = function(size) {
    return allocUnsafe(size);
};
function fromString(string, encoding) {
    if (typeof encoding !== 'string' || encoding === '') encoding = 'utf8';
    if (!Buffer.isEncoding(encoding)) throw new TypeError('Unknown encoding: ' + encoding);
    const length = byteLength(string, encoding) | 0;
    let buf = createBuffer(length);
    const actual = buf.write(string, encoding);
    if (actual !== length) // Writing a hex string, for example, that contains invalid characters will
    // cause everything after the first invalid character to be ignored. (e.g.
    // 'abxxcd' will be treated as 'ab')
    buf = buf.slice(0, actual);
    return buf;
}
function fromArrayLike(array) {
    const length = array.length < 0 ? 0 : checked(array.length) | 0;
    const buf = createBuffer(length);
    for(let i = 0; i < length; i += 1)buf[i] = array[i] & 255;
    return buf;
}
function fromArrayView(arrayView) {
    if (isInstance(arrayView, Uint8Array)) {
        const copy = new Uint8Array(arrayView);
        return fromArrayBuffer(copy.buffer, copy.byteOffset, copy.byteLength);
    }
    return fromArrayLike(arrayView);
}
function fromArrayBuffer(array, byteOffset, length) {
    if (byteOffset < 0 || array.byteLength < byteOffset) throw new RangeError('"offset" is outside of buffer bounds');
    if (array.byteLength < byteOffset + (length || 0)) throw new RangeError('"length" is outside of buffer bounds');
    let buf;
    if (byteOffset === undefined && length === undefined) buf = new Uint8Array(array);
    else if (length === undefined) buf = new Uint8Array(array, byteOffset);
    else buf = new Uint8Array(array, byteOffset, length);
    // Return an augmented `Uint8Array` instance
    Object.setPrototypeOf(buf, Buffer.prototype);
    return buf;
}
function fromObject(obj) {
    if (Buffer.isBuffer(obj)) {
        const len = checked(obj.length) | 0;
        const buf = createBuffer(len);
        if (buf.length === 0) return buf;
        obj.copy(buf, 0, 0, len);
        return buf;
    }
    if (obj.length !== undefined) {
        if (typeof obj.length !== 'number' || numberIsNaN(obj.length)) return createBuffer(0);
        return fromArrayLike(obj);
    }
    if (obj.type === 'Buffer' && Array.isArray(obj.data)) return fromArrayLike(obj.data);
}
function checked(length) {
    // Note: cannot use `length < K_MAX_LENGTH` here because that fails when
    // length is NaN (which is otherwise coerced to zero.)
    if (length >= K_MAX_LENGTH) throw new RangeError("Attempt to allocate Buffer larger than maximum size: 0x" + K_MAX_LENGTH.toString(16) + ' bytes');
    return length | 0;
}
function SlowBuffer(length) {
    if (+length != length) length = 0;
    return Buffer.alloc(+length);
}
Buffer.isBuffer = function isBuffer(b) {
    return b != null && b._isBuffer === true && b !== Buffer.prototype // so Buffer.isBuffer(Buffer.prototype) will be false
    ;
};
Buffer.compare = function compare(a, b) {
    if (isInstance(a, Uint8Array)) a = Buffer.from(a, a.offset, a.byteLength);
    if (isInstance(b, Uint8Array)) b = Buffer.from(b, b.offset, b.byteLength);
    if (!Buffer.isBuffer(a) || !Buffer.isBuffer(b)) throw new TypeError('The "buf1", "buf2" arguments must be one of type Buffer or Uint8Array');
    if (a === b) return 0;
    let x = a.length;
    let y = b.length;
    for(let i = 0, len = Math.min(x, y); i < len; ++i)if (a[i] !== b[i]) {
        x = a[i];
        y = b[i];
        break;
    }
    if (x < y) return -1;
    if (y < x) return 1;
    return 0;
};
Buffer.isEncoding = function isEncoding(encoding) {
    switch(String(encoding).toLowerCase()){
        case 'hex':
        case 'utf8':
        case 'utf-8':
        case 'ascii':
        case 'latin1':
        case 'binary':
        case 'base64':
        case 'ucs2':
        case 'ucs-2':
        case 'utf16le':
        case 'utf-16le':
            return true;
        default:
            return false;
    }
};
Buffer.concat = function concat(list, length) {
    if (!Array.isArray(list)) throw new TypeError('"list" argument must be an Array of Buffers');
    if (list.length === 0) return Buffer.alloc(0);
    let i;
    if (length === undefined) {
        length = 0;
        for(i = 0; i < list.length; ++i)length += list[i].length;
    }
    const buffer = Buffer.allocUnsafe(length);
    let pos = 0;
    for(i = 0; i < list.length; ++i){
        let buf = list[i];
        if (isInstance(buf, Uint8Array)) {
            if (pos + buf.length > buffer.length) {
                if (!Buffer.isBuffer(buf)) buf = Buffer.from(buf);
                buf.copy(buffer, pos);
            } else Uint8Array.prototype.set.call(buffer, buf, pos);
        } else if (!Buffer.isBuffer(buf)) throw new TypeError('"list" argument must be an Array of Buffers');
        else buf.copy(buffer, pos);
        pos += buf.length;
    }
    return buffer;
};
function byteLength(string, encoding) {
    if (Buffer.isBuffer(string)) return string.length;
    if (ArrayBuffer.isView(string) || isInstance(string, ArrayBuffer)) return string.byteLength;
    if (typeof string !== 'string') throw new TypeError('The "string" argument must be one of type string, Buffer, or ArrayBuffer. Received type ' + typeof string);
    const len = string.length;
    const mustMatch = arguments.length > 2 && arguments[2] === true;
    if (!mustMatch && len === 0) return 0;
    // Use a for loop to avoid recursion
    let loweredCase = false;
    for(;;)switch(encoding){
        case 'ascii':
        case 'latin1':
        case 'binary':
            return len;
        case 'utf8':
        case 'utf-8':
            return utf8ToBytes(string).length;
        case 'ucs2':
        case 'ucs-2':
        case 'utf16le':
        case 'utf-16le':
            return len * 2;
        case 'hex':
            return len >>> 1;
        case 'base64':
            return base64ToBytes(string).length;
        default:
            if (loweredCase) return mustMatch ? -1 : utf8ToBytes(string).length // assume utf8
            ;
            encoding = ('' + encoding).toLowerCase();
            loweredCase = true;
    }
}
Buffer.byteLength = byteLength;
function slowToString(encoding, start, end) {
    let loweredCase = false;
    // No need to verify that "this.length <= MAX_UINT32" since it's a read-only
    // property of a typed array.
    // This behaves neither like String nor Uint8Array in that we set start/end
    // to their upper/lower bounds if the value passed is out of range.
    // undefined is handled specially as per ECMA-262 6th Edition,
    // Section 13.3.3.7 Runtime Semantics: KeyedBindingInitialization.
    if (start === undefined || start < 0) start = 0;
    // Return early if start > this.length. Done here to prevent potential uint32
    // coercion fail below.
    if (start > this.length) return '';
    if (end === undefined || end > this.length) end = this.length;
    if (end <= 0) return '';
    // Force coercion to uint32. This will also coerce falsey/NaN values to 0.
    end >>>= 0;
    start >>>= 0;
    if (end <= start) return '';
    if (!encoding) encoding = 'utf8';
    while(true)switch(encoding){
        case 'hex':
            return hexSlice(this, start, end);
        case 'utf8':
        case 'utf-8':
            return utf8Slice(this, start, end);
        case 'ascii':
            return asciiSlice(this, start, end);
        case 'latin1':
        case 'binary':
            return latin1Slice(this, start, end);
        case 'base64':
            return base64Slice(this, start, end);
        case 'ucs2':
        case 'ucs-2':
        case 'utf16le':
        case 'utf-16le':
            return utf16leSlice(this, start, end);
        default:
            if (loweredCase) throw new TypeError('Unknown encoding: ' + encoding);
            encoding = (encoding + '').toLowerCase();
            loweredCase = true;
    }
}
// This property is used by `Buffer.isBuffer` (and the `is-buffer` npm package)
// to detect a Buffer instance. It's not possible to use `instanceof Buffer`
// reliably in a browserify context because there could be multiple different
// copies of the 'buffer' package in use. This method works even for Buffer
// instances that were created from another copy of the `buffer` package.
// See: https://github.com/feross/buffer/issues/154
Buffer.prototype._isBuffer = true;
function swap(b, n, m) {
    const i = b[n];
    b[n] = b[m];
    b[m] = i;
}
Buffer.prototype.swap16 = function swap16() {
    const len = this.length;
    if (len % 2 !== 0) throw new RangeError('Buffer size must be a multiple of 16-bits');
    for(let i = 0; i < len; i += 2)swap(this, i, i + 1);
    return this;
};
Buffer.prototype.swap32 = function swap32() {
    const len = this.length;
    if (len % 4 !== 0) throw new RangeError('Buffer size must be a multiple of 32-bits');
    for(let i = 0; i < len; i += 4){
        swap(this, i, i + 3);
        swap(this, i + 1, i + 2);
    }
    return this;
};
Buffer.prototype.swap64 = function swap64() {
    const len = this.length;
    if (len % 8 !== 0) throw new RangeError('Buffer size must be a multiple of 64-bits');
    for(let i = 0; i < len; i += 8){
        swap(this, i, i + 7);
        swap(this, i + 1, i + 6);
        swap(this, i + 2, i + 5);
        swap(this, i + 3, i + 4);
    }
    return this;
};
Buffer.prototype.toString = function toString() {
    const length = this.length;
    if (length === 0) return '';
    if (arguments.length === 0) return utf8Slice(this, 0, length);
    return slowToString.apply(this, arguments);
};
Buffer.prototype.toLocaleString = Buffer.prototype.toString;
Buffer.prototype.equals = function equals(b) {
    if (!Buffer.isBuffer(b)) throw new TypeError('Argument must be a Buffer');
    if (this === b) return true;
    return Buffer.compare(this, b) === 0;
};
Buffer.prototype.inspect = function inspect() {
    let str = '';
    const max = exports.INSPECT_MAX_BYTES;
    str = this.toString('hex', 0, max).replace(/(.{2})/g, '$1 ').trim();
    if (this.length > max) str += ' ... ';
    return '<Buffer ' + str + '>';
};
if (customInspectSymbol) Buffer.prototype[customInspectSymbol] = Buffer.prototype.inspect;
Buffer.prototype.compare = function compare(target, start, end, thisStart, thisEnd) {
    if (isInstance(target, Uint8Array)) target = Buffer.from(target, target.offset, target.byteLength);
    if (!Buffer.isBuffer(target)) throw new TypeError('The "target" argument must be one of type Buffer or Uint8Array. Received type ' + typeof target);
    if (start === undefined) start = 0;
    if (end === undefined) end = target ? target.length : 0;
    if (thisStart === undefined) thisStart = 0;
    if (thisEnd === undefined) thisEnd = this.length;
    if (start < 0 || end > target.length || thisStart < 0 || thisEnd > this.length) throw new RangeError('out of range index');
    if (thisStart >= thisEnd && start >= end) return 0;
    if (thisStart >= thisEnd) return -1;
    if (start >= end) return 1;
    start >>>= 0;
    end >>>= 0;
    thisStart >>>= 0;
    thisEnd >>>= 0;
    if (this === target) return 0;
    let x = thisEnd - thisStart;
    let y = end - start;
    const len = Math.min(x, y);
    const thisCopy = this.slice(thisStart, thisEnd);
    const targetCopy = target.slice(start, end);
    for(let i = 0; i < len; ++i)if (thisCopy[i] !== targetCopy[i]) {
        x = thisCopy[i];
        y = targetCopy[i];
        break;
    }
    if (x < y) return -1;
    if (y < x) return 1;
    return 0;
};
// Finds either the first index of `val` in `buffer` at offset >= `byteOffset`,
// OR the last index of `val` in `buffer` at offset <= `byteOffset`.
//
// Arguments:
// - buffer - a Buffer to search
// - val - a string, Buffer, or number
// - byteOffset - an index into `buffer`; will be clamped to an int32
// - encoding - an optional encoding, relevant is val is a string
// - dir - true for indexOf, false for lastIndexOf
function bidirectionalIndexOf(buffer, val, byteOffset, encoding, dir) {
    // Empty buffer means no match
    if (buffer.length === 0) return -1;
    // Normalize byteOffset
    if (typeof byteOffset === 'string') {
        encoding = byteOffset;
        byteOffset = 0;
    } else if (byteOffset > 0x7fffffff) byteOffset = 0x7fffffff;
    else if (byteOffset < -2147483648) byteOffset = -2147483648;
    byteOffset = +byteOffset // Coerce to Number.
    ;
    if (numberIsNaN(byteOffset)) // byteOffset: it it's undefined, null, NaN, "foo", etc, search whole buffer
    byteOffset = dir ? 0 : buffer.length - 1;
    // Normalize byteOffset: negative offsets start from the end of the buffer
    if (byteOffset < 0) byteOffset = buffer.length + byteOffset;
    if (byteOffset >= buffer.length) {
        if (dir) return -1;
        else byteOffset = buffer.length - 1;
    } else if (byteOffset < 0) {
        if (dir) byteOffset = 0;
        else return -1;
    }
    // Normalize val
    if (typeof val === 'string') val = Buffer.from(val, encoding);
    // Finally, search either indexOf (if dir is true) or lastIndexOf
    if (Buffer.isBuffer(val)) {
        // Special case: looking for empty string/buffer always fails
        if (val.length === 0) return -1;
        return arrayIndexOf(buffer, val, byteOffset, encoding, dir);
    } else if (typeof val === 'number') {
        val = val & 0xFF // Search for a byte value [0-255]
        ;
        if (typeof Uint8Array.prototype.indexOf === 'function') {
            if (dir) return Uint8Array.prototype.indexOf.call(buffer, val, byteOffset);
            else return Uint8Array.prototype.lastIndexOf.call(buffer, val, byteOffset);
        }
        return arrayIndexOf(buffer, [
            val
        ], byteOffset, encoding, dir);
    }
    throw new TypeError('val must be string, number or Buffer');
}
function arrayIndexOf(arr, val, byteOffset, encoding, dir) {
    let indexSize = 1;
    let arrLength = arr.length;
    let valLength = val.length;
    if (encoding !== undefined) {
        encoding = String(encoding).toLowerCase();
        if (encoding === 'ucs2' || encoding === 'ucs-2' || encoding === 'utf16le' || encoding === 'utf-16le') {
            if (arr.length < 2 || val.length < 2) return -1;
            indexSize = 2;
            arrLength /= 2;
            valLength /= 2;
            byteOffset /= 2;
        }
    }
    function read(buf, i) {
        if (indexSize === 1) return buf[i];
        else return buf.readUInt16BE(i * indexSize);
    }
    let i;
    if (dir) {
        let foundIndex = -1;
        for(i = byteOffset; i < arrLength; i++)if (read(arr, i) === read(val, foundIndex === -1 ? 0 : i - foundIndex)) {
            if (foundIndex === -1) foundIndex = i;
            if (i - foundIndex + 1 === valLength) return foundIndex * indexSize;
        } else {
            if (foundIndex !== -1) i -= i - foundIndex;
            foundIndex = -1;
        }
    } else {
        if (byteOffset + valLength > arrLength) byteOffset = arrLength - valLength;
        for(i = byteOffset; i >= 0; i--){
            let found = true;
            for(let j = 0; j < valLength; j++)if (read(arr, i + j) !== read(val, j)) {
                found = false;
                break;
            }
            if (found) return i;
        }
    }
    return -1;
}
Buffer.prototype.includes = function includes(val, byteOffset, encoding) {
    return this.indexOf(val, byteOffset, encoding) !== -1;
};
Buffer.prototype.indexOf = function indexOf(val, byteOffset, encoding) {
    return bidirectionalIndexOf(this, val, byteOffset, encoding, true);
};
Buffer.prototype.lastIndexOf = function lastIndexOf(val, byteOffset, encoding) {
    return bidirectionalIndexOf(this, val, byteOffset, encoding, false);
};
function hexWrite(buf, string, offset, length) {
    offset = Number(offset) || 0;
    const remaining = buf.length - offset;
    if (!length) length = remaining;
    else {
        length = Number(length);
        if (length > remaining) length = remaining;
    }
    const strLen = string.length;
    if (length > strLen / 2) length = strLen / 2;
    let i;
    for(i = 0; i < length; ++i){
        const parsed = parseInt(string.substr(i * 2, 2), 16);
        if (numberIsNaN(parsed)) return i;
        buf[offset + i] = parsed;
    }
    return i;
}
function utf8Write(buf, string, offset, length) {
    return blitBuffer(utf8ToBytes(string, buf.length - offset), buf, offset, length);
}
function asciiWrite(buf, string, offset, length) {
    return blitBuffer(asciiToBytes(string), buf, offset, length);
}
function base64Write(buf, string, offset, length) {
    return blitBuffer(base64ToBytes(string), buf, offset, length);
}
function ucs2Write(buf, string, offset, length) {
    return blitBuffer(utf16leToBytes(string, buf.length - offset), buf, offset, length);
}
Buffer.prototype.write = function write(string, offset, length, encoding) {
    // Buffer#write(string)
    if (offset === undefined) {
        encoding = 'utf8';
        length = this.length;
        offset = 0;
    // Buffer#write(string, encoding)
    } else if (length === undefined && typeof offset === 'string') {
        encoding = offset;
        length = this.length;
        offset = 0;
    // Buffer#write(string, offset[, length][, encoding])
    } else if (isFinite(offset)) {
        offset = offset >>> 0;
        if (isFinite(length)) {
            length = length >>> 0;
            if (encoding === undefined) encoding = 'utf8';
        } else {
            encoding = length;
            length = undefined;
        }
    } else throw new Error('Buffer.write(string, encoding, offset[, length]) is no longer supported');
    const remaining = this.length - offset;
    if (length === undefined || length > remaining) length = remaining;
    if (string.length > 0 && (length < 0 || offset < 0) || offset > this.length) throw new RangeError('Attempt to write outside buffer bounds');
    if (!encoding) encoding = 'utf8';
    let loweredCase = false;
    for(;;)switch(encoding){
        case 'hex':
            return hexWrite(this, string, offset, length);
        case 'utf8':
        case 'utf-8':
            return utf8Write(this, string, offset, length);
        case 'ascii':
        case 'latin1':
        case 'binary':
            return asciiWrite(this, string, offset, length);
        case 'base64':
            // Warning: maxLength not taken into account in base64Write
            return base64Write(this, string, offset, length);
        case 'ucs2':
        case 'ucs-2':
        case 'utf16le':
        case 'utf-16le':
            return ucs2Write(this, string, offset, length);
        default:
            if (loweredCase) throw new TypeError('Unknown encoding: ' + encoding);
            encoding = ('' + encoding).toLowerCase();
            loweredCase = true;
    }
};
Buffer.prototype.toJSON = function toJSON() {
    return {
        type: 'Buffer',
        data: Array.prototype.slice.call(this._arr || this, 0)
    };
};
function base64Slice(buf, start, end) {
    if (start === 0 && end === buf.length) return base64.fromByteArray(buf);
    else return base64.fromByteArray(buf.slice(start, end));
}
function utf8Slice(buf, start, end) {
    end = Math.min(buf.length, end);
    const res = [];
    let i = start;
    while(i < end){
        const firstByte = buf[i];
        let codePoint = null;
        let bytesPerSequence = firstByte > 0xEF ? 4 : firstByte > 0xDF ? 3 : firstByte > 0xBF ? 2 : 1;
        if (i + bytesPerSequence <= end) {
            let secondByte, thirdByte, fourthByte, tempCodePoint;
            switch(bytesPerSequence){
                case 1:
                    if (firstByte < 0x80) codePoint = firstByte;
                    break;
                case 2:
                    secondByte = buf[i + 1];
                    if ((secondByte & 0xC0) === 0x80) {
                        tempCodePoint = (firstByte & 0x1F) << 0x6 | secondByte & 0x3F;
                        if (tempCodePoint > 0x7F) codePoint = tempCodePoint;
                    }
                    break;
                case 3:
                    secondByte = buf[i + 1];
                    thirdByte = buf[i + 2];
                    if ((secondByte & 0xC0) === 0x80 && (thirdByte & 0xC0) === 0x80) {
                        tempCodePoint = (firstByte & 0xF) << 0xC | (secondByte & 0x3F) << 0x6 | thirdByte & 0x3F;
                        if (tempCodePoint > 0x7FF && (tempCodePoint < 0xD800 || tempCodePoint > 0xDFFF)) codePoint = tempCodePoint;
                    }
                    break;
                case 4:
                    secondByte = buf[i + 1];
                    thirdByte = buf[i + 2];
                    fourthByte = buf[i + 3];
                    if ((secondByte & 0xC0) === 0x80 && (thirdByte & 0xC0) === 0x80 && (fourthByte & 0xC0) === 0x80) {
                        tempCodePoint = (firstByte & 0xF) << 0x12 | (secondByte & 0x3F) << 0xC | (thirdByte & 0x3F) << 0x6 | fourthByte & 0x3F;
                        if (tempCodePoint > 0xFFFF && tempCodePoint < 0x110000) codePoint = tempCodePoint;
                    }
            }
        }
        if (codePoint === null) {
            // we did not generate a valid codePoint so insert a
            // replacement char (U+FFFD) and advance only 1 byte
            codePoint = 0xFFFD;
            bytesPerSequence = 1;
        } else if (codePoint > 0xFFFF) {
            // encode to utf16 (surrogate pair dance)
            codePoint -= 0x10000;
            res.push(codePoint >>> 10 & 0x3FF | 0xD800);
            codePoint = 0xDC00 | codePoint & 0x3FF;
        }
        res.push(codePoint);
        i += bytesPerSequence;
    }
    return decodeCodePointsArray(res);
}
// Based on http://stackoverflow.com/a/22747272/680742, the browser with
// the lowest limit is Chrome, with 0x10000 args.
// We go 1 magnitude less, for safety
const MAX_ARGUMENTS_LENGTH = 0x1000;
function decodeCodePointsArray(codePoints) {
    const len = codePoints.length;
    if (len <= MAX_ARGUMENTS_LENGTH) return String.fromCharCode.apply(String, codePoints) // avoid extra slice()
    ;
    // Decode in chunks to avoid "call stack size exceeded".
    let res = '';
    let i = 0;
    while(i < len)res += String.fromCharCode.apply(String, codePoints.slice(i, i += MAX_ARGUMENTS_LENGTH));
    return res;
}
function asciiSlice(buf, start, end) {
    let ret = '';
    end = Math.min(buf.length, end);
    for(let i = start; i < end; ++i)ret += String.fromCharCode(buf[i] & 0x7F);
    return ret;
}
function latin1Slice(buf, start, end) {
    let ret = '';
    end = Math.min(buf.length, end);
    for(let i = start; i < end; ++i)ret += String.fromCharCode(buf[i]);
    return ret;
}
function hexSlice(buf, start, end) {
    const len = buf.length;
    if (!start || start < 0) start = 0;
    if (!end || end < 0 || end > len) end = len;
    let out = '';
    for(let i = start; i < end; ++i)out += hexSliceLookupTable[buf[i]];
    return out;
}
function utf16leSlice(buf, start, end) {
    const bytes = buf.slice(start, end);
    let res = '';
    // If bytes.length is odd, the last 8 bits must be ignored (same as node.js)
    for(let i = 0; i < bytes.length - 1; i += 2)res += String.fromCharCode(bytes[i] + bytes[i + 1] * 256);
    return res;
}
Buffer.prototype.slice = function slice(start, end) {
    const len = this.length;
    start = ~~start;
    end = end === undefined ? len : ~~end;
    if (start < 0) {
        start += len;
        if (start < 0) start = 0;
    } else if (start > len) start = len;
    if (end < 0) {
        end += len;
        if (end < 0) end = 0;
    } else if (end > len) end = len;
    if (end < start) end = start;
    const newBuf = this.subarray(start, end);
    // Return an augmented `Uint8Array` instance
    Object.setPrototypeOf(newBuf, Buffer.prototype);
    return newBuf;
};
/*
 * Need to make sure that buffer isn't trying to write out of bounds.
 */ function checkOffset(offset, ext, length) {
    if (offset % 1 !== 0 || offset < 0) throw new RangeError('offset is not uint');
    if (offset + ext > length) throw new RangeError('Trying to access beyond buffer length');
}
Buffer.prototype.readUintLE = Buffer.prototype.readUIntLE = function readUIntLE(offset, byteLength, noAssert) {
    offset = offset >>> 0;
    byteLength = byteLength >>> 0;
    if (!noAssert) checkOffset(offset, byteLength, this.length);
    let val = this[offset];
    let mul = 1;
    let i = 0;
    while(++i < byteLength && (mul *= 0x100))val += this[offset + i] * mul;
    return val;
};
Buffer.prototype.readUintBE = Buffer.prototype.readUIntBE = function readUIntBE(offset, byteLength, noAssert) {
    offset = offset >>> 0;
    byteLength = byteLength >>> 0;
    if (!noAssert) checkOffset(offset, byteLength, this.length);
    let val = this[offset + --byteLength];
    let mul = 1;
    while(byteLength > 0 && (mul *= 0x100))val += this[offset + --byteLength] * mul;
    return val;
};
Buffer.prototype.readUint8 = Buffer.prototype.readUInt8 = function readUInt8(offset, noAssert) {
    offset = offset >>> 0;
    if (!noAssert) checkOffset(offset, 1, this.length);
    return this[offset];
};
Buffer.prototype.readUint16LE = Buffer.prototype.readUInt16LE = function readUInt16LE(offset, noAssert) {
    offset = offset >>> 0;
    if (!noAssert) checkOffset(offset, 2, this.length);
    return this[offset] | this[offset + 1] << 8;
};
Buffer.prototype.readUint16BE = Buffer.prototype.readUInt16BE = function readUInt16BE(offset, noAssert) {
    offset = offset >>> 0;
    if (!noAssert) checkOffset(offset, 2, this.length);
    return this[offset] << 8 | this[offset + 1];
};
Buffer.prototype.readUint32LE = Buffer.prototype.readUInt32LE = function readUInt32LE(offset, noAssert) {
    offset = offset >>> 0;
    if (!noAssert) checkOffset(offset, 4, this.length);
    return (this[offset] | this[offset + 1] << 8 | this[offset + 2] << 16) + this[offset + 3] * 0x1000000;
};
Buffer.prototype.readUint32BE = Buffer.prototype.readUInt32BE = function readUInt32BE(offset, noAssert) {
    offset = offset >>> 0;
    if (!noAssert) checkOffset(offset, 4, this.length);
    return this[offset] * 0x1000000 + (this[offset + 1] << 16 | this[offset + 2] << 8 | this[offset + 3]);
};
Buffer.prototype.readBigUInt64LE = defineBigIntMethod(function readBigUInt64LE(offset) {
    offset = offset >>> 0;
    validateNumber(offset, 'offset');
    const first = this[offset];
    const last = this[offset + 7];
    if (first === undefined || last === undefined) boundsError(offset, this.length - 8);
    const lo = first + this[++offset] * 256 + this[++offset] * 2 ** 16 + this[++offset] * 2 ** 24;
    const hi = this[++offset] + this[++offset] * 256 + this[++offset] * 2 ** 16 + last * 2 ** 24;
    return BigInt(lo) + (BigInt(hi) << BigInt(32));
});
Buffer.prototype.readBigUInt64BE = defineBigIntMethod(function readBigUInt64BE(offset) {
    offset = offset >>> 0;
    validateNumber(offset, 'offset');
    const first = this[offset];
    const last = this[offset + 7];
    if (first === undefined || last === undefined) boundsError(offset, this.length - 8);
    const hi = first * 2 ** 24 + this[++offset] * 2 ** 16 + this[++offset] * 256 + this[++offset];
    const lo = this[++offset] * 2 ** 24 + this[++offset] * 2 ** 16 + this[++offset] * 256 + last;
    return (BigInt(hi) << BigInt(32)) + BigInt(lo);
});
Buffer.prototype.readIntLE = function readIntLE(offset, byteLength, noAssert) {
    offset = offset >>> 0;
    byteLength = byteLength >>> 0;
    if (!noAssert) checkOffset(offset, byteLength, this.length);
    let val = this[offset];
    let mul = 1;
    let i = 0;
    while(++i < byteLength && (mul *= 0x100))val += this[offset + i] * mul;
    mul *= 0x80;
    if (val >= mul) val -= Math.pow(2, 8 * byteLength);
    return val;
};
Buffer.prototype.readIntBE = function readIntBE(offset, byteLength, noAssert) {
    offset = offset >>> 0;
    byteLength = byteLength >>> 0;
    if (!noAssert) checkOffset(offset, byteLength, this.length);
    let i = byteLength;
    let mul = 1;
    let val = this[offset + --i];
    while(i > 0 && (mul *= 0x100))val += this[offset + --i] * mul;
    mul *= 0x80;
    if (val >= mul) val -= Math.pow(2, 8 * byteLength);
    return val;
};
Buffer.prototype.readInt8 = function readInt8(offset, noAssert) {
    offset = offset >>> 0;
    if (!noAssert) checkOffset(offset, 1, this.length);
    if (!(this[offset] & 0x80)) return this[offset];
    return (0xff - this[offset] + 1) * -1;
};
Buffer.prototype.readInt16LE = function readInt16LE(offset, noAssert) {
    offset = offset >>> 0;
    if (!noAssert) checkOffset(offset, 2, this.length);
    const val = this[offset] | this[offset + 1] << 8;
    return val & 0x8000 ? val | 0xFFFF0000 : val;
};
Buffer.prototype.readInt16BE = function readInt16BE(offset, noAssert) {
    offset = offset >>> 0;
    if (!noAssert) checkOffset(offset, 2, this.length);
    const val = this[offset + 1] | this[offset] << 8;
    return val & 0x8000 ? val | 0xFFFF0000 : val;
};
Buffer.prototype.readInt32LE = function readInt32LE(offset, noAssert) {
    offset = offset >>> 0;
    if (!noAssert) checkOffset(offset, 4, this.length);
    return this[offset] | this[offset + 1] << 8 | this[offset + 2] << 16 | this[offset + 3] << 24;
};
Buffer.prototype.readInt32BE = function readInt32BE(offset, noAssert) {
    offset = offset >>> 0;
    if (!noAssert) checkOffset(offset, 4, this.length);
    return this[offset] << 24 | this[offset + 1] << 16 | this[offset + 2] << 8 | this[offset + 3];
};
Buffer.prototype.readBigInt64LE = defineBigIntMethod(function readBigInt64LE(offset) {
    offset = offset >>> 0;
    validateNumber(offset, 'offset');
    const first = this[offset];
    const last = this[offset + 7];
    if (first === undefined || last === undefined) boundsError(offset, this.length - 8);
    const val = this[offset + 4] + this[offset + 5] * 256 + this[offset + 6] * 2 ** 16 + (last << 24 // Overflow
    );
    return (BigInt(val) << BigInt(32)) + BigInt(first + this[++offset] * 256 + this[++offset] * 2 ** 16 + this[++offset] * 2 ** 24);
});
Buffer.prototype.readBigInt64BE = defineBigIntMethod(function readBigInt64BE(offset) {
    offset = offset >>> 0;
    validateNumber(offset, 'offset');
    const first = this[offset];
    const last = this[offset + 7];
    if (first === undefined || last === undefined) boundsError(offset, this.length - 8);
    const val = (first << 24) + // Overflow
    this[++offset] * 2 ** 16 + this[++offset] * 256 + this[++offset];
    return (BigInt(val) << BigInt(32)) + BigInt(this[++offset] * 2 ** 24 + this[++offset] * 2 ** 16 + this[++offset] * 256 + last);
});
Buffer.prototype.readFloatLE = function readFloatLE(offset, noAssert) {
    offset = offset >>> 0;
    if (!noAssert) checkOffset(offset, 4, this.length);
    return ieee754.read(this, offset, true, 23, 4);
};
Buffer.prototype.readFloatBE = function readFloatBE(offset, noAssert) {
    offset = offset >>> 0;
    if (!noAssert) checkOffset(offset, 4, this.length);
    return ieee754.read(this, offset, false, 23, 4);
};
Buffer.prototype.readDoubleLE = function readDoubleLE(offset, noAssert) {
    offset = offset >>> 0;
    if (!noAssert) checkOffset(offset, 8, this.length);
    return ieee754.read(this, offset, true, 52, 8);
};
Buffer.prototype.readDoubleBE = function readDoubleBE(offset, noAssert) {
    offset = offset >>> 0;
    if (!noAssert) checkOffset(offset, 8, this.length);
    return ieee754.read(this, offset, false, 52, 8);
};
function checkInt(buf, value, offset, ext, max, min) {
    if (!Buffer.isBuffer(buf)) throw new TypeError('"buffer" argument must be a Buffer instance');
    if (value > max || value < min) throw new RangeError('"value" argument is out of bounds');
    if (offset + ext > buf.length) throw new RangeError('Index out of range');
}
Buffer.prototype.writeUintLE = Buffer.prototype.writeUIntLE = function writeUIntLE(value, offset, byteLength, noAssert) {
    value = +value;
    offset = offset >>> 0;
    byteLength = byteLength >>> 0;
    if (!noAssert) {
        const maxBytes = Math.pow(2, 8 * byteLength) - 1;
        checkInt(this, value, offset, byteLength, maxBytes, 0);
    }
    let mul = 1;
    let i = 0;
    this[offset] = value & 0xFF;
    while(++i < byteLength && (mul *= 0x100))this[offset + i] = value / mul & 0xFF;
    return offset + byteLength;
};
Buffer.prototype.writeUintBE = Buffer.prototype.writeUIntBE = function writeUIntBE(value, offset, byteLength, noAssert) {
    value = +value;
    offset = offset >>> 0;
    byteLength = byteLength >>> 0;
    if (!noAssert) {
        const maxBytes = Math.pow(2, 8 * byteLength) - 1;
        checkInt(this, value, offset, byteLength, maxBytes, 0);
    }
    let i = byteLength - 1;
    let mul = 1;
    this[offset + i] = value & 0xFF;
    while(--i >= 0 && (mul *= 0x100))this[offset + i] = value / mul & 0xFF;
    return offset + byteLength;
};
Buffer.prototype.writeUint8 = Buffer.prototype.writeUInt8 = function writeUInt8(value, offset, noAssert) {
    value = +value;
    offset = offset >>> 0;
    if (!noAssert) checkInt(this, value, offset, 1, 0xff, 0);
    this[offset] = value & 0xff;
    return offset + 1;
};
Buffer.prototype.writeUint16LE = Buffer.prototype.writeUInt16LE = function writeUInt16LE(value, offset, noAssert) {
    value = +value;
    offset = offset >>> 0;
    if (!noAssert) checkInt(this, value, offset, 2, 0xffff, 0);
    this[offset] = value & 0xff;
    this[offset + 1] = value >>> 8;
    return offset + 2;
};
Buffer.prototype.writeUint16BE = Buffer.prototype.writeUInt16BE = function writeUInt16BE(value, offset, noAssert) {
    value = +value;
    offset = offset >>> 0;
    if (!noAssert) checkInt(this, value, offset, 2, 0xffff, 0);
    this[offset] = value >>> 8;
    this[offset + 1] = value & 0xff;
    return offset + 2;
};
Buffer.prototype.writeUint32LE = Buffer.prototype.writeUInt32LE = function writeUInt32LE(value, offset, noAssert) {
    value = +value;
    offset = offset >>> 0;
    if (!noAssert) checkInt(this, value, offset, 4, 0xffffffff, 0);
    this[offset + 3] = value >>> 24;
    this[offset + 2] = value >>> 16;
    this[offset + 1] = value >>> 8;
    this[offset] = value & 0xff;
    return offset + 4;
};
Buffer.prototype.writeUint32BE = Buffer.prototype.writeUInt32BE = function writeUInt32BE(value, offset, noAssert) {
    value = +value;
    offset = offset >>> 0;
    if (!noAssert) checkInt(this, value, offset, 4, 0xffffffff, 0);
    this[offset] = value >>> 24;
    this[offset + 1] = value >>> 16;
    this[offset + 2] = value >>> 8;
    this[offset + 3] = value & 0xff;
    return offset + 4;
};
function wrtBigUInt64LE(buf, value, offset, min, max) {
    checkIntBI(value, min, max, buf, offset, 7);
    let lo = Number(value & BigInt(0xffffffff));
    buf[offset++] = lo;
    lo = lo >> 8;
    buf[offset++] = lo;
    lo = lo >> 8;
    buf[offset++] = lo;
    lo = lo >> 8;
    buf[offset++] = lo;
    let hi = Number(value >> BigInt(32) & BigInt(0xffffffff));
    buf[offset++] = hi;
    hi = hi >> 8;
    buf[offset++] = hi;
    hi = hi >> 8;
    buf[offset++] = hi;
    hi = hi >> 8;
    buf[offset++] = hi;
    return offset;
}
function wrtBigUInt64BE(buf, value, offset, min, max) {
    checkIntBI(value, min, max, buf, offset, 7);
    let lo = Number(value & BigInt(0xffffffff));
    buf[offset + 7] = lo;
    lo = lo >> 8;
    buf[offset + 6] = lo;
    lo = lo >> 8;
    buf[offset + 5] = lo;
    lo = lo >> 8;
    buf[offset + 4] = lo;
    let hi = Number(value >> BigInt(32) & BigInt(0xffffffff));
    buf[offset + 3] = hi;
    hi = hi >> 8;
    buf[offset + 2] = hi;
    hi = hi >> 8;
    buf[offset + 1] = hi;
    hi = hi >> 8;
    buf[offset] = hi;
    return offset + 8;
}
Buffer.prototype.writeBigUInt64LE = defineBigIntMethod(function writeBigUInt64LE(value, offset = 0) {
    return wrtBigUInt64LE(this, value, offset, BigInt(0), BigInt('0xffffffffffffffff'));
});
Buffer.prototype.writeBigUInt64BE = defineBigIntMethod(function writeBigUInt64BE(value, offset = 0) {
    return wrtBigUInt64BE(this, value, offset, BigInt(0), BigInt('0xffffffffffffffff'));
});
Buffer.prototype.writeIntLE = function writeIntLE(value, offset, byteLength, noAssert) {
    value = +value;
    offset = offset >>> 0;
    if (!noAssert) {
        const limit = Math.pow(2, 8 * byteLength - 1);
        checkInt(this, value, offset, byteLength, limit - 1, -limit);
    }
    let i = 0;
    let mul = 1;
    let sub = 0;
    this[offset] = value & 0xFF;
    while(++i < byteLength && (mul *= 0x100)){
        if (value < 0 && sub === 0 && this[offset + i - 1] !== 0) sub = 1;
        this[offset + i] = (value / mul >> 0) - sub & 0xFF;
    }
    return offset + byteLength;
};
Buffer.prototype.writeIntBE = function writeIntBE(value, offset, byteLength, noAssert) {
    value = +value;
    offset = offset >>> 0;
    if (!noAssert) {
        const limit = Math.pow(2, 8 * byteLength - 1);
        checkInt(this, value, offset, byteLength, limit - 1, -limit);
    }
    let i = byteLength - 1;
    let mul = 1;
    let sub = 0;
    this[offset + i] = value & 0xFF;
    while(--i >= 0 && (mul *= 0x100)){
        if (value < 0 && sub === 0 && this[offset + i + 1] !== 0) sub = 1;
        this[offset + i] = (value / mul >> 0) - sub & 0xFF;
    }
    return offset + byteLength;
};
Buffer.prototype.writeInt8 = function writeInt8(value, offset, noAssert) {
    value = +value;
    offset = offset >>> 0;
    if (!noAssert) checkInt(this, value, offset, 1, 0x7f, -128);
    if (value < 0) value = 0xff + value + 1;
    this[offset] = value & 0xff;
    return offset + 1;
};
Buffer.prototype.writeInt16LE = function writeInt16LE(value, offset, noAssert) {
    value = +value;
    offset = offset >>> 0;
    if (!noAssert) checkInt(this, value, offset, 2, 0x7fff, -32768);
    this[offset] = value & 0xff;
    this[offset + 1] = value >>> 8;
    return offset + 2;
};
Buffer.prototype.writeInt16BE = function writeInt16BE(value, offset, noAssert) {
    value = +value;
    offset = offset >>> 0;
    if (!noAssert) checkInt(this, value, offset, 2, 0x7fff, -32768);
    this[offset] = value >>> 8;
    this[offset + 1] = value & 0xff;
    return offset + 2;
};
Buffer.prototype.writeInt32LE = function writeInt32LE(value, offset, noAssert) {
    value = +value;
    offset = offset >>> 0;
    if (!noAssert) checkInt(this, value, offset, 4, 0x7fffffff, -2147483648);
    this[offset] = value & 0xff;
    this[offset + 1] = value >>> 8;
    this[offset + 2] = value >>> 16;
    this[offset + 3] = value >>> 24;
    return offset + 4;
};
Buffer.prototype.writeInt32BE = function writeInt32BE(value, offset, noAssert) {
    value = +value;
    offset = offset >>> 0;
    if (!noAssert) checkInt(this, value, offset, 4, 0x7fffffff, -2147483648);
    if (value < 0) value = 0xffffffff + value + 1;
    this[offset] = value >>> 24;
    this[offset + 1] = value >>> 16;
    this[offset + 2] = value >>> 8;
    this[offset + 3] = value & 0xff;
    return offset + 4;
};
Buffer.prototype.writeBigInt64LE = defineBigIntMethod(function writeBigInt64LE(value, offset = 0) {
    return wrtBigUInt64LE(this, value, offset, -BigInt('0x8000000000000000'), BigInt('0x7fffffffffffffff'));
});
Buffer.prototype.writeBigInt64BE = defineBigIntMethod(function writeBigInt64BE(value, offset = 0) {
    return wrtBigUInt64BE(this, value, offset, -BigInt('0x8000000000000000'), BigInt('0x7fffffffffffffff'));
});
function checkIEEE754(buf, value, offset, ext, max, min) {
    if (offset + ext > buf.length) throw new RangeError('Index out of range');
    if (offset < 0) throw new RangeError('Index out of range');
}
function writeFloat(buf, value, offset, littleEndian, noAssert) {
    value = +value;
    offset = offset >>> 0;
    if (!noAssert) checkIEEE754(buf, value, offset, 4, 3.4028234663852886e+38, -340282346638528860000000000000000000000);
    ieee754.write(buf, value, offset, littleEndian, 23, 4);
    return offset + 4;
}
Buffer.prototype.writeFloatLE = function writeFloatLE(value, offset, noAssert) {
    return writeFloat(this, value, offset, true, noAssert);
};
Buffer.prototype.writeFloatBE = function writeFloatBE(value, offset, noAssert) {
    return writeFloat(this, value, offset, false, noAssert);
};
function writeDouble(buf, value, offset, littleEndian, noAssert) {
    value = +value;
    offset = offset >>> 0;
    if (!noAssert) checkIEEE754(buf, value, offset, 8, 1.7976931348623157E+308, -179769313486231570000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000);
    ieee754.write(buf, value, offset, littleEndian, 52, 8);
    return offset + 8;
}
Buffer.prototype.writeDoubleLE = function writeDoubleLE(value, offset, noAssert) {
    return writeDouble(this, value, offset, true, noAssert);
};
Buffer.prototype.writeDoubleBE = function writeDoubleBE(value, offset, noAssert) {
    return writeDouble(this, value, offset, false, noAssert);
};
// copy(targetBuffer, targetStart=0, sourceStart=0, sourceEnd=buffer.length)
Buffer.prototype.copy = function copy(target, targetStart, start, end) {
    if (!Buffer.isBuffer(target)) throw new TypeError('argument should be a Buffer');
    if (!start) start = 0;
    if (!end && end !== 0) end = this.length;
    if (targetStart >= target.length) targetStart = target.length;
    if (!targetStart) targetStart = 0;
    if (end > 0 && end < start) end = start;
    // Copy 0 bytes; we're done
    if (end === start) return 0;
    if (target.length === 0 || this.length === 0) return 0;
    // Fatal error conditions
    if (targetStart < 0) throw new RangeError('targetStart out of bounds');
    if (start < 0 || start >= this.length) throw new RangeError('Index out of range');
    if (end < 0) throw new RangeError('sourceEnd out of bounds');
    // Are we oob?
    if (end > this.length) end = this.length;
    if (target.length - targetStart < end - start) end = target.length - targetStart + start;
    const len = end - start;
    if (this === target && typeof Uint8Array.prototype.copyWithin === 'function') // Use built-in when available, missing from IE11
    this.copyWithin(targetStart, start, end);
    else Uint8Array.prototype.set.call(target, this.subarray(start, end), targetStart);
    return len;
};
// Usage:
//    buffer.fill(number[, offset[, end]])
//    buffer.fill(buffer[, offset[, end]])
//    buffer.fill(string[, offset[, end]][, encoding])
Buffer.prototype.fill = function fill(val, start, end, encoding) {
    // Handle string cases:
    if (typeof val === 'string') {
        if (typeof start === 'string') {
            encoding = start;
            start = 0;
            end = this.length;
        } else if (typeof end === 'string') {
            encoding = end;
            end = this.length;
        }
        if (encoding !== undefined && typeof encoding !== 'string') throw new TypeError('encoding must be a string');
        if (typeof encoding === 'string' && !Buffer.isEncoding(encoding)) throw new TypeError('Unknown encoding: ' + encoding);
        if (val.length === 1) {
            const code = val.charCodeAt(0);
            if (encoding === 'utf8' && code < 128 || encoding === 'latin1') // Fast path: If `val` fits into a single byte, use that numeric value.
            val = code;
        }
    } else if (typeof val === 'number') val = val & 255;
    else if (typeof val === 'boolean') val = Number(val);
    // Invalid ranges are not set to a default, so can range check early.
    if (start < 0 || this.length < start || this.length < end) throw new RangeError('Out of range index');
    if (end <= start) return this;
    start = start >>> 0;
    end = end === undefined ? this.length : end >>> 0;
    if (!val) val = 0;
    let i;
    if (typeof val === 'number') for(i = start; i < end; ++i)this[i] = val;
    else {
        const bytes = Buffer.isBuffer(val) ? val : Buffer.from(val, encoding);
        const len = bytes.length;
        if (len === 0) throw new TypeError('The value "' + val + '" is invalid for argument "value"');
        for(i = 0; i < end - start; ++i)this[i + start] = bytes[i % len];
    }
    return this;
};
// CUSTOM ERRORS
// =============
// Simplified versions from Node, changed for Buffer-only usage
const errors = {};
function E(sym, getMessage, Base) {
    errors[sym] = class NodeError extends Base {
        constructor(){
            super();
            Object.defineProperty(this, 'message', {
                value: getMessage.apply(this, arguments),
                writable: true,
                configurable: true
            });
            // Add the error code to the name to include it in the stack trace.
            this.name = `${this.name} [${sym}]`;
            // Access the stack to generate the error message including the error code
            // from the name.
            this.stack // eslint-disable-line no-unused-expressions
            ;
            // Reset the name to the actual name.
            delete this.name;
        }
        get code() {
            return sym;
        }
        set code(value) {
            Object.defineProperty(this, 'code', {
                configurable: true,
                enumerable: true,
                value,
                writable: true
            });
        }
        toString() {
            return `${this.name} [${sym}]: ${this.message}`;
        }
    };
}
E('ERR_BUFFER_OUT_OF_BOUNDS', function(name) {
    if (name) return `${name} is outside of buffer bounds`;
    return 'Attempt to access memory outside buffer bounds';
}, RangeError);
E('ERR_INVALID_ARG_TYPE', function(name, actual) {
    return `The "${name}" argument must be of type number. Received type ${typeof actual}`;
}, TypeError);
E('ERR_OUT_OF_RANGE', function(str, range, input) {
    let msg = `The value of "${str}" is out of range.`;
    let received = input;
    if (Number.isInteger(input) && Math.abs(input) > 2 ** 32) received = addNumericalSeparator(String(input));
    else if (typeof input === 'bigint') {
        received = String(input);
        if (input > BigInt(2) ** BigInt(32) || input < -(BigInt(2) ** BigInt(32))) received = addNumericalSeparator(received);
        received += 'n';
    }
    msg += ` It must be ${range}. Received ${received}`;
    return msg;
}, RangeError);
function addNumericalSeparator(val) {
    let res = '';
    let i = val.length;
    const start = val[0] === '-' ? 1 : 0;
    for(; i >= start + 4; i -= 3)res = `_${val.slice(i - 3, i)}${res}`;
    return `${val.slice(0, i)}${res}`;
}
// CHECK FUNCTIONS
// ===============
function checkBounds(buf, offset, byteLength) {
    validateNumber(offset, 'offset');
    if (buf[offset] === undefined || buf[offset + byteLength] === undefined) boundsError(offset, buf.length - (byteLength + 1));
}
function checkIntBI(value, min, max, buf, offset, byteLength) {
    if (value > max || value < min) {
        const n = typeof min === 'bigint' ? 'n' : '';
        let range;
        if (byteLength > 3) {
            if (min === 0 || min === BigInt(0)) range = `>= 0${n} and < 2${n} ** ${(byteLength + 1) * 8}${n}`;
            else range = `>= -(2${n} ** ${(byteLength + 1) * 8 - 1}${n}) and < 2 ** ` + `${(byteLength + 1) * 8 - 1}${n}`;
        } else range = `>= ${min}${n} and <= ${max}${n}`;
        throw new errors.ERR_OUT_OF_RANGE('value', range, value);
    }
    checkBounds(buf, offset, byteLength);
}
function validateNumber(value, name) {
    if (typeof value !== 'number') throw new errors.ERR_INVALID_ARG_TYPE(name, 'number', value);
}
function boundsError(value, length, type) {
    if (Math.floor(value) !== value) {
        validateNumber(value, type);
        throw new errors.ERR_OUT_OF_RANGE(type || 'offset', 'an integer', value);
    }
    if (length < 0) throw new errors.ERR_BUFFER_OUT_OF_BOUNDS();
    throw new errors.ERR_OUT_OF_RANGE(type || 'offset', `>= ${type ? 1 : 0} and <= ${length}`, value);
}
// HELPER FUNCTIONS
// ================
const INVALID_BASE64_RE = /[^+/0-9A-Za-z-_]/g;
function base64clean(str) {
    // Node takes equal signs as end of the Base64 encoding
    str = str.split('=')[0];
    // Node strips out invalid characters like \n and \t from the string, base64-js does not
    str = str.trim().replace(INVALID_BASE64_RE, '');
    // Node converts strings with length < 2 to ''
    if (str.length < 2) return '';
    // Node allows for non-padded base64 strings (missing trailing ===), base64-js does not
    while(str.length % 4 !== 0)str = str + '=';
    return str;
}
function utf8ToBytes(string, units) {
    units = units || Infinity;
    let codePoint;
    const length = string.length;
    let leadSurrogate = null;
    const bytes = [];
    for(let i = 0; i < length; ++i){
        codePoint = string.charCodeAt(i);
        // is surrogate component
        if (codePoint > 0xD7FF && codePoint < 0xE000) {
            // last char was a lead
            if (!leadSurrogate) {
                // no lead yet
                if (codePoint > 0xDBFF) {
                    // unexpected trail
                    if ((units -= 3) > -1) bytes.push(0xEF, 0xBF, 0xBD);
                    continue;
                } else if (i + 1 === length) {
                    // unpaired lead
                    if ((units -= 3) > -1) bytes.push(0xEF, 0xBF, 0xBD);
                    continue;
                }
                // valid lead
                leadSurrogate = codePoint;
                continue;
            }
            // 2 leads in a row
            if (codePoint < 0xDC00) {
                if ((units -= 3) > -1) bytes.push(0xEF, 0xBF, 0xBD);
                leadSurrogate = codePoint;
                continue;
            }
            // valid surrogate pair
            codePoint = (leadSurrogate - 0xD800 << 10 | codePoint - 0xDC00) + 0x10000;
        } else if (leadSurrogate) // valid bmp char, but last char was a lead
        {
            if ((units -= 3) > -1) bytes.push(0xEF, 0xBF, 0xBD);
        }
        leadSurrogate = null;
        // encode utf8
        if (codePoint < 0x80) {
            if ((units -= 1) < 0) break;
            bytes.push(codePoint);
        } else if (codePoint < 0x800) {
            if ((units -= 2) < 0) break;
            bytes.push(codePoint >> 0x6 | 0xC0, codePoint & 0x3F | 0x80);
        } else if (codePoint < 0x10000) {
            if ((units -= 3) < 0) break;
            bytes.push(codePoint >> 0xC | 0xE0, codePoint >> 0x6 & 0x3F | 0x80, codePoint & 0x3F | 0x80);
        } else if (codePoint < 0x110000) {
            if ((units -= 4) < 0) break;
            bytes.push(codePoint >> 0x12 | 0xF0, codePoint >> 0xC & 0x3F | 0x80, codePoint >> 0x6 & 0x3F | 0x80, codePoint & 0x3F | 0x80);
        } else throw new Error('Invalid code point');
    }
    return bytes;
}
function asciiToBytes(str) {
    const byteArray = [];
    for(let i = 0; i < str.length; ++i)// Node's code seems to be doing this and not & 0x7F..
    byteArray.push(str.charCodeAt(i) & 0xFF);
    return byteArray;
}
function utf16leToBytes(str, units) {
    let c, hi, lo;
    const byteArray = [];
    for(let i = 0; i < str.length; ++i){
        if ((units -= 2) < 0) break;
        c = str.charCodeAt(i);
        hi = c >> 8;
        lo = c % 256;
        byteArray.push(lo);
        byteArray.push(hi);
    }
    return byteArray;
}
function base64ToBytes(str) {
    return base64.toByteArray(base64clean(str));
}
function blitBuffer(src, dst, offset, length) {
    let i;
    for(i = 0; i < length; ++i){
        if (i + offset >= dst.length || i >= src.length) break;
        dst[i + offset] = src[i];
    }
    return i;
}
// ArrayBuffer or Uint8Array objects from other contexts (i.e. iframes) do not pass
// the `instanceof` check but they should be treated as of that type.
// See: https://github.com/feross/buffer/issues/166
function isInstance(obj, type) {
    return obj instanceof type || obj != null && obj.constructor != null && obj.constructor.name != null && obj.constructor.name === type.name;
}
function numberIsNaN(obj) {
    // For IE11 support
    return obj !== obj // eslint-disable-line no-self-compare
    ;
}
// Create lookup table for `toString('hex')`
// See: https://github.com/feross/buffer/issues/219
const hexSliceLookupTable = function() {
    const alphabet = '0123456789abcdef';
    const table = new Array(256);
    for(let i = 0; i < 16; ++i){
        const i16 = i * 16;
        for(let j = 0; j < 16; ++j)table[i16 + j] = alphabet[i] + alphabet[j];
    }
    return table;
}();
// Return not function with Error if BigInt not supported
function defineBigIntMethod(fn) {
    return typeof BigInt === 'undefined' ? BufferBigIntNotDefined : fn;
}
function BufferBigIntNotDefined() {
    throw new Error('BigInt not supported');
}

},{"9c62938f1dccc73c":"9I2RJ","aceacb6a4531a9d2":"geXY6"}],"9I2RJ":[function(require,module,exports,__globalThis) {
'use strict';
exports.byteLength = byteLength;
exports.toByteArray = toByteArray;
exports.fromByteArray = fromByteArray;
var lookup = [];
var revLookup = [];
var Arr = typeof Uint8Array !== 'undefined' ? Uint8Array : Array;
var code = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
for(var i = 0, len = code.length; i < len; ++i){
    lookup[i] = code[i];
    revLookup[code.charCodeAt(i)] = i;
}
// Support decoding URL-safe base64 strings, as Node.js does.
// See: https://en.wikipedia.org/wiki/Base64#URL_applications
revLookup['-'.charCodeAt(0)] = 62;
revLookup['_'.charCodeAt(0)] = 63;
function getLens(b64) {
    var len = b64.length;
    if (len % 4 > 0) throw new Error('Invalid string. Length must be a multiple of 4');
    // Trim off extra bytes after placeholder bytes are found
    // See: https://github.com/beatgammit/base64-js/issues/42
    var validLen = b64.indexOf('=');
    if (validLen === -1) validLen = len;
    var placeHoldersLen = validLen === len ? 0 : 4 - validLen % 4;
    return [
        validLen,
        placeHoldersLen
    ];
}
// base64 is 4/3 + up to two characters of the original data
function byteLength(b64) {
    var lens = getLens(b64);
    var validLen = lens[0];
    var placeHoldersLen = lens[1];
    return (validLen + placeHoldersLen) * 3 / 4 - placeHoldersLen;
}
function _byteLength(b64, validLen, placeHoldersLen) {
    return (validLen + placeHoldersLen) * 3 / 4 - placeHoldersLen;
}
function toByteArray(b64) {
    var tmp;
    var lens = getLens(b64);
    var validLen = lens[0];
    var placeHoldersLen = lens[1];
    var arr = new Arr(_byteLength(b64, validLen, placeHoldersLen));
    var curByte = 0;
    // if there are placeholders, only get up to the last complete 4 chars
    var len = placeHoldersLen > 0 ? validLen - 4 : validLen;
    var i;
    for(i = 0; i < len; i += 4){
        tmp = revLookup[b64.charCodeAt(i)] << 18 | revLookup[b64.charCodeAt(i + 1)] << 12 | revLookup[b64.charCodeAt(i + 2)] << 6 | revLookup[b64.charCodeAt(i + 3)];
        arr[curByte++] = tmp >> 16 & 0xFF;
        arr[curByte++] = tmp >> 8 & 0xFF;
        arr[curByte++] = tmp & 0xFF;
    }
    if (placeHoldersLen === 2) {
        tmp = revLookup[b64.charCodeAt(i)] << 2 | revLookup[b64.charCodeAt(i + 1)] >> 4;
        arr[curByte++] = tmp & 0xFF;
    }
    if (placeHoldersLen === 1) {
        tmp = revLookup[b64.charCodeAt(i)] << 10 | revLookup[b64.charCodeAt(i + 1)] << 4 | revLookup[b64.charCodeAt(i + 2)] >> 2;
        arr[curByte++] = tmp >> 8 & 0xFF;
        arr[curByte++] = tmp & 0xFF;
    }
    return arr;
}
function tripletToBase64(num) {
    return lookup[num >> 18 & 0x3F] + lookup[num >> 12 & 0x3F] + lookup[num >> 6 & 0x3F] + lookup[num & 0x3F];
}
function encodeChunk(uint8, start, end) {
    var tmp;
    var output = [];
    for(var i = start; i < end; i += 3){
        tmp = (uint8[i] << 16 & 0xFF0000) + (uint8[i + 1] << 8 & 0xFF00) + (uint8[i + 2] & 0xFF);
        output.push(tripletToBase64(tmp));
    }
    return output.join('');
}
function fromByteArray(uint8) {
    var tmp;
    var len = uint8.length;
    var extraBytes = len % 3 // if we have 1 byte left, pad 2 bytes
    ;
    var parts = [];
    var maxChunkLength = 16383 // must be multiple of 3
    ;
    // go through the array every three bytes, we'll deal with trailing stuff later
    for(var i = 0, len2 = len - extraBytes; i < len2; i += maxChunkLength)parts.push(encodeChunk(uint8, i, i + maxChunkLength > len2 ? len2 : i + maxChunkLength));
    // pad the end with zeros, but make sure to not forget the extra bytes
    if (extraBytes === 1) {
        tmp = uint8[len - 1];
        parts.push(lookup[tmp >> 2] + lookup[tmp << 4 & 0x3F] + '==');
    } else if (extraBytes === 2) {
        tmp = (uint8[len - 2] << 8) + uint8[len - 1];
        parts.push(lookup[tmp >> 10] + lookup[tmp >> 4 & 0x3F] + lookup[tmp << 2 & 0x3F] + '=');
    }
    return parts.join('');
}

},{}],"geXY6":[function(require,module,exports,__globalThis) {
/*! ieee754. BSD-3-Clause License. Feross Aboukhadijeh <https://feross.org/opensource> */ exports.read = function(buffer, offset, isLE, mLen, nBytes) {
    var e, m;
    var eLen = nBytes * 8 - mLen - 1;
    var eMax = (1 << eLen) - 1;
    var eBias = eMax >> 1;
    var nBits = -7;
    var i = isLE ? nBytes - 1 : 0;
    var d = isLE ? -1 : 1;
    var s = buffer[offset + i];
    i += d;
    e = s & (1 << -nBits) - 1;
    s >>= -nBits;
    nBits += eLen;
    for(; nBits > 0; e = e * 256 + buffer[offset + i], i += d, nBits -= 8);
    m = e & (1 << -nBits) - 1;
    e >>= -nBits;
    nBits += mLen;
    for(; nBits > 0; m = m * 256 + buffer[offset + i], i += d, nBits -= 8);
    if (e === 0) e = 1 - eBias;
    else if (e === eMax) return m ? NaN : (s ? -1 : 1) * Infinity;
    else {
        m = m + Math.pow(2, mLen);
        e = e - eBias;
    }
    return (s ? -1 : 1) * m * Math.pow(2, e - mLen);
};
exports.write = function(buffer, value, offset, isLE, mLen, nBytes) {
    var e, m, c;
    var eLen = nBytes * 8 - mLen - 1;
    var eMax = (1 << eLen) - 1;
    var eBias = eMax >> 1;
    var rt = mLen === 23 ? Math.pow(2, -24) - Math.pow(2, -77) : 0;
    var i = isLE ? 0 : nBytes - 1;
    var d = isLE ? 1 : -1;
    var s = value < 0 || value === 0 && 1 / value < 0 ? 1 : 0;
    value = Math.abs(value);
    if (isNaN(value) || value === Infinity) {
        m = isNaN(value) ? 1 : 0;
        e = eMax;
    } else {
        e = Math.floor(Math.log(value) / Math.LN2);
        if (value * (c = Math.pow(2, -e)) < 1) {
            e--;
            c *= 2;
        }
        if (e + eBias >= 1) value += rt / c;
        else value += rt * Math.pow(2, 1 - eBias);
        if (value * c >= 2) {
            e++;
            c /= 2;
        }
        if (e + eBias >= eMax) {
            m = 0;
            e = eMax;
        } else if (e + eBias >= 1) {
            m = (value * c - 1) * Math.pow(2, mLen);
            e = e + eBias;
        } else {
            m = value * Math.pow(2, eBias - 1) * Math.pow(2, mLen);
            e = 0;
        }
    }
    for(; mLen >= 8; buffer[offset + i] = m & 0xff, i += d, m /= 256, mLen -= 8);
    e = e << mLen | m;
    eLen += mLen;
    for(; eLen > 0; buffer[offset + i] = e & 0xff, i += d, e /= 256, eLen -= 8);
    buffer[offset + i - d] |= s * 128;
};

},{}],"89v90":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
parcelHelpers.export(exports, "C1Type", ()=>C1Type);
parcelHelpers.export(exports, "C1", ()=>C1);
parcelHelpers.export(exports, "Unpackr", ()=>Unpackr);
parcelHelpers.export(exports, "getPosition", ()=>getPosition);
parcelHelpers.export(exports, "checkedRead", ()=>checkedRead);
parcelHelpers.export(exports, "read", ()=>read);
parcelHelpers.export(exports, "loadStructures", ()=>loadStructures);
parcelHelpers.export(exports, "isNativeAccelerationEnabled", ()=>isNativeAccelerationEnabled);
parcelHelpers.export(exports, "setExtractor", ()=>setExtractor);
parcelHelpers.export(exports, "readString", ()=>readString);
parcelHelpers.export(exports, "typedArrays", ()=>typedArrays);
parcelHelpers.export(exports, "clearSource", ()=>clearSource);
parcelHelpers.export(exports, "addExtension", ()=>addExtension);
parcelHelpers.export(exports, "mult10", ()=>mult10);
parcelHelpers.export(exports, "Decoder", ()=>Decoder);
parcelHelpers.export(exports, "unpack", ()=>unpack);
parcelHelpers.export(exports, "unpackMultiple", ()=>unpackMultiple);
parcelHelpers.export(exports, "decode", ()=>decode);
parcelHelpers.export(exports, "FLOAT32_OPTIONS", ()=>FLOAT32_OPTIONS);
parcelHelpers.export(exports, "roundFloat32", ()=>roundFloat32);
parcelHelpers.export(exports, "setReadStruct", ()=>setReadStruct);
var Buffer = require("b5a1b40c14b71778").Buffer;
var decoder;
try {
    decoder = new TextDecoder();
} catch (error) {}
var src;
var srcEnd;
var position = 0;
var alreadySet;
const EMPTY_ARRAY = [];
var strings = EMPTY_ARRAY;
var stringPosition = 0;
var currentUnpackr = {};
var currentStructures;
var srcString;
var srcStringStart = 0;
var srcStringEnd = 0;
var bundledStrings;
var referenceMap;
var currentExtensions = [];
var dataView;
var defaultOptions = {
    useRecords: false,
    mapsAsObjects: true
};
class C1Type {
}
const C1 = new C1Type();
C1.name = 'MessagePack 0xC1';
var sequentialMode = false;
var inlineObjectReadThreshold = 2;
var readStruct, onLoadedStructures, onSaveState;
var BlockedFunction // we use search and replace to change the next call to BlockedFunction to avoid CSP issues for
;
class Unpackr {
    constructor(options){
        if (options) {
            if (options.useRecords === false && options.mapsAsObjects === undefined) options.mapsAsObjects = true;
            if (options.sequential && options.trusted !== false) {
                options.trusted = true;
                if (!options.structures && options.useRecords != false) {
                    options.structures = [];
                    if (!options.maxSharedStructures) options.maxSharedStructures = 0;
                }
            }
            if (options.structures) options.structures.sharedLength = options.structures.length;
            else if (options.getStructures) {
                (options.structures = []).uninitialized = true // this is what we use to denote an uninitialized structures
                ;
                options.structures.sharedLength = 0;
            }
            if (options.int64AsNumber) options.int64AsType = 'number';
        }
        Object.assign(this, options);
    }
    unpack(source, options) {
        if (src) // re-entrant execution, save the state and restore it after we do this unpack
        return saveState(()=>{
            clearSource();
            return this ? this.unpack(source, options) : Unpackr.prototype.unpack.call(defaultOptions, source, options);
        });
        if (!source.buffer && source.constructor === ArrayBuffer) source = typeof Buffer !== 'undefined' ? Buffer.from(source) : new Uint8Array(source);
        if (typeof options === 'object') {
            srcEnd = options.end || source.length;
            position = options.start || 0;
        } else {
            position = 0;
            srcEnd = options > -1 ? options : source.length;
        }
        stringPosition = 0;
        srcStringEnd = 0;
        srcString = null;
        strings = EMPTY_ARRAY;
        bundledStrings = null;
        src = source;
        // this provides cached access to the data view for a buffer if it is getting reused, which is a recommend
        // technique for getting data from a database where it can be copied into an existing buffer instead of creating
        // new ones
        try {
            dataView = source.dataView || (source.dataView = new DataView(source.buffer, source.byteOffset, source.byteLength));
        } catch (error) {
            // if it doesn't have a buffer, maybe it is the wrong type of object
            src = null;
            if (source instanceof Uint8Array) throw error;
            throw new Error('Source must be a Uint8Array or Buffer but was a ' + (source && typeof source == 'object' ? source.constructor.name : typeof source));
        }
        if (this instanceof Unpackr) {
            currentUnpackr = this;
            if (this.structures) {
                currentStructures = this.structures;
                return checkedRead(options);
            } else if (!currentStructures || currentStructures.length > 0) currentStructures = [];
        } else {
            currentUnpackr = defaultOptions;
            if (!currentStructures || currentStructures.length > 0) currentStructures = [];
        }
        return checkedRead(options);
    }
    unpackMultiple(source, forEach) {
        let values, lastPosition = 0;
        try {
            sequentialMode = true;
            let size = source.length;
            let value = this ? this.unpack(source, size) : defaultUnpackr.unpack(source, size);
            if (forEach) {
                if (forEach(value, lastPosition, position) === false) return;
                while(position < size){
                    lastPosition = position;
                    if (forEach(checkedRead(), lastPosition, position) === false) return;
                }
            } else {
                values = [
                    value
                ];
                while(position < size){
                    lastPosition = position;
                    values.push(checkedRead());
                }
                return values;
            }
        } catch (error) {
            error.lastPosition = lastPosition;
            error.values = values;
            throw error;
        } finally{
            sequentialMode = false;
            clearSource();
        }
    }
    _mergeStructures(loadedStructures, existingStructures) {
        if (onLoadedStructures) loadedStructures = onLoadedStructures.call(this, loadedStructures);
        loadedStructures = loadedStructures || [];
        if (Object.isFrozen(loadedStructures)) loadedStructures = loadedStructures.map((structure)=>structure.slice(0));
        for(let i = 0, l = loadedStructures.length; i < l; i++){
            let structure = loadedStructures[i];
            if (structure) {
                structure.isShared = true;
                if (i >= 32) structure.highByte = i - 32 >> 5;
            }
        }
        loadedStructures.sharedLength = loadedStructures.length;
        for(let id in existingStructures || [])if (id >= 0) {
            let structure = loadedStructures[id];
            let existing = existingStructures[id];
            if (existing) {
                if (structure) (loadedStructures.restoreStructures || (loadedStructures.restoreStructures = []))[id] = structure;
                loadedStructures[id] = existing;
            }
        }
        return this.structures = loadedStructures;
    }
    decode(source, options) {
        return this.unpack(source, options);
    }
}
function getPosition() {
    return position;
}
function checkedRead(options) {
    try {
        if (!currentUnpackr.trusted && !sequentialMode) {
            let sharedLength = currentStructures.sharedLength || 0;
            if (sharedLength < currentStructures.length) currentStructures.length = sharedLength;
        }
        let result;
        if (currentUnpackr.randomAccessStructure && src[position] < 0x40 && src[position] >= 0x20 && readStruct) {
            result = readStruct(src, position, srcEnd, currentUnpackr);
            src = null // dispose of this so that recursive unpack calls don't save state
            ;
            if (!(options && options.lazy) && result) result = result.toJSON();
            position = srcEnd;
        } else result = read();
        if (bundledStrings) {
            position = bundledStrings.postBundlePosition;
            bundledStrings = null;
        }
        if (sequentialMode) // we only need to restore the structures if there was an error, but if we completed a read,
        // we can clear this out and keep the structures we read
        currentStructures.restoreStructures = null;
        if (position == srcEnd) {
            // finished reading this source, cleanup references
            if (currentStructures && currentStructures.restoreStructures) restoreStructures();
            currentStructures = null;
            src = null;
            if (referenceMap) referenceMap = null;
        } else if (position > srcEnd) // over read
        throw new Error('Unexpected end of MessagePack data');
        else if (!sequentialMode) {
            let jsonView;
            try {
                jsonView = JSON.stringify(result, (_, value)=>typeof value === "bigint" ? `${value}n` : value).slice(0, 100);
            } catch (error) {
                jsonView = '(JSON view not available ' + error + ')';
            }
            throw new Error('Data read, but end of buffer not reached ' + jsonView);
        }
        // else more to read, but we are reading sequentially, so don't clear source yet
        return result;
    } catch (error) {
        if (currentStructures && currentStructures.restoreStructures) restoreStructures();
        clearSource();
        if (error instanceof RangeError || error.message.startsWith('Unexpected end of buffer') || position > srcEnd) error.incomplete = true;
        throw error;
    }
}
function restoreStructures() {
    for(let id in currentStructures.restoreStructures)currentStructures[id] = currentStructures.restoreStructures[id];
    currentStructures.restoreStructures = null;
}
function read() {
    let token = src[position++];
    if (token < 0xa0) {
        if (token < 0x80) {
            if (token < 0x40) return token;
            else {
                let structure = currentStructures[token & 0x3f] || currentUnpackr.getStructures && loadStructures()[token & 0x3f];
                if (structure) {
                    if (!structure.read) structure.read = createStructureReader(structure, token & 0x3f);
                    return structure.read();
                } else return token;
            }
        } else if (token < 0x90) {
            // map
            token -= 0x80;
            if (currentUnpackr.mapsAsObjects) {
                let object = {};
                for(let i = 0; i < token; i++){
                    let key = readKey();
                    if (key === '__proto__') key = '__proto_';
                    object[key] = read();
                }
                return object;
            } else {
                let map = new Map();
                for(let i = 0; i < token; i++)map.set(read(), read());
                return map;
            }
        } else {
            token -= 0x90;
            let array = new Array(token);
            for(let i = 0; i < token; i++)array[i] = read();
            if (currentUnpackr.freezeData) return Object.freeze(array);
            return array;
        }
    } else if (token < 0xc0) {
        // fixstr
        let length = token - 0xa0;
        if (srcStringEnd >= position) return srcString.slice(position - srcStringStart, (position += length) - srcStringStart);
        if (srcStringEnd == 0 && srcEnd < 140) {
            // for small blocks, avoiding the overhead of the extract call is helpful
            let string = length < 16 ? shortStringInJS(length) : longStringInJS(length);
            if (string != null) return string;
        }
        return readFixedString(length);
    } else {
        let value;
        switch(token){
            case 0xc0:
                return null;
            case 0xc1:
                if (bundledStrings) {
                    value = read() // followed by the length of the string in characters (not bytes!)
                    ;
                    if (value > 0) return bundledStrings[1].slice(bundledStrings.position1, bundledStrings.position1 += value);
                    else return bundledStrings[0].slice(bundledStrings.position0, bundledStrings.position0 -= value);
                }
                return C1; // "never-used", return special object to denote that
            case 0xc2:
                return false;
            case 0xc3:
                return true;
            case 0xc4:
                // bin 8
                value = src[position++];
                if (value === undefined) throw new Error('Unexpected end of buffer');
                return readBin(value);
            case 0xc5:
                // bin 16
                value = dataView.getUint16(position);
                position += 2;
                return readBin(value);
            case 0xc6:
                // bin 32
                value = dataView.getUint32(position);
                position += 4;
                return readBin(value);
            case 0xc7:
                // ext 8
                return readExt(src[position++]);
            case 0xc8:
                // ext 16
                value = dataView.getUint16(position);
                position += 2;
                return readExt(value);
            case 0xc9:
                // ext 32
                value = dataView.getUint32(position);
                position += 4;
                return readExt(value);
            case 0xca:
                value = dataView.getFloat32(position);
                if (currentUnpackr.useFloat32 > 2) {
                    // this does rounding of numbers that were encoded in 32-bit float to nearest significant decimal digit that could be preserved
                    let multiplier = mult10[(src[position] & 0x7f) << 1 | src[position + 1] >> 7];
                    position += 4;
                    return (multiplier * value + (value > 0 ? 0.5 : -0.5) >> 0) / multiplier;
                }
                position += 4;
                return value;
            case 0xcb:
                value = dataView.getFloat64(position);
                position += 8;
                return value;
            // uint handlers
            case 0xcc:
                return src[position++];
            case 0xcd:
                value = dataView.getUint16(position);
                position += 2;
                return value;
            case 0xce:
                value = dataView.getUint32(position);
                position += 4;
                return value;
            case 0xcf:
                if (currentUnpackr.int64AsType === 'number') {
                    value = dataView.getUint32(position) * 0x100000000;
                    value += dataView.getUint32(position + 4);
                } else if (currentUnpackr.int64AsType === 'string') value = dataView.getBigUint64(position).toString();
                else if (currentUnpackr.int64AsType === 'auto') {
                    value = dataView.getBigUint64(position);
                    if (value <= BigInt(2) << BigInt(52)) value = Number(value);
                } else value = dataView.getBigUint64(position);
                position += 8;
                return value;
            // int handlers
            case 0xd0:
                return dataView.getInt8(position++);
            case 0xd1:
                value = dataView.getInt16(position);
                position += 2;
                return value;
            case 0xd2:
                value = dataView.getInt32(position);
                position += 4;
                return value;
            case 0xd3:
                if (currentUnpackr.int64AsType === 'number') {
                    value = dataView.getInt32(position) * 0x100000000;
                    value += dataView.getUint32(position + 4);
                } else if (currentUnpackr.int64AsType === 'string') value = dataView.getBigInt64(position).toString();
                else if (currentUnpackr.int64AsType === 'auto') {
                    value = dataView.getBigInt64(position);
                    if (value >= BigInt(-2) << BigInt(52) && value <= BigInt(2) << BigInt(52)) value = Number(value);
                } else value = dataView.getBigInt64(position);
                position += 8;
                return value;
            case 0xd4:
                // fixext 1
                value = src[position++];
                if (value == 0x72) return recordDefinition(src[position++] & 0x3f);
                else {
                    let extension = currentExtensions[value];
                    if (extension) {
                        if (extension.read) {
                            position++ // skip filler byte
                            ;
                            return extension.read(read());
                        } else if (extension.noBuffer) {
                            position++ // skip filler byte
                            ;
                            return extension();
                        } else return extension(src.subarray(position, ++position));
                    } else throw new Error('Unknown extension ' + value);
                }
            case 0xd5:
                // fixext 2
                value = src[position];
                if (value == 0x72) {
                    position++;
                    return recordDefinition(src[position++] & 0x3f, src[position++]);
                } else return readExt(2);
            case 0xd6:
                // fixext 4
                return readExt(4);
            case 0xd7:
                // fixext 8
                return readExt(8);
            case 0xd8:
                // fixext 16
                return readExt(16);
            case 0xd9:
                // str 8
                value = src[position++];
                if (srcStringEnd >= position) return srcString.slice(position - srcStringStart, (position += value) - srcStringStart);
                return readString8(value);
            case 0xda:
                // str 16
                value = dataView.getUint16(position);
                position += 2;
                if (srcStringEnd >= position) return srcString.slice(position - srcStringStart, (position += value) - srcStringStart);
                return readString16(value);
            case 0xdb:
                // str 32
                value = dataView.getUint32(position);
                position += 4;
                if (srcStringEnd >= position) return srcString.slice(position - srcStringStart, (position += value) - srcStringStart);
                return readString32(value);
            case 0xdc:
                // array 16
                value = dataView.getUint16(position);
                position += 2;
                return readArray(value);
            case 0xdd:
                // array 32
                value = dataView.getUint32(position);
                position += 4;
                return readArray(value);
            case 0xde:
                // map 16
                value = dataView.getUint16(position);
                position += 2;
                return readMap(value);
            case 0xdf:
                // map 32
                value = dataView.getUint32(position);
                position += 4;
                return readMap(value);
            default:
                if (token >= 0xe0) return token - 0x100;
                if (token === undefined) {
                    let error = new Error('Unexpected end of MessagePack data');
                    error.incomplete = true;
                    throw error;
                }
                throw new Error('Unknown MessagePack token ' + token);
        }
    }
}
const validName = /^[a-zA-Z_$][a-zA-Z\d_$]*$/;
function createStructureReader(structure, firstId) {
    function readObject() {
        // This initial function is quick to instantiate, but runs slower. After several iterations pay the cost to build the faster function
        if (readObject.count++ > inlineObjectReadThreshold) {
            let optimizedReadObject;
            try {
                optimizedReadObject = structure.read = new Function('r', 'return function(){return ' + (currentUnpackr.freezeData ? 'Object.freeze' : '') + '({' + structure.map((key)=>key === '__proto__' ? '__proto_:r()' : validName.test(key) ? key + ':r()' : '[' + JSON.stringify(key) + ']:r()').join(',') + '})}')(read);
            } catch (error) {
                // in CF workers, the new Function call could begin to fail at any point in time
                inlineObjectReadThreshold = Infinity // disable going forward
                ;
                return readObject(); // recursively try again
            }
            structure.read0 = optimizedReadObject // keep the un-wrapped body reader in sync
            ;
            if (structure.highByte === 0) structure.read = createSecondByteReader(firstId, structure.read);
            return optimizedReadObject() // second byte is already read, if there is one so immediately read object
            ;
        }
        let object = {};
        for(let i = 0, l = structure.length; i < l; i++){
            let key = structure[i];
            if (key === '__proto__') key = '__proto_';
            object[key] = read();
        }
        if (currentUnpackr.freezeData) return Object.freeze(object);
        return object;
    }
    readObject.count = 0;
    // read0 is the un-wrapped body reader: it reads the record's values directly without
    // consuming a leading high byte. recordDefinition uses it for the immediate read that follows
    // a record definition (the high byte, if present, was already consumed). For highByte === 0
    // structures the public reader is a second-byte reader (used by later references), but the
    // definition read itself must not consume that byte.
    structure.read0 = readObject;
    if (structure.highByte === 0) return createSecondByteReader(firstId, readObject);
    return readObject;
}
const createSecondByteReader = (firstId, read0)=>{
    return function() {
        let highByte = src[position++];
        if (highByte === 0) return read0();
        let id = firstId < 32 ? -(firstId + (highByte << 5)) : firstId + (highByte << 5);
        let structure = currentStructures[id] || loadStructures()[id];
        if (!structure) throw new Error('Record id is not defined for ' + id);
        if (!structure.read) structure.read = createStructureReader(structure, firstId);
        return structure.read();
    };
};
function loadStructures() {
    let loadedStructures = saveState(()=>{
        // save the state in case getStructures modifies our buffer
        src = null;
        return currentUnpackr.getStructures();
    });
    return currentStructures = currentUnpackr._mergeStructures(loadedStructures, currentStructures);
}
var readFixedString = readStringJS;
var readString8 = readStringJS;
var readString16 = readStringJS;
var readString32 = readStringJS;
let isNativeAccelerationEnabled = false;
function setExtractor(extractStrings) {
    isNativeAccelerationEnabled = true;
    readFixedString = readString(1);
    readString8 = readString(2);
    readString16 = readString(3);
    readString32 = readString(5);
    function readString(headerLength) {
        return function readString(length) {
            let string = strings[stringPosition++];
            if (string == null) {
                if (bundledStrings) return readStringJS(length);
                let byteOffset = src.byteOffset;
                let extraction = extractStrings(position - headerLength + byteOffset, srcEnd + byteOffset, src.buffer);
                if (typeof extraction == 'string') {
                    string = extraction;
                    strings = EMPTY_ARRAY;
                } else {
                    strings = extraction;
                    stringPosition = 1;
                    srcStringEnd = 1 // even if a utf-8 string was decoded, must indicate we are in the midst of extracted strings and can't skip strings
                    ;
                    string = strings[0];
                    if (string === undefined) throw new Error('Unexpected end of buffer');
                }
            }
            let srcStringLength = string.length;
            if (srcStringLength <= length) {
                position += length;
                return string;
            }
            srcString = string;
            srcStringStart = position;
            srcStringEnd = position + srcStringLength;
            position += length;
            return string.slice(0, length) // we know we just want the beginning
            ;
        };
    }
}
function readStringJS(length) {
    let result;
    if (length < 16) {
        if (result = shortStringInJS(length)) return result;
    }
    if (length > 64 && decoder) return decoder.decode(src.subarray(position, position += length));
    const end = position + length;
    const units = [];
    result = '';
    while(position < end){
        const byte1 = src[position++];
        if ((byte1 & 0x80) === 0) // 1 byte
        units.push(byte1);
        else if ((byte1 & 0xe0) === 0xc0) {
            // 2 bytes
            const byte2 = src[position++] & 0x3f;
            const codePoint = (byte1 & 0x1f) << 6 | byte2;
            // Reject overlong encoding: 2-byte sequences must encode values >= 0x80
            if (codePoint < 0x80) units.push(0xFFFD) // replacement character
            ;
            else units.push(codePoint);
        } else if ((byte1 & 0xf0) === 0xe0) {
            // 3 bytes
            const byte2 = src[position++] & 0x3f;
            const byte3 = src[position++] & 0x3f;
            const codePoint = (byte1 & 0x1f) << 12 | byte2 << 6 | byte3;
            // Reject overlong encoding: 3-byte sequences must encode values >= 0x800
            // Also reject surrogates (0xD800-0xDFFF)
            if (codePoint < 0x800 || codePoint >= 0xD800 && codePoint <= 0xDFFF) units.push(0xFFFD) // replacement character
            ;
            else units.push(codePoint);
        } else if ((byte1 & 0xf8) === 0xf0) {
            // 4 bytes
            const byte2 = src[position++] & 0x3f;
            const byte3 = src[position++] & 0x3f;
            const byte4 = src[position++] & 0x3f;
            let unit = (byte1 & 0x07) << 0x12 | byte2 << 0x0c | byte3 << 0x06 | byte4;
            // Reject overlong encoding: 4-byte sequences must encode values >= 0x10000
            // Also reject values > 0x10FFFF (maximum valid Unicode)
            if (unit < 0x10000 || unit > 0x10FFFF) units.push(0xFFFD) // replacement character
            ;
            else if (unit > 0xffff) {
                unit -= 0x10000;
                units.push(unit >>> 10 & 0x3ff | 0xd800);
                unit = 0xdc00 | unit & 0x3ff;
                units.push(unit);
            } else units.push(unit);
        } else units.push(0xFFFD) // replacement character for invalid lead byte
        ;
        if (units.length >= 0x1000) {
            result += fromCharCode.apply(String, units);
            units.length = 0;
        }
    }
    if (units.length > 0) result += fromCharCode.apply(String, units);
    return result;
}
function readString(source, start, length) {
    let existingSrc = src;
    src = source;
    position = start;
    try {
        return readStringJS(length);
    } finally{
        src = existingSrc;
    }
}
function readArray(length) {
    let array = new Array(length);
    for(let i = 0; i < length; i++)array[i] = read();
    if (currentUnpackr.freezeData) return Object.freeze(array);
    return array;
}
function readMap(length) {
    if (currentUnpackr.mapsAsObjects) {
        let object = {};
        for(let i = 0; i < length; i++){
            let key = readKey();
            if (key === '__proto__') key = '__proto_';
            object[key] = read();
        }
        return object;
    } else {
        let map = new Map();
        for(let i = 0; i < length; i++)map.set(read(), read());
        return map;
    }
}
var fromCharCode = String.fromCharCode;
function longStringInJS(length) {
    let start = position;
    let bytes = new Array(length);
    for(let i = 0; i < length; i++){
        const byte = src[position++];
        if ((byte & 0x80) > 0) {
            position = start;
            return;
        }
        bytes[i] = byte;
    }
    return fromCharCode.apply(String, bytes);
}
function shortStringInJS(length) {
    if (length < 4) {
        if (length < 2) {
            if (length === 0) return '';
            else {
                let a = src[position++];
                if ((a & 0x80) > 1) {
                    position -= 1;
                    return;
                }
                return fromCharCode(a);
            }
        } else {
            let a = src[position++];
            let b = src[position++];
            if ((a & 0x80) > 0 || (b & 0x80) > 0) {
                position -= 2;
                return;
            }
            if (length < 3) return fromCharCode(a, b);
            let c = src[position++];
            if ((c & 0x80) > 0) {
                position -= 3;
                return;
            }
            return fromCharCode(a, b, c);
        }
    } else {
        let a = src[position++];
        let b = src[position++];
        let c = src[position++];
        let d = src[position++];
        if ((a & 0x80) > 0 || (b & 0x80) > 0 || (c & 0x80) > 0 || (d & 0x80) > 0) {
            position -= 4;
            return;
        }
        if (length < 6) {
            if (length === 4) return fromCharCode(a, b, c, d);
            else {
                let e = src[position++];
                if ((e & 0x80) > 0) {
                    position -= 5;
                    return;
                }
                return fromCharCode(a, b, c, d, e);
            }
        } else if (length < 8) {
            let e = src[position++];
            let f = src[position++];
            if ((e & 0x80) > 0 || (f & 0x80) > 0) {
                position -= 6;
                return;
            }
            if (length < 7) return fromCharCode(a, b, c, d, e, f);
            let g = src[position++];
            if ((g & 0x80) > 0) {
                position -= 7;
                return;
            }
            return fromCharCode(a, b, c, d, e, f, g);
        } else {
            let e = src[position++];
            let f = src[position++];
            let g = src[position++];
            let h = src[position++];
            if ((e & 0x80) > 0 || (f & 0x80) > 0 || (g & 0x80) > 0 || (h & 0x80) > 0) {
                position -= 8;
                return;
            }
            if (length < 10) {
                if (length === 8) return fromCharCode(a, b, c, d, e, f, g, h);
                else {
                    let i = src[position++];
                    if ((i & 0x80) > 0) {
                        position -= 9;
                        return;
                    }
                    return fromCharCode(a, b, c, d, e, f, g, h, i);
                }
            } else if (length < 12) {
                let i = src[position++];
                let j = src[position++];
                if ((i & 0x80) > 0 || (j & 0x80) > 0) {
                    position -= 10;
                    return;
                }
                if (length < 11) return fromCharCode(a, b, c, d, e, f, g, h, i, j);
                let k = src[position++];
                if ((k & 0x80) > 0) {
                    position -= 11;
                    return;
                }
                return fromCharCode(a, b, c, d, e, f, g, h, i, j, k);
            } else {
                let i = src[position++];
                let j = src[position++];
                let k = src[position++];
                let l = src[position++];
                if ((i & 0x80) > 0 || (j & 0x80) > 0 || (k & 0x80) > 0 || (l & 0x80) > 0) {
                    position -= 12;
                    return;
                }
                if (length < 14) {
                    if (length === 12) return fromCharCode(a, b, c, d, e, f, g, h, i, j, k, l);
                    else {
                        let m = src[position++];
                        if ((m & 0x80) > 0) {
                            position -= 13;
                            return;
                        }
                        return fromCharCode(a, b, c, d, e, f, g, h, i, j, k, l, m);
                    }
                } else {
                    let m = src[position++];
                    let n = src[position++];
                    if ((m & 0x80) > 0 || (n & 0x80) > 0) {
                        position -= 14;
                        return;
                    }
                    if (length < 15) return fromCharCode(a, b, c, d, e, f, g, h, i, j, k, l, m, n);
                    let o = src[position++];
                    if ((o & 0x80) > 0) {
                        position -= 15;
                        return;
                    }
                    return fromCharCode(a, b, c, d, e, f, g, h, i, j, k, l, m, n, o);
                }
            }
        }
    }
}
function readOnlyJSString() {
    let token = src[position++];
    let length;
    if (token < 0xc0) // fixstr
    length = token - 0xa0;
    else switch(token){
        case 0xd9:
            // str 8
            length = src[position++];
            break;
        case 0xda:
            // str 16
            length = dataView.getUint16(position);
            position += 2;
            break;
        case 0xdb:
            // str 32
            length = dataView.getUint32(position);
            position += 4;
            break;
        default:
            throw new Error('Expected string');
    }
    return readStringJS(length);
}
function readBin(length) {
    return currentUnpackr.copyBuffers ? // specifically use the copying slice (not the node one)
    Uint8Array.prototype.slice.call(src, position, position += length) : src.subarray(position, position += length);
}
function readExt(length) {
    let type = src[position++];
    if (currentExtensions[type]) {
        let end;
        return currentExtensions[type](src.subarray(position, end = position += length), (readPosition)=>{
            position = readPosition;
            try {
                return read();
            } finally{
                position = end;
            }
        });
    } else throw new Error('Unknown extension type ' + type);
}
var keyCache = new Array(4096);
function readKey() {
    let length = src[position++];
    if (length >= 0xa0 && length < 0xc0) {
        // fixstr, potentially use key cache
        length = length - 0xa0;
        if (srcStringEnd >= position) return srcString.slice(position - srcStringStart, (position += length) - srcStringStart);
        else if (!(srcStringEnd == 0 && srcEnd < 180)) return readFixedString(length);
    } else {
        position--;
        return asSafeString(read());
    }
    let key = (length << 5 ^ (length > 1 ? dataView.getUint16(position) : length > 0 ? src[position] : 0)) & 0xfff;
    let entry = keyCache[key];
    let checkPosition = position;
    let end = position + length - 3;
    let chunk;
    let i = 0;
    if (entry && entry.bytes == length) {
        while(checkPosition < end){
            chunk = dataView.getUint32(checkPosition);
            if (chunk != entry[i++]) {
                checkPosition = 0x70000000;
                break;
            }
            checkPosition += 4;
        }
        end += 3;
        while(checkPosition < end){
            chunk = src[checkPosition++];
            if (chunk != entry[i++]) {
                checkPosition = 0x70000000;
                break;
            }
        }
        if (checkPosition === end) {
            position = checkPosition;
            return entry.string;
        }
        end -= 3;
        checkPosition = position;
    }
    entry = [];
    keyCache[key] = entry;
    entry.bytes = length;
    while(checkPosition < end){
        chunk = dataView.getUint32(checkPosition);
        entry.push(chunk);
        checkPosition += 4;
    }
    end += 3;
    while(checkPosition < end){
        chunk = src[checkPosition++];
        entry.push(chunk);
    }
    // for small blocks, avoiding the overhead of the extract call is helpful
    let string = length < 16 ? shortStringInJS(length) : longStringInJS(length);
    if (string != null) return entry.string = string;
    return entry.string = readFixedString(length);
}
function asSafeString(property) {
    // protect against expensive (DoS) string conversions
    if (typeof property === 'string') return property;
    if (typeof property === 'number' || typeof property === 'boolean' || typeof property === 'bigint') return property.toString();
    if (property == null) return property + '';
    if (currentUnpackr.allowArraysInMapKeys && Array.isArray(property) && property.flat().every((item)=>[
            'string',
            'number',
            'boolean',
            'bigint'
        ].includes(typeof item))) return property.flat().toString();
    throw new Error(`Invalid property type for record: ${typeof property}`);
}
// the registration of the record definition extension (as "r")
const recordDefinition = (id, highByte)=>{
    let structure = read().map(asSafeString) // ensure that all keys are strings and
    ;
    // that the array is mutable
    let firstByte = id;
    if (highByte !== undefined) {
        id = id < 32 ? -((highByte << 5) + id) : (highByte << 5) + id;
        structure.highByte = highByte;
    }
    let existingStructure = currentStructures[id];
    // If it is a shared structure, we need to restore any changes after reading.
    // Also in sequential mode, we may get incomplete reads and thus errors, and we need to restore
    // to the state prior to an incomplete read in order to properly resume.
    if (existingStructure && (existingStructure.isShared || sequentialMode)) (currentStructures.restoreStructures || (currentStructures.restoreStructures = []))[id] = existingStructure;
    currentStructures[id] = structure;
    structure.read = createStructureReader(structure, firstByte);
    // The high byte (if any) was already consumed as the `highByte` argument above, so read the
    // record body directly. Going through structure.read (a second-byte reader when highByte === 0)
    // would misinterpret the first value byte as a high byte — corrupting two-byte own-record
    // definitions (0xd5 0x72 ...). createStructureReader stashes the un-wrapped body reader on
    // structure.read0 precisely for this immediate post-definition read.
    return (structure.read0 || structure.read)();
};
currentExtensions[0] = ()=>{} // notepack defines extension 0 to mean undefined, so use that as the default here
;
currentExtensions[0].noBuffer = true;
currentExtensions[0x42] = (data)=>{
    let headLength = data.byteLength % 8 || 8;
    let head = BigInt(data[0] & 0x80 ? data[0] - 0x100 : data[0]);
    for(let i = 1; i < headLength; i++){
        head <<= BigInt(8);
        head += BigInt(data[i]);
    }
    if (data.byteLength !== headLength) {
        let view = new DataView(data.buffer, data.byteOffset, data.byteLength);
        let decode = (start, end)=>{
            let length = end - start;
            if (length <= 40) {
                let out = view.getBigUint64(start);
                for(let i = start + 8; i < end; i += 8){
                    out <<= BigInt(64);
                    out |= view.getBigUint64(i);
                }
                return out;
            }
            // if (length === 8) return view.getBigUint64(start)
            let middle = start + (length >> 4 << 3);
            let left = decode(start, middle);
            let right = decode(middle, end);
            return left << BigInt((end - middle) * 8) | right;
        };
        head = head << BigInt((view.byteLength - headLength) * 8) | decode(headLength, view.byteLength);
    }
    return head;
};
let errors = {
    Error,
    EvalError,
    RangeError,
    ReferenceError,
    SyntaxError,
    TypeError,
    URIError,
    AggregateError: typeof AggregateError === 'function' ? AggregateError : null
};
currentExtensions[0x65] = ()=>{
    let data = read();
    if (!errors[data[0]]) {
        let error = Error(data[1], {
            cause: data[2]
        });
        error.name = data[0];
        return error;
    }
    return errors[data[0]](data[1], {
        cause: data[2]
    });
};
currentExtensions[0x69] = (data)=>{
    // id extension (for structured clones)
    if (currentUnpackr.structuredClone === false) throw new Error('Structured clone extension is disabled');
    let id = dataView.getUint32(position - 4);
    if (!referenceMap) referenceMap = new Map();
    let token = src[position];
    let target;
    // TODO: handle any other types that can cycle and make the code more robust if there are other extensions
    if (token >= 0x90 && token < 0xa0 || token == 0xdc || token == 0xdd) target = [];
    else if (token >= 0x80 && token < 0x90 || token == 0xde || token == 0xdf) target = new Map();
    else if ((token >= 0xc7 && token <= 0xc9 || token >= 0xd4 && token <= 0xd8) && src[position + 1] === 0x73) target = new Set();
    else target = {};
    let refEntry = {
        target
    } // a placeholder object
    ;
    referenceMap.set(id, refEntry);
    let targetProperties = read() // read the next value as the target object to id
    ;
    if (!refEntry.used) // no cycle, can just use the returned read object
    return refEntry.target = targetProperties // replace the placeholder with the real one
    ;
    else // there is a cycle, so we have to assign properties to original target
    Object.assign(target, targetProperties);
    // copy over map/set entries if we're able to
    if (target instanceof Map) for (let [k, v] of targetProperties.entries())target.set(k, v);
    if (target instanceof Set) for (let i of Array.from(targetProperties))target.add(i);
    return target;
};
currentExtensions[0x70] = (data)=>{
    // pointer extension (for structured clones)
    if (currentUnpackr.structuredClone === false) throw new Error('Structured clone extension is disabled');
    let id = dataView.getUint32(position - 4);
    let refEntry = referenceMap.get(id);
    refEntry.used = true;
    return refEntry.target;
};
currentExtensions[0x73] = ()=>new Set(read());
const typedArrays = [
    'Int8',
    'Uint8',
    'Uint8Clamped',
    'Int16',
    'Uint16',
    'Int32',
    'Uint32',
    'Float32',
    'Float64',
    'BigInt64',
    'BigUint64'
].map((type)=>type + 'Array');
let glbl = typeof globalThis === 'object' ? globalThis : window;
currentExtensions[0x74] = (data)=>{
    let typeCode = data[0];
    // we always have to slice to get a new ArrayBuffer that is aligned
    let buffer = Uint8Array.prototype.slice.call(data, 1).buffer;
    let typedArrayName = typedArrays[typeCode];
    if (!typedArrayName) {
        if (typeCode === 16) return buffer;
        if (typeCode === 17) return new DataView(buffer);
        throw new Error('Could not find typed array for code ' + typeCode);
    }
    return new glbl[typedArrayName](buffer);
};
currentExtensions[0x78] = ()=>{
    let data = read();
    return new RegExp(data[0], data[1]);
};
const TEMP_BUNDLE = [];
currentExtensions[0x62] = (data)=>{
    let dataSize = (data[0] << 24) + (data[1] << 16) + (data[2] << 8) + data[3];
    let dataPosition = position;
    position += dataSize - data.length;
    bundledStrings = TEMP_BUNDLE;
    bundledStrings = [
        readOnlyJSString(),
        readOnlyJSString()
    ];
    bundledStrings.position0 = 0;
    bundledStrings.position1 = 0;
    bundledStrings.postBundlePosition = position;
    position = dataPosition;
    return read();
};
currentExtensions[0xff] = (data)=>{
    // 32-bit date extension
    if (data.length == 4) return new Date((data[0] * 0x1000000 + (data[1] << 16) + (data[2] << 8) + data[3]) * 1000);
    else if (data.length == 8) return new Date(((data[0] << 22) + (data[1] << 14) + (data[2] << 6) + (data[3] >> 2)) / 1000000 + ((data[3] & 0x3) * 0x100000000 + data[4] * 0x1000000 + (data[5] << 16) + (data[6] << 8) + data[7]) * 1000);
    else if (data.length == 12) return new Date(((data[0] << 24) + (data[1] << 16) + (data[2] << 8) + data[3]) / 1000000 + ((data[4] & 0x80 ? -281474976710656 : 0) + data[6] * 0x10000000000 + data[7] * 0x100000000 + data[8] * 0x1000000 + (data[9] << 16) + (data[10] << 8) + data[11]) * 1000);
    else return new Date('invalid');
};
// registration of bulk record definition?
// currentExtensions[0x52] = () =>
function saveState(callback) {
    if (onSaveState) onSaveState();
    let savedSrcEnd = srcEnd;
    let savedPosition = position;
    let savedStringPosition = stringPosition;
    let savedSrcStringStart = srcStringStart;
    let savedSrcStringEnd = srcStringEnd;
    let savedSrcString = srcString;
    let savedStrings = strings;
    let savedReferenceMap = referenceMap;
    let savedBundledStrings = bundledStrings;
    // TODO: We may need to revisit this if we do more external calls to user code (since it could be slow)
    let savedSrc = new Uint8Array(src.slice(0, srcEnd)) // we copy the data in case it changes while external data is processed
    ;
    let savedStructures = currentStructures;
    let savedStructuresContents = currentStructures.slice(0, currentStructures.length);
    let savedPackr = currentUnpackr;
    let savedSequentialMode = sequentialMode;
    let value = callback();
    srcEnd = savedSrcEnd;
    position = savedPosition;
    stringPosition = savedStringPosition;
    srcStringStart = savedSrcStringStart;
    srcStringEnd = savedSrcStringEnd;
    srcString = savedSrcString;
    strings = savedStrings;
    referenceMap = savedReferenceMap;
    bundledStrings = savedBundledStrings;
    src = savedSrc;
    sequentialMode = savedSequentialMode;
    currentStructures = savedStructures;
    currentStructures.splice(0, currentStructures.length, ...savedStructuresContents);
    currentUnpackr = savedPackr;
    dataView = new DataView(src.buffer, src.byteOffset, src.byteLength);
    return value;
}
function clearSource() {
    src = null;
    referenceMap = null;
    currentStructures = null;
}
function addExtension(extension) {
    if (extension.unpack) currentExtensions[extension.type] = extension.unpack;
    else currentExtensions[extension.type] = extension;
}
const mult10 = new Array(147) // this is a table matching binary exponents to the multiplier to determine significant digit rounding
;
for(let i = 0; i < 256; i++)mult10[i] = +('1e' + Math.floor(45.15 - i * 0.30103));
const Decoder = Unpackr;
var defaultUnpackr = new Unpackr({
    useRecords: false
});
const unpack = defaultUnpackr.unpack;
const unpackMultiple = defaultUnpackr.unpackMultiple;
const decode = defaultUnpackr.unpack;
const FLOAT32_OPTIONS = {
    NEVER: 0,
    ALWAYS: 1,
    DECIMAL_ROUND: 3,
    DECIMAL_FIT: 4
};
let f32Array = new Float32Array(1);
let u8Array = new Uint8Array(f32Array.buffer, 0, 4);
function roundFloat32(float32Number) {
    f32Array[0] = float32Number;
    let multiplier = mult10[(u8Array[3] & 0x7f) << 1 | u8Array[2] >> 7];
    return (multiplier * float32Number + (float32Number > 0 ? 0.5 : -0.5) >> 0) / multiplier;
}
function setReadStruct(updatedReadStruct, loadedStructs, saveState) {
    readStruct = updatedReadStruct;
    onLoadedStructures = loadedStructs;
    onSaveState = saveState;
}

},{"b5a1b40c14b71778":"bCaf4","@parcel/transformer-js/src/esmodule-helpers.js":"jnFvT"}],"6eK7Y":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
/**
 * Given an Iterable first argument, returns an Iterable where each value is packed as a Buffer
 * If the argument is only Async Iterable, the return value will be an Async Iterable.
 * @param {Iterable|Iterator|AsyncIterable|AsyncIterator} objectIterator - iterable source, like a Readable object stream, an array, Set, or custom object
 * @param {options} [options] - msgpackr pack options
 * @returns {IterableIterator|Promise.<AsyncIterableIterator>}
 */ parcelHelpers.export(exports, "packIter", ()=>packIter);
/**
 * Given an Iterable/Iterator input which yields buffers, returns an IterableIterator which yields sync decoded objects
 * Or, given an Async Iterable/Iterator which yields promises resolving in buffers, returns an AsyncIterableIterator.
 * @param {Iterable|Iterator|AsyncIterable|AsyncIterableIterator} bufferIterator
 * @param {object} [options] - unpackr options
 * @returns {IterableIterator|Promise.<AsyncIterableIterator}
 */ parcelHelpers.export(exports, "unpackIter", ()=>unpackIter);
parcelHelpers.export(exports, "decodeIter", ()=>decodeIter);
parcelHelpers.export(exports, "encodeIter", ()=>encodeIter);
var _packJs = require("./pack.js");
var _unpackJs = require("./unpack.js");
var Buffer = require("cf54f4ca76cd8e1c").Buffer;
function packIter(objectIterator, options = {}) {
    if (!objectIterator || typeof objectIterator !== 'object') throw new Error('first argument must be an Iterable, Async Iterable, or a Promise for an Async Iterable');
    else if (typeof objectIterator[Symbol.iterator] === 'function') return packIterSync(objectIterator, options);
    else if (typeof objectIterator.then === 'function' || typeof objectIterator[Symbol.asyncIterator] === 'function') return packIterAsync(objectIterator, options);
    else throw new Error('first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a Promise');
}
function* packIterSync(objectIterator, options) {
    const packr = new (0, _packJs.Packr)(options);
    for (const value of objectIterator)yield packr.pack(value);
}
async function* packIterAsync(objectIterator, options) {
    const packr = new (0, _packJs.Packr)(options);
    for await (const value of objectIterator)yield packr.pack(value);
}
function unpackIter(bufferIterator, options = {}) {
    if (!bufferIterator || typeof bufferIterator !== 'object') throw new Error('first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a promise');
    const unpackr = new (0, _unpackJs.Unpackr)(options);
    let incomplete;
    const parser = (chunk)=>{
        let yields;
        // if there's incomplete data from previous chunk, concatinate and try again
        if (incomplete) {
            chunk = Buffer.concat([
                incomplete,
                chunk
            ]);
            incomplete = undefined;
        }
        try {
            yields = unpackr.unpackMultiple(chunk);
        } catch (err) {
            if (err.incomplete) {
                incomplete = chunk.slice(err.lastPosition);
                yields = err.values;
            } else throw err;
        }
        return yields;
    };
    if (typeof bufferIterator[Symbol.iterator] === 'function') return function* iter() {
        for (const value of bufferIterator)yield* parser(value);
    }();
    else if (typeof bufferIterator[Symbol.asyncIterator] === 'function') return async function* iter() {
        for await (const value of bufferIterator)yield* parser(value);
    }();
}
const decodeIter = unpackIter;
const encodeIter = packIter;

},{"cf54f4ca76cd8e1c":"bCaf4","./pack.js":"46ndd","./unpack.js":"89v90","@parcel/transformer-js/src/esmodule-helpers.js":"jnFvT"}],"5kHp7":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
var _collabVMProtocolMessageJs = require("./CollabVMProtocolMessage.js");
parcelHelpers.exportAll(_collabVMProtocolMessageJs, exports);
var _collabVMRectMessageJs = require("./CollabVMRectMessage.js");
parcelHelpers.exportAll(_collabVMRectMessageJs, exports);
var _collabVMCapabilitiesJs = require("./CollabVMCapabilities.js");
parcelHelpers.exportAll(_collabVMCapabilitiesJs, exports);
var _iaosJs = require("./iaos.js");
parcelHelpers.exportAll(_iaosJs, exports);
var _votexJs = require("./votex.js");
parcelHelpers.exportAll(_votexJs, exports);

},{"./CollabVMProtocolMessage.js":"9KH56","./CollabVMRectMessage.js":"3MLaT","./CollabVMCapabilities.js":"fMIxn","./iaos.js":"5Kztc","./votex.js":"9l40Z","@parcel/transformer-js/src/esmodule-helpers.js":"jnFvT"}],"9KH56":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
parcelHelpers.export(exports, "CollabVMProtocolMessageType", ()=>CollabVMProtocolMessageType);
var CollabVMProtocolMessageType = /*#__PURE__*/ function(CollabVMProtocolMessageType) {
    // JPEG Dirty Rectangle
    CollabVMProtocolMessageType[CollabVMProtocolMessageType["rect"] = 0] = "rect";
    // iaos
    CollabVMProtocolMessageType[CollabVMProtocolMessageType["iaosAdvertisement"] = 10] = "iaosAdvertisement";
    CollabVMProtocolMessageType[CollabVMProtocolMessageType["iaosChangeMedia"] = 11] = "iaosChangeMedia";
    CollabVMProtocolMessageType[CollabVMProtocolMessageType["iaosEjectMedia"] = 12] = "iaosEjectMedia";
    CollabVMProtocolMessageType[CollabVMProtocolMessageType["iaosMediaChanged"] = 13] = "iaosMediaChanged";
    // votex
    CollabVMProtocolMessageType[CollabVMProtocolMessageType["voteStatus"] = 21] = "voteStatus";
    CollabVMProtocolMessageType[CollabVMProtocolMessageType["voteEnded"] = 22] = "voteEnded";
    CollabVMProtocolMessageType[CollabVMProtocolMessageType["voteStart"] = 23] = "voteStart";
    CollabVMProtocolMessageType[CollabVMProtocolMessageType["voteStartFailed"] = 24] = "voteStartFailed";
    CollabVMProtocolMessageType[CollabVMProtocolMessageType["votesEnabled"] = 25] = "votesEnabled";
    return CollabVMProtocolMessageType;
}({});

},{"@parcel/transformer-js/src/esmodule-helpers.js":"jnFvT"}],"3MLaT":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);

},{"@parcel/transformer-js/src/esmodule-helpers.js":"jnFvT"}],"fMIxn":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
parcelHelpers.export(exports, "CollabVMCapabilities", ()=>CollabVMCapabilities);
class CollabVMCapabilities {
    // Support for JPEG screen rects in binary msgpack format
    bin;
    // Support for AnyOS functionality
    iaos;
    // Support for extended vote functionality
    votex;
    constructor(){
        this.bin = false;
        this.iaos = false;
        this.votex = false;
    }
}

},{"@parcel/transformer-js/src/esmodule-helpers.js":"jnFvT"}],"5Kztc":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);

},{"@parcel/transformer-js/src/esmodule-helpers.js":"jnFvT"}],"9l40Z":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
parcelHelpers.export(exports, "VoteType", ()=>VoteType);
var VoteType = /*#__PURE__*/ function(VoteType) {
    VoteType["VoteReset"] = "VoteReset";
    VoteType["VoteReboot"] = "VoteReboot";
    VoteType["VoteIaosInsertMedia"] = "VoteIaosInsertMedia";
    VoteType["VoteIaosEjectMedia"] = "VoteIaosEjectMedia";
    return VoteType;
}({});

},{"@parcel/transformer-js/src/esmodule-helpers.js":"jnFvT"}],"k1vpP":[function(require,module,exports,__globalThis) {
/*!
 * 
 *   simple-keyboard v3.8.151
 *   https://github.com/hodgef/simple-keyboard
 *
 *   Copyright (c) Francisco Hodge (https://github.com/hodgef) and project contributors.
 *
 *   This source code is licensed under the MIT license found in the
 *   LICENSE file in the root directory of this source tree.
 *
 */ !function(t, e) {
    module.exports = e();
}(this, function() {
    return function() {
        "use strict";
        var t = {
            9306: function(t, e, n) {
                var o = n(4901), r = n(6823), i = TypeError;
                t.exports = function(t) {
                    if (o(t)) return t;
                    throw new i(r(t) + " is not a function");
                };
            },
            5548: function(t, e, n) {
                var o = n(3517), r = n(6823), i = TypeError;
                t.exports = function(t) {
                    if (o(t)) return t;
                    throw new i(r(t) + " is not a constructor");
                };
            },
            3506: function(t, e, n) {
                var o = n(3925), r = String, i = TypeError;
                t.exports = function(t) {
                    if (o(t)) return t;
                    throw new i("Can't set " + r(t) + " as a prototype");
                };
            },
            6469: function(t, e, n) {
                var o = n(8227), r = n(2360), i = n(4913).f, a = o("unscopables"), s = Array.prototype;
                void 0 === s[a] && i(s, a, {
                    configurable: !0,
                    value: r(null)
                }), t.exports = function(t) {
                    s[a][t] = !0;
                };
            },
            7829: function(t, e, n) {
                var o = n(8183).charAt;
                t.exports = function(t, e, n) {
                    return e + (n && o(t, e).length || 1);
                };
            },
            8551: function(t, e, n) {
                var o = n(34), r = String, i = TypeError;
                t.exports = function(t) {
                    if (o(t)) return t;
                    throw new i(r(t) + " is not an object");
                };
            },
            235: function(t, e, n) {
                var o = n(9213).forEach, r = n(4598)("forEach");
                t.exports = r ? [].forEach : function(t) {
                    return o(this, t, arguments.length > 1 ? arguments[1] : void 0);
                };
            },
            7916: function(t, e, n) {
                var o = n(6080), r = n(9565), i = n(8981), a = n(6319), s = n(4209), u = n(3517), c = n(6198), l = n(4659), f = n(4527), d = n(81), p = n(851), h = n(9539), v = Array;
                t.exports = function(t) {
                    var e = u(this), n = arguments.length, y = n > 1 ? arguments[1] : void 0, g = void 0 !== y;
                    g && (y = o(y, n > 2 ? arguments[2] : void 0));
                    var m, b, w, x, E, O, S = i(t), k = p(S), P = 0;
                    if (!k || this === v && s(k)) for(m = c(S), b = e ? new this(m) : v(m); m > P; P++)O = g ? y(S[P], P) : S[P], l(b, P, O);
                    else for(b = e ? new this : [], E = (x = d(S, k)).next; !(w = r(E, x)).done; P++){
                        O = g ? a(x, y, [
                            w.value,
                            P
                        ], !0) : w.value;
                        try {
                            l(b, P, O);
                        } catch (t) {
                            h(x, "throw", t);
                        }
                    }
                    return f(b, P), b;
                };
            },
            9617: function(t, e, n) {
                var o = n(5397), r = n(5610), i = n(6198), a = function(t) {
                    return function(e, n, a) {
                        var s = o(e), u = i(s);
                        if (0 === u) return !t && -1;
                        var c, l = r(a, u);
                        if (t && n != n) {
                            for(; u > l;)if ((c = s[l++]) != c) return !0;
                        } else for(; u > l; l++)if ((t || l in s) && s[l] === n) return t || l || 0;
                        return !t && -1;
                    };
                };
                t.exports = {
                    includes: a(!0),
                    indexOf: a(!1)
                };
            },
            9213: function(t, e, n) {
                var o = n(6080), r = n(7055), i = n(8981), a = n(6198), s = n(1469), u = n(4659), c = function(t) {
                    var e = 1 === t, n = 2 === t, c = 3 === t, l = 4 === t, f = 6 === t, d = 7 === t, p = 5 === t || f;
                    return function(h, v, y) {
                        for(var g, m, b = i(h), w = r(b), x = a(w), E = o(v, y), O = 0, S = 0, k = e ? s(h, x) : n || d ? s(h, 0) : void 0; x > O; O++)if ((p || O in w) && (m = E(g = w[O], O, b), t)) {
                            if (e) u(k, O, m);
                            else if (m) switch(t){
                                case 3:
                                    return !0;
                                case 5:
                                    return g;
                                case 6:
                                    return O;
                                case 2:
                                    u(k, S++, g);
                            }
                            else switch(t){
                                case 4:
                                    return !1;
                                case 7:
                                    u(k, S++, g);
                            }
                        }
                        return f ? -1 : c || l ? l : k;
                    };
                };
                t.exports = {
                    forEach: c(0),
                    map: c(1),
                    filter: c(2),
                    some: c(3),
                    every: c(4),
                    find: c(5),
                    findIndex: c(6),
                    filterReject: c(7)
                };
            },
            597: function(t, e, n) {
                var o = n(9039), r = n(8227), i = n(9519), a = r("species");
                t.exports = function(t) {
                    return i >= 51 || !o(function() {
                        var e = [];
                        return (e.constructor = {})[a] = function() {
                            return {
                                foo: 1
                            };
                        }, 1 !== e[t](Boolean).foo;
                    });
                };
            },
            4598: function(t, e, n) {
                var o = n(9039);
                t.exports = function(t, e) {
                    var n = [][t];
                    return !!n && o(function() {
                        n.call(null, e || function() {
                            return 1;
                        }, 1);
                    });
                };
            },
            926: function(t, e, n) {
                var o = n(9306), r = n(8981), i = n(7055), a = n(6198), s = TypeError, u = "Reduce of empty array with no initial value", c = function(t) {
                    return function(e, n, c, l) {
                        var f = r(e), d = i(f), p = a(f);
                        if (o(n), 0 === p && c < 2) throw new s(u);
                        var h = t ? p - 1 : 0, v = t ? -1 : 1;
                        if (c < 2) for(;;){
                            if (h in d) {
                                l = d[h], h += v;
                                break;
                            }
                            if (h += v, t ? h < 0 : p <= h) throw new s(u);
                        }
                        for(; t ? h >= 0 : p > h; h += v)h in d && (l = n(l, d[h], h, f));
                        return l;
                    };
                };
                t.exports = {
                    left: c(!1),
                    right: c(!0)
                };
            },
            4527: function(t, e, n) {
                var o = n(3724), r = n(4376), i = TypeError, a = Object.getOwnPropertyDescriptor, s = o && !function() {
                    if (void 0 !== this) return !0;
                    try {
                        Object.defineProperty([], "length", {
                            writable: !1
                        }).length = 1;
                    } catch (t) {
                        return t instanceof TypeError;
                    }
                }();
                t.exports = s ? function(t, e) {
                    if (r(t) && !a(t, "length").writable) throw new i("Cannot set read only .length");
                    return t.length = e;
                } : function(t, e) {
                    return t.length = e;
                };
            },
            7680: function(t, e, n) {
                var o = n(9504);
                t.exports = o([].slice);
            },
            4488: function(t, e, n) {
                var o = n(7680), r = Math.floor, i = function(t, e) {
                    var n = t.length;
                    if (n < 8) for(var a, s, u = 1; u < n;){
                        for(s = u, a = t[u]; s && e(t[s - 1], a) > 0;)t[s] = t[--s];
                        s !== u++ && (t[s] = a);
                    }
                    else for(var c = r(n / 2), l = i(o(t, 0, c), e), f = i(o(t, c), e), d = l.length, p = f.length, h = 0, v = 0; h < d || v < p;)t[h + v] = h < d && v < p ? e(l[h], f[v]) <= 0 ? l[h++] : f[v++] : h < d ? l[h++] : f[v++];
                    return t;
                };
                t.exports = i;
            },
            7433: function(t, e, n) {
                var o = n(4376), r = n(3517), i = n(34), a = n(8227)("species"), s = Array;
                t.exports = function(t) {
                    var e;
                    return o(t) && (e = t.constructor, (r(e) && (e === s || o(e.prototype)) || i(e) && null === (e = e[a])) && (e = void 0)), void 0 === e ? s : e;
                };
            },
            1469: function(t, e, n) {
                var o = n(7433);
                t.exports = function(t, e) {
                    return new (o(t))(0 === e ? 0 : e);
                };
            },
            6319: function(t, e, n) {
                var o = n(8551), r = n(9539);
                t.exports = function(t, e, n, i) {
                    try {
                        return i ? e(o(n)[0], n[1]) : e(n);
                    } catch (e) {
                        r(t, "throw", e);
                    }
                };
            },
            4428: function(t, e, n) {
                var o = n(8227)("iterator"), r = !1;
                try {
                    var i = 0, a = {
                        next: function() {
                            return {
                                done: !!i++
                            };
                        },
                        return: function() {
                            r = !0;
                        }
                    };
                    a[o] = function() {
                        return this;
                    }, Array.from(a, function() {
                        throw 2;
                    });
                } catch (t) {}
                t.exports = function(t, e) {
                    try {
                        if (!e && !r) return !1;
                    } catch (t) {
                        return !1;
                    }
                    var n = !1;
                    try {
                        var i = {};
                        i[o] = function() {
                            return {
                                next: function() {
                                    return {
                                        done: n = !0
                                    };
                                }
                            };
                        }, t(i);
                    } catch (t) {}
                    return n;
                };
            },
            2195: function(t, e, n) {
                var o = n(9504), r = o({}.toString), i = o("".slice);
                t.exports = function(t) {
                    return i(r(t), 8, -1);
                };
            },
            6955: function(t, e, n) {
                var o = n(2140), r = n(4901), i = n(2195), a = n(8227)("toStringTag"), s = Object, u = "Arguments" === i(function() {
                    return arguments;
                }());
                t.exports = o ? i : function(t) {
                    var e, n, o;
                    return void 0 === t ? "Undefined" : null === t ? "Null" : "string" == typeof (n = function(t, e) {
                        try {
                            return t[e];
                        } catch (t) {}
                    }(e = s(t), a)) ? n : u ? i(e) : "Object" === (o = i(e)) && r(e.callee) ? "Arguments" : o;
                };
            },
            7740: function(t, e, n) {
                var o = n(9297), r = n(5031), i = n(7347), a = n(4913);
                t.exports = function(t, e, n) {
                    for(var s = r(e), u = a.f, c = i.f, l = 0; l < s.length; l++){
                        var f = s[l];
                        o(t, f) || n && o(n, f) || u(t, f, c(e, f));
                    }
                };
            },
            1436: function(t, e, n) {
                var o = n(8227)("match");
                t.exports = function(t) {
                    var e = /./;
                    try {
                        "/./"[t](e);
                    } catch (n) {
                        try {
                            return e[o] = !1, "/./"[t](e);
                        } catch (t) {}
                    }
                    return !1;
                };
            },
            2211: function(t, e, n) {
                var o = n(9039);
                t.exports = !o(function() {
                    function t() {}
                    return t.prototype.constructor = null, Object.getPrototypeOf(new t) !== t.prototype;
                });
            },
            2529: function(t) {
                t.exports = function(t, e) {
                    return {
                        value: t,
                        done: e
                    };
                };
            },
            6699: function(t, e, n) {
                var o = n(3724), r = n(4913), i = n(6980);
                t.exports = o ? function(t, e, n) {
                    return r.f(t, e, i(1, n));
                } : function(t, e, n) {
                    return t[e] = n, t;
                };
            },
            6980: function(t) {
                t.exports = function(t, e) {
                    return {
                        enumerable: !(1 & t),
                        configurable: !(2 & t),
                        writable: !(4 & t),
                        value: e
                    };
                };
            },
            4659: function(t, e, n) {
                var o = n(3724), r = n(4913), i = n(6980);
                t.exports = function(t, e, n) {
                    o ? r.f(t, e, i(0, n)) : t[e] = n;
                };
            },
            3640: function(t, e, n) {
                var o = n(8551), r = n(4270), i = TypeError;
                t.exports = function(t) {
                    if (o(this), "string" === t || "default" === t) t = "string";
                    else if ("number" !== t) throw new i("Incorrect hint");
                    return r(this, t);
                };
            },
            2106: function(t, e, n) {
                var o = n(283), r = n(4913);
                t.exports = function(t, e, n) {
                    return n.get && o(n.get, e, {
                        getter: !0
                    }), n.set && o(n.set, e, {
                        setter: !0
                    }), r.f(t, e, n);
                };
            },
            6840: function(t, e, n) {
                var o = n(4901), r = n(4913), i = n(283), a = n(9433);
                t.exports = function(t, e, n, s) {
                    s || (s = {});
                    var u = s.enumerable, c = void 0 !== s.name ? s.name : e;
                    if (o(n) && i(n, c, s), s.global) u ? t[e] = n : a(e, n);
                    else {
                        try {
                            s.unsafe ? t[e] && (u = !0) : delete t[e];
                        } catch (t) {}
                        u ? t[e] = n : r.f(t, e, {
                            value: n,
                            enumerable: !1,
                            configurable: !s.nonConfigurable,
                            writable: !s.nonWritable
                        });
                    }
                    return t;
                };
            },
            9433: function(t, e, n) {
                var o = n(4576), r = Object.defineProperty;
                t.exports = function(t, e) {
                    try {
                        r(o, t, {
                            value: e,
                            configurable: !0,
                            writable: !0
                        });
                    } catch (n) {
                        o[t] = e;
                    }
                    return e;
                };
            },
            4606: function(t, e, n) {
                var o = n(6823), r = TypeError;
                t.exports = function(t, e) {
                    if (!delete t[e]) throw new r("Cannot delete property " + o(e) + " of " + o(t));
                };
            },
            3724: function(t, e, n) {
                var o = n(9039);
                t.exports = !o(function() {
                    return 7 !== Object.defineProperty({}, 1, {
                        get: function() {
                            return 7;
                        }
                    })[1];
                });
            },
            4055: function(t, e, n) {
                var o = n(4576), r = n(34), i = o.document, a = r(i) && r(i.createElement);
                t.exports = function(t) {
                    return a ? i.createElement(t) : {};
                };
            },
            6837: function(t) {
                var e = TypeError;
                t.exports = function(t) {
                    if (t > 9007199254740991) throw new e("Maximum allowed index exceeded");
                    return t;
                };
            },
            7400: function(t) {
                t.exports = {
                    CSSRuleList: 0,
                    CSSStyleDeclaration: 0,
                    CSSValueList: 0,
                    ClientRectList: 0,
                    DOMRectList: 0,
                    DOMStringList: 0,
                    DOMTokenList: 1,
                    DataTransferItemList: 0,
                    FileList: 0,
                    HTMLAllCollection: 0,
                    HTMLCollection: 0,
                    HTMLFormElement: 0,
                    HTMLSelectElement: 0,
                    MediaList: 0,
                    MimeTypeArray: 0,
                    NamedNodeMap: 0,
                    NodeList: 1,
                    PaintRequestList: 0,
                    Plugin: 0,
                    PluginArray: 0,
                    SVGLengthList: 0,
                    SVGNumberList: 0,
                    SVGPathSegList: 0,
                    SVGPointList: 0,
                    SVGStringList: 0,
                    SVGTransformList: 0,
                    SourceBufferList: 0,
                    StyleSheetList: 0,
                    TextTrackCueList: 0,
                    TextTrackList: 0,
                    TouchList: 0
                };
            },
            9296: function(t, e, n) {
                var o = n(4055)("span").classList, r = o && o.constructor && o.constructor.prototype;
                t.exports = r === Object.prototype ? void 0 : r;
            },
            8727: function(t) {
                t.exports = [
                    "constructor",
                    "hasOwnProperty",
                    "isPrototypeOf",
                    "propertyIsEnumerable",
                    "toLocaleString",
                    "toString",
                    "valueOf"
                ];
            },
            3709: function(t, e, n) {
                var o = n(2839).match(/firefox\/(\d+)/i);
                t.exports = !!o && +o[1];
            },
            3763: function(t, e, n) {
                var o = n(2839);
                t.exports = /MSIE|Trident/.test(o);
            },
            6193: function(t, e, n) {
                var o = n(4215);
                t.exports = "NODE" === o;
            },
            2839: function(t, e, n) {
                var o = n(4576).navigator, r = o && o.userAgent;
                t.exports = r ? String(r) : "";
            },
            9519: function(t, e, n) {
                var o, r, i = n(4576), a = n(2839), s = i.process, u = i.Deno, c = s && s.versions || u && u.version, l = c && c.v8;
                l && (r = (o = l.split("."))[0] > 0 && o[0] < 4 ? 1 : +(o[0] + o[1])), !r && a && (!(o = a.match(/Edge\/(\d+)/)) || o[1] >= 74) && (o = a.match(/Chrome\/(\d+)/)) && (r = +o[1]), t.exports = r;
            },
            3607: function(t, e, n) {
                var o = n(2839).match(/AppleWebKit\/(\d+)\./);
                t.exports = !!o && +o[1];
            },
            4215: function(t, e, n) {
                var o = n(4576), r = n(2839), i = n(2195), a = function(t) {
                    return r.slice(0, t.length) === t;
                };
                t.exports = a("Bun/") ? "BUN" : a("Cloudflare-Workers") ? "CLOUDFLARE" : a("Deno/") ? "DENO" : a("Node.js/") ? "NODE" : o.Bun && "string" == typeof Bun.version ? "BUN" : o.Deno && "object" == typeof Deno.version ? "DENO" : "process" === i(o.process) ? "NODE" : o.window && o.document ? "BROWSER" : "REST";
            },
            6518: function(t, e, n) {
                var o = n(4576), r = n(7347).f, i = n(6699), a = n(6840), s = n(9433), u = n(7740), c = n(2796);
                t.exports = function(t, e) {
                    var n, l, f, d, p, h = t.target, v = t.global, y = t.stat;
                    if (n = v ? o : y ? o[h] || s(h, {}) : o[h] && o[h].prototype) for(l in e){
                        if (d = e[l], f = t.dontCallGetSet ? (p = r(n, l)) && p.value : n[l], !c(v ? l : h + (y ? "." : "#") + l, t.forced) && void 0 !== f) {
                            if (typeof d == typeof f) continue;
                            u(d, f);
                        }
                        (t.sham || f && f.sham) && i(d, "sham", !0), a(n, l, d, t);
                    }
                };
            },
            9039: function(t) {
                t.exports = function(t) {
                    try {
                        return !!t();
                    } catch (t) {
                        return !0;
                    }
                };
            },
            9228: function(t, e, n) {
                n(7495);
                var o = n(9565), r = n(6840), i = n(7323), a = n(9039), s = n(8227), u = n(6699), c = s("species"), l = RegExp.prototype;
                t.exports = function(t, e, n, f) {
                    var d = s(t), p = !a(function() {
                        var e = {};
                        return e[d] = function() {
                            return 7;
                        }, 7 !== ""[t](e);
                    }), h = p && !a(function() {
                        var e = !1, n = /a/;
                        if ("split" === t) {
                            var o = {};
                            o[c] = function() {
                                return n;
                            }, (n = {
                                constructor: o,
                                flags: ""
                            })[d] = /./[d];
                        }
                        return n.exec = function() {
                            return e = !0, null;
                        }, n[d](""), !e;
                    });
                    if (!p || !h || n) {
                        var v = /./[d], y = e(d, ""[t], function(t, e, n, r, a) {
                            var s = e.exec;
                            return s === i || s === l.exec ? p && !a ? {
                                done: !0,
                                value: o(v, e, n, r)
                            } : {
                                done: !0,
                                value: o(t, n, e, r)
                            } : {
                                done: !1
                            };
                        });
                        r(String.prototype, t, y[0]), r(l, d, y[1]);
                    }
                    f && u(l[d], "sham", !0);
                };
            },
            8745: function(t, e, n) {
                var o = n(616), r = Function.prototype, i = r.apply, a = r.call;
                t.exports = "object" == typeof Reflect && Reflect.apply || (o ? a.bind(i) : function() {
                    return a.apply(i, arguments);
                });
            },
            6080: function(t, e, n) {
                var o = n(7476), r = n(9306), i = n(616), a = o(o.bind);
                t.exports = function(t, e) {
                    return r(t), void 0 === e ? t : i ? a(t, e) : function() {
                        return t.apply(e, arguments);
                    };
                };
            },
            616: function(t, e, n) {
                var o = n(9039);
                t.exports = !o(function() {
                    var t = (function() {}).bind();
                    return "function" != typeof t || t.hasOwnProperty("prototype");
                });
            },
            566: function(t, e, n) {
                var o = n(9504), r = n(9306), i = n(34), a = n(9297), s = n(7680), u = n(616), c = Function, l = o([].concat), f = o([].join), d = {};
                t.exports = u ? c.bind : function(t) {
                    var e = r(this), n = e.prototype, o = s(arguments, 1), u = function() {
                        var n = l(o, s(arguments));
                        return this instanceof u ? function(t, e, n) {
                            if (!a(d, e)) {
                                for(var o = [], r = 0; r < e; r++)o[r] = "a[" + r + "]";
                                d[e] = c("C,a", "return new C(" + f(o, ",") + ")");
                            }
                            return d[e](t, n);
                        }(e, n.length, n) : e.apply(t, n);
                    };
                    return i(n) && (u.prototype = n), u;
                };
            },
            9565: function(t, e, n) {
                var o = n(616), r = Function.prototype.call;
                t.exports = o ? r.bind(r) : function() {
                    return r.apply(r, arguments);
                };
            },
            350: function(t, e, n) {
                var o = n(3724), r = n(9297), i = Function.prototype, a = o && Object.getOwnPropertyDescriptor, s = r(i, "name"), u = s && "something" === (function() {}).name, c = s && (!o || o && a(i, "name").configurable);
                t.exports = {
                    EXISTS: s,
                    PROPER: u,
                    CONFIGURABLE: c
                };
            },
            6706: function(t, e, n) {
                var o = n(9504), r = n(9306);
                t.exports = function(t, e, n) {
                    try {
                        return o(r(Object.getOwnPropertyDescriptor(t, e)[n]));
                    } catch (t) {}
                };
            },
            7476: function(t, e, n) {
                var o = n(2195), r = n(9504);
                t.exports = function(t) {
                    if ("Function" === o(t)) return r(t);
                };
            },
            9504: function(t, e, n) {
                var o = n(616), r = Function.prototype, i = r.call, a = o && r.bind.bind(i, i);
                t.exports = o ? a : function(t) {
                    return function() {
                        return i.apply(t, arguments);
                    };
                };
            },
            7751: function(t, e, n) {
                var o = n(4576), r = n(4901);
                t.exports = function(t, e) {
                    var n;
                    return arguments.length < 2 ? (n = o[t], r(n) ? n : void 0) : o[t] && o[t][e];
                };
            },
            851: function(t, e, n) {
                var o = n(6955), r = n(5966), i = n(4117), a = n(6269), s = n(8227)("iterator");
                t.exports = function(t) {
                    if (!i(t)) return r(t, s) || r(t, "@@iterator") || a[o(t)];
                };
            },
            81: function(t, e, n) {
                var o = n(9565), r = n(9306), i = n(8551), a = n(6823), s = n(851), u = TypeError;
                t.exports = function(t, e) {
                    var n = arguments.length < 2 ? s(t) : e;
                    if (r(n)) return i(o(n, t));
                    throw new u(a(t) + " is not iterable");
                };
            },
            5966: function(t, e, n) {
                var o = n(9306), r = n(4117);
                t.exports = function(t, e) {
                    var n = t[e];
                    return r(n) ? void 0 : o(n);
                };
            },
            2478: function(t, e, n) {
                var o = n(9504), r = n(8981), i = Math.floor, a = o("".charAt), s = o("".replace), u = o("".slice), c = /\$([$&'`]|\d{1,2}|<[^>]*>)/g, l = /\$([$&'`]|\d{1,2})/g;
                t.exports = function(t, e, n, o, f, d) {
                    var p = n + t.length, h = o.length, v = l;
                    return void 0 !== f && (f = r(f), v = c), s(d, v, function(r, s) {
                        var c;
                        switch(a(s, 0)){
                            case "$":
                                return "$";
                            case "&":
                                return t;
                            case "`":
                                return u(e, 0, n);
                            case "'":
                                return u(e, p);
                            case "<":
                                c = f[u(s, 1, -1)];
                                break;
                            default:
                                var l = +s;
                                if (0 === l) return r;
                                if (l > h) {
                                    var d = i(l / 10);
                                    return 0 === d ? r : d <= h ? void 0 === o[d - 1] ? a(s, 1) : o[d - 1] + a(s, 1) : r;
                                }
                                c = o[l - 1];
                        }
                        return void 0 === c ? "" : c;
                    });
                };
            },
            4576: function(t, e, n) {
                var o = function(t) {
                    return t && t.Math === Math && t;
                };
                t.exports = o("object" == typeof globalThis && globalThis) || o("object" == typeof window && window) || o("object" == typeof self && self) || o("object" == typeof n.g && n.g) || o("object" == typeof this && this) || function() {
                    return this;
                }() || Function("return this")();
            },
            9297: function(t, e, n) {
                var o = n(9504), r = n(8981), i = o({}.hasOwnProperty);
                t.exports = Object.hasOwn || function(t, e) {
                    return i(r(t), e);
                };
            },
            421: function(t) {
                t.exports = {};
            },
            397: function(t, e, n) {
                var o = n(7751);
                t.exports = o("document", "documentElement");
            },
            5917: function(t, e, n) {
                var o = n(3724), r = n(9039), i = n(4055);
                t.exports = !o && !r(function() {
                    return 7 !== Object.defineProperty(i("div"), "a", {
                        get: function() {
                            return 7;
                        }
                    }).a;
                });
            },
            7055: function(t, e, n) {
                var o = n(9504), r = n(9039), i = n(2195), a = Object, s = o("".split);
                t.exports = r(function() {
                    return !a("z").propertyIsEnumerable(0);
                }) ? function(t) {
                    return "String" === i(t) ? s(t, "") : a(t);
                } : a;
            },
            3167: function(t, e, n) {
                var o = n(4901), r = n(34), i = n(2967);
                t.exports = function(t, e, n) {
                    var a, s;
                    return i && o(a = e.constructor) && a !== n && r(s = a.prototype) && s !== n.prototype && i(t, s), t;
                };
            },
            3706: function(t, e, n) {
                var o = n(9504), r = n(4901), i = n(7629), a = o(Function.toString);
                r(i.inspectSource) || (i.inspectSource = function(t) {
                    return a(t);
                }), t.exports = i.inspectSource;
            },
            1181: function(t, e, n) {
                var o, r, i, a = n(8622), s = n(4576), u = n(34), c = n(6699), l = n(9297), f = n(7629), d = n(6119), p = n(421), h = "Object already initialized", v = s.TypeError, y = s.WeakMap;
                if (a || f.state) {
                    var g = f.state || (f.state = new y);
                    g.get = g.get, g.has = g.has, g.set = g.set, o = function(t, e) {
                        if (g.has(t)) throw new v(h);
                        return e.facade = t, g.set(t, e), e;
                    }, r = function(t) {
                        return g.get(t) || {};
                    }, i = function(t) {
                        return g.has(t);
                    };
                } else {
                    var m = d("state");
                    p[m] = !0, o = function(t, e) {
                        if (l(t, m)) throw new v(h);
                        return e.facade = t, c(t, m, e), e;
                    }, r = function(t) {
                        return l(t, m) ? t[m] : {};
                    }, i = function(t) {
                        return l(t, m);
                    };
                }
                t.exports = {
                    set: o,
                    get: r,
                    has: i,
                    enforce: function(t) {
                        return i(t) ? r(t) : o(t, {});
                    },
                    getterFor: function(t) {
                        return function(e) {
                            var n;
                            if (!u(e) || (n = r(e)).type !== t) throw new v("Incompatible receiver, " + t + " required");
                            return n;
                        };
                    }
                };
            },
            4209: function(t, e, n) {
                var o = n(8227), r = n(6269), i = o("iterator"), a = Array.prototype;
                t.exports = function(t) {
                    return void 0 !== t && (r.Array === t || a[i] === t);
                };
            },
            4376: function(t, e, n) {
                var o = n(2195);
                t.exports = Array.isArray || function(t) {
                    return "Array" === o(t);
                };
            },
            4901: function(t) {
                var e = "object" == typeof document && document.all;
                t.exports = void 0 === e && void 0 !== e ? function(t) {
                    return "function" == typeof t || t === e;
                } : function(t) {
                    return "function" == typeof t;
                };
            },
            3517: function(t, e, n) {
                var o = n(9504), r = n(9039), i = n(4901), a = n(6955), s = n(7751), u = n(3706), c = function() {}, l = s("Reflect", "construct"), f = /^\s*(?:class|function)\b/, d = o(f.exec), p = !f.test(c), h = function(t) {
                    if (!i(t)) return !1;
                    try {
                        return l(c, [], t), !0;
                    } catch (t) {
                        return !1;
                    }
                }, v = function(t) {
                    if (!i(t)) return !1;
                    switch(a(t)){
                        case "AsyncFunction":
                        case "GeneratorFunction":
                        case "AsyncGeneratorFunction":
                            return !1;
                    }
                    try {
                        return p || !!d(f, u(t));
                    } catch (t) {
                        return !0;
                    }
                };
                v.sham = !0, t.exports = !l || r(function() {
                    var t;
                    return h(h.call) || !h(Object) || !h(function() {
                        t = !0;
                    }) || t;
                }) ? v : h;
            },
            2796: function(t, e, n) {
                var o = n(9039), r = n(4901), i = /#|\.prototype\./, a = function(t, e) {
                    var n = u[s(t)];
                    return n === l || n !== c && (r(e) ? o(e) : !!e);
                }, s = a.normalize = function(t) {
                    return String(t).replace(i, ".").toLowerCase();
                }, u = a.data = {}, c = a.NATIVE = "N", l = a.POLYFILL = "P";
                t.exports = a;
            },
            2087: function(t, e, n) {
                var o = n(34), r = Math.floor;
                t.exports = Number.isInteger || function(t) {
                    return !o(t) && isFinite(t) && r(t) === t;
                };
            },
            4117: function(t) {
                t.exports = function(t) {
                    return null == t;
                };
            },
            34: function(t, e, n) {
                var o = n(4901);
                t.exports = function(t) {
                    return "object" == typeof t ? null !== t : o(t);
                };
            },
            3925: function(t, e, n) {
                var o = n(34);
                t.exports = function(t) {
                    return o(t) || null === t;
                };
            },
            6395: function(t) {
                t.exports = !1;
            },
            5810: function(t, e, n) {
                var o = n(34), r = n(1181).get;
                t.exports = function(t) {
                    if (!o(t)) return !1;
                    var e = r(t);
                    return !!e && "RawJSON" === e.type;
                };
            },
            788: function(t, e, n) {
                var o = n(34), r = n(2195), i = n(8227)("match");
                t.exports = function(t) {
                    var e;
                    return o(t) && (void 0 !== (e = t[i]) ? !!e : "RegExp" === r(t));
                };
            },
            757: function(t, e, n) {
                var o = n(7751), r = n(4901), i = n(1625), a = n(7040), s = Object;
                t.exports = a ? function(t) {
                    return "symbol" == typeof t;
                } : function(t) {
                    var e = o("Symbol");
                    return r(e) && i(e.prototype, s(t));
                };
            },
            9539: function(t, e, n) {
                var o = n(9565), r = n(8551), i = n(5966);
                t.exports = function(t, e, n) {
                    var a, s;
                    r(t);
                    try {
                        if (!(a = i(t, "return"))) {
                            if ("throw" === e) throw n;
                            return n;
                        }
                        a = o(a, t);
                    } catch (t) {
                        s = !0, a = t;
                    }
                    if ("throw" === e) throw n;
                    if (s) throw a;
                    return r(a), n;
                };
            },
            3994: function(t, e, n) {
                var o = n(7657).IteratorPrototype, r = n(2360), i = n(6980), a = n(687), s = n(6269), u = function() {
                    return this;
                };
                t.exports = function(t, e, n, c) {
                    var l = e + " Iterator";
                    return t.prototype = r(o, {
                        next: i(+!c, n)
                    }), a(t, l, !1, !0), s[l] = u, t;
                };
            },
            1088: function(t, e, n) {
                var o = n(6518), r = n(9565), i = n(6395), a = n(350), s = n(4901), u = n(3994), c = n(2787), l = n(2967), f = n(687), d = n(6699), p = n(6840), h = n(8227), v = n(6269), y = n(7657), g = a.PROPER, m = a.CONFIGURABLE, b = y.IteratorPrototype, w = y.BUGGY_SAFARI_ITERATORS, x = h("iterator"), E = "keys", O = "values", S = "entries", k = function() {
                    return this;
                };
                t.exports = function(t, e, n, a, h, y, P) {
                    u(n, e, a);
                    var I, C, A, M = function(t) {
                        if (t === h && R) return R;
                        if (!w && t && t in N) return N[t];
                        switch(t){
                            case E:
                            case O:
                            case S:
                                return function() {
                                    return new n(this, t);
                                };
                        }
                        return function() {
                            return new n(this);
                        };
                    }, D = e + " Iterator", T = !1, N = t.prototype, j = N[x] || N["@@iterator"] || h && N[h], R = !w && j || M(h), L = "Array" === e && N.entries || j;
                    if (L && (I = c(L.call(new t))) !== Object.prototype && I.next && (i || c(I) === b || (l ? l(I, b) : s(I[x]) || p(I, x, k)), f(I, D, !0, !0), i && (v[D] = k)), g && h === O && j && j.name !== O && (!i && m ? d(N, "name", O) : (T = !0, R = function() {
                        return r(j, this);
                    })), h) {
                        if (C = {
                            values: M(O),
                            keys: y ? R : M(E),
                            entries: M(S)
                        }, P) for(A in C)(w || T || !(A in N)) && p(N, A, C[A]);
                        else o({
                            target: e,
                            proto: !0,
                            forced: w || T
                        }, C);
                    }
                    return i && !P || N[x] === R || p(N, x, R, {
                        name: h
                    }), v[e] = R, C;
                };
            },
            7657: function(t, e, n) {
                var o, r, i, a = n(9039), s = n(4901), u = n(34), c = n(2360), l = n(2787), f = n(6840), d = n(8227), p = n(6395), h = d("iterator"), v = !1;
                [].keys && ("next" in (i = [].keys()) ? (r = l(l(i))) !== Object.prototype && (o = r) : v = !0), !u(o) || a(function() {
                    var t = {};
                    return o[h].call(t) !== t;
                }) ? o = {} : p && (o = c(o)), s(o[h]) || f(o, h, function() {
                    return this;
                }), t.exports = {
                    IteratorPrototype: o,
                    BUGGY_SAFARI_ITERATORS: v
                };
            },
            6269: function(t) {
                t.exports = {};
            },
            6198: function(t, e, n) {
                var o = n(8014);
                t.exports = function(t) {
                    return o(t.length);
                };
            },
            283: function(t, e, n) {
                var o = n(9504), r = n(9039), i = n(4901), a = n(9297), s = n(3724), u = n(350).CONFIGURABLE, c = n(3706), l = n(1181), f = l.enforce, d = l.get, p = String, h = Object.defineProperty, v = o("".slice), y = o("".replace), g = o([].join), m = s && !r(function() {
                    return 8 !== h(function() {}, "length", {
                        value: 8
                    }).length;
                }), b = String(String).split("String"), w = t.exports = function(t, e, n) {
                    "Symbol(" === v(p(e), 0, 7) && (e = "[" + y(p(e), /^Symbol\(([^)]*)\).*$/, "$1") + "]"), n && n.getter && (e = "get " + e), n && n.setter && (e = "set " + e), (!a(t, "name") || u && t.name !== e) && (s ? h(t, "name", {
                        value: e,
                        configurable: !0
                    }) : t.name = e), m && n && a(n, "arity") && t.length !== n.arity && h(t, "length", {
                        value: n.arity
                    });
                    try {
                        n && a(n, "constructor") && n.constructor ? s && h(t, "prototype", {
                            writable: !1
                        }) : t.prototype && (t.prototype = void 0);
                    } catch (t) {}
                    var o = f(t);
                    return a(o, "source") || (o.source = g(b, "string" == typeof e ? e : "")), t;
                };
                Function.prototype.toString = w(function() {
                    return i(this) && d(this).source || c(this);
                }, "toString");
            },
            741: function(t) {
                var e = Math.ceil, n = Math.floor;
                t.exports = Math.trunc || function(t) {
                    var o = +t;
                    return (o > 0 ? n : e)(o);
                };
            },
            7819: function(t, e, n) {
                var o = n(9039);
                t.exports = !o(function() {
                    var t = "9007199254740993", e = JSON.rawJSON(t);
                    return !JSON.isRawJSON(e) || JSON.stringify(e) !== t;
                });
            },
            5749: function(t, e, n) {
                var o = n(788), r = TypeError;
                t.exports = function(t) {
                    if (o(t)) throw new r("The method doesn't accept regular expressions");
                    return t;
                };
            },
            4213: function(t, e, n) {
                var o = n(3724), r = n(9504), i = n(9565), a = n(9039), s = n(1072), u = n(3717), c = n(8773), l = n(8981), f = n(7055), d = Object.assign, p = Object.defineProperty, h = r([].concat);
                t.exports = !d || a(function() {
                    if (o && 1 !== d({
                        b: 1
                    }, d(p({}, "a", {
                        enumerable: !0,
                        get: function() {
                            p(this, "b", {
                                value: 3,
                                enumerable: !1
                            });
                        }
                    }), {
                        b: 2
                    })).b) return !0;
                    var t = {}, e = {}, n = Symbol("assign detection"), r = "abcdefghijklmnopqrst";
                    return t[n] = 7, r.split("").forEach(function(t) {
                        e[t] = t;
                    }), 7 !== d({}, t)[n] || s(d({}, e)).join("") !== r;
                }) ? function(t, e) {
                    for(var n = l(t), r = arguments.length, a = 1, d = u.f, p = c.f; r > a;)for(var v, y = f(arguments[a++]), g = d ? h(s(y), d(y)) : s(y), m = g.length, b = 0; m > b;)v = g[b++], o && !i(p, y, v) || (n[v] = y[v]);
                    return n;
                } : d;
            },
            2360: function(t, e, n) {
                var o, r = n(8551), i = n(6801), a = n(8727), s = n(421), u = n(397), c = n(4055), l = n(6119), f = "prototype", d = "script", p = l("IE_PROTO"), h = function() {}, v = function(t) {
                    return "<" + d + ">" + t + "</" + d + ">";
                }, y = function(t) {
                    t.write(v("")), t.close();
                    var e = t.parentWindow.Object;
                    return t = null, e;
                }, g = function() {
                    try {
                        o = new ActiveXObject("htmlfile");
                    } catch (t) {}
                    var t, e, n;
                    g = "undefined" != typeof document ? document.domain && o ? y(o) : (e = c("iframe"), n = "java" + d + ":", e.style.display = "none", u.appendChild(e), e.src = String(n), (t = e.contentWindow.document).open(), t.write(v("document.F=Object")), t.close(), t.F) : y(o);
                    for(var r = a.length; r--;)delete g[f][a[r]];
                    return g();
                };
                s[p] = !0, t.exports = Object.create || function(t, e) {
                    var n;
                    return null !== t ? (h[f] = r(t), n = new h, h[f] = null, n[p] = t) : n = g(), void 0 === e ? n : i.f(n, e);
                };
            },
            6801: function(t, e, n) {
                var o = n(3724), r = n(8686), i = n(4913), a = n(8551), s = n(5397), u = n(1072);
                e.f = o && !r ? Object.defineProperties : function(t, e) {
                    a(t);
                    for(var n, o = s(e), r = u(e), c = r.length, l = 0; c > l;)i.f(t, n = r[l++], o[n]);
                    return t;
                };
            },
            4913: function(t, e, n) {
                var o = n(3724), r = n(5917), i = n(8686), a = n(8551), s = n(6969), u = TypeError, c = Object.defineProperty, l = Object.getOwnPropertyDescriptor, f = "enumerable", d = "configurable", p = "writable";
                e.f = o ? i ? function(t, e, n) {
                    if (a(t), e = s(e), a(n), "function" == typeof t && "prototype" === e && "value" in n && p in n && !n[p]) {
                        var o = l(t, e);
                        o && o[p] && (t[e] = n.value, n = {
                            configurable: d in n ? n[d] : o[d],
                            enumerable: f in n ? n[f] : o[f],
                            writable: !1
                        });
                    }
                    return c(t, e, n);
                } : c : function(t, e, n) {
                    if (a(t), e = s(e), a(n), r) try {
                        return c(t, e, n);
                    } catch (t) {}
                    if ("get" in n || "set" in n) throw new u("Accessors not supported");
                    return "value" in n && (t[e] = n.value), t;
                };
            },
            7347: function(t, e, n) {
                var o = n(3724), r = n(9565), i = n(8773), a = n(6980), s = n(5397), u = n(6969), c = n(9297), l = n(5917), f = Object.getOwnPropertyDescriptor;
                e.f = o ? f : function(t, e) {
                    if (t = s(t), e = u(e), l) try {
                        return f(t, e);
                    } catch (t) {}
                    if (c(t, e)) return a(!r(i.f, t, e), t[e]);
                };
            },
            298: function(t, e, n) {
                var o = n(2195), r = n(5397), i = n(8480).f, a = n(7680), s = "object" == typeof window && window && Object.getOwnPropertyNames ? Object.getOwnPropertyNames(window) : [];
                t.exports.f = function(t) {
                    return s && "Window" === o(t) ? function(t) {
                        try {
                            return i(t);
                        } catch (t) {
                            return a(s);
                        }
                    }(t) : i(r(t));
                };
            },
            8480: function(t, e, n) {
                var o = n(1828), r = n(8727).concat("length", "prototype");
                e.f = Object.getOwnPropertyNames || function(t) {
                    return o(t, r);
                };
            },
            3717: function(t, e) {
                e.f = Object.getOwnPropertySymbols;
            },
            2787: function(t, e, n) {
                var o = n(9297), r = n(4901), i = n(8981), a = n(6119), s = n(2211), u = a("IE_PROTO"), c = Object, l = c.prototype;
                t.exports = s ? c.getPrototypeOf : function(t) {
                    var e = i(t);
                    if (o(e, u)) return e[u];
                    var n = e.constructor;
                    return r(n) && e instanceof n ? n.prototype : e instanceof c ? l : null;
                };
            },
            1625: function(t, e, n) {
                var o = n(9504);
                t.exports = o({}.isPrototypeOf);
            },
            1828: function(t, e, n) {
                var o = n(9504), r = n(9297), i = n(5397), a = n(9617).indexOf, s = n(421), u = o([].push);
                t.exports = function(t, e) {
                    var n, o = i(t), c = 0, l = [];
                    for(n in o)!r(s, n) && r(o, n) && u(l, n);
                    for(; e.length > c;)r(o, n = e[c++]) && (~a(l, n) || u(l, n));
                    return l;
                };
            },
            1072: function(t, e, n) {
                var o = n(1828), r = n(8727);
                t.exports = Object.keys || function(t) {
                    return o(t, r);
                };
            },
            8773: function(t, e) {
                var n = {}.propertyIsEnumerable, o = Object.getOwnPropertyDescriptor, r = o && !n.call({
                    1: 2
                }, 1);
                e.f = r ? function(t) {
                    var e = o(this, t);
                    return !!e && e.enumerable;
                } : n;
            },
            2551: function(t, e, n) {
                var o = n(6395), r = n(4576), i = n(9039), a = n(3607);
                t.exports = o || !i(function() {
                    if (!(a && a < 535)) {
                        var t = Math.random();
                        __defineSetter__.call(null, t, function() {}), delete r[t];
                    }
                });
            },
            2967: function(t, e, n) {
                var o = n(6706), r = n(34), i = n(7750), a = n(3506);
                t.exports = Object.setPrototypeOf || ("__proto__" in {} ? function() {
                    var t, e = !1, n = {};
                    try {
                        (t = o(Object.prototype, "__proto__", "set"))(n, []), e = n instanceof Array;
                    } catch (t) {}
                    return function(n, o) {
                        return i(n), a(o), r(n) ? (e ? t(n, o) : n.__proto__ = o, n) : n;
                    };
                }() : void 0);
            },
            3179: function(t, e, n) {
                var o = n(2140), r = n(6955);
                t.exports = o ? ({}).toString : function() {
                    return "[object " + r(this) + "]";
                };
            },
            4270: function(t, e, n) {
                var o = n(9565), r = n(4901), i = n(34), a = TypeError;
                t.exports = function(t, e) {
                    var n, s;
                    if ("string" === e && r(n = t.toString) && !i(s = o(n, t))) return s;
                    if (r(n = t.valueOf) && !i(s = o(n, t))) return s;
                    if ("string" !== e && r(n = t.toString) && !i(s = o(n, t))) return s;
                    throw new a("Can't convert object to primitive value");
                };
            },
            5031: function(t, e, n) {
                var o = n(7751), r = n(9504), i = n(8480), a = n(3717), s = n(8551), u = r([].concat);
                t.exports = o("Reflect", "ownKeys") || function(t) {
                    var e = i.f(s(t)), n = a.f;
                    return n ? u(e, n(t)) : e;
                };
            },
            8235: function(t, e, n) {
                var o = n(9504), r = n(9297), i = SyntaxError, a = parseInt, s = String.fromCharCode, u = o("".charAt), c = o("".slice), l = o(/./.exec), f = {
                    '\\"': '"',
                    "\\\\": "\\",
                    "\\/": "/",
                    "\\b": "\b",
                    "\\f": "\f",
                    "\\n": "\n",
                    "\\r": "\r",
                    "\\t": "\t"
                }, d = /^[\da-f]{4}$/i, p = /^[\u0000-\u001F]$/;
                t.exports = function(t, e) {
                    for(var n = !0, o = ""; e < t.length;){
                        var h = u(t, e);
                        if ("\\" === h) {
                            var v = c(t, e, e + 2);
                            if (r(f, v)) o += f[v], e += 2;
                            else {
                                if ("\\u" !== v) throw new i('Unknown escape sequence: "' + v + '"');
                                var y = c(t, e += 2, e + 4);
                                if (!l(d, y)) throw new i("Bad Unicode escape at: " + e);
                                o += s(a(y, 16)), e += 4;
                            }
                        } else {
                            if ('"' === h) {
                                n = !1, e++;
                                break;
                            }
                            if (l(p, h)) throw new i("Bad control character in string literal at: " + e);
                            o += h, e++;
                        }
                    }
                    if (n) throw new i("Unterminated string at: " + e);
                    return {
                        value: o,
                        end: e
                    };
                };
            },
            9167: function(t, e, n) {
                var o = n(4576);
                t.exports = o;
            },
            1056: function(t, e, n) {
                var o = n(4913).f;
                t.exports = function(t, e, n) {
                    n in t || o(t, n, {
                        configurable: !0,
                        get: function() {
                            return e[n];
                        },
                        set: function(t) {
                            e[n] = t;
                        }
                    });
                };
            },
            6682: function(t, e, n) {
                var o = n(9565), r = n(8551), i = n(4901), a = n(2195), s = n(7323), u = TypeError;
                t.exports = function(t, e) {
                    var n = t.exec;
                    if (i(n)) {
                        var c = o(n, t, e);
                        return null !== c && r(c), c;
                    }
                    if ("RegExp" === a(t)) return o(s, t, e);
                    throw new u("RegExp#exec called on incompatible receiver");
                };
            },
            7323: function(t, e, n) {
                var o, r, i = n(9565), a = n(9504), s = n(655), u = n(7979), c = n(8429), l = n(5745), f = n(2360), d = n(1181).get, p = n(3635), h = n(8814), v = l("native-string-replace", String.prototype.replace), y = RegExp.prototype.exec, g = y, m = a("".charAt), b = a("".indexOf), w = a("".replace), x = a("".slice), E = (r = /b*/g, i(y, o = /a/, "a"), i(y, r, "a"), 0 !== o.lastIndex || 0 !== r.lastIndex), O = c.BROKEN_CARET, S = void 0 !== /()??/.exec("")[1], k = function(t, e) {
                    for(var n = t.groups = f(null), o = 0; o < e.length; o++){
                        var r = e[o];
                        n[r[0]] = t[r[1]];
                    }
                };
                (E || S || O || p || h) && (g = function(t) {
                    var e, n, o, r = this, a = d(r), c = s(t), l = a.raw;
                    if (l) return l.lastIndex = r.lastIndex, e = i(g, l, c), r.lastIndex = l.lastIndex, e && a.groups && k(e, a.groups), e;
                    var f = a.groups, p = O && r.sticky, h = i(u, r), P = r.source, I = 0, C = c;
                    if (p) {
                        h = w(h, "y", ""), -1 === b(h, "g") && (h += "g"), C = x(c, r.lastIndex);
                        var A = r.lastIndex > 0 && m(c, r.lastIndex - 1);
                        r.lastIndex > 0 && (!r.multiline || r.multiline && "\n" !== A && "\r" !== A && "\u2028" !== A && "\u2029" !== A) && (P = "(?: (?:" + P + "))", C = " " + C, I++), n = new RegExp("^(?:" + P + ")", h);
                    }
                    S && (n = new RegExp("^" + P + "$(?!\\s)", h)), E && (o = r.lastIndex);
                    var M = i(y, p ? n : r, C);
                    return p ? M ? (M.input = c, M[0] = x(M[0], I), M.index = r.lastIndex, r.lastIndex += M[0].length) : r.lastIndex = 0 : E && M && (r.lastIndex = r.global ? M.index + M[0].length : o), S && M && M.length > 1 && i(v, M[0], n, function() {
                        for(var t = 1; t < arguments.length - 2; t++)void 0 === arguments[t] && (M[t] = void 0);
                    }), M && f && k(M, f), M;
                }), t.exports = g;
            },
            5213: function(t, e, n) {
                var o = n(4576), r = n(9039), i = o.RegExp, a = !r(function() {
                    var t = !0;
                    try {
                        i(".", "d");
                    } catch (e) {
                        t = !1;
                    }
                    var e = {}, n = "", o = t ? "dgimsy" : "gimsy", r = function(t, o) {
                        Object.defineProperty(e, t, {
                            get: function() {
                                return n += o, !0;
                            }
                        });
                    }, a = {
                        dotAll: "s",
                        global: "g",
                        ignoreCase: "i",
                        multiline: "m",
                        sticky: "y"
                    };
                    for(var s in t && (a.hasIndices = "d"), a)r(s, a[s]);
                    return Object.getOwnPropertyDescriptor(i.prototype, "flags").get.call(e) !== o || n !== o;
                });
                t.exports = {
                    correct: a
                };
            },
            7979: function(t, e, n) {
                var o = n(8551);
                t.exports = function() {
                    var t = o(this), e = "";
                    return t.hasIndices && (e += "d"), t.global && (e += "g"), t.ignoreCase && (e += "i"), t.multiline && (e += "m"), t.dotAll && (e += "s"), t.unicode && (e += "u"), t.unicodeSets && (e += "v"), t.sticky && (e += "y"), e;
                };
            },
            1034: function(t, e, n) {
                var o = n(9565), r = n(9297), i = n(1625), a = n(5213), s = n(7979), u = RegExp.prototype;
                t.exports = a.correct ? function(t) {
                    return t.flags;
                } : function(t) {
                    return a.correct || !i(u, t) || r(t, "flags") ? t.flags : o(s, t);
                };
            },
            8429: function(t, e, n) {
                var o = n(9039), r = n(4576).RegExp, i = o(function() {
                    var t = r("a", "y");
                    return t.lastIndex = 2, null !== t.exec("abcd");
                }), a = i || o(function() {
                    return !r("a", "y").sticky;
                }), s = i || o(function() {
                    var t = r("^r", "gy");
                    return t.lastIndex = 2, null !== t.exec("str");
                });
                t.exports = {
                    BROKEN_CARET: s,
                    MISSED_STICKY: a,
                    UNSUPPORTED_Y: i
                };
            },
            3635: function(t, e, n) {
                var o = n(9039), r = n(4576).RegExp;
                t.exports = o(function() {
                    var t = r(".", "s");
                    return !(t.dotAll && t.test("\n") && "s" === t.flags);
                });
            },
            8814: function(t, e, n) {
                var o = n(9039), r = n(4576).RegExp;
                t.exports = o(function() {
                    var t = r("(?<a>b)", "g");
                    return "b" !== t.exec("b").groups.a || "bc" !== "b".replace(t, "$<a>c");
                });
            },
            7750: function(t, e, n) {
                var o = n(4117), r = TypeError;
                t.exports = function(t) {
                    if (o(t)) throw new r("Can't call method on " + t);
                    return t;
                };
            },
            7633: function(t, e, n) {
                var o = n(7751), r = n(2106), i = n(8227), a = n(3724), s = i("species");
                t.exports = function(t) {
                    var e = o(t);
                    a && e && !e[s] && r(e, s, {
                        configurable: !0,
                        get: function() {
                            return this;
                        }
                    });
                };
            },
            687: function(t, e, n) {
                var o = n(4913).f, r = n(9297), i = n(8227)("toStringTag");
                t.exports = function(t, e, n) {
                    t && !n && (t = t.prototype), t && !r(t, i) && o(t, i, {
                        configurable: !0,
                        value: e
                    });
                };
            },
            6119: function(t, e, n) {
                var o = n(5745), r = n(3392), i = o("keys");
                t.exports = function(t) {
                    return i[t] || (i[t] = r(t));
                };
            },
            7629: function(t, e, n) {
                var o = n(6395), r = n(4576), i = n(9433), a = "__core-js_shared__", s = t.exports = r[a] || i(a, {});
                (s.versions || (s.versions = [])).push({
                    version: "3.49.0",
                    mode: o ? "pure" : "global",
                    copyright: "\xa9 2013\u20132025 Denis Pushkarev (zloirock.ru), 2025\u20132026 CoreJS Company (core-js.io). All rights reserved.",
                    license: "https://github.com/zloirock/core-js/blob/v3.49.0/LICENSE",
                    source: "https://github.com/zloirock/core-js"
                });
            },
            5745: function(t, e, n) {
                var o = n(7629);
                t.exports = function(t, e) {
                    return o[t] || (o[t] = e || {});
                };
            },
            2293: function(t, e, n) {
                var o = n(8551), r = n(5548), i = n(4117), a = n(8227)("species");
                t.exports = function(t, e) {
                    var n, s = o(t).constructor;
                    return void 0 === s || i(n = o(s)[a]) ? e : r(n);
                };
            },
            8183: function(t, e, n) {
                var o = n(9504), r = n(1291), i = n(655), a = n(7750), s = o("".charAt), u = o("".charCodeAt), c = o("".slice), l = function(t) {
                    return function(e, n) {
                        var o, l, f = i(a(e)), d = r(n), p = f.length;
                        return d < 0 || d >= p ? t ? "" : void 0 : (o = u(f, d)) < 55296 || o > 56319 || d + 1 === p || (l = u(f, d + 1)) < 56320 || l > 57343 ? t ? s(f, d) : o : t ? c(f, d, d + 2) : l - 56320 + (o - 55296 << 10) + 65536;
                    };
                };
                t.exports = {
                    codeAt: l(!1),
                    charAt: l(!0)
                };
            },
            706: function(t, e, n) {
                var o = n(350).PROPER, r = n(9039), i = n(7452);
                t.exports = function(t) {
                    return r(function() {
                        return !!i[t]() || "\u200B\x85\u180E" !== "\u200B\x85\u180E"[t]() || o && i[t].name !== t;
                    });
                };
            },
            3802: function(t, e, n) {
                var o = n(9504), r = n(7750), i = n(655), a = n(7452), s = o("".replace), u = RegExp("^[" + a + "]+"), c = RegExp("(^|[^" + a + "])[" + a + "]+$"), l = function(t) {
                    return function(e) {
                        var n = i(r(e));
                        return 1 & t && (n = s(n, u, "")), 2 & t && (n = s(n, c, "$1")), n;
                    };
                };
                t.exports = {
                    start: l(1),
                    end: l(2),
                    trim: l(3)
                };
            },
            4495: function(t, e, n) {
                var o = n(9519), r = n(9039), i = n(4576).String;
                t.exports = !!Object.getOwnPropertySymbols && !r(function() {
                    var t = Symbol("symbol detection");
                    return !i(t) || !(Object(t) instanceof Symbol) || !Symbol.sham && o && o < 41;
                });
            },
            8242: function(t, e, n) {
                var o = n(9565), r = n(7751), i = n(8227), a = n(6840);
                t.exports = function() {
                    var t = r("Symbol"), e = t && t.prototype, n = e && e.valueOf, s = i("toPrimitive");
                    e && !e[s] && a(e, s, function(t) {
                        return o(n, this);
                    }, {
                        arity: 1
                    });
                };
            },
            1296: function(t, e, n) {
                var o = n(4495);
                t.exports = o && !!Symbol.for && !!Symbol.keyFor;
            },
            1240: function(t, e, n) {
                var o = n(9504);
                t.exports = o(1.1.valueOf);
            },
            5610: function(t, e, n) {
                var o = n(1291), r = Math.max, i = Math.min;
                t.exports = function(t, e) {
                    var n = o(t);
                    return n < 0 ? r(n + e, 0) : i(n, e);
                };
            },
            5397: function(t, e, n) {
                var o = n(7055), r = n(7750);
                t.exports = function(t) {
                    return o(r(t));
                };
            },
            1291: function(t, e, n) {
                var o = n(741);
                t.exports = function(t) {
                    var e = +t;
                    return e != e || 0 === e ? 0 : o(e);
                };
            },
            8014: function(t, e, n) {
                var o = n(1291), r = Math.min;
                t.exports = function(t) {
                    var e = o(t);
                    return e > 0 ? r(e, 9007199254740991) : 0;
                };
            },
            8981: function(t, e, n) {
                var o = n(7750), r = Object;
                t.exports = function(t) {
                    return r(o(t));
                };
            },
            2777: function(t, e, n) {
                var o = n(9565), r = n(34), i = n(757), a = n(5966), s = n(4270), u = n(8227), c = TypeError, l = u("toPrimitive");
                t.exports = function(t, e) {
                    if (!r(t) || i(t)) return t;
                    var n, u = a(t, l);
                    if (u) {
                        if (void 0 === e && (e = "default"), n = o(u, t, e), !r(n) || i(n)) return n;
                        throw new c("Can't convert object to primitive value");
                    }
                    return void 0 === e && (e = "number"), s(t, e);
                };
            },
            6969: function(t, e, n) {
                var o = n(2777), r = n(757);
                t.exports = function(t) {
                    var e = o(t, "string");
                    return r(e) ? e : e + "";
                };
            },
            2140: function(t, e, n) {
                var o = {};
                o[n(8227)("toStringTag")] = "z", t.exports = "[object z]" === String(o);
            },
            655: function(t, e, n) {
                var o = n(6955), r = String;
                t.exports = function(t) {
                    if ("Symbol" === o(t)) throw new TypeError("Cannot convert a Symbol value to a string");
                    return r(t);
                };
            },
            6823: function(t) {
                var e = String;
                t.exports = function(t) {
                    try {
                        return e(t);
                    } catch (t) {
                        return "Object";
                    }
                };
            },
            3392: function(t, e, n) {
                var o = n(9504), r = 0, i = Math.random(), a = o(1.1.toString);
                t.exports = function(t) {
                    return "Symbol(" + (void 0 === t ? "" : t) + ")_" + a(++r + i, 36);
                };
            },
            7040: function(t, e, n) {
                var o = n(4495);
                t.exports = o && !Symbol.sham && "symbol" == typeof Symbol.iterator;
            },
            8686: function(t, e, n) {
                var o = n(3724), r = n(9039);
                t.exports = o && r(function() {
                    return 42 !== Object.defineProperty(function() {}, "prototype", {
                        value: 42,
                        writable: !1
                    }).prototype;
                });
            },
            8622: function(t, e, n) {
                var o = n(4576), r = n(4901), i = o.WeakMap;
                t.exports = r(i) && /native code/.test(String(i));
            },
            511: function(t, e, n) {
                var o = n(9167), r = n(9297), i = n(1951), a = n(4913).f;
                t.exports = function(t) {
                    var e = o.Symbol || (o.Symbol = {});
                    r(e, t) || a(e, t, {
                        value: i.f(t)
                    });
                };
            },
            1951: function(t, e, n) {
                var o = n(8227);
                e.f = o;
            },
            8227: function(t, e, n) {
                var o = n(4576), r = n(5745), i = n(9297), a = n(3392), s = n(4495), u = n(7040), c = o.Symbol, l = r("wks"), f = u ? c.for || c : c && c.withoutSetter || a;
                t.exports = function(t) {
                    return i(l, t) || (l[t] = s && i(c, t) ? c[t] : f("Symbol." + t)), l[t];
                };
            },
            7452: function(t) {
                t.exports = "	\n\v\f\r \xa0\u1680\u2000\u2001\u2002\u2003\u2004\u2005\u2006\u2007\u2008\u2009\u200A\u202F\u205F\u3000\u2028\u2029\uFEFF";
            },
            8706: function(t, e, n) {
                var o = n(6518), r = n(9039), i = n(4376), a = n(34), s = n(8981), u = n(6198), c = n(6837), l = n(4659), f = n(4527), d = n(1469), p = n(597), h = n(8227), v = n(9519), y = h("isConcatSpreadable"), g = v >= 51 || !r(function() {
                    var t = [];
                    return t[y] = !1, t.concat()[0] !== t;
                }), m = function(t) {
                    if (!a(t)) return !1;
                    var e = t[y];
                    return void 0 !== e ? !!e : i(t);
                };
                o({
                    target: "Array",
                    proto: !0,
                    arity: 1,
                    forced: !g || !p("concat")
                }, {
                    concat: function(t) {
                        var e, n, o, r, i, a = s(this), p = d(a, 0), h = 0;
                        for(e = -1, o = arguments.length; e < o; e++)if (m(i = -1 === e ? a : arguments[e])) for(r = u(i), c(h + r), n = 0; n < r; n++, h++)n in i && l(p, h, i[n]);
                        else c(h + 1), l(p, h++, i);
                        return f(p, h), p;
                    }
                });
            },
            2008: function(t, e, n) {
                var o = n(6518), r = n(9213).filter;
                o({
                    target: "Array",
                    proto: !0,
                    forced: !n(597)("filter")
                }, {
                    filter: function(t) {
                        return r(this, t, arguments.length > 1 ? arguments[1] : void 0);
                    }
                });
            },
            3418: function(t, e, n) {
                var o = n(6518), r = n(7916);
                o({
                    target: "Array",
                    stat: !0,
                    forced: !n(4428)(function(t) {
                        Array.from(t);
                    })
                }, {
                    from: r
                });
            },
            4423: function(t, e, n) {
                var o = n(6518), r = n(9617).includes, i = n(9039), a = n(6469), s = i(function() {
                    return !Array(1).includes();
                }), u = i(function() {
                    return [
                        ,
                        1
                    ].includes(void 0, 1);
                });
                o({
                    target: "Array",
                    proto: !0,
                    forced: s || u
                }, {
                    includes: function(t) {
                        return r(this, t, arguments.length > 1 ? arguments[1] : void 0);
                    }
                }), a("includes");
            },
            5276: function(t, e, n) {
                var o = n(6518), r = n(7476), i = n(9617).indexOf, a = n(4598), s = r([].indexOf), u = !!s && 1 / s([
                    1
                ], 1, -0) < 0;
                o({
                    target: "Array",
                    proto: !0,
                    forced: u || !a("indexOf")
                }, {
                    indexOf: function(t) {
                        var e = arguments.length > 1 ? arguments[1] : void 0;
                        return u ? s(this, t, e) || 0 : i(this, t, e);
                    }
                });
            },
            3792: function(t, e, n) {
                var o = n(5397), r = n(6469), i = n(6269), a = n(1181), s = n(4913).f, u = n(1088), c = n(2529), l = n(6395), f = n(3724), d = "Array Iterator", p = a.set, h = a.getterFor(d);
                t.exports = u(Array, "Array", function(t, e) {
                    p(this, {
                        type: d,
                        target: o(t),
                        index: 0,
                        kind: e
                    });
                }, function() {
                    var t = h(this), e = t.target, n = t.index++;
                    if (!e || n >= e.length) return t.target = null, c(void 0, !0);
                    switch(t.kind){
                        case "keys":
                            return c(n, !1);
                        case "values":
                            return c(e[n], !1);
                    }
                    return c([
                        n,
                        e[n]
                    ], !1);
                }, "values");
                var v = i.Arguments = i.Array;
                if (r("keys"), r("values"), r("entries"), !l && f && "values" !== v.name) try {
                    s(v, "name", {
                        value: "values"
                    });
                } catch (t) {}
            },
            8598: function(t, e, n) {
                var o = n(6518), r = n(9504), i = n(7055), a = n(5397), s = n(4598), u = r([].join);
                o({
                    target: "Array",
                    proto: !0,
                    forced: i !== Object || !s("join", ",")
                }, {
                    join: function(t) {
                        return u(a(this), void 0 === t ? "," : t);
                    }
                });
            },
            2062: function(t, e, n) {
                var o = n(6518), r = n(9213).map;
                o({
                    target: "Array",
                    proto: !0,
                    forced: !n(597)("map")
                }, {
                    map: function(t) {
                        return r(this, t, arguments.length > 1 ? arguments[1] : void 0);
                    }
                });
            },
            2712: function(t, e, n) {
                var o = n(6518), r = n(926).left, i = n(4598), a = n(9519);
                o({
                    target: "Array",
                    proto: !0,
                    forced: !n(6193) && a > 79 && a < 83 || !i("reduce")
                }, {
                    reduce: function(t) {
                        var e = arguments.length;
                        return r(this, t, e, e > 1 ? arguments[1] : void 0);
                    }
                });
            },
            4782: function(t, e, n) {
                var o = n(6518), r = n(4376), i = n(3517), a = n(34), s = n(5610), u = n(6198), c = n(5397), l = n(4659), f = n(4527), d = n(8227), p = n(597), h = n(7680), v = p("slice"), y = d("species"), g = Array, m = Math.max;
                o({
                    target: "Array",
                    proto: !0,
                    forced: !v
                }, {
                    slice: function(t, e) {
                        var n, o, d, p = c(this), v = u(p), b = s(t, v), w = s(void 0 === e ? v : e, v);
                        if (r(p) && (n = p.constructor, (i(n) && (n === g || r(n.prototype)) || a(n) && null === (n = n[y])) && (n = void 0), n === g || void 0 === n)) return h(p, b, w);
                        for(o = new (void 0 === n ? g : n)(m(w - b, 0)), d = 0; b < w; b++, d++)b in p && l(o, d, p[b]);
                        return f(o, d), o;
                    }
                });
            },
            6910: function(t, e, n) {
                var o = n(6518), r = n(9504), i = n(9306), a = n(8981), s = n(6198), u = n(4606), c = n(655), l = n(9039), f = n(4488), d = n(4598), p = n(3709), h = n(3763), v = n(9519), y = n(3607), g = [], m = r(g.sort), b = r(g.push), w = l(function() {
                    g.sort(void 0);
                }), x = l(function() {
                    g.sort(null);
                }), E = d("sort"), O = !l(function() {
                    if (v) return v < 70;
                    if (!(p && p > 3)) {
                        if (h) return !0;
                        if (y) return y < 603;
                        var t, e, n, o, r = "";
                        for(t = 65; t < 76; t++){
                            switch(e = String.fromCharCode(t), t){
                                case 66:
                                case 69:
                                case 70:
                                case 72:
                                    n = 3;
                                    break;
                                case 68:
                                case 71:
                                    n = 4;
                                    break;
                                default:
                                    n = 2;
                            }
                            for(o = 0; o < 47; o++)g.push({
                                k: e + o,
                                v: n
                            });
                        }
                        for(g.sort(function(t, e) {
                            return e.v - t.v;
                        }), o = 0; o < g.length; o++)e = g[o].k.charAt(0), r.charAt(r.length - 1) !== e && (r += e);
                        return "DGBEFHACIJK" !== r;
                    }
                });
                o({
                    target: "Array",
                    proto: !0,
                    forced: w || !x || !E || !O
                }, {
                    sort: function(t) {
                        void 0 !== t && i(t);
                        var e = a(this);
                        if (O) return void 0 === t ? m(e) : m(e, t);
                        var n, o, r = [], l = s(e);
                        for(o = 0; o < l; o++)o in e && b(r, e[o]);
                        for(f(r, function(t) {
                            return function(e, n) {
                                if (void 0 === n) return -1;
                                if (void 0 === e) return 1;
                                if (void 0 !== t) return +t(e, n) || 0;
                                var o = c(e), r = c(n);
                                return o === r ? 0 : o > r ? 1 : -1;
                            };
                        }(t)), n = s(r), o = 0; o < n;)e[o] = r[o++];
                        for(; o < l;)u(e, o++);
                        return e;
                    }
                });
            },
            4554: function(t, e, n) {
                var o = n(6518), r = n(8981), i = n(5610), a = n(1291), s = n(6198), u = n(4527), c = n(6837), l = n(1469), f = n(4659), d = n(4606), p = n(597)("splice"), h = Math.max, v = Math.min;
                o({
                    target: "Array",
                    proto: !0,
                    forced: !p
                }, {
                    splice: function(t, e) {
                        var n, o, p, y, g, m, b = r(this), w = s(b), x = i(t, w), E = arguments.length;
                        for(0 === E ? n = o = 0 : 1 === E ? (n = 0, o = w - x) : (n = E - 2, o = v(h(a(e), 0), w - x)), c(w + n - o), p = l(b, o), y = 0; y < o; y++)(g = x + y) in b && f(p, y, b[g]);
                        if (u(p, o), n < o) {
                            for(y = x; y < w - o; y++)m = y + n, (g = y + o) in b ? b[m] = b[g] : d(b, m);
                            for(y = w; y > w - o + n; y--)d(b, y - 1);
                        } else if (n > o) for(y = w - o; y > x; y--)m = y + n - 1, (g = y + o - 1) in b ? b[m] = b[g] : d(b, m);
                        for(y = 0; y < n; y++)b[y + x] = arguments[y + 2];
                        return u(b, w - o + n), p;
                    }
                });
            },
            739: function(t, e, n) {
                var o = n(6518), r = n(9039), i = n(8981), a = n(2777);
                o({
                    target: "Date",
                    proto: !0,
                    arity: 1,
                    forced: r(function() {
                        return null !== new Date(NaN).toJSON() || 1 !== Date.prototype.toJSON.call({
                            toISOString: function() {
                                return 1;
                            }
                        });
                    })
                }, {
                    toJSON: function(t) {
                        var e = i(this), n = a(e, "number");
                        return "number" != typeof n || isFinite(n) ? e.toISOString() : null;
                    }
                });
            },
            9572: function(t, e, n) {
                var o = n(9297), r = n(6840), i = n(3640), a = n(8227)("toPrimitive"), s = Date.prototype;
                o(s, a) || r(s, a, i);
            },
            2010: function(t, e, n) {
                var o = n(3724), r = n(350).EXISTS, i = n(9504), a = n(2106), s = Function.prototype, u = i(s.toString), c = /function\b(?:\s|\/\*[\S\s]*?\*\/|\/\/[^\n\r]*[\n\r]+)*([^\s(/]*)/, l = i(c.exec);
                o && !r && a(s, "name", {
                    configurable: !0,
                    get: function() {
                        try {
                            return l(c, u(this))[1];
                        } catch (t) {
                            return "";
                        }
                    }
                });
            },
            3110: function(t, e, n) {
                var o = n(6518), r = n(7751), i = n(8745), a = n(9565), s = n(9504), u = n(9039), c = n(4376), l = n(4901), f = n(5810), d = n(757), p = n(2195), h = n(655), v = n(7680), y = n(8235), g = n(3392), m = n(4495), b = n(7819), w = String, x = r("JSON", "stringify"), E = s(/./.exec), O = s("".charAt), S = s("".charCodeAt), k = s("".replace), P = s("".slice), I = s([].push), C = s(1.1.toString), A = /[\uD800-\uDFFF]/g, M = /^[\uD800-\uDBFF]$/, D = /^[\uDC00-\uDFFF]$/, T = g(), N = T.length, j = !m || u(function() {
                    var t = r("Symbol")("stringify detection");
                    return "[null]" !== x([
                        t
                    ]) || "{}" !== x({
                        a: t
                    }) || "{}" !== x(Object(t));
                }), R = u(function() {
                    return '"\\udf06\\ud834"' !== x("\udf06\ud834") || '"\\udead"' !== x("\udead");
                }), L = j ? function(t, e) {
                    var n = v(arguments), o = K(e);
                    if (l(o) || void 0 !== t && !d(t)) return n[1] = function(t, e) {
                        if (l(o) && (e = a(o, this, w(t), e)), !d(e)) return e;
                    }, i(x, null, n);
                } : x, B = function(t, e, n) {
                    var o = O(n, e - 1), r = O(n, e + 1);
                    return E(M, t) && !E(D, r) || E(D, t) && !E(M, o) ? "\\u" + C(S(t, 0), 16) : t;
                }, K = function(t) {
                    if (l(t)) return t;
                    if (c(t)) {
                        for(var e = t.length, n = [], o = 0; o < e; o++){
                            var r = t[o];
                            "string" == typeof r ? I(n, r) : "number" != typeof r && "Number" !== p(r) && "String" !== p(r) || I(n, h(r));
                        }
                        var i = n.length, a = !0;
                        return function(t, e) {
                            if (a) return a = !1, e;
                            if (c(this)) return e;
                            for(var o = 0; o < i; o++)if (n[o] === t) return e;
                        };
                    }
                };
                x && o({
                    target: "JSON",
                    stat: !0,
                    arity: 3,
                    forced: j || R || !b
                }, {
                    stringify: function(t, e, n) {
                        var o = K(e), r = [], i = L(t, function(t, e) {
                            var n = l(o) ? a(o, this, w(t), e) : e;
                            return !b && f(n) ? T + (I(r, n.rawJSON) - 1) : n;
                        }, n);
                        if ("string" != typeof i) return i;
                        if (R && (i = k(i, A, B)), b) return i;
                        for(var s = "", u = i.length, c = 0; c < u; c++){
                            var d = O(i, c);
                            if ('"' === d) {
                                var p = y(i, ++c).end - 1, h = P(i, c, p);
                                s += P(h, 0, N) === T ? r[P(h, N)] : '"' + h + '"', c = p;
                            } else s += d;
                        }
                        return s;
                    }
                });
            },
            2892: function(t, e, n) {
                var o = n(6518), r = n(6395), i = n(3724), a = n(4576), s = n(9167), u = n(9504), c = n(2796), l = n(9297), f = n(3167), d = n(1625), p = n(757), h = n(2777), v = n(9039), y = n(8480).f, g = n(7347).f, m = n(4913).f, b = n(1240), w = n(3802).trim, x = "Number", E = a[x], O = s[x], S = E.prototype, k = a.TypeError, P = u("".slice), I = u("".charCodeAt), C = function(t) {
                    var e, n, o, r, i, a, s, u, c = h(t, "number");
                    if (p(c)) throw new k("Cannot convert a Symbol value to a number");
                    if ("string" == typeof c && c.length > 2) {
                        if (c = w(c), 43 === (e = I(c, 0)) || 45 === e) {
                            if (88 === (n = I(c, 2)) || 120 === n) return NaN;
                        } else if (48 === e) {
                            switch(I(c, 1)){
                                case 66:
                                case 98:
                                    o = 2, r = 49;
                                    break;
                                case 79:
                                case 111:
                                    o = 8, r = 55;
                                    break;
                                default:
                                    return +c;
                            }
                            for(a = (i = P(c, 2)).length, s = 0; s < a; s++)if ((u = I(i, s)) < 48 || u > r) return NaN;
                            return parseInt(i, o);
                        }
                    }
                    return +c;
                }, A = c(x, !E(" 0o1") || !E("0b1") || E("+0x1")), M = function(t) {
                    var e, n = arguments.length < 1 ? 0 : E(function(t) {
                        var e = h(t, "number");
                        return "bigint" == typeof e ? e : C(e);
                    }(t));
                    return d(S, e = this) && v(function() {
                        b(e);
                    }) ? f(Object(n), this, M) : n;
                };
                M.prototype = S, A && !r && (S.constructor = M), o({
                    global: !0,
                    constructor: !0,
                    wrap: !0,
                    forced: A
                }, {
                    Number: M
                });
                var D = function(t, e) {
                    for(var n, o = i ? y(e) : "MAX_VALUE,MIN_VALUE,NaN,NEGATIVE_INFINITY,POSITIVE_INFINITY,EPSILON,MAX_SAFE_INTEGER,MIN_SAFE_INTEGER,isFinite,isInteger,isNaN,isSafeInteger,parseFloat,parseInt,fromString,range".split(","), r = 0; o.length > r; r++)l(e, n = o[r]) && !l(t, n) && m(t, n, g(e, n));
                };
                r && O && D(s[x], O), (A || r) && D(s[x], E);
            },
            2637: function(t, e, n) {
                n(6518)({
                    target: "Number",
                    stat: !0
                }, {
                    isInteger: n(2087)
                });
            },
            9085: function(t, e, n) {
                var o = n(6518), r = n(4213);
                o({
                    target: "Object",
                    stat: !0,
                    arity: 2,
                    forced: Object.assign !== r
                }, {
                    assign: r
                });
            },
            7427: function(t, e, n) {
                var o = n(6518), r = n(3724), i = n(2551), a = n(9306), s = n(8981), u = n(4913);
                r && o({
                    target: "Object",
                    proto: !0,
                    forced: i
                }, {
                    __defineGetter__: function(t, e) {
                        u.f(s(this), t, {
                            get: a(e),
                            enumerable: !0,
                            configurable: !0
                        });
                    }
                });
            },
            3851: function(t, e, n) {
                var o = n(6518), r = n(9039), i = n(5397), a = n(7347).f, s = n(3724);
                o({
                    target: "Object",
                    stat: !0,
                    forced: !s || r(function() {
                        a(1);
                    }),
                    sham: !s
                }, {
                    getOwnPropertyDescriptor: function(t, e) {
                        return a(i(t), e);
                    }
                });
            },
            1278: function(t, e, n) {
                var o = n(6518), r = n(3724), i = n(5031), a = n(5397), s = n(7347), u = n(4659);
                o({
                    target: "Object",
                    stat: !0,
                    sham: !r
                }, {
                    getOwnPropertyDescriptors: function(t) {
                        for(var e, n, o = a(t), r = s.f, c = i(o), l = {}, f = 0; c.length > f;)void 0 !== (n = r(o, e = c[f++])) && u(l, e, n);
                        return l;
                    }
                });
            },
            1480: function(t, e, n) {
                var o = n(6518), r = n(9039), i = n(298).f;
                o({
                    target: "Object",
                    stat: !0,
                    forced: r(function() {
                        return !Object.getOwnPropertyNames(1);
                    })
                }, {
                    getOwnPropertyNames: i
                });
            },
            9773: function(t, e, n) {
                var o = n(6518), r = n(4495), i = n(9039), a = n(3717), s = n(8981);
                o({
                    target: "Object",
                    stat: !0,
                    forced: !r || i(function() {
                        a.f(1);
                    })
                }, {
                    getOwnPropertySymbols: function(t) {
                        var e = a.f;
                        return e ? e(s(t)) : [];
                    }
                });
            },
            9432: function(t, e, n) {
                var o = n(6518), r = n(8981), i = n(1072);
                o({
                    target: "Object",
                    stat: !0,
                    forced: n(9039)(function() {
                        i(1);
                    })
                }, {
                    keys: function(t) {
                        return i(r(t));
                    }
                });
            },
            6099: function(t, e, n) {
                var o = n(2140), r = n(6840), i = n(3179);
                o || r(Object.prototype, "toString", i, {
                    unsafe: !0
                });
            },
            825: function(t, e, n) {
                var o = n(6518), r = n(7751), i = n(8745), a = n(566), s = n(5548), u = n(8551), c = n(34), l = n(2360), f = n(9039), d = r("Reflect", "construct"), p = Object.prototype, h = [].push, v = f(function() {
                    function t() {}
                    return !(d(function() {}, [], t) instanceof t);
                }), y = !f(function() {
                    d(function() {});
                }), g = v || y;
                o({
                    target: "Reflect",
                    stat: !0,
                    forced: g,
                    sham: g
                }, {
                    construct: function(t, e) {
                        s(t);
                        var n = arguments.length < 3 ? t : s(arguments[2]);
                        if (u(e), y && !v) return d(t, e, n);
                        if (t === n) {
                            switch(e.length){
                                case 0:
                                    return new t;
                                case 1:
                                    return new t(e[0]);
                                case 2:
                                    return new t(e[0], e[1]);
                                case 3:
                                    return new t(e[0], e[1], e[2]);
                                case 4:
                                    return new t(e[0], e[1], e[2], e[3]);
                            }
                            var o = [
                                null
                            ];
                            return i(h, o, e), new (i(a, t, o));
                        }
                        var r = n.prototype, f = l(c(r) ? r : p), g = i(t, f, e);
                        return c(g) ? g : f;
                    }
                });
            },
            4864: function(t, e, n) {
                var o = n(3724), r = n(4576), i = n(9504), a = n(2796), s = n(3167), u = n(6699), c = n(2360), l = n(8480).f, f = n(1625), d = n(788), p = n(655), h = n(1034), v = n(8429), y = n(1056), g = n(6840), m = n(9039), b = n(9297), w = n(1181).enforce, x = n(7633), E = n(8227), O = n(3635), S = n(8814), k = E("match"), P = r.RegExp, I = P.prototype, C = r.SyntaxError, A = i(I.exec), M = i("".charAt), D = i("".replace), T = i("".indexOf), N = i("".slice), j = /^\?<[^\s\d!#%&*+<=>@^][^\s!#%&*+<=>@^]*>/, R = /a/g, L = /a/g, B = new P(R) !== R, K = v.MISSED_STICKY, F = v.UNSUPPORTED_Y, _ = o && (!B || K || O || S || m(function() {
                    return L[k] = !1, P(R) !== R || P(L) === L || "/a/i" !== String(P(R, "i"));
                }));
                if (a("RegExp", _)) {
                    for(var U = function(t, e) {
                        var n, o, r, i, a, l, v = f(I, this), y = d(t), g = void 0 === e, m = [], x = t;
                        if (!v && y && g && t.constructor === U) return t;
                        if ((y || f(I, t)) && (t = t.source, g && (e = h(x))), t = void 0 === t ? "" : p(t), e = void 0 === e ? "" : p(e), x = t, O && "dotAll" in R && (o = !!e && T(e, "s") > -1) && (e = D(e, /s/g, "")), n = e, K && "sticky" in R && (r = !!e && T(e, "y") > -1) && F && (e = D(e, /y/g, "")), S && (i = function(t) {
                            for(var e, n = t.length, o = 0, r = "", i = [], a = c(null), s = !1, u = !1, l = 0, f = ""; o < n; o++){
                                if ("\\" === (e = M(t, o))) {
                                    if (e += M(t, ++o), !u && "\\" === M(e, 1)) {
                                        r += "\\x5c";
                                        continue;
                                    }
                                } else if ("]" === e) s = !1;
                                else if (!s) switch(!0){
                                    case "[" === e:
                                        s = !0;
                                        break;
                                    case "(" === e:
                                        r += e, A(j, N(t, o + 1)) ? (o += 2, u = !0, l++) : "?" !== M(t, o + 1) && l++;
                                        continue;
                                    case ">" === e && u:
                                        if ("" === f || b(a, f)) throw new C("Invalid capture group name");
                                        a[f] = !0, i[i.length] = [
                                            f,
                                            l
                                        ], u = !1, f = "";
                                        continue;
                                }
                                u ? f += e : r += e;
                            }
                            for(var d = 0; d < i.length; d++)for(var p = "\\k<" + i[d][0] + ">", h = "\\" + i[d][1]; T(r, p) > -1;)r = D(r, p, h);
                            return [
                                r,
                                i
                            ];
                        }(t), t = i[0], m = i[1]), a = s(P(t, e), v ? this : I, U), (o || r || m.length) && (l = w(a), o && (l.dotAll = !0, l.raw = U(function(t) {
                            for(var e, n = t.length, o = 0, r = "", i = !1; o < n; o++)"\\" !== (e = M(t, o)) ? i || "." !== e ? ("[" === e ? i = !0 : "]" === e && (i = !1), r += e) : r += "[\\s\\S]" : r += e + M(t, ++o);
                            return r;
                        }(t), n)), r && (l.sticky = !0), m.length && (l.groups = m)), t !== x) try {
                            u(a, "source", "" === x ? "(?:)" : x);
                        } catch (t) {}
                        return a;
                    }, H = l(P), $ = 0; H.length > $;)y(U, P, H[$++]);
                    I.constructor = U, U.prototype = I, g(r, "RegExp", U, {
                        constructor: !0
                    });
                }
                x("RegExp");
            },
            7495: function(t, e, n) {
                var o = n(6518), r = n(7323);
                o({
                    target: "RegExp",
                    proto: !0,
                    forced: /./.exec !== r
                }, {
                    exec: r
                });
            },
            8781: function(t, e, n) {
                var o = n(350).PROPER, r = n(6840), i = n(8551), a = n(655), s = n(9039), u = n(1034), c = "toString", l = RegExp.prototype, f = l[c], d = s(function() {
                    return "/a/b" !== f.call({
                        source: "a",
                        flags: "b"
                    });
                }), p = o && f.name !== c;
                (d || p) && r(l, c, function() {
                    var t = i(this);
                    return "/" + a(t.source) + "/" + a(u(t));
                }, {
                    unsafe: !0
                });
            },
            1699: function(t, e, n) {
                var o = n(6518), r = n(9504), i = n(5749), a = n(7750), s = n(655), u = n(1436), c = r("".indexOf);
                o({
                    target: "String",
                    proto: !0,
                    forced: !u("includes")
                }, {
                    includes: function(t) {
                        return !!~c(s(a(this)), s(i(t)), arguments.length > 1 ? arguments[1] : void 0);
                    }
                });
            },
            7764: function(t, e, n) {
                var o = n(8183).charAt, r = n(655), i = n(1181), a = n(1088), s = n(2529), u = "String Iterator", c = i.set, l = i.getterFor(u);
                a(String, "String", function(t) {
                    c(this, {
                        type: u,
                        string: r(t),
                        index: 0
                    });
                }, function() {
                    var t, e = l(this), n = e.string, r = e.index;
                    return r >= n.length ? s(void 0, !0) : (t = o(n, r), e.index += t.length, s(t, !1));
                });
            },
            8543: function(t, e, n) {
                var o = n(6518), r = n(9565), i = n(7476), a = n(3994), s = n(2529), u = n(7750), c = n(8014), l = n(655), f = n(8551), d = n(34), p = n(2195), h = n(788), v = n(1034), y = n(5966), g = n(6840), m = n(9039), b = n(8227), w = n(2293), x = n(7829), E = n(6682), O = n(1181), S = n(6395), k = b("matchAll"), P = "RegExp String", I = P + " Iterator", C = O.set, A = O.getterFor(I), M = RegExp.prototype, D = TypeError, T = i("".indexOf), N = i("".matchAll), j = !!N && !m(function() {
                    N("a", /./);
                }), R = a(function(t, e, n, o) {
                    C(this, {
                        type: I,
                        regexp: t,
                        string: e,
                        global: n,
                        unicode: o,
                        done: !1
                    });
                }, P, function() {
                    var t = A(this);
                    if (t.done) return s(void 0, !0);
                    var e = t.regexp, n = t.string, o = E(e, n);
                    return null === o ? (t.done = !0, s(void 0, !0)) : t.global ? ("" === l(o[0]) && (e.lastIndex = x(n, c(e.lastIndex), t.unicode)), s(o, !1)) : (t.done = !0, s(o, !1));
                }), L = function(t) {
                    var e, n, o, r = f(this), i = l(t), a = w(r, RegExp), s = l(v(r));
                    return e = new a(a === RegExp ? r.source : r, s), n = !!~T(s, "g"), o = !!~T(s, "u") || !!~T(s, "v"), e.lastIndex = c(r.lastIndex), new R(e, i, n, o);
                };
                o({
                    target: "String",
                    proto: !0,
                    forced: j
                }, {
                    matchAll: function(t) {
                        var e, n, o, i, a = u(this);
                        if (d(t)) {
                            if (h(t) && (e = l(u(v(t))), !~T(e, "g"))) throw new D("`.matchAll` does not allow non-global regexes");
                            if (j) return N(a, t);
                            if (void 0 === (o = y(t, k)) && S && "RegExp" === p(t) && (o = L), o) return r(o, t, a);
                        } else if (j) return N(a, t);
                        return n = l(a), i = new RegExp(t, "g"), S ? r(L, i, n) : i[k](n);
                    }
                }), S || k in M || g(M, k, L);
            },
            1761: function(t, e, n) {
                var o = n(9565), r = n(9504), i = n(9228), a = n(8551), s = n(34), u = n(8014), c = n(655), l = n(7750), f = n(5966), d = n(7829), p = n(1034), h = n(6682), v = r("".indexOf);
                i("match", function(t, e, n) {
                    return [
                        function(e) {
                            var n = l(this), r = s(e) ? f(e, t) : void 0;
                            return r ? o(r, e, n) : new RegExp(e)[t](c(n));
                        },
                        function(t) {
                            var o = a(this), r = c(t), i = n(e, o, r);
                            if (i.done) return i.value;
                            var s = c(p(o));
                            if (!~v(s, "g")) return h(o, r);
                            var l = !!~v(s, "u") || !!~v(s, "v");
                            o.lastIndex = 0;
                            for(var f, y = [], g = 0; null !== (f = h(o, r));){
                                var m = c(f[0]);
                                y[g] = m, "" === m && (o.lastIndex = d(r, u(o.lastIndex), l)), g++;
                            }
                            return 0 === g ? null : y;
                        }
                    ];
                });
            },
            5440: function(t, e, n) {
                var o = n(8745), r = n(9565), i = n(9504), a = n(9228), s = n(9039), u = n(8551), c = n(4901), l = n(34), f = n(1291), d = n(8014), p = n(655), h = n(7750), v = n(7829), y = n(5966), g = n(2478), m = n(1034), b = n(6682), w = n(8227)("replace"), x = Math.max, E = Math.min, O = i([].concat), S = i([].push), k = i("".indexOf), P = i("".slice), I = "$0" === "a".replace(/./, "$0"), C = !!/./[w] && "" === /./[w]("a", "$0");
                a("replace", function(t, e, n) {
                    var i = C ? "$" : "$0";
                    return [
                        function(t, n) {
                            var o = h(this), i = l(t) ? y(t, w) : void 0;
                            return i ? r(i, t, o, n) : r(e, p(o), t, n);
                        },
                        function(t, r) {
                            var a = u(this), s = p(t), l = c(r);
                            l || (r = p(r));
                            var h = p(m(a));
                            if ("string" == typeof r && !~k(r, i) && !~k(r, "$<") && !~k(h, "y")) {
                                var y = n(e, a, s, r);
                                if (y.done) return y.value;
                            }
                            var w, I = !!~k(h, "g");
                            I && (w = !!~k(h, "u") || !!~k(h, "v"), a.lastIndex = 0);
                            for(var C, A = []; null !== (C = b(a, s)) && (S(A, C), I);)"" === p(C[0]) && (a.lastIndex = v(s, d(a.lastIndex), w));
                            for(var M, D = "", T = 0, N = 0; N < A.length; N++){
                                for(var j, R = p((C = A[N])[0]), L = x(E(f(C.index), s.length), 0), B = [], K = 1; K < C.length; K++)S(B, void 0 === (M = C[K]) ? M : String(M));
                                var F = C.groups;
                                if (l) {
                                    var _ = O([
                                        R
                                    ], B, L, s);
                                    void 0 !== F && S(_, F), j = p(o(r, void 0, _));
                                } else j = g(R, s, L, B, F, r);
                                L >= T && (D += P(s, T, L) + j, T = L + R.length);
                            }
                            return D + P(s, T);
                        }
                    ];
                }, !!s(function() {
                    var t = /./;
                    return t.exec = function() {
                        var t = [];
                        return t.groups = {
                            a: "7"
                        }, t;
                    }, "7" !== "".replace(t, "$<a>");
                }) || !I || C);
            },
            744: function(t, e, n) {
                var o = n(9565), r = n(9504), i = n(9228), a = n(8551), s = n(34), u = n(7750), c = n(2293), l = n(7829), f = n(8014), d = n(655), p = n(5966), h = n(1034), v = n(6682), y = n(8429), g = n(9039), m = y.UNSUPPORTED_Y, b = Math.min, w = r([].push), x = r("".slice), E = r("".indexOf), O = !g(function() {
                    var t = /(?:)/, e = t.exec;
                    t.exec = function() {
                        return e.apply(this, arguments);
                    };
                    var n = "ab".split(t);
                    return 2 !== n.length || "a" !== n[0] || "b" !== n[1];
                }), S = "c" === "abbc".split(/(b)*/)[1] || 4 !== "test".split(/(?:)/, -1).length || 2 !== "ab".split(/(?:ab)*/).length || 4 !== ".".split(/(.?)(.?)/).length || ".".split(/()()/).length > 1 || "".split(/.?/).length;
                i("split", function(t, e, n) {
                    var r = "0".split(void 0, 0).length ? function(t, n) {
                        return void 0 === t && 0 === n ? [] : o(e, this, t, n);
                    } : e;
                    return [
                        function(e, n) {
                            var i = u(this), a = s(e) ? p(e, t) : void 0;
                            return a ? o(a, e, i, n) : o(r, d(i), e, n);
                        },
                        function(t, o) {
                            var i = a(this), s = d(t);
                            if (!S) {
                                var u = n(r, i, s, o, r !== e);
                                if (u.done) return u.value;
                            }
                            var p = c(i, RegExp), y = d(h(i)), g = !!~E(y, "u") || !!~E(y, "v");
                            m ? ~E(y, "g") || (y += "g") : ~E(y, "y") || (y += "y");
                            var O = new p(m ? "^(?:" + i.source + ")" : i, y), k = void 0 === o ? 4294967295 : o >>> 0;
                            if (0 === k) return [];
                            if (0 === s.length) return null === v(O, s) ? [
                                s
                            ] : [];
                            for(var P = 0, I = 0, C = []; I < s.length;){
                                O.lastIndex = m ? 0 : I;
                                var A, M = v(O, m ? x(s, I) : s);
                                if (null === M || (A = b(f(O.lastIndex + (m ? I : 0)), s.length)) === P) I = l(s, I, g);
                                else {
                                    if (w(C, x(s, P, I)), C.length === k) return C;
                                    for(var D = 1; D <= M.length - 1; D++)if (w(C, M[D]), C.length === k) return C;
                                    I = P = A;
                                }
                            }
                            return w(C, x(s, P)), C;
                        }
                    ];
                }, S || !O, m);
            },
            2762: function(t, e, n) {
                var o = n(6518), r = n(3802).trim;
                o({
                    target: "String",
                    proto: !0,
                    forced: n(706)("trim")
                }, {
                    trim: function() {
                        return r(this);
                    }
                });
            },
            6761: function(t, e, n) {
                var o = n(6518), r = n(4576), i = n(9565), a = n(9504), s = n(6395), u = n(3724), c = n(4495), l = n(9039), f = n(9297), d = n(1625), p = n(8551), h = n(5397), v = n(6969), y = n(655), g = n(6980), m = n(2360), b = n(1072), w = n(8480), x = n(298), E = n(3717), O = n(7347), S = n(4913), k = n(6801), P = n(8773), I = n(6840), C = n(2106), A = n(5745), M = n(6119), D = n(421), T = n(3392), N = n(8227), j = n(1951), R = n(511), L = n(8242), B = n(687), K = n(1181), F = n(9213).forEach, _ = M("hidden"), U = "Symbol", H = "prototype", $ = K.set, G = K.getterFor(U), V = Object[H], z = r.Symbol, J = z && z[H], Y = r.RangeError, W = r.TypeError, X = r.QObject, q = O.f, Q = S.f, Z = x.f, tt = P.f, et = a([].push), nt = A("symbols"), ot = A("op-symbols"), rt = A("wks"), it = !X || !X[H] || !X[H].findChild, at = function(t, e, n) {
                    var o = q(V, e);
                    return o && delete V[e], Q(t, e, n), o && t !== V && Q(V, e, o), t;
                }, st = u && l(function() {
                    return 7 !== m(Q({}, "a", {
                        get: function() {
                            return Q(this, "a", {
                                value: 7
                            }).a;
                        }
                    })).a;
                }) ? at : Q, ut = function(t, e) {
                    var n = nt[t] = m(J);
                    return $(n, {
                        type: U,
                        tag: t,
                        description: e
                    }), u || (n.description = e), n;
                }, ct = function(t, e, n) {
                    t === V && ct(ot, e, n), p(t);
                    var o = v(e);
                    return p(n), f(nt, o) ? (("enumerable" in n ? !n.enumerable : !f(t, o) || f(t, _) && t[_][o]) ? (f(t, _) || Q(t, _, g(1, m(null))), t[_][o] = !0) : (f(t, _) && t[_][o] && (t[_][o] = !1), n = m(n, {
                        enumerable: g(0, !1)
                    })), st(t, o, n)) : Q(t, o, n);
                }, lt = function(t, e) {
                    p(t);
                    var n = h(e), o = b(n).concat(ht(n));
                    return F(o, function(e) {
                        u && !i(ft, n, e) || ct(t, e, n[e]);
                    }), t;
                }, ft = function(t) {
                    var e = v(t), n = i(tt, this, e);
                    return !(this === V && f(nt, e) && !f(ot, e)) && (!(n || !f(this, e) || !f(nt, e) || f(this, _) && this[_][e]) || n);
                }, dt = function(t, e) {
                    var n = h(t), o = v(e);
                    if (n !== V || !f(nt, o) || f(ot, o)) {
                        var r = q(n, o);
                        return !r || !f(nt, o) || f(n, _) && n[_][o] || (r.enumerable = !0), r;
                    }
                }, pt = function(t) {
                    var e = Z(h(t)), n = [];
                    return F(e, function(t) {
                        f(nt, t) || f(D, t) || et(n, t);
                    }), n;
                }, ht = function(t) {
                    var e = t === V, n = Z(e ? ot : h(t)), o = [];
                    return F(n, function(t) {
                        !f(nt, t) || e && !f(V, t) || et(o, nt[t]);
                    }), o;
                };
                c || (z = function() {
                    if (d(J, this)) throw new W("Symbol is not a constructor");
                    var t = arguments.length && void 0 !== arguments[0] ? y(arguments[0]) : void 0, e = T(t), n = function(t) {
                        var o = void 0 === this ? r : this;
                        o === V && i(n, ot, t), f(o, _) && f(o[_], e) && (o[_][e] = !1);
                        var a = g(1, t);
                        try {
                            st(o, e, a);
                        } catch (t) {
                            if (!(t instanceof Y)) throw t;
                            at(o, e, a);
                        }
                    };
                    return u && it && st(V, e, {
                        configurable: !0,
                        set: n
                    }), ut(e, t);
                }, I(J = z[H], "toString", function() {
                    return G(this).tag;
                }), I(z, "withoutSetter", function(t) {
                    return ut(T(t), t);
                }), P.f = ft, S.f = ct, k.f = lt, O.f = dt, w.f = x.f = pt, E.f = ht, j.f = function(t) {
                    return ut(N(t), t);
                }, u && (C(J, "description", {
                    configurable: !0,
                    get: function() {
                        return G(this).description;
                    }
                }), s || I(V, "propertyIsEnumerable", ft, {
                    unsafe: !0
                }))), o({
                    global: !0,
                    constructor: !0,
                    wrap: !0,
                    forced: !c,
                    sham: !c
                }, {
                    Symbol: z
                }), F(b(rt), function(t) {
                    R(t);
                }), o({
                    target: U,
                    stat: !0,
                    forced: !c
                }, {
                    useSetter: function() {
                        it = !0;
                    },
                    useSimple: function() {
                        it = !1;
                    }
                }), o({
                    target: "Object",
                    stat: !0,
                    forced: !c,
                    sham: !u
                }, {
                    create: function(t, e) {
                        return void 0 === e ? m(t) : lt(m(t), e);
                    },
                    defineProperty: ct,
                    defineProperties: lt,
                    getOwnPropertyDescriptor: dt
                }), o({
                    target: "Object",
                    stat: !0,
                    forced: !c
                }, {
                    getOwnPropertyNames: pt
                }), L(), B(z, U), D[_] = !0;
            },
            9463: function(t, e, n) {
                var o = n(6518), r = n(3724), i = n(4576), a = n(9565), s = n(9504), u = n(9297), c = n(4901), l = n(1625), f = n(655), d = n(2106), p = n(7740), h = i.Symbol, v = h && h.prototype;
                if (r && c(h) && (!("description" in v) || void 0 !== h().description)) {
                    var y = {}, g = function() {
                        var t = arguments.length < 1 || void 0 === arguments[0] ? void 0 : f(arguments[0]), e = l(v, this) ? new h(t) : void 0 === t ? h() : h(t);
                        return "" === t && (y[e] = !0), e;
                    };
                    p(g, h);
                    var m = g.for;
                    g.for = ({
                        for: function(t) {
                            var e = f(t), n = a(m, this, e);
                            return "" === e && (y[n] = !0), n;
                        }
                    }).for, g.prototype = v, v.constructor = g;
                    var b = "Symbol(description detection)" === String(h("description detection")), w = s(v.valueOf), x = s(v.toString), E = /^Symbol\((.*)\)[^)]+$/, O = s("".replace), S = s("".slice);
                    d(v, "description", {
                        configurable: !0,
                        get: function() {
                            var t = w(this);
                            if (u(y, t)) return "";
                            var e = x(t), n = b ? S(e, 7, -1) : O(e, E, "$1");
                            return "" === n ? void 0 : n;
                        }
                    }), o({
                        global: !0,
                        constructor: !0,
                        forced: !0
                    }, {
                        Symbol: g
                    });
                }
            },
            1510: function(t, e, n) {
                var o = n(6518), r = n(7751), i = n(9297), a = n(655), s = n(5745), u = n(1296), c = s("string-to-symbol-registry"), l = s("symbol-to-string-registry");
                o({
                    target: "Symbol",
                    stat: !0,
                    forced: !u
                }, {
                    for: function(t) {
                        var e = a(t);
                        if (i(c, e)) return c[e];
                        var n = r("Symbol")(e);
                        return c[e] = n, l[n] = e, n;
                    }
                });
            },
            2259: function(t, e, n) {
                n(511)("iterator");
            },
            2675: function(t, e, n) {
                n(6761), n(1510), n(7812), n(3110), n(9773);
            },
            7812: function(t, e, n) {
                var o = n(6518), r = n(9297), i = n(757), a = n(6823), s = n(5745), u = n(1296), c = s("symbol-to-string-registry");
                o({
                    target: "Symbol",
                    stat: !0,
                    forced: !u
                }, {
                    keyFor: function(t) {
                        if (!i(t)) throw new TypeError(a(t) + " is not a symbol");
                        if (r(c, t)) return c[t];
                    }
                });
            },
            5700: function(t, e, n) {
                var o = n(511), r = n(8242);
                o("toPrimitive"), r();
            },
            8344: function(t, e, n) {
                n(8543);
            },
            3500: function(t, e, n) {
                var o = n(4576), r = n(7400), i = n(9296), a = n(235), s = n(6699), u = function(t) {
                    if (t && t.forEach !== a) try {
                        s(t, "forEach", a);
                    } catch (e) {
                        t.forEach = a;
                    }
                };
                for(var c in r)r[c] && u(o[c] && o[c].prototype);
                u(i);
            },
            2953: function(t, e, n) {
                var o = n(4576), r = n(7400), i = n(9296), a = n(3792), s = n(6699), u = n(687), c = n(8227)("iterator"), l = a.values, f = function(t, e) {
                    if (t) {
                        if (t[c] !== l) try {
                            s(t, c, l);
                        } catch (e) {
                            t[c] = l;
                        }
                        if (u(t, e, !0), r[e]) {
                            for(var n in a)if (t[n] !== a[n]) try {
                                s(t, n, a[n]);
                            } catch (e) {
                                t[n] = a[n];
                            }
                        }
                    }
                };
                for(var d in r)f(o[d] && o[d].prototype, d);
                f(i, "DOMTokenList");
            }
        }, e = {};
        function n(o) {
            var r = e[o];
            if (void 0 !== r) return r.exports;
            var i = e[o] = {
                exports: {}
            };
            return t[o].call(i.exports, i, i.exports, n), i.exports;
        }
        n.d = function(t, e) {
            for(var o in e)n.o(e, o) && !n.o(t, o) && Object.defineProperty(t, o, {
                enumerable: !0,
                get: e[o]
            });
        }, n.g = function() {
            if ("object" == typeof globalThis) return globalThis;
            try {
                return this || new Function("return this")();
            } catch (t) {
                if ("object" == typeof window) return window;
            }
        }(), n.o = function(t, e) {
            return Object.prototype.hasOwnProperty.call(t, e);
        }, n.r = function(t) {
            "undefined" != typeof Symbol && Symbol.toStringTag && Object.defineProperty(t, Symbol.toStringTag, {
                value: "Module"
            }), Object.defineProperty(t, "__esModule", {
                value: !0
            });
        };
        var o = {};
        n.r(o), n.d(o, {
            SimpleKeyboard: function() {
                return T;
            },
            default: function() {
                return N;
            }
        });
        n(5276), n(8598), n(4782), n(4554), n(2010), n(7427), n(6099), n(7495), n(8781), n(5440), n(744), n(2762);
        "undefined" == typeof Element || "remove" in Element.prototype || (Element.prototype.remove = function() {
            this.parentNode && this.parentNode.removeChild(this);
        }), "undefined" != typeof self && "document" in self && ((!("classList" in document.createElement("_")) || document.createElementNS && !("classList" in document.createElementNS("http://www.w3.org/2000/svg", "g"))) && function(t) {
            if ("Element" in t) {
                var e = "classList", n = "prototype", o = t.Element[n], r = Object, i = String[n].trim || function() {
                    return this.replace(/^\s+|\s+$/g, "");
                }, a = Array[n].indexOf || function(t) {
                    for(var e = 0, n = this.length; e < n; e++)if (e in this && this[e] === t) return e;
                    return -1;
                }, s = function(t, e) {
                    this.name = t, this.code = DOMException[t], this.message = e;
                }, u = function(t, e) {
                    if ("" === e) throw new s("SYNTAX_ERR", "The token must not be empty.");
                    if (/\s/.test(e)) throw new s("INVALID_CHARACTER_ERR", "The token must not contain space characters.");
                    return a.call(t, e);
                }, c = function(t) {
                    for(var e = i.call(t.getAttribute("class") || ""), n = e ? e.split(/\s+/) : [], o = 0, r = n.length; o < r; o++)this.push(n[o]);
                    this._updateClassName = function() {
                        t.setAttribute("class", this.toString());
                    };
                }, l = c[n] = [], f = function() {
                    return new c(this);
                };
                if (s[n] = Error[n], l.item = function(t) {
                    return this[t] || null;
                }, l.contains = function(t) {
                    return ~u(this, t + "");
                }, l.add = function() {
                    var t, e = arguments, n = 0, o = e.length, r = !1;
                    do ~u(this, t = e[n] + "") || (this.push(t), r = !0);
                    while (++n < o);
                    r && this._updateClassName();
                }, l.remove = function() {
                    var t, e, n = arguments, o = 0, r = n.length, i = !1;
                    do for(e = u(this, t = n[o] + ""); ~e;)this.splice(e, 1), i = !0, e = u(this, t);
                    while (++o < r);
                    i && this._updateClassName();
                }, l.toggle = function(t, e) {
                    var n = this.contains(t), o = n ? !0 !== e && "remove" : !1 !== e && "add";
                    return o && this[o](t), !0 === e || !1 === e ? e : !n;
                }, l.replace = function(t, e) {
                    var n = u(t + "");
                    ~n && (this.splice(n, 1, e), this._updateClassName());
                }, l.toString = function() {
                    return this.join(" ");
                }, r.defineProperty) {
                    var d = {
                        get: f,
                        enumerable: !0,
                        configurable: !0
                    };
                    try {
                        r.defineProperty(o, e, d);
                    } catch (t) {
                        void 0 !== t.number && -2146823252 !== t.number || (d.enumerable = !1, r.defineProperty(o, e, d));
                    }
                } else r[n].__defineGetter__ && o.__defineGetter__(e, f);
            }
        }(self), function() {
            var t = document.createElement("_");
            if (t.classList.add("c1", "c2"), !t.classList.contains("c2")) {
                var e = function(t) {
                    var e = DOMTokenList.prototype[t];
                    DOMTokenList.prototype[t] = function(t) {
                        var n, o = arguments.length;
                        for(n = 0; n < o; n++)t = arguments[n], e.call(this, t);
                    };
                };
                e("add"), e("remove");
            }
            if (t.classList.toggle("c3", !1), t.classList.contains("c3")) {
                var n = DOMTokenList.prototype.toggle;
                DOMTokenList.prototype.toggle = function(t, e) {
                    return 1 in arguments && !this.contains(t) == !e ? e : n.call(this, t);
                };
            }
            "replace" in document.createElement("_").classList || (DOMTokenList.prototype.replace = function(t, e) {
                var n = this.toString().split(" "), o = n.indexOf(t + "");
                ~o && (n = n.slice(o), this.remove.apply(this, n), this.add(e), this.add.apply(this, n.slice(1)));
            }), t = null;
        }());
        n(2675), n(9463), n(2259), n(5700), n(8706), n(2008), n(3418), n(4423), n(3792), n(2062), n(6910), n(739), n(9572), n(2892), n(9085), n(3851), n(1278), n(9432), n(4864), n(1699), n(7764), n(8344), n(3500), n(2953), n(2712), n(2637), n(1480), n(825), n(1761);
        function r(t) {
            return function(t) {
                if (Array.isArray(t)) return a(t);
            }(t) || function(t) {
                if ("undefined" != typeof Symbol && null != t[Symbol.iterator] || null != t["@@iterator"]) return Array.from(t);
            }(t) || i(t) || function() {
                throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
            }();
        }
        function i(t, e) {
            if (t) {
                if ("string" == typeof t) return a(t, e);
                var n = ({}).toString.call(t).slice(8, -1);
                return "Object" === n && t.constructor && (n = t.constructor.name), "Map" === n || "Set" === n ? Array.from(t) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? a(t, e) : void 0;
            }
        }
        function a(t, e) {
            (null == e || e > t.length) && (e = t.length);
            for(var n = 0, o = Array(e); n < e; n++)o[n] = t[n];
            return o;
        }
        function s(t) {
            return s = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
                return typeof t;
            } : function(t) {
                return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
            }, s(t);
        }
        function u(t, e) {
            for(var n = 0; n < e.length; n++){
                var o = e[n];
                o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(t, l(o.key), o);
            }
        }
        function c(t, e, n) {
            return (e = l(e)) in t ? Object.defineProperty(t, e, {
                value: n,
                enumerable: !0,
                configurable: !0,
                writable: !0
            }) : t[e] = n, t;
        }
        function l(t) {
            var e = function(t, e) {
                if ("object" != s(t) || !t) return t;
                var n = t[Symbol.toPrimitive];
                if (void 0 !== n) {
                    var o = n.call(t, e || "default");
                    if ("object" != s(o)) return o;
                    throw new TypeError("@@toPrimitive must return a primitive value.");
                }
                return ("string" === e ? String : Number)(t);
            }(t, "string");
            return "symbol" == s(e) ? e : e + "";
        }
        var f = function() {
            var t, e, n;
            return t = function t(e) {
                var n = e.getOptions, o = e.getCaretPosition, r = e.getCaretPositionEnd, i = e.dispatch;
                !function(t, e) {
                    if (!(t instanceof e)) throw new TypeError("Cannot call a class as a function");
                }(this, t), c(this, "getOptions", void 0), c(this, "getCaretPosition", void 0), c(this, "getCaretPositionEnd", void 0), c(this, "dispatch", void 0), c(this, "maxLengthReached", void 0), c(this, "isStandardButton", function(t) {
                    return t && !("{" === t[0] && "}" === t[t.length - 1]);
                }), this.getOptions = n, this.getCaretPosition = o, this.getCaretPositionEnd = r, this.dispatch = i, t.bindMethods(t, this);
            }, e = [
                {
                    key: "getButtonType",
                    value: function(t) {
                        return t.includes("{") && t.includes("}") && "{//}" !== t ? "functionBtn" : "standardBtn";
                    }
                },
                {
                    key: "getButtonClass",
                    value: function(t) {
                        var e = this.getButtonType(t), n = t.replace("{", "").replace("}", ""), o = "";
                        return "standardBtn" !== e && (o = " hg-button-".concat(n)), "hg-".concat(e).concat(o);
                    }
                },
                {
                    key: "getDefaultDiplay",
                    value: function() {
                        return {
                            "{bksp}": "backspace",
                            "{backspace}": "backspace",
                            "{enter}": "< enter",
                            "{shift}": "shift",
                            "{shiftleft}": "shift",
                            "{shiftright}": "shift",
                            "{alt}": "alt",
                            "{s}": "shift",
                            "{tab}": "tab",
                            "{lock}": "caps",
                            "{capslock}": "caps",
                            "{accept}": "Submit",
                            "{space}": " ",
                            "{//}": " ",
                            "{esc}": "esc",
                            "{escape}": "esc",
                            "{f1}": "f1",
                            "{f2}": "f2",
                            "{f3}": "f3",
                            "{f4}": "f4",
                            "{f5}": "f5",
                            "{f6}": "f6",
                            "{f7}": "f7",
                            "{f8}": "f8",
                            "{f9}": "f9",
                            "{f10}": "f10",
                            "{f11}": "f11",
                            "{f12}": "f12",
                            "{numpaddivide}": "/",
                            "{numlock}": "lock",
                            "{arrowup}": "\u2191",
                            "{arrowleft}": "\u2190",
                            "{arrowdown}": "\u2193",
                            "{arrowright}": "\u2192",
                            "{prtscr}": "print",
                            "{scrolllock}": "scroll",
                            "{pause}": "pause",
                            "{insert}": "ins",
                            "{home}": "home",
                            "{pageup}": "up",
                            "{delete}": "del",
                            "{forwarddelete}": "del",
                            "{end}": "end",
                            "{pagedown}": "down",
                            "{numpadmultiply}": "*",
                            "{numpadsubtract}": "-",
                            "{numpadadd}": "+",
                            "{numpadenter}": "enter",
                            "{period}": ".",
                            "{numpaddecimal}": ".",
                            "{numpad0}": "0",
                            "{numpad1}": "1",
                            "{numpad2}": "2",
                            "{numpad3}": "3",
                            "{numpad4}": "4",
                            "{numpad5}": "5",
                            "{numpad6}": "6",
                            "{numpad7}": "7",
                            "{numpad8}": "8",
                            "{numpad9}": "9"
                        };
                    }
                },
                {
                    key: "getButtonDisplayName",
                    value: function(t, e) {
                        return (e = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? Object.assign({}, this.getDefaultDiplay(), e) : e || this.getDefaultDiplay())[t] || t;
                    }
                },
                {
                    key: "getUpdatedInput",
                    value: function(t, e, n) {
                        var o = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : n, r = arguments.length > 4 && void 0 !== arguments[4] && arguments[4], i = this.getOptions(), a = [
                            n,
                            o,
                            r
                        ], s = e;
                        return ("{bksp}" === t || "{backspace}" === t) && s.length > 0 ? s = this.removeAt.apply(this, [
                            s
                        ].concat(a)) : ("{delete}" === t || "{forwarddelete}" === t) && s.length > 0 ? s = this.removeForwardsAt.apply(this, [
                            s
                        ].concat(a)) : "{space}" === t ? s = this.addStringAt.apply(this, [
                            s,
                            " "
                        ].concat(a)) : "{tab}" !== t || "boolean" == typeof i.tabCharOnTab && !1 === i.tabCharOnTab ? "{enter}" !== t && "{numpadenter}" !== t || !i.newLineOnEnter ? t.includes("numpad") && Number.isInteger(Number(t[t.length - 2])) ? s = this.addStringAt.apply(this, [
                            s,
                            t[t.length - 2]
                        ].concat(a)) : "{numpaddivide}" === t ? s = this.addStringAt.apply(this, [
                            s,
                            "/"
                        ].concat(a)) : "{numpadmultiply}" === t ? s = this.addStringAt.apply(this, [
                            s,
                            "*"
                        ].concat(a)) : "{numpadsubtract}" === t ? s = this.addStringAt.apply(this, [
                            s,
                            "-"
                        ].concat(a)) : "{numpadadd}" === t ? s = this.addStringAt.apply(this, [
                            s,
                            "+"
                        ].concat(a)) : "{numpaddecimal}" === t ? s = this.addStringAt.apply(this, [
                            s,
                            "."
                        ].concat(a)) : "{" === t || "}" === t ? s = this.addStringAt.apply(this, [
                            s,
                            t
                        ].concat(a)) : t.includes("{") || t.includes("}") || (s = this.addStringAt.apply(this, [
                            s,
                            t
                        ].concat(a))) : s = this.addStringAt.apply(this, [
                            s,
                            "\n"
                        ].concat(a)) : s = this.addStringAt.apply(this, [
                            s,
                            "\t"
                        ].concat(a)), i.debug && console.log("Input will be: " + s), s;
                    }
                },
                {
                    key: "updateCaretPos",
                    value: function(t) {
                        var e = arguments.length > 1 && void 0 !== arguments[1] && arguments[1], n = this.updateCaretPosAction(t, e);
                        this.dispatch(function(t) {
                            t.setCaretPosition(n);
                        });
                    }
                },
                {
                    key: "updateCaretPosAction",
                    value: function(t) {
                        var e = arguments.length > 1 && void 0 !== arguments[1] && arguments[1], n = this.getOptions(), o = this.getCaretPosition();
                        return null != o && (e ? o > 0 && (o -= t) : o += t), n.debug && console.log("Caret at:", o), o;
                    }
                },
                {
                    key: "addStringAt",
                    value: function(t, e) {
                        var n, o = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : t.length, r = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : t.length, i = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
                        return o || 0 === o ? (n = [
                            t.slice(0, o),
                            e,
                            t.slice(r)
                        ].join(""), this.isMaxLengthReached() || i && this.updateCaretPos(e.length)) : n = t + e, n;
                    }
                },
                {
                    key: "removeAt",
                    value: function(t) {
                        var e, n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : t.length, o = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : t.length, r = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
                        if (0 === n && 0 === o) return t;
                        if (n === o) {
                            var i = /([\uD800-\uDBFF][\uDC00-\uDFFF])/g;
                            n && n >= 0 ? t.substring(n - 2, n).match(i) ? (e = t.substr(0, n - 2) + t.substr(n), r && this.updateCaretPos(2, !0)) : (e = t.substr(0, n - 1) + t.substr(n), r && this.updateCaretPos(1, !0)) : t.slice(-2).match(i) ? (e = t.slice(0, -2), r && this.updateCaretPos(2, !0)) : (e = t.slice(0, -1), r && this.updateCaretPos(1, !0));
                        } else e = t.slice(0, n) + t.slice(o), r && this.dispatch(function(t) {
                            t.setCaretPosition(n);
                        });
                        return e;
                    }
                },
                {
                    key: "removeForwardsAt",
                    value: function(t) {
                        var e, n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : t.length, o = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : t.length, r = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
                        return null != t && t.length && null !== n ? (n === o ? e = t.substring(n, n + 2).match(/([\uD800-\uDBFF][\uDC00-\uDFFF])/g) ? t.substr(0, n) + t.substr(n + 2) : t.substr(0, n) + t.substr(n + 1) : (e = t.slice(0, n) + t.slice(o), r && this.dispatch(function(t) {
                            t.setCaretPosition(n);
                        })), e) : t;
                    }
                },
                {
                    key: "handleMaxLength",
                    value: function(t, e) {
                        var n = this.getOptions(), o = n.maxLength, r = t[n.inputName || "default"], i = e.length - 1 >= o;
                        if (e.length <= r.length) return !1;
                        if (Number.isInteger(o)) return n.debug && console.log("maxLength (num) reached:", i), i ? (this.maxLengthReached = !0, !0) : (this.maxLengthReached = !1, !1);
                        if ("object" === s(o)) {
                            var a = e.length - 1 >= o[n.inputName || "default"];
                            return n.debug && console.log("maxLength (obj) reached:", a), a ? (this.maxLengthReached = !0, !0) : (this.maxLengthReached = !1, !1);
                        }
                    }
                },
                {
                    key: "isMaxLengthReached",
                    value: function() {
                        return Boolean(this.maxLengthReached);
                    }
                },
                {
                    key: "isTouchDevice",
                    value: function() {
                        return "ontouchstart" in window || navigator.maxTouchPoints;
                    }
                },
                {
                    key: "pointerEventsSupported",
                    value: function() {
                        return !!window.PointerEvent;
                    }
                },
                {
                    key: "camelCase",
                    value: function(t) {
                        return t ? t.toLowerCase().trim().split(/[.\-_\s]/g).reduce(function(t, e) {
                            return e.length ? t + e[0].toUpperCase() + e.slice(1) : t;
                        }) : "";
                    }
                },
                {
                    key: "chunkArray",
                    value: function(t, e) {
                        return r(Array(Math.ceil(t.length / e))).map(function(n, o) {
                            return t.slice(e * o, e + e * o);
                        });
                    }
                },
                {
                    key: "escapeRegex",
                    value: function(t) {
                        return t.replace(/[-\/\\^$*+?.()|[\]{}]/g, "\\$&");
                    }
                },
                {
                    key: "getRtlOffset",
                    value: function(t, e) {
                        var n = t, o = e.indexOf("\u202B");
                        return o < t && -1 != o && n--, e.indexOf("\u202C") < t && -1 != o && n--, n < 0 ? 0 : n;
                    }
                },
                {
                    key: "isConstructor",
                    value: function(t) {
                        try {
                            Reflect.construct(String, [], t);
                        } catch (t) {
                            return !1;
                        }
                        return !0;
                    }
                }
            ], n = [
                {
                    key: "bindMethods",
                    value: function(t, e) {
                        var n, o = function(t, e) {
                            var n = "undefined" != typeof Symbol && t[Symbol.iterator] || t["@@iterator"];
                            if (!n) {
                                if (Array.isArray(t) || (n = i(t)) || e && t && "number" == typeof t.length) {
                                    n && (t = n);
                                    var o = 0, r = function() {};
                                    return {
                                        s: r,
                                        n: function() {
                                            return o >= t.length ? {
                                                done: !0
                                            } : {
                                                done: !1,
                                                value: t[o++]
                                            };
                                        },
                                        e: function(t) {
                                            throw t;
                                        },
                                        f: r
                                    };
                                }
                                throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
                            }
                            var a, s = !0, u = !1;
                            return {
                                s: function() {
                                    n = n.call(t);
                                },
                                n: function() {
                                    var t = n.next();
                                    return s = t.done, t;
                                },
                                e: function(t) {
                                    u = !0, a = t;
                                },
                                f: function() {
                                    try {
                                        s || null == n.return || n.return();
                                    } finally{
                                        if (u) throw a;
                                    }
                                }
                            };
                        }(Object.getOwnPropertyNames(t.prototype));
                        try {
                            for(o.s(); !(n = o.n()).done;){
                                var r = n.value;
                                "constructor" === r || "bindMethods" === r || (e[r] = e[r].bind(e));
                            }
                        } catch (t) {
                            o.e(t);
                        } finally{
                            o.f();
                        }
                    }
                }
            ], e && u(t.prototype, e), n && u(t, n), Object.defineProperty(t, "prototype", {
                writable: !1
            }), t;
        }();
        c(f, "noop", function() {});
        var d = f;
        function p(t) {
            return p = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
                return typeof t;
            } : function(t) {
                return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
            }, p(t);
        }
        function h(t, e) {
            for(var n = 0; n < e.length; n++){
                var o = e[n];
                o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(t, y(o.key), o);
            }
        }
        function v(t, e, n) {
            return (e = y(e)) in t ? Object.defineProperty(t, e, {
                value: n,
                enumerable: !0,
                configurable: !0,
                writable: !0
            }) : t[e] = n, t;
        }
        function y(t) {
            var e = function(t, e) {
                if ("object" != p(t) || !t) return t;
                var n = t[Symbol.toPrimitive];
                if (void 0 !== n) {
                    var o = n.call(t, e || "default");
                    if ("object" != p(o)) return o;
                    throw new TypeError("@@toPrimitive must return a primitive value.");
                }
                return ("string" === e ? String : Number)(t);
            }(t, "string");
            return "symbol" == p(e) ? e : e + "";
        }
        var g = function() {
            var t, e, n;
            return t = function t(e) {
                var n = this, o = e.dispatch, r = e.getOptions;
                !function(t, e) {
                    if (!(t instanceof e)) throw new TypeError("Cannot call a class as a function");
                }(this, t), v(this, "getOptions", void 0), v(this, "dispatch", void 0), v(this, "isModifierKey", function(t) {
                    return t.altKey || t.ctrlKey || t.shiftKey || [
                        "Tab",
                        "CapsLock",
                        "Esc",
                        "ArrowUp",
                        "ArrowDown",
                        "ArrowLeft",
                        "ArrowRight"
                    ].includes(t.code || t.key || n.keyCodeToKey(null == t ? void 0 : t.keyCode));
                }), this.dispatch = o, this.getOptions = r, d.bindMethods(t, this);
            }, e = [
                {
                    key: "handleHighlightKeyDown",
                    value: function(t) {
                        var e = this.getOptions();
                        e.physicalKeyboardHighlightPreventDefault && this.isModifierKey(t) && (t.preventDefault(), t.stopImmediatePropagation());
                        var n = this.getSimpleKeyboardLayoutKey(t);
                        this.dispatch(function(o) {
                            var r, i, a = o.getButtonElement(n), s = o.getButtonElement("{".concat(n, "}"));
                            if (a) r = a, i = n;
                            else {
                                if (!s) return;
                                r = s, i = "{".concat(n, "}");
                            }
                            var u, c, l, f, d = function(t) {
                                t.style.background = e.physicalKeyboardHighlightBgColor || "#dadce4", t.style.color = e.physicalKeyboardHighlightTextColor || "black";
                            };
                            if (r) {
                                if (Array.isArray(r)) {
                                    if (r.forEach(function(t) {
                                        return d(t);
                                    }), e.physicalKeyboardHighlightPress) {
                                        if (e.physicalKeyboardHighlightPressUsePointerEvents) null === (u = r[0]) || void 0 === u || null === (c = u.onpointerdown) || void 0 === c || c.call(u, t);
                                        else if (e.physicalKeyboardHighlightPressUseClick) {
                                            var p;
                                            null === (p = r[0]) || void 0 === p || p.click();
                                        } else o.handleButtonClicked(i, t);
                                    }
                                } else d(r), e.physicalKeyboardHighlightPress && (e.physicalKeyboardHighlightPressUsePointerEvents ? null === (l = r) || void 0 === l || null === (f = l.onpointerdown) || void 0 === f || f.call(l, t) : e.physicalKeyboardHighlightPressUseClick ? r.click() : o.handleButtonClicked(i, t));
                            }
                        });
                    }
                },
                {
                    key: "handleHighlightKeyUp",
                    value: function(t) {
                        var e = this.getOptions();
                        e.physicalKeyboardHighlightPreventDefault && this.isModifierKey(t) && (t.preventDefault(), t.stopImmediatePropagation());
                        var n = this.getSimpleKeyboardLayoutKey(t);
                        this.dispatch(function(o) {
                            var r, i, a, s = o.getButtonElement(n) || o.getButtonElement("{".concat(n, "}")), u = function(t) {
                                t.removeAttribute && t.removeAttribute("style");
                            };
                            s && (Array.isArray(s) ? (s.forEach(function(t) {
                                return u(t);
                            }), e.physicalKeyboardHighlightPressUsePointerEvents && (null === (r = s[0]) || void 0 === r || null === (i = r.onpointerup) || void 0 === i || i.call(r, t))) : (u(s), e.physicalKeyboardHighlightPressUsePointerEvents && (null == s || null === (a = s.onpointerup) || void 0 === a || a.call(s, t))));
                        });
                    }
                },
                {
                    key: "getSimpleKeyboardLayoutKey",
                    value: function(t) {
                        var e, n = "", o = t.code || t.key || this.keyCodeToKey(null == t ? void 0 : t.keyCode);
                        return (n = null != o && o.includes("Numpad") || null != o && o.includes("Shift") || null != o && o.includes("Space") || null != o && o.includes("Backspace") || null != o && o.includes("Control") || null != o && o.includes("Alt") || null != o && o.includes("Meta") ? t.code || "" : t.key || this.keyCodeToKey(null == t ? void 0 : t.keyCode) || "").length > 1 ? null === (e = n) || void 0 === e ? void 0 : e.toLowerCase() : n;
                    }
                },
                {
                    key: "keyCodeToKey",
                    value: function(t) {
                        return ({
                            8: "Backspace",
                            9: "Tab",
                            13: "Enter",
                            16: "Shift",
                            17: "Ctrl",
                            18: "Alt",
                            19: "Pause",
                            20: "CapsLock",
                            27: "Esc",
                            32: "Space",
                            33: "PageUp",
                            34: "PageDown",
                            35: "End",
                            36: "Home",
                            37: "ArrowLeft",
                            38: "ArrowUp",
                            39: "ArrowRight",
                            40: "ArrowDown",
                            45: "Insert",
                            46: "Delete",
                            48: "0",
                            49: "1",
                            50: "2",
                            51: "3",
                            52: "4",
                            53: "5",
                            54: "6",
                            55: "7",
                            56: "8",
                            57: "9",
                            65: "A",
                            66: "B",
                            67: "C",
                            68: "D",
                            69: "E",
                            70: "F",
                            71: "G",
                            72: "H",
                            73: "I",
                            74: "J",
                            75: "K",
                            76: "L",
                            77: "M",
                            78: "N",
                            79: "O",
                            80: "P",
                            81: "Q",
                            82: "R",
                            83: "S",
                            84: "T",
                            85: "U",
                            86: "V",
                            87: "W",
                            88: "X",
                            89: "Y",
                            90: "Z",
                            91: "Meta",
                            96: "Numpad0",
                            97: "Numpad1",
                            98: "Numpad2",
                            99: "Numpad3",
                            100: "Numpad4",
                            101: "Numpad5",
                            102: "Numpad6",
                            103: "Numpad7",
                            104: "Numpad8",
                            105: "Numpad9",
                            106: "NumpadMultiply",
                            107: "NumpadAdd",
                            109: "NumpadSubtract",
                            110: "NumpadDecimal",
                            111: "NumpadDivide",
                            112: "F1",
                            113: "F2",
                            114: "F3",
                            115: "F4",
                            116: "F5",
                            117: "F6",
                            118: "F7",
                            119: "F8",
                            120: "F9",
                            121: "F10",
                            122: "F11",
                            123: "F12",
                            144: "NumLock",
                            145: "ScrollLock",
                            186: ";",
                            187: "=",
                            188: ",",
                            189: "-",
                            190: ".",
                            191: "/",
                            192: "`",
                            219: "[",
                            220: "\\",
                            221: "]",
                            222: "'"
                        })[t] || "";
                    }
                }
            ], e && h(t.prototype, e), n && h(t, n), Object.defineProperty(t, "prototype", {
                writable: !1
            }), t;
        }();
        function m(t) {
            return m = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
                return typeof t;
            } : function(t) {
                return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
            }, m(t);
        }
        function b(t, e) {
            for(var n = 0; n < e.length; n++){
                var o = e[n];
                o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(t, x(o.key), o);
            }
        }
        function w(t, e, n) {
            return (e = x(e)) in t ? Object.defineProperty(t, e, {
                value: n,
                enumerable: !0,
                configurable: !0,
                writable: !0
            }) : t[e] = n, t;
        }
        function x(t) {
            var e = function(t, e) {
                if ("object" != m(t) || !t) return t;
                var n = t[Symbol.toPrimitive];
                if (void 0 !== n) {
                    var o = n.call(t, e || "default");
                    if ("object" != m(o)) return o;
                    throw new TypeError("@@toPrimitive must return a primitive value.");
                }
                return ("string" === e ? String : Number)(t);
            }(t, "string");
            return "symbol" == m(e) ? e : e + "";
        }
        var E = function() {
            var t, e, n;
            return t = function t(e) {
                var n = e.utilities, o = e.options;
                !function(t, e) {
                    if (!(t instanceof e)) throw new TypeError("Cannot call a class as a function");
                }(this, t), w(this, "utilities", void 0), w(this, "options", void 0), w(this, "candidateBoxElement", void 0), w(this, "pageIndex", 0), w(this, "pageSize", void 0), this.utilities = n, this.options = o, d.bindMethods(t, this), this.pageSize = this.utilities.getOptions().layoutCandidatesPageSize || 5;
            }, e = [
                {
                    key: "destroy",
                    value: function() {
                        this.candidateBoxElement && (this.candidateBoxElement.remove(), this.pageIndex = 0);
                    }
                },
                {
                    key: "show",
                    value: function(t) {
                        var e = this, n = t.candidateValue, o = t.targetElement, r = t.onSelect;
                        if (n && n.length) {
                            var i = this.utilities.chunkArray(n.split(" "), this.pageSize);
                            this.renderPage({
                                candidateListPages: i,
                                targetElement: o,
                                pageIndex: this.pageIndex,
                                nbPages: i.length,
                                onItemSelected: function(t, n) {
                                    r(t, n), e.destroy();
                                }
                            });
                        }
                    }
                },
                {
                    key: "renderPage",
                    value: function(t) {
                        var e, n = this, o = t.candidateListPages, r = t.targetElement, i = t.pageIndex, a = t.nbPages, s = t.onItemSelected;
                        null === (e = this.candidateBoxElement) || void 0 === e || e.remove(), this.candidateBoxElement = document.createElement("div"), this.candidateBoxElement.className = "hg-candidate-box";
                        var u = document.createElement("ul");
                        u.className = "hg-candidate-box-list", o[i].forEach(function(t) {
                            var e, o = document.createElement("li"), r = function() {
                                var t = new (n.options.useTouchEvents ? TouchEvent : MouseEvent)("click");
                                return Object.defineProperty(t, "target", {
                                    value: o
                                }), t;
                            };
                            o.className = "hg-candidate-box-list-item", o.innerHTML = (null === (e = n.options.display) || void 0 === e ? void 0 : e[t]) || t, n.options.useTouchEvents ? o.ontouchstart = function(e) {
                                return s(t, e || r());
                            } : o.onclick = function() {
                                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : r();
                                return s(t, e);
                            }, u.appendChild(o);
                        });
                        var c = i > 0, l = document.createElement("div");
                        l.classList.add("hg-candidate-box-prev"), c && l.classList.add("hg-candidate-box-btn-active");
                        var f = function() {
                            c && n.renderPage({
                                candidateListPages: o,
                                targetElement: r,
                                pageIndex: i - 1,
                                nbPages: a,
                                onItemSelected: s
                            });
                        };
                        this.options.useTouchEvents ? l.ontouchstart = f : l.onclick = f, this.candidateBoxElement.appendChild(l), this.candidateBoxElement.appendChild(u);
                        var d = i < a - 1, p = document.createElement("div");
                        p.classList.add("hg-candidate-box-next"), d && p.classList.add("hg-candidate-box-btn-active");
                        var h = function() {
                            d && n.renderPage({
                                candidateListPages: o,
                                targetElement: r,
                                pageIndex: i + 1,
                                nbPages: a,
                                onItemSelected: s
                            });
                        };
                        this.options.useTouchEvents ? p.ontouchstart = h : p.onclick = h, this.candidateBoxElement.appendChild(p), r.prepend(this.candidateBoxElement);
                    }
                }
            ], e && b(t.prototype, e), n && b(t, n), Object.defineProperty(t, "prototype", {
                writable: !1
            }), t;
        }(), O = E;
        function S(t) {
            return function(t) {
                if (Array.isArray(t)) return k(t);
            }(t) || function(t) {
                if ("undefined" != typeof Symbol && null != t[Symbol.iterator] || null != t["@@iterator"]) return Array.from(t);
            }(t) || function(t, e) {
                if (t) {
                    if ("string" == typeof t) return k(t, e);
                    var n = ({}).toString.call(t).slice(8, -1);
                    return "Object" === n && t.constructor && (n = t.constructor.name), "Map" === n || "Set" === n ? Array.from(t) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? k(t, e) : void 0;
                }
            }(t) || function() {
                throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
            }();
        }
        function k(t, e) {
            (null == e || e > t.length) && (e = t.length);
            for(var n = 0, o = Array(e); n < e; n++)o[n] = t[n];
            return o;
        }
        function P(t) {
            return P = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
                return typeof t;
            } : function(t) {
                return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
            }, P(t);
        }
        function I(t, e) {
            var n = Object.keys(t);
            if (Object.getOwnPropertySymbols) {
                var o = Object.getOwnPropertySymbols(t);
                e && (o = o.filter(function(e) {
                    return Object.getOwnPropertyDescriptor(t, e).enumerable;
                })), n.push.apply(n, o);
            }
            return n;
        }
        function C(t, e) {
            for(var n = 0; n < e.length; n++){
                var o = e[n];
                o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(t, M(o.key), o);
            }
        }
        function A(t, e, n) {
            return (e = M(e)) in t ? Object.defineProperty(t, e, {
                value: n,
                enumerable: !0,
                configurable: !0,
                writable: !0
            }) : t[e] = n, t;
        }
        function M(t) {
            var e = function(t, e) {
                if ("object" != P(t) || !t) return t;
                var n = t[Symbol.toPrimitive];
                if (void 0 !== n) {
                    var o = n.call(t, e || "default");
                    if ("object" != P(o)) return o;
                    throw new TypeError("@@toPrimitive must return a primitive value.");
                }
                return ("string" === e ? String : Number)(t);
            }(t, "string");
            return "symbol" == P(e) ? e : e + "";
        }
        var D = function() {
            var t, e, n;
            return t = function t(e, n) {
                var o = this;
                if (function(t, e) {
                    if (!(t instanceof e)) throw new TypeError("Cannot call a class as a function");
                }(this, t), A(this, "input", void 0), A(this, "options", void 0), A(this, "utilities", void 0), A(this, "caretPosition", void 0), A(this, "caretPositionEnd", void 0), A(this, "keyboardDOM", void 0), A(this, "keyboardPluginClasses", void 0), A(this, "keyboardDOMClass", void 0), A(this, "buttonElements", void 0), A(this, "currentInstanceName", void 0), A(this, "allKeyboardInstances", void 0), A(this, "keyboardInstanceNames", void 0), A(this, "isFirstKeyboardInstance", void 0), A(this, "physicalKeyboard", void 0), A(this, "modules", void 0), A(this, "activeButtonClass", void 0), A(this, "holdInteractionTimeout", void 0), A(this, "holdTimeout", void 0), A(this, "isMouseHold", void 0), A(this, "initialized", void 0), A(this, "candidateBox", void 0), A(this, "keyboardRowsDOM", void 0), A(this, "defaultName", "default"), A(this, "activeInputElement", null), A(this, "handleParams", function(t, e) {
                    var n, o, r;
                    if ("string" == typeof t) n = t.split(".").join(""), o = document.querySelector(".".concat(n)), r = e;
                    else if (t instanceof HTMLDivElement) {
                        if (!t.className) throw console.warn("Any DOM element passed as parameter must have a class."), new Error("KEYBOARD_DOM_CLASS_ERROR");
                        n = t.className.split(" ")[0], o = t, r = e;
                    } else n = "simple-keyboard", o = document.querySelector(".".concat(n)), r = t;
                    return {
                        keyboardDOMClass: n,
                        keyboardDOM: o,
                        options: r
                    };
                }), A(this, "getOptions", function() {
                    return o.options;
                }), A(this, "getCaretPosition", function() {
                    return o.caretPosition;
                }), A(this, "getCaretPositionEnd", function() {
                    return o.caretPositionEnd;
                }), A(this, "registerModule", function(t, e) {
                    o.modules[t] || (o.modules[t] = {}), e(o.modules[t]);
                }), A(this, "getKeyboardClassString", function() {
                    for(var t = arguments.length, e = new Array(t), n = 0; n < t; n++)e[n] = arguments[n];
                    return [
                        o.keyboardDOMClass
                    ].concat(e).filter(function(t) {
                        return !!t;
                    }).join(" ");
                }), "undefined" != typeof window) {
                    var r = this.handleParams(e, n), i = r.keyboardDOMClass, a = r.keyboardDOM, s = r.options, u = void 0 === s ? {} : s;
                    this.utilities = new d({
                        getOptions: this.getOptions,
                        getCaretPosition: this.getCaretPosition,
                        getCaretPositionEnd: this.getCaretPositionEnd,
                        dispatch: this.dispatch
                    }), this.caretPosition = null, this.caretPositionEnd = null, this.keyboardDOM = a, this.options = function(t) {
                        for(var e = 1; e < arguments.length; e++){
                            var n = null != arguments[e] ? arguments[e] : {};
                            e % 2 ? I(Object(n), !0).forEach(function(e) {
                                A(t, e, n[e]);
                            }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(n)) : I(Object(n)).forEach(function(e) {
                                Object.defineProperty(t, e, Object.getOwnPropertyDescriptor(n, e));
                            });
                        }
                        return t;
                    }({
                        layoutName: "default",
                        theme: "hg-theme-default",
                        inputName: "default",
                        preventMouseDownDefault: !1,
                        enableLayoutCandidates: !0,
                        excludeFromLayout: {}
                    }, u), this.keyboardPluginClasses = "", d.bindMethods(t, this);
                    var c = this.options.inputName, l = void 0 === c ? this.defaultName : c;
                    if (this.input = {}, this.input[l] = "", this.keyboardDOMClass = i, this.buttonElements = {}, window.SimpleKeyboardInstances || (window.SimpleKeyboardInstances = {}), this.currentInstanceName = this.utilities.camelCase(this.keyboardDOMClass), window.SimpleKeyboardInstances[this.currentInstanceName] = this, this.allKeyboardInstances = window.SimpleKeyboardInstances, this.keyboardInstanceNames = Object.keys(window.SimpleKeyboardInstances), this.isFirstKeyboardInstance = this.keyboardInstanceNames[0] === this.currentInstanceName, this.physicalKeyboard = new g({
                        dispatch: this.dispatch,
                        getOptions: this.getOptions
                    }), this.candidateBox = this.options.enableLayoutCandidates ? new O({
                        utilities: this.utilities,
                        options: this.options
                    }) : null, !this.keyboardDOM) throw console.warn('".'.concat(i, '" was not found in the DOM.')), new Error("KEYBOARD_DOM_ERROR");
                    this.render(), this.modules = {}, this.loadModules();
                }
            }, e = [
                {
                    key: "setCaretPosition",
                    value: function(t) {
                        var e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : t;
                        this.caretPosition = t, this.caretPositionEnd = e;
                    }
                },
                {
                    key: "getInputCandidates",
                    value: function(t) {
                        var e = this, n = this.options, o = n.layoutCandidates, r = n.layoutCandidatesCaseSensitiveMatch;
                        if (!o || "object" !== P(o)) return {};
                        var i = Object.keys(o).filter(function(n) {
                            var o = t.substring(0, e.getCaretPositionEnd() || 0) || t, i = new RegExp("".concat(e.utilities.escapeRegex(n), "$"), r ? "g" : "gi");
                            return !!S(o.matchAll(i)).length;
                        });
                        if (i.length > 1) {
                            var a = i.sort(function(t, e) {
                                return e.length - t.length;
                            })[0];
                            return {
                                candidateKey: a,
                                candidateValue: o[a]
                            };
                        }
                        if (i.length) {
                            var s = i[0];
                            return {
                                candidateKey: s,
                                candidateValue: o[s]
                            };
                        }
                        return {};
                    }
                },
                {
                    key: "showCandidatesBox",
                    value: function(t, e, n) {
                        var o = this;
                        this.candidateBox && this.candidateBox.show({
                            candidateValue: e,
                            targetElement: n,
                            onSelect: function(e, n) {
                                var r = o.options, i = r.layoutCandidatesCaseSensitiveMatch, a = r.disableCandidateNormalization, s = r.enableLayoutCandidatesKeyPress, u = e;
                                a || (u = e.normalize("NFD")), "function" == typeof o.options.beforeInputUpdate && o.options.beforeInputUpdate(o);
                                var c = o.getInput(o.options.inputName, !0), l = o.getCaretPositionEnd() || 0, f = c.substring(0, l || 0) || c, d = new RegExp("".concat(o.utilities.escapeRegex(t), "$"), i ? "g" : "gi"), p = f.replace(d, u), h = c.replace(f, p), v = p.length - f.length, y = (l || c.length) + v;
                                y < 0 && (y = 0), o.setInput(h, o.options.inputName, !0), o.setCaretPosition(y), s && "function" == typeof o.options.onKeyPress && o.options.onKeyPress(e, n), "function" == typeof o.options.onChange && o.options.onChange(o.getInput(o.options.inputName, !0), n), "function" == typeof o.options.onChangeAll && o.options.onChangeAll(o.getAllInputs(), n);
                            }
                        });
                    }
                },
                {
                    key: "handleButtonClicked",
                    value: function(t, e) {
                        var n = this.options, o = n.inputName, r = void 0 === o ? this.defaultName : o, i = n.debug;
                        if ("{//}" !== t) {
                            this.input[r] || (this.input[r] = ""), "function" == typeof this.options.beforeInputUpdate && this.options.beforeInputUpdate(this);
                            var a = this.utilities.getUpdatedInput(t, this.input[r], this.caretPosition, this.caretPositionEnd);
                            if (this.utilities.isStandardButton(t) && this.activeInputElement && this.input[r] && this.input[r] === a && 0 === this.caretPosition && this.caretPositionEnd === a.length) return this.setInput("", this.options.inputName, !0), this.setCaretPosition(0), this.activeInputElement.value = "", this.activeInputElement.setSelectionRange(0, 0), void this.handleButtonClicked(t, e);
                            if ("function" == typeof this.options.onKeyPress && this.options.onKeyPress(t, e), this.input[r] !== a && (!this.options.inputPattern || this.options.inputPattern && this.inputPatternIsValid(a))) {
                                if (this.options.maxLength && this.utilities.handleMaxLength(this.input, a)) return;
                                var s = this.utilities.getUpdatedInput(t, this.input[r], this.caretPosition, this.caretPositionEnd, !0);
                                if (this.setInput(s, this.options.inputName, !0), i && console.log("Input changed:", this.getAllInputs()), this.options.debug && console.log("Caret at: ", this.getCaretPosition(), this.getCaretPositionEnd(), "(".concat(this.keyboardDOMClass, ")"), null == e ? void 0 : e.type), this.options.syncInstanceInputs && this.syncInstanceInputs(), "function" == typeof this.options.onChange && this.options.onChange(this.getInput(this.options.inputName, !0), e), "function" == typeof this.options.onChangeAll && this.options.onChangeAll(this.getAllInputs(), e), null != e && e.target && this.options.enableLayoutCandidates) {
                                    var u, c = this.getInputCandidates(a), l = c.candidateKey, f = c.candidateValue;
                                    l && f ? this.showCandidatesBox(l, f, this.keyboardDOM) : null === (u = this.candidateBox) || void 0 === u || u.destroy();
                                }
                            }
                            this.caretPositionEnd && this.caretPosition !== this.caretPositionEnd && (this.setCaretPosition(this.caretPositionEnd, this.caretPositionEnd), this.activeInputElement && this.activeInputElement.setSelectionRange(this.caretPositionEnd, this.caretPositionEnd), this.options.debug && console.log("Caret position aligned", this.caretPosition)), i && console.log("Key pressed:", t);
                        }
                    }
                },
                {
                    key: "getMouseHold",
                    value: function() {
                        return this.isMouseHold;
                    }
                },
                {
                    key: "setMouseHold",
                    value: function(t) {
                        this.options.syncInstanceInputs ? this.dispatch(function(e) {
                            e.isMouseHold = t;
                        }) : this.isMouseHold = t;
                    }
                },
                {
                    key: "handleButtonMouseDown",
                    value: function(t, e) {
                        var n = this;
                        e && (this.options.preventMouseDownDefault && e.preventDefault(), this.options.stopMouseDownPropagation && e.stopPropagation(), e.target.classList.add(this.activeButtonClass)), this.holdInteractionTimeout && clearTimeout(this.holdInteractionTimeout), this.holdTimeout && clearTimeout(this.holdTimeout), this.setMouseHold(!0), this.options.disableButtonHold || (this.holdTimeout = window.setTimeout(function() {
                            (n.getMouseHold() && (!t.includes("{") && !t.includes("}") || "{delete}" === t || "{backspace}" === t || "{bksp}" === t || "{space}" === t || "{tab}" === t) || "{arrowright}" === t || "{arrowleft}" === t || "{arrowup}" === t || "{arrowdown}" === t) && (n.options.debug && console.log("Button held:", t), n.handleButtonHold(t)), clearTimeout(n.holdTimeout);
                        }, 500));
                    }
                },
                {
                    key: "handleButtonMouseUp",
                    value: function(t, e) {
                        var n = this;
                        e && (this.options.preventMouseUpDefault && e.preventDefault && e.preventDefault(), this.options.stopMouseUpPropagation && e.stopPropagation && e.stopPropagation(), !(e.target === this.keyboardDOM || e.target && this.keyboardDOM.contains(e.target) || this.candidateBox && this.candidateBox.candidateBoxElement && (e.target === this.candidateBox.candidateBoxElement || e.target && this.candidateBox.candidateBoxElement.contains(e.target))) && this.candidateBox && this.candidateBox.destroy()), this.recurseButtons(function(t) {
                            t.classList.remove(n.activeButtonClass);
                        }), this.setMouseHold(!1), this.holdInteractionTimeout && clearTimeout(this.holdInteractionTimeout), t && "function" == typeof this.options.onKeyReleased && this.options.onKeyReleased(t, e);
                    }
                },
                {
                    key: "handleKeyboardContainerMouseDown",
                    value: function(t) {
                        this.options.preventMouseDownDefault && t.preventDefault();
                    }
                },
                {
                    key: "handleButtonHold",
                    value: function(t) {
                        var e = this;
                        this.holdInteractionTimeout && clearTimeout(this.holdInteractionTimeout), this.holdInteractionTimeout = window.setTimeout(function() {
                            e.getMouseHold() ? (e.handleButtonClicked(t), e.handleButtonHold(t)) : clearTimeout(e.holdInteractionTimeout);
                        }, 100);
                    }
                },
                {
                    key: "syncInstanceInputs",
                    value: function() {
                        var t = this;
                        this.dispatch(function(e) {
                            e.replaceInput(t.input), e.setCaretPosition(t.caretPosition, t.caretPositionEnd);
                        });
                    }
                },
                {
                    key: "clearInput",
                    value: function() {
                        var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.options.inputName || this.defaultName;
                        this.input[t] = "", this.setCaretPosition(0), this.options.syncInstanceInputs && this.syncInstanceInputs();
                    }
                },
                {
                    key: "getInput",
                    value: function() {
                        var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.options.inputName || this.defaultName, e = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
                        return this.options.syncInstanceInputs && !e && this.syncInstanceInputs(), this.options.rtl ? "\u202B" + this.input[t].replace("\u202B", "").replace("\u202C", "") + "\u202C" : this.input[t];
                    }
                },
                {
                    key: "getAllInputs",
                    value: function() {
                        var t = this, e = {};
                        return Object.keys(this.input).forEach(function(n) {
                            e[n] = t.getInput(n, !0);
                        }), e;
                    }
                },
                {
                    key: "setInput",
                    value: function(t) {
                        var e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.options.inputName || this.defaultName, n = arguments.length > 2 ? arguments[2] : void 0;
                        this.input[e] = t, !n && this.options.syncInstanceInputs && this.syncInstanceInputs();
                    }
                },
                {
                    key: "replaceInput",
                    value: function(t) {
                        this.input = t;
                    }
                },
                {
                    key: "setOptions",
                    value: function() {
                        var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, e = this.changedOptions(t);
                        this.options = Object.assign(this.options, t), e.length && (this.options.debug && console.log("changedOptions", e), this.onSetOptions(e), this.render());
                    }
                },
                {
                    key: "changedOptions",
                    value: function(t) {
                        var e = this;
                        return Object.keys(t).filter(function(n) {
                            return JSON.stringify(t[n]) !== JSON.stringify(e.options[n]);
                        });
                    }
                },
                {
                    key: "onSetOptions",
                    value: function() {
                        var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
                        t.includes("layoutName") && this.candidateBox && this.candidateBox.destroy(), (t.includes("layoutCandidatesPageSize") || t.includes("layoutCandidates")) && this.candidateBox && (this.candidateBox.destroy(), this.candidateBox = new O({
                            utilities: this.utilities,
                            options: this.options
                        }));
                    }
                },
                {
                    key: "resetRows",
                    value: function() {
                        this.keyboardRowsDOM && this.keyboardRowsDOM.remove(), this.keyboardDOM.className = this.keyboardDOMClass, this.keyboardDOM.setAttribute("data-skInstance", this.currentInstanceName), this.buttonElements = {};
                    }
                },
                {
                    key: "dispatch",
                    value: function(t) {
                        if (!window.SimpleKeyboardInstances) throw console.warn("SimpleKeyboardInstances is not defined. Dispatch cannot be called."), new Error("INSTANCES_VAR_ERROR");
                        return Object.keys(window.SimpleKeyboardInstances).forEach(function(e) {
                            t(window.SimpleKeyboardInstances[e], e);
                        });
                    }
                },
                {
                    key: "addButtonTheme",
                    value: function(t, e) {
                        var n = this;
                        e && t && (t.split(" ").forEach(function(o) {
                            e.split(" ").forEach(function(e) {
                                n.options.buttonTheme || (n.options.buttonTheme = []);
                                var r = !1;
                                n.options.buttonTheme.map(function(t) {
                                    if (null != t && t.class.split(" ").includes(e)) {
                                        r = !0;
                                        var n = t.buttons.split(" ");
                                        n.includes(o) || (r = !0, n.push(o), t.buttons = n.join(" "));
                                    }
                                    return t;
                                }), r || n.options.buttonTheme.push({
                                    class: e,
                                    buttons: t
                                });
                            });
                        }), this.render());
                    }
                },
                {
                    key: "removeButtonTheme",
                    value: function(t, e) {
                        var n = this;
                        if (!t && !e) return this.options.buttonTheme = [], void this.render();
                        t && Array.isArray(this.options.buttonTheme) && this.options.buttonTheme.length && (t.split(" ").forEach(function(t) {
                            var o;
                            null === (o = n.options) || void 0 === o || null === (o = o.buttonTheme) || void 0 === o || o.map(function(o, r) {
                                if (o && e && e.includes(o.class) || !e) {
                                    var i, a, s = null === (i = o) || void 0 === i ? void 0 : i.buttons.split(" ").filter(function(e) {
                                        return e !== t;
                                    });
                                    o && null != s && s.length ? o.buttons = s.join(" ") : (null === (a = n.options.buttonTheme) || void 0 === a || a.splice(r, 1), o = null);
                                }
                                return o;
                            });
                        }), this.render());
                    }
                },
                {
                    key: "getButtonElement",
                    value: function(t) {
                        var e, n = this.buttonElements[t];
                        return n && (e = n.length > 1 ? n : n[0]), e;
                    }
                },
                {
                    key: "inputPatternIsValid",
                    value: function(t) {
                        var e, n = this.options.inputPattern;
                        if ((e = n instanceof RegExp ? n : n[this.options.inputName || this.defaultName]) && t) {
                            var o = e.test(t);
                            return this.options.debug && console.log('inputPattern ("'.concat(e, '"): ').concat(o ? "passed" : "did not pass!")), o;
                        }
                        return !0;
                    }
                },
                {
                    key: "setEventListeners",
                    value: function() {
                        if (this.isFirstKeyboardInstance || !this.allKeyboardInstances) {
                            this.options.debug && console.log("Caret handling started (".concat(this.keyboardDOMClass, ")"));
                            var t = this.options.physicalKeyboardHighlightPreventDefault, e = void 0 !== t && t;
                            document.addEventListener("keyup", this.handleKeyUp, e), document.addEventListener("keydown", this.handleKeyDown, e), document.addEventListener("mouseup", this.handleMouseUp), document.addEventListener("touchend", this.handleTouchEnd), this.options.updateCaretOnSelectionChange && document.addEventListener("selectionchange", this.handleSelectionChange), document.addEventListener("select", this.handleSelect);
                        }
                    }
                },
                {
                    key: "handleKeyUp",
                    value: function(t) {
                        this.caretEventHandler(t), this.options.physicalKeyboardHighlight && this.physicalKeyboard.handleHighlightKeyUp(t);
                    }
                },
                {
                    key: "handleKeyDown",
                    value: function(t) {
                        this.options.physicalKeyboardHighlight && this.physicalKeyboard.handleHighlightKeyDown(t);
                    }
                },
                {
                    key: "handleMouseUp",
                    value: function(t) {
                        this.caretEventHandler(t);
                    }
                },
                {
                    key: "handleTouchEnd",
                    value: function(t) {
                        this.caretEventHandler(t);
                    }
                },
                {
                    key: "handleSelect",
                    value: function(t) {
                        this.caretEventHandler(t);
                    }
                },
                {
                    key: "handleSelectionChange",
                    value: function(t) {
                        navigator.userAgent.includes("Firefox") || this.caretEventHandler(t);
                    }
                },
                {
                    key: "caretEventHandler",
                    value: function(t) {
                        var e, n = this;
                        t.target.tagName && (e = t.target.tagName.toLowerCase()), this.dispatch(function(o) {
                            var r = t.target === o.keyboardDOM || t.target && o.keyboardDOM.contains(t.target);
                            if (n.options.syncInstanceInputs && Array.isArray(t.path) && (r = t.path.some(function(t) {
                                var e;
                                return null == t || null === (e = t.hasAttribute) || void 0 === e ? void 0 : e.call(t, "data-skInstance");
                            })), ("textarea" === e || "input" === e && [
                                "text",
                                "search",
                                "url",
                                "tel",
                                "password"
                            ].includes(t.target.type)) && !o.options.disableCaretPositioning) {
                                var i = t.target.selectionStart, a = t.target.selectionEnd;
                                o.options.rtl && (i = o.utilities.getRtlOffset(i, o.getInput()), a = o.utilities.getRtlOffset(a, o.getInput())), o.setCaretPosition(i, a), o.activeInputElement = t.target, o.options.debug && console.log("Caret at: ", o.getCaretPosition(), o.getCaretPositionEnd(), t && t.target.tagName.toLowerCase(), "(".concat(o.keyboardDOMClass, ")"), null == t ? void 0 : t.type);
                            } else !o.options.disableCaretPositioning && r || "selectionchange" === (null == t ? void 0 : t.type) || (o.setCaretPosition(null), o.activeInputElement = null, o.options.debug && console.log('Caret position reset due to "'.concat(null == t ? void 0 : t.type, '" event'), t));
                        });
                    }
                },
                {
                    key: "recurseButtons",
                    value: function(t) {
                        var e = this;
                        t && Object.keys(this.buttonElements).forEach(function(n) {
                            return e.buttonElements[n].forEach(t);
                        });
                    }
                },
                {
                    key: "destroy",
                    value: function() {
                        this.options.debug && console.log("Destroying simple-keyboard instance: ".concat(this.currentInstanceName));
                        var t = this.options.physicalKeyboardHighlightPreventDefault, e = void 0 !== t && t;
                        document.removeEventListener("keyup", this.handleKeyUp, e), document.removeEventListener("keydown", this.handleKeyDown, e), document.removeEventListener("mouseup", this.handleMouseUp), document.removeEventListener("touchend", this.handleTouchEnd), document.removeEventListener("select", this.handleSelect), this.options.updateCaretOnSelectionChange && document.removeEventListener("selectionchange", this.handleSelectionChange), document.onpointerup = null, document.ontouchend = null, document.ontouchcancel = null, document.onmouseup = null, this.recurseButtons(function(t) {
                            t && (t.onpointerdown = null, t.onpointerup = null, t.onpointercancel = null, t.ontouchstart = null, t.ontouchend = null, t.ontouchcancel = null, t.onclick = null, t.onmousedown = null, t.onmouseup = null, t.remove(), t = null);
                        }), this.keyboardDOM.onpointerdown = null, this.keyboardDOM.ontouchstart = null, this.keyboardDOM.onmousedown = null, this.resetRows(), this.candidateBox && (this.candidateBox.destroy(), this.candidateBox = null), this.activeInputElement = null, this.keyboardDOM.removeAttribute("data-skInstance"), this.keyboardDOM.innerHTML = "", window.SimpleKeyboardInstances[this.currentInstanceName] = null, delete window.SimpleKeyboardInstances[this.currentInstanceName], this.initialized = !1;
                    }
                },
                {
                    key: "getButtonThemeClasses",
                    value: function(t) {
                        var e = this.options.buttonTheme, n = [];
                        return Array.isArray(e) && e.forEach(function(e) {
                            if (e && e.class && "string" == typeof e.class && e.buttons && "string" == typeof e.buttons) {
                                var o = e.class.split(" ");
                                e.buttons.split(" ").includes(t) && (n = [].concat(S(n), S(o)));
                            } else console.warn('Incorrect "buttonTheme". Please check the documentation.', e);
                        }), n;
                    }
                },
                {
                    key: "setDOMButtonAttributes",
                    value: function(t, e) {
                        var n = this.options.buttonAttributes;
                        Array.isArray(n) && n.forEach(function(n) {
                            n.attribute && "string" == typeof n.attribute && n.value && "string" == typeof n.value ? n.buttons && "string" == typeof n.buttons ? n.buttons.split(" ").includes(t) && e(n.attribute, n.value) : e(n.attribute, n.value) : console.warn('Incorrect "buttonAttributes". Please check the documentation.', n);
                        });
                    }
                },
                {
                    key: "onTouchDeviceDetected",
                    value: function() {
                        this.processAutoTouchEvents(), this.disableContextualWindow();
                    }
                },
                {
                    key: "disableContextualWindow",
                    value: function() {
                        window.oncontextmenu = function(t) {
                            var e;
                            if (null !== (e = t.target.classList) && void 0 !== e && e.contains("hg-button")) return t.preventDefault(), t.stopPropagation(), !1;
                        };
                    }
                },
                {
                    key: "processAutoTouchEvents",
                    value: function() {
                        this.options.autoUseTouchEvents && (this.options.useTouchEvents = !0, this.options.debug && console.log("autoUseTouchEvents: Touch device detected, useTouchEvents enabled."));
                    }
                },
                {
                    key: "onInit",
                    value: function() {
                        this.options.debug && console.log("".concat(this.keyboardDOMClass, " Initialized")), this.setEventListeners(), "function" == typeof this.options.onInit && this.options.onInit(this);
                    }
                },
                {
                    key: "beforeFirstRender",
                    value: function() {
                        this.utilities.isTouchDevice() && this.onTouchDeviceDetected(), "function" == typeof this.options.beforeFirstRender && this.options.beforeFirstRender(this), this.isFirstKeyboardInstance && this.utilities.pointerEventsSupported() && !this.options.useTouchEvents && !this.options.useMouseEvents && this.options.debug && console.log("Using PointerEvents as it is supported by this browser"), this.options.useTouchEvents && this.options.debug && console.log("useTouchEvents has been enabled. Only touch events will be used.");
                    }
                },
                {
                    key: "beforeRender",
                    value: function() {
                        "function" == typeof this.options.beforeRender && this.options.beforeRender(this);
                    }
                },
                {
                    key: "onRender",
                    value: function() {
                        "function" == typeof this.options.onRender && this.options.onRender(this);
                    }
                },
                {
                    key: "onModulesLoaded",
                    value: function() {
                        "function" == typeof this.options.onModulesLoaded && this.options.onModulesLoaded(this);
                    }
                },
                {
                    key: "loadModules",
                    value: function() {
                        var t = this;
                        Array.isArray(this.options.modules) && (this.options.modules.forEach(function(e) {
                            var n = t.utilities.isConstructor(e) ? new e(t) : e(t);
                            n.init && n.init(t);
                        }), this.keyboardPluginClasses = "modules-loaded", this.render(), this.onModulesLoaded());
                    }
                },
                {
                    key: "getModuleProp",
                    value: function(t, e) {
                        return !!this.modules[t] && this.modules[t][e];
                    }
                },
                {
                    key: "getModulesList",
                    value: function() {
                        return Object.keys(this.modules);
                    }
                },
                {
                    key: "parseRowDOMContainers",
                    value: function(t, e, n, o) {
                        var r = this, i = Array.from(t.children), a = 0;
                        return i.length && n.forEach(function(n, s) {
                            var u = o[s];
                            if (!(u && u > n)) return !1;
                            var c = n - a, l = u - a, f = document.createElement("div");
                            f.className += "hg-button-container";
                            var d = "".concat(r.options.layoutName, "-r").concat(e, "c").concat(s);
                            f.setAttribute("data-skUID", d);
                            var p = i.splice(c, l - c + 1);
                            a += l - c, p.forEach(function(t) {
                                return f.appendChild(t);
                            }), i.splice(c, 0, f), t.innerHTML = "", i.forEach(function(e) {
                                return t.appendChild(e);
                            }), r.options.debug && console.log("rowDOMContainer", p, c, l, a + 1);
                        }), t;
                    }
                },
                {
                    key: "render",
                    value: function() {
                        var t = this;
                        this.resetRows(), this.initialized || this.beforeFirstRender(), this.beforeRender();
                        var e = "hg-layout-".concat(this.options.layoutName), n = this.options.layout || {
                            default: [
                                "` 1 2 3 4 5 6 7 8 9 0 - = {bksp}",
                                "{tab} q w e r t y u i o p [ ] \\",
                                "{lock} a s d f g h j k l ; ' {enter}",
                                "{shift} z x c v b n m , . / {shift}",
                                ".com @ {space}"
                            ],
                            shift: [
                                "~ ! @ # $ % ^ & * ( ) _ + {bksp}",
                                "{tab} Q W E R T Y U I O P { } |",
                                '{lock} A S D F G H J K L : " {enter}',
                                "{shift} Z X C V B N M < > ? {shift}",
                                ".com @ {space}"
                            ]
                        }, o = this.options.useTouchEvents || !1, r = o ? "hg-touch-events" : "", i = this.options.useMouseEvents || !1, a = this.options.disableRowButtonContainers;
                        this.keyboardDOM.className = this.getKeyboardClassString(this.options.theme, e, this.keyboardPluginClasses, r), this.keyboardDOM.setAttribute("data-skInstance", this.currentInstanceName), this.keyboardRowsDOM = document.createElement("div"), this.keyboardRowsDOM.className = "hg-rows", n[this.options.layoutName || this.defaultName].forEach(function(e, n) {
                            var r = e.split(" ");
                            t.options.excludeFromLayout && t.options.excludeFromLayout[t.options.layoutName || t.defaultName] && (r = r.filter(function(e) {
                                return t.options.excludeFromLayout && !t.options.excludeFromLayout[t.options.layoutName || t.defaultName].includes(e);
                            }));
                            var s = document.createElement("div");
                            s.className += "hg-row";
                            var u = [], c = [];
                            r.forEach(function(e, r) {
                                var l, f = !a && "string" == typeof e && e.length > 1 && 0 === e.indexOf("["), d = !a && "string" == typeof e && e.length > 1 && e.indexOf("]") === e.length - 1;
                                f && (u.push(r), e = e.replace(/\[/g, "")), d && (c.push(r), e = e.replace(/\]/g, ""));
                                var p = t.utilities.getButtonClass(e), h = t.utilities.getButtonDisplayName(e, t.options.display, t.options.mergeDisplay), v = t.options.useButtonTag ? "button" : "div", y = document.createElement(v);
                                y.className += "hg-button ".concat(p), (l = y.classList).add.apply(l, S(t.getButtonThemeClasses(e))), t.setDOMButtonAttributes(e, function(t, e) {
                                    y.setAttribute(t, e);
                                }), t.activeButtonClass = "hg-activeButton", !t.utilities.pointerEventsSupported() || o || i ? o ? (y.ontouchstart = function(n) {
                                    t.handleButtonClicked(e, n), t.handleButtonMouseDown(e, n);
                                }, y.ontouchend = function(n) {
                                    t.handleButtonMouseUp(e, n);
                                }, y.ontouchcancel = function(n) {
                                    t.handleButtonMouseUp(e, n);
                                }) : (y.onclick = function(n) {
                                    t.setMouseHold(!1), "function" == typeof t.options.onKeyReleased || t.options.useMouseEvents && t.options.clickOnMouseDown || t.handleButtonClicked(e, n);
                                }, y.onmousedown = function(n) {
                                    ("function" == typeof t.options.onKeyReleased || t.options.useMouseEvents && t.options.clickOnMouseDown) && !t.isMouseHold && t.handleButtonClicked(e, n), t.handleButtonMouseDown(e, n);
                                }, y.onmouseup = function(n) {
                                    t.handleButtonMouseUp(e, n);
                                }) : (y.onpointerdown = function(n) {
                                    t.handleButtonClicked(e, n), t.handleButtonMouseDown(e, n);
                                }, y.onpointerup = function(n) {
                                    t.handleButtonMouseUp(e, n);
                                }, y.onpointercancel = function(n) {
                                    t.handleButtonMouseUp(e, n);
                                }), y.setAttribute("data-skBtn", e);
                                var g = "".concat(t.options.layoutName, "-r").concat(n, "b").concat(r);
                                y.setAttribute("data-skBtnUID", g);
                                var m = document.createElement("span");
                                m.innerHTML = h, y.appendChild(m), t.buttonElements[e] || (t.buttonElements[e] = []), t.buttonElements[e].push(y), s.appendChild(y);
                            }), s = t.parseRowDOMContainers(s, n, u, c), t.keyboardRowsDOM.appendChild(s);
                        }), this.keyboardDOM.appendChild(this.keyboardRowsDOM), this.onRender(), this.initialized || (this.initialized = !0, !this.utilities.pointerEventsSupported() || o || i ? o ? (document.ontouchend = function(e) {
                            return t.handleButtonMouseUp(void 0, e);
                        }, document.ontouchcancel = function(e) {
                            return t.handleButtonMouseUp(void 0, e);
                        }, this.keyboardDOM.ontouchstart = function(e) {
                            return t.handleKeyboardContainerMouseDown(e);
                        }) : o || (document.onmouseup = function(e) {
                            return t.handleButtonMouseUp(void 0, e);
                        }, this.keyboardDOM.onmousedown = function(e) {
                            return t.handleKeyboardContainerMouseDown(e);
                        }) : (document.onpointerup = function(e) {
                            return t.handleButtonMouseUp(void 0, e);
                        }, this.keyboardDOM.onpointerdown = function(e) {
                            return t.handleKeyboardContainerMouseDown(e);
                        }), this.onInit());
                    }
                }
            ], e && C(t.prototype, e), n && C(t, n), Object.defineProperty(t, "prototype", {
                writable: !1
            }), t;
        }(), T = D, N = T;
        return o;
    }();
});

},{}],"3BuqE":[function() {},{}],"l9T3F":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
var MuteState = /*#__PURE__*/ function(MuteState) {
    MuteState[MuteState["Temp"] = 0] = "Temp";
    MuteState[MuteState["Perma"] = 1] = "Perma";
    MuteState[MuteState["Unmuted"] = 2] = "Unmuted";
    return MuteState;
}(MuteState || {});
exports.default = MuteState;

},{"@parcel/transformer-js/src/esmodule-helpers.js":"jnFvT"}],"hLEFX":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
class AuthManager {
    apiEndpoint;
    info;
    account;
    constructor(apiEndpoint){
        this.apiEndpoint = apiEndpoint;
        this.info = null;
        this.account = null;
    }
    getAPIInformation() {
        return new Promise(async (res)=>{
            var data = await fetch(this.apiEndpoint + '/api/v1/info');
            this.info = await data.json();
            res(this.info);
        });
    }
    login(username, password, captchaToken, turnstileToken, recaptchaToken) {
        return new Promise(async (res, rej)=>{
            if (!this.info) throw new Error('Cannot login before fetching API information.');
            if (!captchaToken && this.info.hcaptcha?.required) throw new Error('This API requires a valid hCaptcha token.');
            if (!turnstileToken && this.info.turnstile?.required) throw new Error('This API requires a valid Turnstile token.');
            if (!recaptchaToken && this.info.recaptcha?.required) throw new Error('This API requires a valid reCAPTCHA token.');
            var data = await fetch(this.apiEndpoint + '/api/v1/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    username: username,
                    password: password,
                    captchaToken: captchaToken,
                    turnstileToken: turnstileToken,
                    recaptchaToken: recaptchaToken
                })
            });
            var json = await data.json();
            if (!json) throw new Error('data.json() gave null or undefined result');
            if (json.success && !json.verificationRequired) this.account = {
                username: json.username,
                email: json.email,
                sessionToken: json.token
            };
            res(json);
        });
    }
    loadSession(token) {
        return new Promise(async (res, rej)=>{
            var data = await fetch(this.apiEndpoint + '/api/v1/session', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    token: token
                })
            });
            var json = await data.json();
            if (json.success) this.account = {
                sessionToken: token,
                username: json.username,
                email: json.email
            };
            res(json);
        });
    }
    register(username, password, email, dateOfBirth, captchaToken, turnstileToken, recaptchaToken) {
        return new Promise(async (res, rej)=>{
            if (!this.info) throw new Error('Cannot login before fetching API information.');
            if (!captchaToken && this.info.hcaptcha?.required) throw new Error('This API requires a valid hCaptcha token.');
            if (!turnstileToken && this.info.turnstile?.required) throw new Error('This API requires a valid Turnstile token.');
            if (!recaptchaToken && this.info.recaptcha?.required) throw new Error('This API requires a valid reCAPTCHA token.');
            var data = await fetch(this.apiEndpoint + '/api/v1/register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    username: username,
                    password: password,
                    email: email,
                    dateOfBirth: dateOfBirth.format('YYYY-MM-DD'),
                    captchatoken: captchaToken,
                    turnstiletoken: turnstileToken,
                    recaptchaToken: recaptchaToken
                })
            });
            res(await data.json());
        });
    }
    logout() {
        return new Promise(async (res)=>{
            if (!this.account) throw new Error('Cannot log out without logging in first');
            var data = await fetch(this.apiEndpoint + '/api/v1/logout', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    token: this.account.sessionToken
                })
            });
            var json = await data.json();
            this.account = null;
            res(json);
        });
    }
    verifyEmail(username, password, code) {
        return new Promise(async (res)=>{
            var data = await fetch(this.apiEndpoint + '/api/v1/verify', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    username: username,
                    password: password,
                    code: code
                })
            });
            res(await data.json());
        });
    }
    updateAccount(currentPassword, newEmail, newUsername, newPassword) {
        return new Promise(async (res)=>{
            if (!this.account) throw new Error('Cannot update account without being logged in.');
            if (!newEmail && !newUsername && !newPassword) throw new Error('Cannot update account without any new information.');
            var data = await fetch(this.apiEndpoint + '/api/v1/update', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    token: this.account.sessionToken,
                    currentPassword: currentPassword,
                    newPassword: newPassword,
                    username: newUsername,
                    email: newEmail
                })
            });
            var json = await data.json();
            if (json.success) {
                if (this.account.email !== newEmail) this.account.email = newEmail;
                if (this.account.username !== newUsername) this.account.username = newUsername;
                if (json.sessionExpired || json.verificationRequired) this.account = null;
            }
            res(json);
        });
    }
    sendPasswordResetEmail(username, email, captchaToken, turnstileToken, recaptchaToken) {
        return new Promise(async (res)=>{
            if (!this.info) throw new Error('Cannot send password reset email without fetching API information.');
            if (!captchaToken && this.info.hcaptcha?.required) throw new Error('This API requires a valid hCaptcha token.');
            if (!turnstileToken && this.info.turnstile?.required) throw new Error('This API requires a valid Turnstile token.');
            if (!recaptchaToken && this.info.recaptcha?.required) throw new Error('This API requires a valid reCAPTCHA token.');
            var data = await fetch(this.apiEndpoint + '/api/v1/sendreset', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    username: username,
                    email: email,
                    captchaToken: captchaToken,
                    turnstileToken: turnstileToken,
                    recaptchaToken: recaptchaToken
                })
            });
            res(await data.json());
        });
    }
    resetPassword(username, email, code, newPassword) {
        return new Promise(async (res)=>{
            var data = await fetch(this.apiEndpoint + '/api/v1/reset', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    username: username,
                    email: email,
                    code: code,
                    newPassword: newPassword
                })
            });
            res(await data.json());
        });
    }
}
exports.default = AuthManager;

},{"@parcel/transformer-js/src/esmodule-helpers.js":"jnFvT"}],"7jGxJ":[function(require,module,exports,__globalThis) {
!function(t, e) {
    module.exports = e();
}(this, function() {
    "use strict";
    var t = 1e3, e = 6e4, n = 36e5, r = "millisecond", i = "second", s = "minute", u = "hour", a = "day", o = "week", c = "month", f = "quarter", h = "year", d = "date", l = "Invalid Date", $ = /^(\d{4})[-/]?(\d{1,2})?[-/]?(\d{0,2})[Tt\s]*(\d{1,2})?:?(\d{1,2})?:?(\d{1,2})?[.:]?(\d+)?$/, y = /\[([^\]]+)]|YYYY|YY|M{1,4}|D{1,2}|d{1,4}|H{1,2}|h{1,2}|a|A|m{1,2}|s{1,2}|Z{1,2}|SSS/g, M = {
        name: "en",
        weekdays: "Sunday_Monday_Tuesday_Wednesday_Thursday_Friday_Saturday".split("_"),
        months: "January_February_March_April_May_June_July_August_September_October_November_December".split("_"),
        ordinal: function(t) {
            var e = [
                "th",
                "st",
                "nd",
                "rd"
            ], n = t % 100;
            return "[" + t + (e[(n - 20) % 10] || e[n] || e[0]) + "]";
        }
    }, m = function(t, e, n) {
        var r = String(t);
        return !r || r.length >= e ? t : "" + Array(e + 1 - r.length).join(n) + t;
    }, v = {
        s: m,
        z: function(t) {
            var e = -t.utcOffset(), n = Math.abs(e), r = Math.floor(n / 60), i = n % 60;
            return (e <= 0 ? "+" : "-") + m(r, 2, "0") + ":" + m(i, 2, "0");
        },
        m: function t(e, n) {
            if (e.date() < n.date()) return -t(n, e);
            var r = 12 * (n.year() - e.year()) + (n.month() - e.month()), i = e.clone().add(r, c), s = n - i < 0, u = e.clone().add(r + (s ? -1 : 1), c);
            return +(-(r + (n - i) / (s ? i - u : u - i)) || 0);
        },
        a: function(t) {
            return t < 0 ? Math.ceil(t) || 0 : Math.floor(t);
        },
        p: function(t) {
            return ({
                M: c,
                y: h,
                w: o,
                d: a,
                D: d,
                h: u,
                m: s,
                s: i,
                ms: r,
                Q: f
            })[t] || String(t || "").toLowerCase().replace(/s$/, "");
        },
        u: function(t) {
            return void 0 === t;
        }
    }, g = "en", D = {};
    D[g] = M;
    var p = "$isDayjsObject", S = function(t) {
        return t instanceof _ || !(!t || !t[p]);
    }, w = function t(e, n, r) {
        var i;
        if (!e) return g;
        if ("string" == typeof e) {
            var s = e.toLowerCase();
            D[s] && (i = s), n && (D[s] = n, i = s);
            var u = e.split("-");
            if (!i && u.length > 1) return t(u[0]);
        } else {
            var a = e.name;
            D[a] = e, i = a;
        }
        return !r && i && (g = i), i || !r && g;
    }, O = function(t, e) {
        if (S(t)) return t.clone();
        var n = "object" == typeof e ? e : {};
        return n.date = t, n.args = arguments, new _(n);
    }, b = v;
    b.l = w, b.i = S, b.w = function(t, e) {
        return O(t, {
            locale: e.$L,
            utc: e.$u,
            x: e.$x,
            $offset: e.$offset
        });
    };
    var _ = function() {
        function M(t) {
            this.$L = w(t.locale, null, !0), this.parse(t), this.$x = this.$x || t.x || {}, this[p] = !0;
        }
        var m = M.prototype;
        return m.parse = function(t) {
            this.$d = function(t) {
                var e = t.date, n = t.utc;
                if (null === e) return new Date(NaN);
                if (b.u(e)) return new Date;
                if (e instanceof Date) return new Date(e);
                if ("string" == typeof e && !/Z$/i.test(e)) {
                    var r = e.match($);
                    if (r) {
                        var i = r[2] - 1 || 0, s = (r[7] || "0").substring(0, 3);
                        return n ? new Date(Date.UTC(r[1], i, r[3] || 1, r[4] || 0, r[5] || 0, r[6] || 0, s)) : new Date(r[1], i, r[3] || 1, r[4] || 0, r[5] || 0, r[6] || 0, s);
                    }
                }
                return new Date(e);
            }(t), this.init();
        }, m.init = function() {
            var t = this.$d;
            this.$y = t.getFullYear(), this.$M = t.getMonth(), this.$D = t.getDate(), this.$W = t.getDay(), this.$H = t.getHours(), this.$m = t.getMinutes(), this.$s = t.getSeconds(), this.$ms = t.getMilliseconds();
        }, m.$utils = function() {
            return b;
        }, m.isValid = function() {
            return !(this.$d.toString() === l);
        }, m.isSame = function(t, e) {
            var n = O(t);
            return this.startOf(e) <= n && n <= this.endOf(e);
        }, m.isAfter = function(t, e) {
            return O(t) < this.startOf(e);
        }, m.isBefore = function(t, e) {
            return this.endOf(e) < O(t);
        }, m.$g = function(t, e, n) {
            return b.u(t) ? this[e] : this.set(n, t);
        }, m.unix = function() {
            return Math.floor(this.valueOf() / 1e3);
        }, m.valueOf = function() {
            return this.$d.getTime();
        }, m.startOf = function(t, e) {
            var n = this, r = !!b.u(e) || e, f = b.p(t), l = function(t, e) {
                var i = b.w(n.$u ? Date.UTC(n.$y, e, t) : new Date(n.$y, e, t), n);
                return r ? i : i.endOf(a);
            }, $ = function(t, e) {
                return b.w(n.toDate()[t].apply(n.toDate("s"), (r ? [
                    0,
                    0,
                    0,
                    0
                ] : [
                    23,
                    59,
                    59,
                    999
                ]).slice(e)), n);
            }, y = this.$W, M = this.$M, m = this.$D, v = "set" + (this.$u ? "UTC" : "");
            switch(f){
                case h:
                    return r ? l(1, 0) : l(31, 11);
                case c:
                    return r ? l(1, M) : l(0, M + 1);
                case o:
                    var g = this.$locale().weekStart || 0, D = (y < g ? y + 7 : y) - g;
                    return l(r ? m - D : m + (6 - D), M);
                case a:
                case d:
                    return $(v + "Hours", 0);
                case u:
                    return $(v + "Minutes", 1);
                case s:
                    return $(v + "Seconds", 2);
                case i:
                    return $(v + "Milliseconds", 3);
                default:
                    return this.clone();
            }
        }, m.endOf = function(t) {
            return this.startOf(t, !1);
        }, m.$set = function(t, e) {
            var n, o = b.p(t), f = "set" + (this.$u ? "UTC" : ""), l = (n = {}, n[a] = f + "Date", n[d] = f + "Date", n[c] = f + "Month", n[h] = f + "FullYear", n[u] = f + "Hours", n[s] = f + "Minutes", n[i] = f + "Seconds", n[r] = f + "Milliseconds", n)[o], $ = o === a ? this.$D + (e - this.$W) : e;
            if (o === c || o === h) {
                var y = this.clone().set(d, 1);
                y.$d[l]($), y.init(), this.$d = y.set(d, Math.min(this.$D, y.daysInMonth())).$d;
            } else l && this.$d[l]($);
            return this.init(), this;
        }, m.set = function(t, e) {
            return this.clone().$set(t, e);
        }, m.get = function(t) {
            return this[b.p(t)]();
        }, m.add = function(r, f) {
            var d, l = this;
            r = Number(r);
            var $ = b.p(f), y = function(t) {
                var e = O(l);
                return b.w(e.date(e.date() + Math.round(t * r)), l);
            };
            if ($ === c) return this.set(c, this.$M + r);
            if ($ === h) return this.set(h, this.$y + r);
            if ($ === a) return y(1);
            if ($ === o) return y(7);
            var M = (d = {}, d[s] = e, d[u] = n, d[i] = t, d)[$] || 1, m = this.$d.getTime() + r * M;
            return b.w(m, this);
        }, m.subtract = function(t, e) {
            return this.add(-1 * t, e);
        }, m.format = function(t) {
            var e = this, n = this.$locale();
            if (!this.isValid()) return n.invalidDate || l;
            var r = t || "YYYY-MM-DDTHH:mm:ssZ", i = b.z(this), s = this.$H, u = this.$m, a = this.$M, o = n.weekdays, c = n.months, f = n.meridiem, h = function(t, n, i, s) {
                return t && (t[n] || t(e, r)) || i[n].slice(0, s);
            }, d = function(t) {
                return b.s(s % 12 || 12, t, "0");
            }, $ = f || function(t, e, n) {
                var r = t < 12 ? "AM" : "PM";
                return n ? r.toLowerCase() : r;
            };
            return r.replace(y, function(t, r) {
                return r || function(t) {
                    switch(t){
                        case "YY":
                            return String(e.$y).slice(-2);
                        case "YYYY":
                            return b.s(e.$y, 4, "0");
                        case "M":
                            return a + 1;
                        case "MM":
                            return b.s(a + 1, 2, "0");
                        case "MMM":
                            return h(n.monthsShort, a, c, 3);
                        case "MMMM":
                            return h(c, a);
                        case "D":
                            return e.$D;
                        case "DD":
                            return b.s(e.$D, 2, "0");
                        case "d":
                            return String(e.$W);
                        case "dd":
                            return h(n.weekdaysMin, e.$W, o, 2);
                        case "ddd":
                            return h(n.weekdaysShort, e.$W, o, 3);
                        case "dddd":
                            return o[e.$W];
                        case "H":
                            return String(s);
                        case "HH":
                            return b.s(s, 2, "0");
                        case "h":
                            return d(1);
                        case "hh":
                            return d(2);
                        case "a":
                            return $(s, u, !0);
                        case "A":
                            return $(s, u, !1);
                        case "m":
                            return String(u);
                        case "mm":
                            return b.s(u, 2, "0");
                        case "s":
                            return String(e.$s);
                        case "ss":
                            return b.s(e.$s, 2, "0");
                        case "SSS":
                            return b.s(e.$ms, 3, "0");
                        case "Z":
                            return i;
                    }
                    return null;
                }(t) || i.replace(":", "");
            });
        }, m.utcOffset = function() {
            return 15 * -Math.round(this.$d.getTimezoneOffset() / 15);
        }, m.diff = function(r, d, l) {
            var $, y = this, M = b.p(d), m = O(r), v = (m.utcOffset() - this.utcOffset()) * e, g = this - m, D = function() {
                return b.m(y, m);
            };
            switch(M){
                case h:
                    $ = D() / 12;
                    break;
                case c:
                    $ = D();
                    break;
                case f:
                    $ = D() / 3;
                    break;
                case o:
                    $ = (g - v) / 6048e5;
                    break;
                case a:
                    $ = (g - v) / 864e5;
                    break;
                case u:
                    $ = g / n;
                    break;
                case s:
                    $ = g / e;
                    break;
                case i:
                    $ = g / t;
                    break;
                default:
                    $ = g;
            }
            return l ? $ : b.a($);
        }, m.daysInMonth = function() {
            return this.endOf(c).$D;
        }, m.$locale = function() {
            return D[this.$L];
        }, m.locale = function(t, e) {
            if (!t) return this.$L;
            var n = this.clone(), r = w(t, e, !0);
            return r && (n.$L = r), n;
        }, m.clone = function() {
            return b.w(this.$d, this);
        }, m.toDate = function() {
            return new Date(this.valueOf());
        }, m.toJSON = function() {
            return this.isValid() ? this.toISOString() : null;
        }, m.toISOString = function() {
            return this.$d.toISOString();
        }, m.toString = function() {
            return this.$d.toUTCString();
        }, M;
    }(), Y = _.prototype;
    return O.prototype = Y, [
        [
            "$ms",
            r
        ],
        [
            "$s",
            i
        ],
        [
            "$m",
            s
        ],
        [
            "$H",
            u
        ],
        [
            "$W",
            a
        ],
        [
            "$M",
            c
        ],
        [
            "$y",
            h
        ],
        [
            "$D",
            d
        ]
    ].forEach(function(t) {
        Y[t[1]] = function(e) {
            return this.$g(e, t[0], t[1]);
        };
    }), O.extend = function(t, e) {
        return t.$i || (t(e, _, O), t.$i = !0), O;
    }, O.locale = w, O.isDayjs = S, O.unix = function(t) {
        return O(1e3 * t);
    }, O.en = D[g], O.Ls = D, O.p = {}, O;
});

},{}],"1IHUz":[function(require,module,exports,__globalThis) {
/*! @license DOMPurify 3.4.11 | (c) Cure53 and other contributors | Released under the Apache license 2.0 and Mozilla Public License 2.0 | github.com/cure53/DOMPurify/blob/3.4.11/LICENSE */ (function(global, factory) {
    module.exports = factory();
})(this, function() {
    'use strict';
    function _arrayLikeToArray(r, a) {
        (null == a || a > r.length) && (a = r.length);
        for(var e = 0, n = Array(a); e < a; e++)n[e] = r[e];
        return n;
    }
    function _arrayWithHoles(r) {
        if (Array.isArray(r)) return r;
    }
    function _iterableToArrayLimit(r, l) {
        var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
        if (null != t) {
            var e, n, i, u, a = [], f = true, o = false;
            try {
                if (i = (t = t.call(r)).next, 0 === l) ;
                else for(; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0);
            } catch (r) {
                o = true, n = r;
            } finally{
                try {
                    if (!f && null != t.return && (u = t.return(), Object(u) !== u)) return;
                } finally{
                    if (o) throw n;
                }
            }
            return a;
        }
    }
    function _nonIterableRest() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
    }
    function _slicedToArray(r, e) {
        return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest();
    }
    function _unsupportedIterableToArray(r, a) {
        if (r) {
            if ("string" == typeof r) return _arrayLikeToArray(r, a);
            var t = ({}).toString.call(r).slice(8, -1);
            return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0;
        }
    }
    const entries = Object.entries, setPrototypeOf = Object.setPrototypeOf, isFrozen = Object.isFrozen, getPrototypeOf = Object.getPrototypeOf, getOwnPropertyDescriptor = Object.getOwnPropertyDescriptor;
    let freeze = Object.freeze, seal = Object.seal, create = Object.create; // eslint-disable-line import/no-mutable-exports
    let _ref = typeof Reflect !== 'undefined' && Reflect, apply = _ref.apply, construct = _ref.construct;
    if (!freeze) freeze = function freeze(x) {
        return x;
    };
    if (!seal) seal = function seal(x) {
        return x;
    };
    if (!apply) apply = function apply(func, thisArg) {
        for(var _len = arguments.length, args = new Array(_len > 2 ? _len - 2 : 0), _key = 2; _key < _len; _key++)args[_key - 2] = arguments[_key];
        return func.apply(thisArg, args);
    };
    if (!construct) construct = function construct(Func) {
        for(var _len2 = arguments.length, args = new Array(_len2 > 1 ? _len2 - 1 : 0), _key2 = 1; _key2 < _len2; _key2++)args[_key2 - 1] = arguments[_key2];
        return new Func(...args);
    };
    const arrayForEach = unapply(Array.prototype.forEach);
    const arrayLastIndexOf = unapply(Array.prototype.lastIndexOf);
    const arrayPop = unapply(Array.prototype.pop);
    const arrayPush = unapply(Array.prototype.push);
    const arraySplice = unapply(Array.prototype.splice);
    const arrayIsArray = Array.isArray;
    const stringToLowerCase = unapply(String.prototype.toLowerCase);
    const stringToString = unapply(String.prototype.toString);
    const stringMatch = unapply(String.prototype.match);
    const stringReplace = unapply(String.prototype.replace);
    const stringIndexOf = unapply(String.prototype.indexOf);
    const stringTrim = unapply(String.prototype.trim);
    const numberToString = unapply(Number.prototype.toString);
    const booleanToString = unapply(Boolean.prototype.toString);
    const bigintToString = typeof BigInt === 'undefined' ? null : unapply(BigInt.prototype.toString);
    const symbolToString = typeof Symbol === 'undefined' ? null : unapply(Symbol.prototype.toString);
    const objectHasOwnProperty = unapply(Object.prototype.hasOwnProperty);
    const objectToString = unapply(Object.prototype.toString);
    const regExpTest = unapply(RegExp.prototype.test);
    const typeErrorCreate = unconstruct(TypeError);
    /**
   * Creates a new function that calls the given function with a specified thisArg and arguments.
   *
   * @param func - The function to be wrapped and called.
   * @returns A new function that calls the given function with a specified thisArg and arguments.
   */ function unapply(func) {
        return function(thisArg) {
            if (thisArg instanceof RegExp) thisArg.lastIndex = 0;
            for(var _len3 = arguments.length, args = new Array(_len3 > 1 ? _len3 - 1 : 0), _key3 = 1; _key3 < _len3; _key3++)args[_key3 - 1] = arguments[_key3];
            return apply(func, thisArg, args);
        };
    }
    /**
   * Creates a new function that constructs an instance of the given constructor function with the provided arguments.
   *
   * @param func - The constructor function to be wrapped and called.
   * @returns A new function that constructs an instance of the given constructor function with the provided arguments.
   */ function unconstruct(Func) {
        return function() {
            for(var _len4 = arguments.length, args = new Array(_len4), _key4 = 0; _key4 < _len4; _key4++)args[_key4] = arguments[_key4];
            return construct(Func, args);
        };
    }
    /**
   * Add properties to a lookup table
   *
   * @param set - The set to which elements will be added.
   * @param array - The array containing elements to be added to the set.
   * @param transformCaseFunc - An optional function to transform the case of each element before adding to the set.
   * @returns The modified set with added elements.
   */ function addToSet(set, array) {
        let transformCaseFunc = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : stringToLowerCase;
        if (setPrototypeOf) // Make 'in' and truthy checks like Boolean(set.constructor)
        // independent of any properties defined on Object.prototype.
        // Prevent prototype setters from intercepting set as a this value.
        setPrototypeOf(set, null);
        if (!arrayIsArray(array)) return set;
        let l = array.length;
        while(l--){
            let element = array[l];
            if (typeof element === 'string') {
                const lcElement = transformCaseFunc(element);
                if (lcElement !== element) {
                    // Config presets (e.g. tags.js, attrs.js) are immutable.
                    if (!isFrozen(array)) array[l] = lcElement;
                    element = lcElement;
                }
            }
            set[element] = true;
        }
        return set;
    }
    /**
   * Clean up an array to harden against CSPP
   *
   * @param array - The array to be cleaned.
   * @returns The cleaned version of the array
   */ function cleanArray(array) {
        for(let index = 0; index < array.length; index++){
            const isPropertyExist = objectHasOwnProperty(array, index);
            if (!isPropertyExist) array[index] = null;
        }
        return array;
    }
    /**
   * Shallow clone an object
   *
   * @param object - The object to be cloned.
   * @returns A new object that copies the original.
   */ function clone(object) {
        const newObject = create(null);
        for (const _ref2 of entries(object)){
            var _ref3 = _slicedToArray(_ref2, 2);
            const property = _ref3[0];
            const value = _ref3[1];
            const isPropertyExist = objectHasOwnProperty(object, property);
            if (isPropertyExist) {
                if (arrayIsArray(value)) newObject[property] = cleanArray(value);
                else if (value && typeof value === 'object' && value.constructor === Object) newObject[property] = clone(value);
                else newObject[property] = value;
            }
        }
        return newObject;
    }
    /**
   * Convert non-node values into strings without depending on direct property access.
   *
   * @param value - The value to stringify.
   * @returns A string representation of the provided value.
   */ function stringifyValue(value) {
        switch(typeof value){
            case 'string':
                return value;
            case 'number':
                return numberToString(value);
            case 'boolean':
                return booleanToString(value);
            case 'bigint':
                return bigintToString ? bigintToString(value) : '0';
            case 'symbol':
                return symbolToString ? symbolToString(value) : 'Symbol()';
            case 'undefined':
                return objectToString(value);
            case 'function':
            case 'object':
                {
                    if (value === null) return objectToString(value);
                    const valueAsRecord = value;
                    const valueToString = lookupGetter(valueAsRecord, 'toString');
                    if (typeof valueToString === 'function') {
                        const stringified = valueToString(valueAsRecord);
                        return typeof stringified === 'string' ? stringified : objectToString(stringified);
                    }
                    return objectToString(value);
                }
            default:
                return objectToString(value);
        }
    }
    /**
   * This method automatically checks if the prop is function or getter and behaves accordingly.
   *
   * @param object - The object to look up the getter function in its prototype chain.
   * @param prop - The property name for which to find the getter function.
   * @returns The getter function found in the prototype chain or a fallback function.
   */ function lookupGetter(object, prop) {
        while(object !== null){
            const desc = getOwnPropertyDescriptor(object, prop);
            if (desc) {
                if (desc.get) return unapply(desc.get);
                if (typeof desc.value === 'function') return unapply(desc.value);
            }
            object = getPrototypeOf(object);
        }
        function fallbackValue() {
            return null;
        }
        return fallbackValue;
    }
    function isRegex(value) {
        try {
            regExpTest(value, '');
            return true;
        } catch (_unused) {
            return false;
        }
    }
    const html$1 = freeze([
        'a',
        'abbr',
        'acronym',
        'address',
        'area',
        'article',
        'aside',
        'audio',
        'b',
        'bdi',
        'bdo',
        'big',
        'blink',
        'blockquote',
        'body',
        'br',
        'button',
        'canvas',
        'caption',
        'center',
        'cite',
        'code',
        'col',
        'colgroup',
        'content',
        'data',
        'datalist',
        'dd',
        'decorator',
        'del',
        'details',
        'dfn',
        'dialog',
        'dir',
        'div',
        'dl',
        'dt',
        'element',
        'em',
        'fieldset',
        'figcaption',
        'figure',
        'font',
        'footer',
        'form',
        'h1',
        'h2',
        'h3',
        'h4',
        'h5',
        'h6',
        'head',
        'header',
        'hgroup',
        'hr',
        'html',
        'i',
        'img',
        'input',
        'ins',
        'kbd',
        'label',
        'legend',
        'li',
        'main',
        'map',
        'mark',
        'marquee',
        'menu',
        'menuitem',
        'meter',
        'nav',
        'nobr',
        'ol',
        'optgroup',
        'option',
        'output',
        'p',
        'picture',
        'pre',
        'progress',
        'q',
        'rp',
        'rt',
        'ruby',
        's',
        'samp',
        'search',
        'section',
        'select',
        'shadow',
        'slot',
        'small',
        'source',
        'spacer',
        'span',
        'strike',
        'strong',
        'style',
        'sub',
        'summary',
        'sup',
        'table',
        'tbody',
        'td',
        'template',
        'textarea',
        'tfoot',
        'th',
        'thead',
        'time',
        'tr',
        'track',
        'tt',
        'u',
        'ul',
        'var',
        'video',
        'wbr'
    ]);
    const svg$1 = freeze([
        'svg',
        'a',
        'altglyph',
        'altglyphdef',
        'altglyphitem',
        'animatecolor',
        'animatemotion',
        'animatetransform',
        'circle',
        'clippath',
        'defs',
        'desc',
        'ellipse',
        'enterkeyhint',
        'exportparts',
        'filter',
        'font',
        'g',
        'glyph',
        'glyphref',
        'hkern',
        'image',
        'inputmode',
        'line',
        'lineargradient',
        'marker',
        'mask',
        'metadata',
        'mpath',
        'part',
        'path',
        'pattern',
        'polygon',
        'polyline',
        'radialgradient',
        'rect',
        'stop',
        'style',
        'switch',
        'symbol',
        'text',
        'textpath',
        'title',
        'tref',
        'tspan',
        'view',
        'vkern'
    ]);
    const svgFilters = freeze([
        'feBlend',
        'feColorMatrix',
        'feComponentTransfer',
        'feComposite',
        'feConvolveMatrix',
        'feDiffuseLighting',
        'feDisplacementMap',
        'feDistantLight',
        'feDropShadow',
        'feFlood',
        'feFuncA',
        'feFuncB',
        'feFuncG',
        'feFuncR',
        'feGaussianBlur',
        'feImage',
        'feMerge',
        'feMergeNode',
        'feMorphology',
        'feOffset',
        'fePointLight',
        'feSpecularLighting',
        'feSpotLight',
        'feTile',
        'feTurbulence'
    ]);
    // List of SVG elements that are disallowed by default.
    // We still need to know them so that we can do namespace
    // checks properly in case one wants to add them to
    // allow-list.
    const svgDisallowed = freeze([
        'animate',
        'color-profile',
        'cursor',
        'discard',
        'font-face',
        'font-face-format',
        'font-face-name',
        'font-face-src',
        'font-face-uri',
        'foreignobject',
        'hatch',
        'hatchpath',
        'mesh',
        'meshgradient',
        'meshpatch',
        'meshrow',
        'missing-glyph',
        'script',
        'set',
        'solidcolor',
        'unknown',
        'use'
    ]);
    const mathMl$1 = freeze([
        'math',
        'menclose',
        'merror',
        'mfenced',
        'mfrac',
        'mglyph',
        'mi',
        'mlabeledtr',
        'mmultiscripts',
        'mn',
        'mo',
        'mover',
        'mpadded',
        'mphantom',
        'mroot',
        'mrow',
        'ms',
        'mspace',
        'msqrt',
        'mstyle',
        'msub',
        'msup',
        'msubsup',
        'mtable',
        'mtd',
        'mtext',
        'mtr',
        'munder',
        'munderover',
        'mprescripts'
    ]);
    // Similarly to SVG, we want to know all MathML elements,
    // even those that we disallow by default.
    const mathMlDisallowed = freeze([
        'maction',
        'maligngroup',
        'malignmark',
        'mlongdiv',
        'mscarries',
        'mscarry',
        'msgroup',
        'mstack',
        'msline',
        'msrow',
        'semantics',
        'annotation',
        'annotation-xml',
        'mprescripts',
        'none'
    ]);
    const text = freeze([
        '#text'
    ]);
    const html = freeze([
        'accept',
        'action',
        'align',
        'alt',
        'autocapitalize',
        'autocomplete',
        'autopictureinpicture',
        'autoplay',
        'background',
        'bgcolor',
        'border',
        'capture',
        'cellpadding',
        'cellspacing',
        'checked',
        'cite',
        'class',
        'clear',
        'color',
        'cols',
        'colspan',
        'command',
        'commandfor',
        'controls',
        'controlslist',
        'coords',
        'crossorigin',
        'datetime',
        'decoding',
        'default',
        'dir',
        'disabled',
        'disablepictureinpicture',
        'disableremoteplayback',
        'download',
        'draggable',
        'enctype',
        'enterkeyhint',
        'exportparts',
        'face',
        'for',
        'headers',
        'height',
        'hidden',
        'high',
        'href',
        'hreflang',
        'id',
        'inert',
        'inputmode',
        'integrity',
        'ismap',
        'kind',
        'label',
        'lang',
        'list',
        'loading',
        'loop',
        'low',
        'max',
        'maxlength',
        'media',
        'method',
        'min',
        'minlength',
        'multiple',
        'muted',
        'name',
        'nonce',
        'noshade',
        'novalidate',
        'nowrap',
        'open',
        'optimum',
        'part',
        'pattern',
        'placeholder',
        'playsinline',
        'popover',
        'popovertarget',
        'popovertargetaction',
        'poster',
        'preload',
        'pubdate',
        'radiogroup',
        'readonly',
        'rel',
        'required',
        'rev',
        'reversed',
        'role',
        'rows',
        'rowspan',
        'spellcheck',
        'scope',
        'selected',
        'shape',
        'size',
        'sizes',
        'slot',
        'span',
        'srclang',
        'start',
        'src',
        'srcset',
        'step',
        'style',
        'summary',
        'tabindex',
        'title',
        'translate',
        'type',
        'usemap',
        'valign',
        'value',
        'width',
        'wrap',
        'xmlns'
    ]);
    const svg = freeze([
        'accent-height',
        'accumulate',
        'additive',
        'alignment-baseline',
        'amplitude',
        'ascent',
        'attributename',
        'attributetype',
        'azimuth',
        'basefrequency',
        'baseline-shift',
        'begin',
        'bias',
        'by',
        'class',
        'clip',
        'clippathunits',
        'clip-path',
        'clip-rule',
        'color',
        'color-interpolation',
        'color-interpolation-filters',
        'color-profile',
        'color-rendering',
        'cx',
        'cy',
        'd',
        'dx',
        'dy',
        'diffuseconstant',
        'direction',
        'display',
        'divisor',
        'dur',
        'edgemode',
        'elevation',
        'end',
        'exponent',
        'fill',
        'fill-opacity',
        'fill-rule',
        'filter',
        'filterunits',
        'flood-color',
        'flood-opacity',
        'font-family',
        'font-size',
        'font-size-adjust',
        'font-stretch',
        'font-style',
        'font-variant',
        'font-weight',
        'fx',
        'fy',
        'g1',
        'g2',
        'glyph-name',
        'glyphref',
        'gradientunits',
        'gradienttransform',
        'height',
        'href',
        'id',
        'image-rendering',
        'in',
        'in2',
        'intercept',
        'k',
        'k1',
        'k2',
        'k3',
        'k4',
        'kerning',
        'keypoints',
        'keysplines',
        'keytimes',
        'lang',
        'lengthadjust',
        'letter-spacing',
        'kernelmatrix',
        'kernelunitlength',
        'lighting-color',
        'local',
        'marker-end',
        'marker-mid',
        'marker-start',
        'markerheight',
        'markerunits',
        'markerwidth',
        'maskcontentunits',
        'maskunits',
        'max',
        'mask',
        'mask-type',
        'media',
        'method',
        'mode',
        'min',
        'name',
        'numoctaves',
        'offset',
        'operator',
        'opacity',
        'order',
        'orient',
        'orientation',
        'origin',
        'overflow',
        'paint-order',
        'path',
        'pathlength',
        'patterncontentunits',
        'patterntransform',
        'patternunits',
        'points',
        'preservealpha',
        'preserveaspectratio',
        'primitiveunits',
        'r',
        'rx',
        'ry',
        'radius',
        'refx',
        'refy',
        'repeatcount',
        'repeatdur',
        'restart',
        'result',
        'rotate',
        'scale',
        'seed',
        'shape-rendering',
        'slope',
        'specularconstant',
        'specularexponent',
        'spreadmethod',
        'startoffset',
        'stddeviation',
        'stitchtiles',
        'stop-color',
        'stop-opacity',
        'stroke-dasharray',
        'stroke-dashoffset',
        'stroke-linecap',
        'stroke-linejoin',
        'stroke-miterlimit',
        'stroke-opacity',
        'stroke',
        'stroke-width',
        'style',
        'surfacescale',
        'systemlanguage',
        'tabindex',
        'tablevalues',
        'targetx',
        'targety',
        'transform',
        'transform-origin',
        'text-anchor',
        'text-decoration',
        'text-rendering',
        'textlength',
        'type',
        'u1',
        'u2',
        'unicode',
        'values',
        'viewbox',
        'visibility',
        'version',
        'vert-adv-y',
        'vert-origin-x',
        'vert-origin-y',
        'width',
        'word-spacing',
        'wrap',
        'writing-mode',
        'xchannelselector',
        'ychannelselector',
        'x',
        'x1',
        'x2',
        'xmlns',
        'y',
        'y1',
        'y2',
        'z',
        'zoomandpan'
    ]);
    const mathMl = freeze([
        'accent',
        'accentunder',
        'align',
        'bevelled',
        'close',
        'columnalign',
        'columnlines',
        'columnspacing',
        'columnspan',
        'denomalign',
        'depth',
        'dir',
        'display',
        'displaystyle',
        'encoding',
        'fence',
        'frame',
        'height',
        'href',
        'id',
        'largeop',
        'length',
        'linethickness',
        'lquote',
        'lspace',
        'mathbackground',
        'mathcolor',
        'mathsize',
        'mathvariant',
        'maxsize',
        'minsize',
        'movablelimits',
        'notation',
        'numalign',
        'open',
        'rowalign',
        'rowlines',
        'rowspacing',
        'rowspan',
        'rspace',
        'rquote',
        'scriptlevel',
        'scriptminsize',
        'scriptsizemultiplier',
        'selection',
        'separator',
        'separators',
        'stretchy',
        'subscriptshift',
        'supscriptshift',
        'symmetric',
        'voffset',
        'width',
        'xmlns'
    ]);
    const xml = freeze([
        'xlink:href',
        'xml:id',
        'xlink:title',
        'xml:space',
        'xmlns:xlink'
    ]);
    const MUSTACHE_EXPR = seal(/{{[\w\W]*|^[\w\W]*}}/g);
    const ERB_EXPR = seal(/<%[\w\W]*|^[\w\W]*%>/g);
    const TMPLIT_EXPR = seal(/\${[\w\W]*/g);
    const DATA_ATTR = seal(/^data-[\-\w.\u00B7-\uFFFF]+$/); // eslint-disable-line no-useless-escape
    const ARIA_ATTR = seal(/^aria-[\-\w]+$/); // eslint-disable-line no-useless-escape
    const IS_ALLOWED_URI = seal(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i // eslint-disable-line no-useless-escape
    );
    const IS_SCRIPT_OR_DATA = seal(/^(?:\w+script|data):/i);
    const ATTR_WHITESPACE = seal(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g // eslint-disable-line no-control-regex
    );
    const DOCTYPE_NAME = seal(/^html$/i);
    const CUSTOM_ELEMENT = seal(/^[a-z][.\w]*(-[.\w]+)+$/i);
    // Markup-significant character probes used by _sanitizeElements.
    // Shared module-level instances are safe despite the sticky /g flags:
    // unapply() resets lastIndex for RegExp receivers before every call.
    const ELEMENT_MARKUP_PROBE = seal(/<[/\w!]/g);
    const COMMENT_MARKUP_PROBE = seal(/<[/\w]/g);
    const FALLBACK_TAG_CLOSE = seal(/<\/no(script|embed|frames)/i);
    const SELF_CLOSING_TAG = seal(/\/>/i);
    // https://developer.mozilla.org/en-US/docs/Web/API/Node/nodeType
    const NODE_TYPE = {
        element: 1,
        attribute: 2,
        text: 3,
        cdataSection: 4,
        entityReference: 5,
        // Deprecated
        entityNode: 6,
        // Deprecated
        processingInstruction: 7,
        comment: 8,
        document: 9,
        documentType: 10,
        documentFragment: 11,
        notation: 12 // Deprecated
    };
    const getGlobal = function getGlobal() {
        return typeof window === 'undefined' ? null : window;
    };
    /**
   * Creates a no-op policy for internal use only.
   * Don't export this function outside this module!
   * @param trustedTypes The policy factory.
   * @param purifyHostElement The Script element used to load DOMPurify (to determine policy name suffix).
   * @return The policy created (or null, if Trusted Types
   * are not supported or creating the policy failed).
   */ const _createTrustedTypesPolicy = function _createTrustedTypesPolicy(trustedTypes, purifyHostElement) {
        if (typeof trustedTypes !== 'object' || typeof trustedTypes.createPolicy !== 'function') return null;
        // Allow the callers to control the unique policy name
        // by adding a data-tt-policy-suffix to the script element with the DOMPurify.
        // Policy creation with duplicate names throws in Trusted Types.
        let suffix = null;
        const ATTR_NAME = 'data-tt-policy-suffix';
        if (purifyHostElement && purifyHostElement.hasAttribute(ATTR_NAME)) suffix = purifyHostElement.getAttribute(ATTR_NAME);
        const policyName = 'dompurify' + (suffix ? '#' + suffix : '');
        try {
            return trustedTypes.createPolicy(policyName, {
                createHTML (html) {
                    return html;
                },
                createScriptURL (scriptUrl) {
                    return scriptUrl;
                }
            });
        } catch (_) {
            // Policy creation failed (most likely another DOMPurify script has
            // already run). Skip creating the policy, as this will only cause errors
            // if TT are enforced.
            console.warn('TrustedTypes policy ' + policyName + ' could not be created.');
            return null;
        }
    };
    const _createHooksMap = function _createHooksMap() {
        return {
            afterSanitizeAttributes: [],
            afterSanitizeElements: [],
            afterSanitizeShadowDOM: [],
            beforeSanitizeAttributes: [],
            beforeSanitizeElements: [],
            beforeSanitizeShadowDOM: [],
            uponSanitizeAttribute: [],
            uponSanitizeElement: [],
            uponSanitizeShadowNode: []
        };
    };
    /**
   * Resolve a set-valued configuration option: a fresh set built from
   * cfg[key] when it is an own array property (seeded with a clone of
   * options.base when given, case-normalized via options.transform),
   * the fallback set otherwise.
   *
   * @param cfg the cloned, prototype-free configuration object
   * @param key the configuration property to read
   * @param fallback the set to use when the option is absent or not an array
   * @param options transform and optional base set to merge into
   * @returns the resolved set
   */ const _resolveSetOption = function _resolveSetOption(cfg, key, fallback, options) {
        return objectHasOwnProperty(cfg, key) && arrayIsArray(cfg[key]) ? addToSet(options.base ? clone(options.base) : {}, cfg[key], options.transform) : fallback;
    };
    function createDOMPurify() {
        let window1 = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : getGlobal();
        const DOMPurify = (root)=>createDOMPurify(root);
        DOMPurify.version = '3.4.11';
        DOMPurify.removed = [];
        if (!window1 || !window1.document || window1.document.nodeType !== NODE_TYPE.document || !window1.Element) {
            // Not running in a browser, provide a factory function
            // so that you can pass your own Window
            DOMPurify.isSupported = false;
            return DOMPurify;
        }
        let document = window1.document;
        const originalDocument = document;
        const currentScript = originalDocument.currentScript;
        window1.DocumentFragment;
        const HTMLTemplateElement = window1.HTMLTemplateElement, Node = window1.Node, Element = window1.Element, NodeFilter = window1.NodeFilter, _window$NamedNodeMap = window1.NamedNodeMap;
        _window$NamedNodeMap === void 0 ? window1.NamedNodeMap || window1.MozNamedAttrMap : _window$NamedNodeMap;
        window1.HTMLFormElement;
        const DOMParser = window1.DOMParser, trustedTypes = window1.trustedTypes;
        const ElementPrototype = Element.prototype;
        const cloneNode = lookupGetter(ElementPrototype, 'cloneNode');
        const remove = lookupGetter(ElementPrototype, 'remove');
        const getNextSibling = lookupGetter(ElementPrototype, 'nextSibling');
        const getChildNodes = lookupGetter(ElementPrototype, 'childNodes');
        const getParentNode = lookupGetter(ElementPrototype, 'parentNode');
        const getShadowRoot = lookupGetter(ElementPrototype, 'shadowRoot');
        const getAttributes = lookupGetter(ElementPrototype, 'attributes');
        const getNodeType = Node && Node.prototype ? lookupGetter(Node.prototype, 'nodeType') : null;
        const getNodeName = Node && Node.prototype ? lookupGetter(Node.prototype, 'nodeName') : null;
        // As per issue #47, the web-components registry is inherited by a
        // new document created via createHTMLDocument. As per the spec
        // (http://w3c.github.io/webcomponents/spec/custom/#creating-and-passing-registries)
        // a new empty registry is used when creating a template contents owner
        // document, so we use that as our parent document to ensure nothing
        // is inherited.
        if (typeof HTMLTemplateElement === 'function') {
            const template = document.createElement('template');
            if (template.content && template.content.ownerDocument) document = template.content.ownerDocument;
        }
        let trustedTypesPolicy;
        let emptyHTML = '';
        // The instance's own internal Trusted Types policy. Unlike a caller-supplied
        // `TRUSTED_TYPES_POLICY`, this is created at most once — Trusted Types throws
        // on duplicate policy names — and is the only policy allowed to persist
        // across configurations and survive `clearConfig()`.
        let defaultTrustedTypesPolicy;
        let defaultTrustedTypesPolicyResolved = false;
        // Tracks whether we are already inside a call to the configured Trusted Types
        // policy (`createHTML` or `createScriptURL`). If a supplied policy callback
        // itself calls `DOMPurify.sanitize` (the cause of #1422), `sanitize` would
        // re-enter the policy and recurse until the stack overflows. We detect that
        // re-entry and throw a clear, actionable error instead. The guard is shared
        // across both callbacks, because either one re-entering `sanitize` triggers
        // the same unbounded recursion.
        let IN_TRUSTED_TYPES_POLICY = 0;
        const _assertNotInTrustedTypesPolicy = function _assertNotInTrustedTypesPolicy() {
            if (IN_TRUSTED_TYPES_POLICY > 0) throw typeErrorCreate('A configured TRUSTED_TYPES_POLICY callback (createHTML or createScriptURL) must not call DOMPurify.sanitize, as that causes infinite recursion. Do not pass a policy whose callbacks wrap DOMPurify as TRUSTED_TYPES_POLICY; see the "DOMPurify and Trusted Types" section of the README.');
        };
        const _createTrustedHTML = function _createTrustedHTML(html) {
            _assertNotInTrustedTypesPolicy();
            IN_TRUSTED_TYPES_POLICY++;
            try {
                return trustedTypesPolicy.createHTML(html);
            } finally{
                IN_TRUSTED_TYPES_POLICY--;
            }
        };
        const _createTrustedScriptURL = function _createTrustedScriptURL(scriptUrl) {
            _assertNotInTrustedTypesPolicy();
            IN_TRUSTED_TYPES_POLICY++;
            try {
                return trustedTypesPolicy.createScriptURL(scriptUrl);
            } finally{
                IN_TRUSTED_TYPES_POLICY--;
            }
        };
        // Lazily resolve (and cache) the instance's internal default policy.
        // Resolution is attempted at most once: a successful `createPolicy` cannot be
        // repeated (Trusted Types throws on duplicate names), and a failed or
        // unsupported attempt must not be retried on every parse.
        const _getDefaultTrustedTypesPolicy = function _getDefaultTrustedTypesPolicy() {
            if (!defaultTrustedTypesPolicyResolved) {
                defaultTrustedTypesPolicy = _createTrustedTypesPolicy(trustedTypes, currentScript);
                defaultTrustedTypesPolicyResolved = true;
            }
            return defaultTrustedTypesPolicy;
        };
        const _document = document, implementation = _document.implementation, createNodeIterator = _document.createNodeIterator, createDocumentFragment = _document.createDocumentFragment, getElementsByTagName = _document.getElementsByTagName;
        const importNode = originalDocument.importNode;
        let hooks = _createHooksMap();
        /**
     * Expose whether this browser supports running the full DOMPurify.
     */ DOMPurify.isSupported = typeof entries === 'function' && typeof getParentNode === 'function' && implementation && implementation.createHTMLDocument !== undefined;
        const MUSTACHE_EXPR$1 = MUSTACHE_EXPR, ERB_EXPR$1 = ERB_EXPR, TMPLIT_EXPR$1 = TMPLIT_EXPR, DATA_ATTR$1 = DATA_ATTR, ARIA_ATTR$1 = ARIA_ATTR, IS_SCRIPT_OR_DATA$1 = IS_SCRIPT_OR_DATA, ATTR_WHITESPACE$1 = ATTR_WHITESPACE, CUSTOM_ELEMENT$1 = CUSTOM_ELEMENT;
        let IS_ALLOWED_URI$1 = IS_ALLOWED_URI;
        /**
     * We consider the elements and attributes below to be safe. Ideally
     * don't add any new ones but feel free to remove unwanted ones.
     */ /* allowed element names */ let ALLOWED_TAGS = null;
        const DEFAULT_ALLOWED_TAGS = addToSet({}, [
            ...html$1,
            ...svg$1,
            ...svgFilters,
            ...mathMl$1,
            ...text
        ]);
        /* Allowed attribute names */ let ALLOWED_ATTR = null;
        const DEFAULT_ALLOWED_ATTR = addToSet({}, [
            ...html,
            ...svg,
            ...mathMl,
            ...xml
        ]);
        /*
     * Configure how DOMPurify should handle custom elements and their attributes as well as customized built-in elements.
     * @property {RegExp|Function|null} tagNameCheck one of [null, regexPattern, predicate]. Default: `null` (disallow any custom elements)
     * @property {RegExp|Function|null} attributeNameCheck one of [null, regexPattern, predicate]. Default: `null` (disallow any attributes not on the allow list)
     * @property {boolean} allowCustomizedBuiltInElements allow custom elements derived from built-ins if they pass CUSTOM_ELEMENT_HANDLING.tagNameCheck. Default: `false`.
     */ let CUSTOM_ELEMENT_HANDLING = Object.seal(create(null, {
            tagNameCheck: {
                writable: true,
                configurable: false,
                enumerable: true,
                value: null
            },
            attributeNameCheck: {
                writable: true,
                configurable: false,
                enumerable: true,
                value: null
            },
            allowCustomizedBuiltInElements: {
                writable: true,
                configurable: false,
                enumerable: true,
                value: false
            }
        }));
        /* Explicitly forbidden tags (overrides ALLOWED_TAGS/ADD_TAGS) */ let FORBID_TAGS = null;
        /* Explicitly forbidden attributes (overrides ALLOWED_ATTR/ADD_ATTR) */ let FORBID_ATTR = null;
        /* Config object to store ADD_TAGS/ADD_ATTR functions (when used as functions) */ const EXTRA_ELEMENT_HANDLING = Object.seal(create(null, {
            tagCheck: {
                writable: true,
                configurable: false,
                enumerable: true,
                value: null
            },
            attributeCheck: {
                writable: true,
                configurable: false,
                enumerable: true,
                value: null
            }
        }));
        /* Decide if ARIA attributes are okay */ let ALLOW_ARIA_ATTR = true;
        /* Decide if custom data attributes are okay */ let ALLOW_DATA_ATTR = true;
        /* Decide if unknown protocols are okay */ let ALLOW_UNKNOWN_PROTOCOLS = false;
        /* Decide if self-closing tags in attributes are allowed.
     * Usually removed due to a mXSS issue in jQuery 3.0 */ let ALLOW_SELF_CLOSE_IN_ATTR = true;
        /* Output should be safe for common template engines.
     * This means, DOMPurify removes data attributes, mustaches and ERB
     */ let SAFE_FOR_TEMPLATES = false;
        /* Output should be safe even for XML used within HTML and alike.
     * This means, DOMPurify removes comments when containing risky content.
     */ let SAFE_FOR_XML = true;
        /* Decide if document with <html>... should be returned */ let WHOLE_DOCUMENT = false;
        /* Track whether config is already set on this instance of DOMPurify. */ let SET_CONFIG = false;
        /* Pristine allowlist bindings captured at setConfig() time. On the
     * persistent-config path sanitize() restores the sets from these before
     * the per-walk hook clone-guard, so a hook's in-call widening cannot
     * carry across calls. Null until setConfig() is called; reset by
     * clearConfig(). */ let SET_CONFIG_ALLOWED_TAGS = null;
        let SET_CONFIG_ALLOWED_ATTR = null;
        /* Decide if all elements (e.g. style, script) must be children of
     * document.body. By default, browsers might move them to document.head */ let FORCE_BODY = false;
        /* Decide if a DOM `HTMLBodyElement` should be returned, instead of a html
     * string (or a TrustedHTML object if Trusted Types are supported).
     * If `WHOLE_DOCUMENT` is enabled a `HTMLHtmlElement` will be returned instead
     */ let RETURN_DOM = false;
        /* Decide if a DOM `DocumentFragment` should be returned, instead of a html
     * string  (or a TrustedHTML object if Trusted Types are supported) */ let RETURN_DOM_FRAGMENT = false;
        /* Try to return a Trusted Type object instead of a string, return a string in
     * case Trusted Types are not supported  */ let RETURN_TRUSTED_TYPE = false;
        /* Output should be free from DOM clobbering attacks?
     * This sanitizes markups named with colliding, clobberable built-in DOM APIs.
     */ let SANITIZE_DOM = true;
        /* Achieve full DOM Clobbering protection by isolating the namespace of named
     * properties and JS variables, mitigating attacks that abuse the HTML/DOM spec rules.
     *
     * HTML/DOM spec rules that enable DOM Clobbering:
     *   - Named Access on Window (§7.3.3)
     *   - DOM Tree Accessors (§3.1.5)
     *   - Form Element Parent-Child Relations (§4.10.3)
     *   - Iframe srcdoc / Nested WindowProxies (§4.8.5)
     *   - HTMLCollection (§4.2.10.2)
     *
     * Namespace isolation is implemented by prefixing `id` and `name` attributes
     * with a constant string, i.e., `user-content-`
     */ let SANITIZE_NAMED_PROPS = false;
        const SANITIZE_NAMED_PROPS_PREFIX = 'user-content-';
        /* Keep element content when removing element? */ let KEEP_CONTENT = true;
        /* If a `Node` is passed to sanitize(), then performs sanitization in-place instead
     * of importing it into a new Document and returning a sanitized copy */ let IN_PLACE = false;
        /* Allow usage of profiles like html, svg and mathMl */ let USE_PROFILES = {};
        /* Tags to ignore content of when KEEP_CONTENT is true */ let FORBID_CONTENTS = null;
        const DEFAULT_FORBID_CONTENTS = addToSet({}, [
            'annotation-xml',
            'audio',
            'colgroup',
            'desc',
            'foreignobject',
            'head',
            'iframe',
            'math',
            'mi',
            'mn',
            'mo',
            'ms',
            'mtext',
            'noembed',
            'noframes',
            'noscript',
            'plaintext',
            'script',
            // <selectedcontent> mirrors the selected <option>'s subtree, cloned by
            // the UA (customizable <select>) — including any on* handlers — and the
            // engine re-mirrors synchronously whenever a removal changes which
            // option/selectedcontent is current, even inside DOMPurify's inert
            // DOMParser document. Hoisting its children on removal re-inserts a fresh
            // mirror target ahead of the walk, which the engine refills, looping
            // forever (DoS) and amplifying output. Dropping its content on removal
            // (rather than hoisting) breaks that cascade; the content is a duplicate
            // of the option, which is sanitized on its own. See campaign-3 F1/F6.
            'selectedcontent',
            'style',
            'svg',
            'template',
            'thead',
            'title',
            'video',
            'xmp'
        ]);
        /* Tags that are safe for data: URIs */ let DATA_URI_TAGS = null;
        const DEFAULT_DATA_URI_TAGS = addToSet({}, [
            'audio',
            'video',
            'img',
            'source',
            'image',
            'track'
        ]);
        /* Attributes safe for values like "javascript:" */ let URI_SAFE_ATTRIBUTES = null;
        const DEFAULT_URI_SAFE_ATTRIBUTES = addToSet({}, [
            'alt',
            'class',
            'for',
            'id',
            'label',
            'name',
            'pattern',
            'placeholder',
            'role',
            'summary',
            'title',
            'value',
            'style',
            'xmlns'
        ]);
        const MATHML_NAMESPACE = 'http://www.w3.org/1998/Math/MathML';
        const SVG_NAMESPACE = 'http://www.w3.org/2000/svg';
        const HTML_NAMESPACE = 'http://www.w3.org/1999/xhtml';
        /* Document namespace */ let NAMESPACE = HTML_NAMESPACE;
        let IS_EMPTY_INPUT = false;
        /* Allowed XHTML+XML namespaces */ let ALLOWED_NAMESPACES = null;
        const DEFAULT_ALLOWED_NAMESPACES = addToSet({}, [
            MATHML_NAMESPACE,
            SVG_NAMESPACE,
            HTML_NAMESPACE
        ], stringToString);
        const DEFAULT_MATHML_TEXT_INTEGRATION_POINTS = freeze([
            'mi',
            'mo',
            'mn',
            'ms',
            'mtext'
        ]);
        let MATHML_TEXT_INTEGRATION_POINTS = addToSet({}, DEFAULT_MATHML_TEXT_INTEGRATION_POINTS);
        const DEFAULT_HTML_INTEGRATION_POINTS = freeze([
            'annotation-xml'
        ]);
        let HTML_INTEGRATION_POINTS = addToSet({}, DEFAULT_HTML_INTEGRATION_POINTS);
        // Certain elements are allowed in both SVG and HTML
        // namespace. We need to specify them explicitly
        // so that they don't get erroneously deleted from
        // HTML namespace.
        const COMMON_SVG_AND_HTML_ELEMENTS = addToSet({}, [
            'title',
            'style',
            'font',
            'a',
            'script'
        ]);
        /* Parsing of strict XHTML documents */ let PARSER_MEDIA_TYPE = null;
        const SUPPORTED_PARSER_MEDIA_TYPES = [
            'application/xhtml+xml',
            'text/html'
        ];
        const DEFAULT_PARSER_MEDIA_TYPE = 'text/html';
        let transformCaseFunc = null;
        /* Keep a reference to config to pass to hooks */ let CONFIG = null;
        /* Ideally, do not touch anything below this line */ /* ______________________________________________ */ const formElement = document.createElement('form');
        const isRegexOrFunction = function isRegexOrFunction(testValue) {
            return testValue instanceof RegExp || testValue instanceof Function;
        };
        /**
     * _parseConfig
     *
     * @param cfg optional config literal
     */ // eslint-disable-next-line complexity
        const _parseConfig = function _parseConfig() {
            let cfg = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
            if (CONFIG && CONFIG === cfg) return;
            /* Shield configuration object from tampering */ if (!cfg || typeof cfg !== 'object') cfg = {};
            /* Shield configuration object from prototype pollution */ cfg = clone(cfg);
            PARSER_MEDIA_TYPE = // eslint-disable-next-line unicorn/prefer-includes
            SUPPORTED_PARSER_MEDIA_TYPES.indexOf(cfg.PARSER_MEDIA_TYPE) === -1 ? DEFAULT_PARSER_MEDIA_TYPE : cfg.PARSER_MEDIA_TYPE;
            // HTML tags and attributes are not case-sensitive, converting to lowercase. Keeping XHTML as is.
            transformCaseFunc = PARSER_MEDIA_TYPE === 'application/xhtml+xml' ? stringToString : stringToLowerCase;
            /* Set configuration parameters */ ALLOWED_TAGS = _resolveSetOption(cfg, 'ALLOWED_TAGS', DEFAULT_ALLOWED_TAGS, {
                transform: transformCaseFunc
            });
            ALLOWED_ATTR = _resolveSetOption(cfg, 'ALLOWED_ATTR', DEFAULT_ALLOWED_ATTR, {
                transform: transformCaseFunc
            });
            ALLOWED_NAMESPACES = _resolveSetOption(cfg, 'ALLOWED_NAMESPACES', DEFAULT_ALLOWED_NAMESPACES, {
                transform: stringToString
            });
            URI_SAFE_ATTRIBUTES = _resolveSetOption(cfg, 'ADD_URI_SAFE_ATTR', DEFAULT_URI_SAFE_ATTRIBUTES, {
                transform: transformCaseFunc,
                base: DEFAULT_URI_SAFE_ATTRIBUTES
            });
            DATA_URI_TAGS = _resolveSetOption(cfg, 'ADD_DATA_URI_TAGS', DEFAULT_DATA_URI_TAGS, {
                transform: transformCaseFunc,
                base: DEFAULT_DATA_URI_TAGS
            });
            FORBID_CONTENTS = _resolveSetOption(cfg, 'FORBID_CONTENTS', DEFAULT_FORBID_CONTENTS, {
                transform: transformCaseFunc
            });
            FORBID_TAGS = _resolveSetOption(cfg, 'FORBID_TAGS', clone({}), {
                transform: transformCaseFunc
            });
            FORBID_ATTR = _resolveSetOption(cfg, 'FORBID_ATTR', clone({}), {
                transform: transformCaseFunc
            });
            USE_PROFILES = objectHasOwnProperty(cfg, 'USE_PROFILES') ? cfg.USE_PROFILES && typeof cfg.USE_PROFILES === 'object' ? clone(cfg.USE_PROFILES) : cfg.USE_PROFILES : false;
            ALLOW_ARIA_ATTR = cfg.ALLOW_ARIA_ATTR !== false; // Default true
            ALLOW_DATA_ATTR = cfg.ALLOW_DATA_ATTR !== false; // Default true
            ALLOW_UNKNOWN_PROTOCOLS = cfg.ALLOW_UNKNOWN_PROTOCOLS || false; // Default false
            ALLOW_SELF_CLOSE_IN_ATTR = cfg.ALLOW_SELF_CLOSE_IN_ATTR !== false; // Default true
            SAFE_FOR_TEMPLATES = cfg.SAFE_FOR_TEMPLATES || false; // Default false
            SAFE_FOR_XML = cfg.SAFE_FOR_XML !== false; // Default true
            WHOLE_DOCUMENT = cfg.WHOLE_DOCUMENT || false; // Default false
            RETURN_DOM = cfg.RETURN_DOM || false; // Default false
            RETURN_DOM_FRAGMENT = cfg.RETURN_DOM_FRAGMENT || false; // Default false
            RETURN_TRUSTED_TYPE = cfg.RETURN_TRUSTED_TYPE || false; // Default false
            FORCE_BODY = cfg.FORCE_BODY || false; // Default false
            SANITIZE_DOM = cfg.SANITIZE_DOM !== false; // Default true
            SANITIZE_NAMED_PROPS = cfg.SANITIZE_NAMED_PROPS || false; // Default false
            KEEP_CONTENT = cfg.KEEP_CONTENT !== false; // Default true
            IN_PLACE = cfg.IN_PLACE || false; // Default false
            IS_ALLOWED_URI$1 = isRegex(cfg.ALLOWED_URI_REGEXP) ? cfg.ALLOWED_URI_REGEXP : IS_ALLOWED_URI; // Default regexp
            NAMESPACE = typeof cfg.NAMESPACE === 'string' ? cfg.NAMESPACE : HTML_NAMESPACE; // Default HTML namespace
            MATHML_TEXT_INTEGRATION_POINTS = objectHasOwnProperty(cfg, 'MATHML_TEXT_INTEGRATION_POINTS') && cfg.MATHML_TEXT_INTEGRATION_POINTS && typeof cfg.MATHML_TEXT_INTEGRATION_POINTS === 'object' ? clone(cfg.MATHML_TEXT_INTEGRATION_POINTS) : addToSet({}, DEFAULT_MATHML_TEXT_INTEGRATION_POINTS); // Default built-in map
            HTML_INTEGRATION_POINTS = objectHasOwnProperty(cfg, 'HTML_INTEGRATION_POINTS') && cfg.HTML_INTEGRATION_POINTS && typeof cfg.HTML_INTEGRATION_POINTS === 'object' ? clone(cfg.HTML_INTEGRATION_POINTS) : addToSet({}, DEFAULT_HTML_INTEGRATION_POINTS); // Default built-in map
            const customElementHandling = objectHasOwnProperty(cfg, 'CUSTOM_ELEMENT_HANDLING') && cfg.CUSTOM_ELEMENT_HANDLING && typeof cfg.CUSTOM_ELEMENT_HANDLING === 'object' ? clone(cfg.CUSTOM_ELEMENT_HANDLING) : create(null);
            CUSTOM_ELEMENT_HANDLING = create(null);
            if (objectHasOwnProperty(customElementHandling, 'tagNameCheck') && isRegexOrFunction(customElementHandling.tagNameCheck)) CUSTOM_ELEMENT_HANDLING.tagNameCheck = customElementHandling.tagNameCheck; // Default undefined
            if (objectHasOwnProperty(customElementHandling, 'attributeNameCheck') && isRegexOrFunction(customElementHandling.attributeNameCheck)) CUSTOM_ELEMENT_HANDLING.attributeNameCheck = customElementHandling.attributeNameCheck; // Default undefined
            if (objectHasOwnProperty(customElementHandling, 'allowCustomizedBuiltInElements') && typeof customElementHandling.allowCustomizedBuiltInElements === 'boolean') CUSTOM_ELEMENT_HANDLING.allowCustomizedBuiltInElements = customElementHandling.allowCustomizedBuiltInElements; // Default undefined
            seal(CUSTOM_ELEMENT_HANDLING);
            if (SAFE_FOR_TEMPLATES) ALLOW_DATA_ATTR = false;
            if (RETURN_DOM_FRAGMENT) RETURN_DOM = true;
            /* Parse profile info */ if (USE_PROFILES) {
                ALLOWED_TAGS = addToSet({}, text);
                ALLOWED_ATTR = create(null);
                if (USE_PROFILES.html === true) {
                    addToSet(ALLOWED_TAGS, html$1);
                    addToSet(ALLOWED_ATTR, html);
                }
                if (USE_PROFILES.svg === true) {
                    addToSet(ALLOWED_TAGS, svg$1);
                    addToSet(ALLOWED_ATTR, svg);
                    addToSet(ALLOWED_ATTR, xml);
                }
                if (USE_PROFILES.svgFilters === true) {
                    addToSet(ALLOWED_TAGS, svgFilters);
                    addToSet(ALLOWED_ATTR, svg);
                    addToSet(ALLOWED_ATTR, xml);
                }
                if (USE_PROFILES.mathMl === true) {
                    addToSet(ALLOWED_TAGS, mathMl$1);
                    addToSet(ALLOWED_ATTR, mathMl);
                    addToSet(ALLOWED_ATTR, xml);
                }
            }
            /* Always reset function-based ADD_TAGS / ADD_ATTR checks to prevent
       * leaking across calls when switching from function to array config */ EXTRA_ELEMENT_HANDLING.tagCheck = null;
            EXTRA_ELEMENT_HANDLING.attributeCheck = null;
            /* Merge configuration parameters */ if (objectHasOwnProperty(cfg, 'ADD_TAGS')) {
                if (typeof cfg.ADD_TAGS === 'function') EXTRA_ELEMENT_HANDLING.tagCheck = cfg.ADD_TAGS;
                else if (arrayIsArray(cfg.ADD_TAGS)) {
                    if (ALLOWED_TAGS === DEFAULT_ALLOWED_TAGS) ALLOWED_TAGS = clone(ALLOWED_TAGS);
                    addToSet(ALLOWED_TAGS, cfg.ADD_TAGS, transformCaseFunc);
                }
            }
            if (objectHasOwnProperty(cfg, 'ADD_ATTR')) {
                if (typeof cfg.ADD_ATTR === 'function') EXTRA_ELEMENT_HANDLING.attributeCheck = cfg.ADD_ATTR;
                else if (arrayIsArray(cfg.ADD_ATTR)) {
                    if (ALLOWED_ATTR === DEFAULT_ALLOWED_ATTR) ALLOWED_ATTR = clone(ALLOWED_ATTR);
                    addToSet(ALLOWED_ATTR, cfg.ADD_ATTR, transformCaseFunc);
                }
            }
            if (objectHasOwnProperty(cfg, 'ADD_URI_SAFE_ATTR') && arrayIsArray(cfg.ADD_URI_SAFE_ATTR)) addToSet(URI_SAFE_ATTRIBUTES, cfg.ADD_URI_SAFE_ATTR, transformCaseFunc);
            if (objectHasOwnProperty(cfg, 'FORBID_CONTENTS') && arrayIsArray(cfg.FORBID_CONTENTS)) {
                if (FORBID_CONTENTS === DEFAULT_FORBID_CONTENTS) FORBID_CONTENTS = clone(FORBID_CONTENTS);
                addToSet(FORBID_CONTENTS, cfg.FORBID_CONTENTS, transformCaseFunc);
            }
            if (objectHasOwnProperty(cfg, 'ADD_FORBID_CONTENTS') && arrayIsArray(cfg.ADD_FORBID_CONTENTS)) {
                if (FORBID_CONTENTS === DEFAULT_FORBID_CONTENTS) FORBID_CONTENTS = clone(FORBID_CONTENTS);
                addToSet(FORBID_CONTENTS, cfg.ADD_FORBID_CONTENTS, transformCaseFunc);
            }
            /* Add #text in case KEEP_CONTENT is set to true */ if (KEEP_CONTENT) ALLOWED_TAGS['#text'] = true;
            /* Add html, head and body to ALLOWED_TAGS in case WHOLE_DOCUMENT is true */ if (WHOLE_DOCUMENT) addToSet(ALLOWED_TAGS, [
                'html',
                'head',
                'body'
            ]);
            /* Add tbody to ALLOWED_TAGS in case tables are permitted, see #286, #365 */ if (ALLOWED_TAGS.table) {
                addToSet(ALLOWED_TAGS, [
                    'tbody'
                ]);
                delete FORBID_TAGS.tbody;
            }
            // Re-derive the active Trusted Types policy from this configuration on
            // every parse. The active policy must never be sticky closure state that
            // outlives the config that set it: a caller-supplied policy left in place
            // after `clearConfig()` — or after a later call that supplied none, or
            // `TRUSTED_TYPES_POLICY: null` — could sign a subsequent "default"
            // `RETURN_TRUSTED_TYPE` result with a foreign, possibly unsafe policy.
            // See GHSA-vxr8-fq34-vvx9.
            if (cfg.TRUSTED_TYPES_POLICY) {
                if (typeof cfg.TRUSTED_TYPES_POLICY.createHTML !== 'function') throw typeErrorCreate('TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.');
                if (typeof cfg.TRUSTED_TYPES_POLICY.createScriptURL !== 'function') throw typeErrorCreate('TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.');
                // A caller-supplied policy applies to this configuration only.
                const previousTrustedTypesPolicy = trustedTypesPolicy;
                trustedTypesPolicy = cfg.TRUSTED_TYPES_POLICY;
                // Sign local variables required by `sanitize`. If the supplied policy's
                // `createHTML` is circular (i.e. it calls `DOMPurify.sanitize`), this
                // throws via the re-entrancy guard. Restore the previous policy first so
                // the instance is not left in a poisoned state. See #1422.
                try {
                    emptyHTML = _createTrustedHTML('');
                } catch (error) {
                    trustedTypesPolicy = previousTrustedTypesPolicy;
                    throw error;
                }
            } else if (cfg.TRUSTED_TYPES_POLICY === null) {
                // Explicit opt-out for this call: perform no Trusted Types signing and
                // create nothing (so a strict `trusted-types` CSP that disallows a
                // `dompurify` policy can still call `sanitize` from inside its own
                // policy — see #1422). Resetting to `undefined` rather than a sticky
                // `null` also drops any previously retained caller policy, so it cannot
                // resurface on a later call, while still allowing the next config-less
                // call to restore the internal default policy. See GHSA-vxr8-fq34-vvx9.
                trustedTypesPolicy = undefined;
                emptyHTML = '';
            } else {
                // No policy supplied: keep the currently active policy if one is set — a
                // previously supplied policy is intentionally sticky across config-less
                // calls — otherwise fall back to the instance's own internal policy,
                // created at most once. (A policy supplied for a *single* call still
                // lingers by design; what must not linger is a policy whose configuration
                // has been torn down via `clearConfig()`, which restores the default.)
                if (trustedTypesPolicy === undefined) trustedTypesPolicy = _getDefaultTrustedTypesPolicy();
                // Sign internal variables only when a policy is active. A falsy policy
                // (Trusted Types unsupported, creation failed, or an explicit opt-out)
                // leaves `emptyHTML` as a plain string, so we never call `.createHTML` on
                // a non-policy and throw. See #1422.
                if (trustedTypesPolicy && typeof emptyHTML === 'string') emptyHTML = _createTrustedHTML('');
            }
            // Prevent further manipulation of configuration.
            // Not available in IE8, Safari 5, etc.
            if (freeze) freeze(cfg);
            CONFIG = cfg;
        };
        /* Keep track of all possible SVG and MathML tags
     * so that we can perform the namespace checks
     * correctly. */ const ALL_SVG_TAGS = addToSet({}, [
            ...svg$1,
            ...svgFilters,
            ...svgDisallowed
        ]);
        const ALL_MATHML_TAGS = addToSet({}, [
            ...mathMl$1,
            ...mathMlDisallowed
        ]);
        /**
     * Namespace rules for an element in the SVG namespace.
     *
     * @param tagName the element's lowercase tag name
     * @param parent the (possibly simulated) parent node
     * @param parentTagName the parent's lowercase tag name
     * @returns true if a spec-compliant parser could produce this element
     */ const _checkSvgNamespace = function _checkSvgNamespace(tagName, parent, parentTagName) {
            // The only way to switch from HTML namespace to SVG
            // is via <svg>. If it happens via any other tag, then
            // it should be killed.
            if (parent.namespaceURI === HTML_NAMESPACE) return tagName === 'svg';
            // The only way to switch from MathML to SVG is via <svg>
            // if the parent is either <annotation-xml> or a MathML
            // text integration point.
            if (parent.namespaceURI === MATHML_NAMESPACE) return tagName === 'svg' && (parentTagName === 'annotation-xml' || MATHML_TEXT_INTEGRATION_POINTS[parentTagName]);
            // We only allow elements that are defined in SVG
            // spec. All others are disallowed in SVG namespace.
            return Boolean(ALL_SVG_TAGS[tagName]);
        };
        /**
     * Namespace rules for an element in the MathML namespace.
     *
     * @param tagName the element's lowercase tag name
     * @param parent the (possibly simulated) parent node
     * @param parentTagName the parent's lowercase tag name
     * @returns true if a spec-compliant parser could produce this element
     */ const _checkMathMlNamespace = function _checkMathMlNamespace(tagName, parent, parentTagName) {
            // The only way to switch from HTML namespace to MathML
            // is via <math>. If it happens via any other tag, then
            // it should be killed.
            if (parent.namespaceURI === HTML_NAMESPACE) return tagName === 'math';
            // The only way to switch from SVG to MathML is via
            // <math> and HTML integration points
            if (parent.namespaceURI === SVG_NAMESPACE) return tagName === 'math' && HTML_INTEGRATION_POINTS[parentTagName];
            // We only allow elements that are defined in MathML
            // spec. All others are disallowed in MathML namespace.
            return Boolean(ALL_MATHML_TAGS[tagName]);
        };
        /**
     * Namespace rules for an element in the HTML namespace.
     *
     * @param tagName the element's lowercase tag name
     * @param parent the (possibly simulated) parent node
     * @param parentTagName the parent's lowercase tag name
     * @returns true if a spec-compliant parser could produce this element
     */ const _checkHtmlNamespace = function _checkHtmlNamespace(tagName, parent, parentTagName) {
            // The only way to switch from SVG to HTML is via
            // HTML integration points, and from MathML to HTML
            // is via MathML text integration points
            if (parent.namespaceURI === SVG_NAMESPACE && !HTML_INTEGRATION_POINTS[parentTagName]) return false;
            if (parent.namespaceURI === MATHML_NAMESPACE && !MATHML_TEXT_INTEGRATION_POINTS[parentTagName]) return false;
            // We disallow tags that are specific for MathML
            // or SVG and should never appear in HTML namespace
            return !ALL_MATHML_TAGS[tagName] && (COMMON_SVG_AND_HTML_ELEMENTS[tagName] || !ALL_SVG_TAGS[tagName]);
        };
        /**
     * @param element a DOM element whose namespace is being checked
     * @returns Return false if the element has a
     *  namespace that a spec-compliant parser would never
     *  return. Return true otherwise.
     */ const _checkValidNamespace = function _checkValidNamespace(element) {
            let parent = getParentNode(element);
            // In JSDOM, if we're inside shadow DOM, then parentNode
            // can be null. We just simulate parent in this case.
            if (!parent || !parent.tagName) parent = {
                namespaceURI: NAMESPACE,
                tagName: 'template'
            };
            const tagName = stringToLowerCase(element.tagName);
            const parentTagName = stringToLowerCase(parent.tagName);
            if (!ALLOWED_NAMESPACES[element.namespaceURI]) return false;
            if (element.namespaceURI === SVG_NAMESPACE) return _checkSvgNamespace(tagName, parent, parentTagName);
            if (element.namespaceURI === MATHML_NAMESPACE) return _checkMathMlNamespace(tagName, parent, parentTagName);
            if (element.namespaceURI === HTML_NAMESPACE) return _checkHtmlNamespace(tagName, parent, parentTagName);
            // For XHTML and XML documents that support custom namespaces
            if (PARSER_MEDIA_TYPE === 'application/xhtml+xml' && ALLOWED_NAMESPACES[element.namespaceURI]) return true;
            // The code should never reach this place (this means
            // that the element somehow got namespace that is not
            // HTML, SVG, MathML or allowed via ALLOWED_NAMESPACES).
            // Return false just in case.
            return false;
        };
        /**
     * _forceRemove
     *
     * @param node a DOM node
     */ const _forceRemove = function _forceRemove(node) {
            arrayPush(DOMPurify.removed, {
                element: node
            });
            try {
                // eslint-disable-next-line unicorn/prefer-dom-node-remove
                getParentNode(node).removeChild(node);
            } catch (_) {
                /* The normal detach failed — this is reached for a parentless node
           (getParentNode() is null, so .removeChild throws). Element.prototype
           .remove() is itself a spec no-op on a parentless node, so a recorded
           "removal" would otherwise hand the caller back an intact,
           payload-bearing node (e.g. a detached IN_PLACE root the mXSS canary or
           the style-with-element-child rule decided to kill). Fail closed by
           throwing — exactly as a clobbered root does at the IN_PLACE entry —
           rather than trying to "neutralize" the node via its own methods.
           Neutralizing would mean calling getAttributeNames()/removeAttribute()
           on the node, both of which a <form> root can clobber via a named child
           (and _isClobbered does not even probe getAttributeNames), so the
           neutralize step could itself be silently defeated, leaving the payload
           intact. A throw touches only the cached, clobber-safe remove() and
           getParentNode(). Generalizes GHSA-r47g-fvhr-h676 (clobbered-form root)
           to every root-kill reason. REPORT-3.
                  This lives inside the catch, so it never fires for a normally-removed
           in-tree node: those have a parent, removeChild() succeeds, and the
           catch is not entered. Only a kept (parentless) root reaches here. */ remove(node);
                if (!getParentNode(node)) throw typeErrorCreate("a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place");
            }
        };
        /**
     * _neutralizeRoot
     *
     * Fail-closed teardown of an in-place root after the sanitize walk aborts
     * (campaign-3 F2). An internal throw mid-walk — e.g. a page-registered
     * custom element's reaction detaches a node so `_forceRemove`'s deliberate
     * parentless guard throws, or any other re-entrant engine mutation — would
     * otherwise leave the caller's *live* tree half-sanitized, with everything
     * after the abort point still carrying its handlers. There is no safe way
     * to resume the walk (the tree mutated under us), so we strip the root bare:
     * remove every child and every attribute, then let the caller's catch see
     * the original error. Clobber-safe (cached `remove`/`childNodes`/`attributes`
     * getters; the root was already clobber-pre-flighted at the IN_PLACE entry).
     *
     * @param root the in-place root to empty
     */ const _neutralizeRoot = function _neutralizeRoot(root) {
            const childNodes = getChildNodes(root);
            if (childNodes) {
                const snapshot = [];
                arrayForEach(childNodes, (child)=>{
                    arrayPush(snapshot, child);
                });
                arrayForEach(snapshot, (child)=>{
                    try {
                        remove(child);
                    } catch (_) {
                    /* Best-effort teardown; a still-attached child is handled below */ }
                });
            }
            const attributes = getAttributes(root);
            if (attributes) for(let i = attributes.length - 1; i >= 0; --i){
                const attribute = attributes[i];
                const name = attribute && attribute.name;
                if (typeof name === 'string') try {
                    root.removeAttribute(name);
                } catch (_) {
                /* Clobbered removeAttribute — ignore (fail-closed best effort) */ }
            }
        };
        /**
     * _removeAttribute
     *
     * @param name an Attribute name
     * @param element a DOM node
     */ const _removeAttribute = function _removeAttribute(name, element) {
            try {
                arrayPush(DOMPurify.removed, {
                    attribute: element.getAttributeNode(name),
                    from: element
                });
            } catch (_) {
                arrayPush(DOMPurify.removed, {
                    attribute: null,
                    from: element
                });
            }
            element.removeAttribute(name);
            // We void attribute values for unremovable "is" attributes
            if (name === 'is') {
                if (RETURN_DOM || RETURN_DOM_FRAGMENT) try {
                    _forceRemove(element);
                } catch (_) {}
                else try {
                    element.setAttribute(name, '');
                } catch (_) {}
            }
        };
        /**
     * _stripDisallowedAttributes
     *
     * Removes every attribute the active configuration does not allow from a
     * single element, using the same allowlist as the main attribute pass (so
     * `on*` handlers go, but no `/^on/` blocklist is introduced). Used only to
     * neutralise nodes that are being discarded from an in-place tree.
     *
     * @param element the element to strip
     */ const _stripDisallowedAttributes = function _stripDisallowedAttributes(element) {
            const attributes = getAttributes(element);
            if (!attributes) return;
            for(let i = attributes.length - 1; i >= 0; --i){
                const attribute = attributes[i];
                const name = attribute && attribute.name;
                if (typeof name !== 'string' || ALLOWED_ATTR[transformCaseFunc(name)]) continue;
                try {
                    element.removeAttribute(name);
                } catch (_) {
                /* Clobbered removeAttribute on a doomed node — ignore */ }
            }
        };
        /**
     * _neutralizeSubtree
     *
     * Completes the audit-5 F1 fix across every removal path. The KEEP_CONTENT
     * move-hoist neutralises only disallowed-tag removals; clobber, mXSS-canary,
     * namespace, comment, processing-instruction and KEEP_CONTENT:false removals
     * all drop their subtree wholesale via `_forceRemove`. On the IN_PLACE path
     * those dropped nodes are detached from the caller's LIVE tree but a
     * handler-bearing original among them (an `<img onerror>`/`<video>` that was
     * loading) keeps its queued resource event, which fires in page scope after
     * sanitize returns. This walks a removed subtree and strips every attribute
     * the active configuration does not allow — so `on*` handlers are cancelled
     * through the SAME allowlist that governs kept nodes, not a separate `/^on/`
     * blocklist. Run synchronously before sanitize returns, i.e. before any
     * queued event can fire. Hook-free by design: these nodes leave the output,
     * so firing attribute hooks for them would be surprising. Clobber-safe reads;
     * a doomed clobbered node may shadow `removeAttribute` (its own attributes are
     * irrelevant — it is discarded — while its non-clobbered descendants, e.g.
     * the `<img>`, are reached and scrubbed).
     *
     * @param root the root of a removed subtree to neutralise
     */ const _neutralizeSubtree = function _neutralizeSubtree(root) {
            const stack = [
                root
            ];
            while(stack.length > 0){
                const node = stack.pop();
                const nodeType = getNodeType ? getNodeType(node) : node.nodeType;
                if (nodeType === NODE_TYPE.element) _stripDisallowedAttributes(node);
                const childNodes = getChildNodes(node);
                if (childNodes) for(let i = childNodes.length - 1; i >= 0; --i)stack.push(childNodes[i]);
            }
        };
        /**
     * _initDocument
     *
     * @param dirty - a string of dirty markup
     * @return a DOM, filled with the dirty markup
     */ const _initDocument = function _initDocument(dirty) {
            /* Create a HTML document */ let doc = null;
            let leadingWhitespace = null;
            if (FORCE_BODY) dirty = '<remove></remove>' + dirty;
            else {
                /* If FORCE_BODY isn't used, leading whitespace needs to be preserved manually */ const matches = stringMatch(dirty, /^[\r\n\t ]+/);
                leadingWhitespace = matches && matches[0];
            }
            if (PARSER_MEDIA_TYPE === 'application/xhtml+xml' && NAMESPACE === HTML_NAMESPACE) // Root of XHTML doc must contain xmlns declaration (see https://www.w3.org/TR/xhtml1/normative.html#strict)
            dirty = '<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>' + dirty + '</body></html>';
            const dirtyPayload = trustedTypesPolicy ? _createTrustedHTML(dirty) : dirty;
            /*
       * Use the DOMParser API by default, fallback later if needs be
       * DOMParser not work for svg when has multiple root element.
       */ if (NAMESPACE === HTML_NAMESPACE) try {
                doc = new DOMParser().parseFromString(dirtyPayload, PARSER_MEDIA_TYPE);
            } catch (_) {}
            /* Use createHTMLDocument in case DOMParser is not available */ if (!doc || !doc.documentElement) {
                doc = implementation.createDocument(NAMESPACE, 'template', null);
                try {
                    doc.documentElement.innerHTML = IS_EMPTY_INPUT ? emptyHTML : dirtyPayload;
                } catch (_) {
                // Syntax error if dirtyPayload is invalid xml
                }
            }
            const body = doc.body || doc.documentElement;
            if (dirty && leadingWhitespace) body.insertBefore(document.createTextNode(leadingWhitespace), body.childNodes[0] || null);
            /* Work on whole document or just its body */ if (NAMESPACE === HTML_NAMESPACE) return getElementsByTagName.call(doc, WHOLE_DOCUMENT ? 'html' : 'body')[0];
            return WHOLE_DOCUMENT ? doc.documentElement : body;
        };
        /**
     * Creates a NodeIterator object that you can use to traverse filtered lists of nodes or elements in a document.
     *
     * @param root The root element or node to start traversing on.
     * @return The created NodeIterator
     */ const _createNodeIterator = function _createNodeIterator(root) {
            return createNodeIterator.call(root.ownerDocument || root, root, // eslint-disable-next-line no-bitwise
            NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_COMMENT | NodeFilter.SHOW_TEXT | NodeFilter.SHOW_PROCESSING_INSTRUCTION | NodeFilter.SHOW_CDATA_SECTION, null);
        };
        /**
     * Replace template expression syntax (mustache, ERB, template
     * literal) with a space; shared by all SAFE_FOR_TEMPLATES scrub
     * sites. Order matters: mustache, then ERB, then template literal.
     *
     * @param value the string to scrub
     * @returns the scrubbed string
     */ const _stripTemplateExpressions = function _stripTemplateExpressions(value) {
            value = stringReplace(value, MUSTACHE_EXPR$1, ' ');
            value = stringReplace(value, ERB_EXPR$1, ' ');
            value = stringReplace(value, TMPLIT_EXPR$1, ' ');
            return value;
        };
        /**
     * Strip template-engine expressions ({{...}}, ${...}, <%...%>) from the
     * character data of an element subtree. Used as the final safety net for
     * SAFE_FOR_TEMPLATES on every DOM-returning code path so that expressions
     * which only form after text-node normalization (e.g. fragments split across
     * stripped elements) cannot survive into a template-evaluating framework.
     *
     * Walks text/comment/CDATA/processing-instruction nodes and mutates `.data`
     * in place rather than round-tripping through innerHTML. This preserves
     * descendant node references (important for IN_PLACE callers), avoids a
     * serialize/reparse cycle, and reads literal character data — which means
     * `<%...%>` in text content matches the ERB regex against its real bytes
     * instead of the HTML-entity-escaped form innerHTML would produce.
     *
     * Attribute values are not visited here; SAFE_FOR_TEMPLATES handling for
     * attributes is performed during the per-node `_sanitizeAttributes` pass.
     *
     * @param node The root element whose character data should be scrubbed.
     */ const _scrubTemplateExpressions2 = function _scrubTemplateExpressions(node) {
            var _node$querySelectorAl;
            node.normalize();
            const walker = createNodeIterator.call(node.ownerDocument || node, node, // eslint-disable-next-line no-bitwise
            NodeFilter.SHOW_TEXT | NodeFilter.SHOW_COMMENT | NodeFilter.SHOW_CDATA_SECTION | NodeFilter.SHOW_PROCESSING_INSTRUCTION, null);
            let currentNode = walker.nextNode();
            while(currentNode){
                currentNode.data = _stripTemplateExpressions(currentNode.data);
                currentNode = walker.nextNode();
            }
            // NodeIterator does not descend into <template>.content per the DOM spec,
            // so we must explicitly recurse into each template's content fragment,
            // mirroring the approach used by _sanitizeShadowDOM.
            const templates = (_node$querySelectorAl = node.querySelectorAll) === null || _node$querySelectorAl === void 0 ? void 0 : _node$querySelectorAl.call(node, 'template');
            if (templates) arrayForEach(templates, (tmpl)=>{
                if (_isDocumentFragment(tmpl.content)) _scrubTemplateExpressions2(tmpl.content);
            });
        };
        /**
     * _isClobbered
     *
     * Detect DOM-clobbering on HTMLFormElement nodes. Form is the only HTML
     * interface with [LegacyOverrideBuiltIns]; a descendant element with a
     * `name` attribute matching a prototype property shadows that property
     * on direct reads. We use this check at the IN_PLACE entry-point and
     * during attribute sanitization to refuse clobbered forms.
     *
     * @param element element to check for clobbering attacks
     * @return true if clobbered, false if safe
     */ const _isClobbered = function _isClobbered(element) {
            // Realm-independent tag-name probe. If we can't determine the tag
            // name at all, we can't reason about clobbering — return false
            // (the caller's other defences still apply).
            const realTagName = getNodeName ? getNodeName(element) : null;
            if (typeof realTagName !== 'string') return false;
            if (transformCaseFunc(realTagName) !== 'form') return false;
            return typeof element.nodeName !== 'string' || typeof element.textContent !== 'string' || typeof element.removeChild !== 'function' || // Realm-safe NamedNodeMap detection: equality against the cached
            // prototype getter. Clobbered .attributes (e.g. <input name="attributes">)
            // makes the direct read diverge from the cached read; a clean form
            // (same-realm OR foreign-realm) has both reads pointing at the same
            // canonical NamedNodeMap.
            element.attributes !== getAttributes(element) || typeof element.removeAttribute !== 'function' || typeof element.setAttribute !== 'function' || typeof element.namespaceURI !== 'string' || typeof element.insertBefore !== 'function' || typeof element.hasChildNodes !== 'function' || // NodeType clobbering probe. Cached Node.prototype.nodeType getter
            // returns the integer 1 for any Element regardless of realm; direct
            // read on a clobbered form (e.g. <input name="nodeType">) returns
            // the named child element. Cheap addition — nodeType is read from
            // an internal slot, no serialization cost — and removes a residual
            // clobbering surface used by several mXSS / PI / comment branches
            // in _sanitizeElements that compare currentNode.nodeType directly.
            element.nodeType !== getNodeType(element) || // HTMLFormElement has [LegacyOverrideBuiltIns]: a descendant named
            // "childNodes" shadows the prototype getter. Direct reads of
            // form.childNodes from a clobbered form return the named child
            // instead of the real NodeList, so any walk that reads it directly
            // skips the form's real children. Compare the direct read to the
            // cached Node.prototype getter — when the form's named-property
            // getter intercepts the read, the two values differ and we flag
            // the form. This catches every clobbering child type (input,
            // select, etc.) regardless of whether the named child happens to
            // carry a numeric .length, which a typeof-based probe would miss
            // (e.g. HTMLSelectElement.length is a defined unsigned-long).
            element.childNodes !== getChildNodes(element);
        };
        /**
     * Checks whether the given value is a DocumentFragment from any realm.
     *
     * The realm-independent replacement reads `nodeType` through the cached
     * Node.prototype getter and compares to the DOCUMENT_FRAGMENT_NODE
     * constant (11). nodeType is a numeric value resolved from the node's
     * internal slot, identical across realms for the same kind of node.
     *
     * @param value object to check
     * @return true if value is a DocumentFragment-shaped node from any realm
     */ const _isDocumentFragment = function _isDocumentFragment(value) {
            if (!getNodeType || typeof value !== 'object' || value === null) return false;
            try {
                return getNodeType(value) === NODE_TYPE.documentFragment;
            } catch (_) {
                return false;
            }
        };
        /**
     * Checks whether the given object is a DOM node, including nodes that
     * originate from a different window/realm (e.g. an iframe's
     * contentDocument). The previous `value instanceof Node` check was
     * realm-bound: nodes from a different window failed it, causing
     * sanitize() to silently stringify them and reset IN_PLACE to false,
     * returning the original node unsanitized. See GHSA-4w3q-35jp-p934.
     *
     * @param value object to check whether it's a DOM node
     * @return true if value is a DOM node from any realm
     */ const _isNode = function _isNode(value) {
            if (!getNodeType || typeof value !== 'object' || value === null) return false;
            try {
                return typeof getNodeType(value) === 'number';
            } catch (_) {
                return false;
            }
        };
        function _executeHooks(hooks, currentNode, data) {
            if (hooks.length === 0) return;
            arrayForEach(hooks, (hook)=>{
                hook.call(DOMPurify, currentNode, data, CONFIG);
            });
        }
        /**
     * Structural-threat checks that condemn a node regardless of the
     * allowlists: mXSS via namespace confusion, risky CSS construction,
     * processing instructions, markup-bearing comments. Pure predicate;
     * the caller removes. Check order is load-bearing.
     *
     * @param currentNode the node to inspect
     * @param tagName the node's transformCaseFunc'd tag name
     * @return true if the node must be removed
     */ const _isUnsafeNode = function _isUnsafeNode(currentNode, tagName) {
            /* Detect mXSS attempts abusing namespace confusion */ if (SAFE_FOR_XML && currentNode.hasChildNodes() && !_isNode(currentNode.firstElementChild) && regExpTest(ELEMENT_MARKUP_PROBE, currentNode.textContent) && regExpTest(ELEMENT_MARKUP_PROBE, currentNode.innerHTML)) return true;
            /* Remove risky CSS construction leading to mXSS */ if (SAFE_FOR_XML && currentNode.namespaceURI === HTML_NAMESPACE && tagName === 'style' && _isNode(currentNode.firstElementChild)) return true;
            /* Remove any occurrence of processing instructions */ if (currentNode.nodeType === NODE_TYPE.processingInstruction) return true;
            /* Remove any kind of possibly harmful comments */ if (SAFE_FOR_XML && currentNode.nodeType === NODE_TYPE.comment && regExpTest(COMMENT_MARKUP_PROBE, currentNode.data)) return true;
            return false;
        };
        /**
     * Handle a node whose tag is forbidden or not allowlisted: keep
     * allowed custom elements (false return exits _sanitizeElements
     * early - namespace/fallback checks and the afterSanitizeElements
     * hook are intentionally skipped for kept custom elements), else
     * hoist content per KEEP_CONTENT and remove.
     *
     * @param currentNode the disallowed node
     * @param tagName the node's transformCaseFunc'd tag name
     * @return true if the node was removed, false if kept
     */ const _sanitizeDisallowedNode = function _sanitizeDisallowedNode(currentNode, tagName) {
            /* Check if we have a custom element to handle */ if (!FORBID_TAGS[tagName] && _isBasicCustomElement(tagName)) {
                if (CUSTOM_ELEMENT_HANDLING.tagNameCheck instanceof RegExp && regExpTest(CUSTOM_ELEMENT_HANDLING.tagNameCheck, tagName)) return false;
                if (CUSTOM_ELEMENT_HANDLING.tagNameCheck instanceof Function && CUSTOM_ELEMENT_HANDLING.tagNameCheck(tagName)) return false;
            }
            /* Keep content except for bad-listed elements.
           Use the cached prototype getters exclusively — the previous code
           had `|| currentNode.parentNode` / `|| currentNode.childNodes`
           fallbacks, but the cached getters always return the canonical
           value (or null for a real parent-less node), so the fallback
           path was dead in safe cases and a clobbering surface in unsafe
           ones. Falsy cached results stay falsy; the `if (childNodes &&
           parentNode)` check already gates correctly. */ if (KEEP_CONTENT && !FORBID_CONTENTS[tagName]) {
                const parentNode = getParentNode(currentNode);
                const childNodes = getChildNodes(currentNode);
                if (childNodes && parentNode) {
                    const childCount = childNodes.length;
                    /* In-place: hoist the *original* children so the iterator visits
               and sanitises them through the same allowlist pass as every other
               node. The caller built the tree in the live document, so the
               originals carry already-queued resource events (`<img onerror>`,
               `<video>`/`<audio>` error, lazy/`onload`, …); cloning would leave
               those originals detached but still armed, firing in page scope
               while the returned tree looked clean. Moving is safe in-place: the
               root is pre-validated as an allowed tag and so is never the node
               being removed, which keeps `parentNode` inside the iterator root
               and the relocated child inside the serialised tree.
                        Otherwise (string / DOM-copy paths): clone. The iterator is rooted
               at — and the result serialised from — `body`, so a restrictive
               ALLOWED_TAGS that removes `body` itself must leave its content in
               place, which only cloning does; and those paths parse into an
               inert document, so their discarded originals never had a queued
               event to neutralise.
                        `childNodes` is live; a tail-to-head walk keeps `childNodes[i]`
               valid whether we move (drops the trailing entry) or clone (leaves
               the list intact). */ for(let i = childCount - 1; i >= 0; --i){
                        const hoisted = IN_PLACE ? childNodes[i] : cloneNode(childNodes[i], true);
                        parentNode.insertBefore(hoisted, getNextSibling(currentNode));
                    }
                }
            }
            _forceRemove(currentNode);
            return true;
        };
        /**
     * _sanitizeElements
     *
     * @protect nodeName
     * @protect textContent
     * @protect removeChild
     * @param currentNode to check for permission to exist
     * @return true if node was killed, false if left alive
     */ const _sanitizeElements = function _sanitizeElements(currentNode) {
            /* Execute a hook if present */ _executeHooks(hooks.beforeSanitizeElements, currentNode, null);
            /* Check if element is clobbered or can clobber */ if (_isClobbered(currentNode)) {
                _forceRemove(currentNode);
                return true;
            }
            /* Now let's check the element's type and name */ const tagName = transformCaseFunc(getNodeName ? getNodeName(currentNode) : currentNode.nodeName);
            /* Execute a hook if present */ _executeHooks(hooks.uponSanitizeElement, currentNode, {
                tagName,
                allowedTags: ALLOWED_TAGS
            });
            /* Remove mXSS vectors, processing instructions and risky comments */ if (_isUnsafeNode(currentNode, tagName)) {
                _forceRemove(currentNode);
                return true;
            }
            /* Remove element if anything forbids its presence */ if (FORBID_TAGS[tagName] || !(EXTRA_ELEMENT_HANDLING.tagCheck instanceof Function && EXTRA_ELEMENT_HANDLING.tagCheck(tagName)) && !ALLOWED_TAGS[tagName]) return _sanitizeDisallowedNode(currentNode, tagName);
            /* Check whether element has a valid namespace.
         Realm-safe check (GHSA-hpcv-96wg-7vj8): use the cached Node.prototype
         nodeType getter rather than `instanceof Element`, which is realm-
         bound and short-circuits to false for any node minted in a different
         realm — letting a foreign-realm element with a forbidden namespace
         slip past the namespace check entirely. */ const nt = getNodeType ? getNodeType(currentNode) : currentNode.nodeType;
            if (nt === NODE_TYPE.element && !_checkValidNamespace(currentNode)) {
                _forceRemove(currentNode);
                return true;
            }
            /* Make sure that older browsers don't get fallback-tag mXSS */ if ((tagName === 'noscript' || tagName === 'noembed' || tagName === 'noframes') && regExpTest(FALLBACK_TAG_CLOSE, currentNode.innerHTML)) {
                _forceRemove(currentNode);
                return true;
            }
            /* Sanitize element content to be template-safe */ if (SAFE_FOR_TEMPLATES && currentNode.nodeType === NODE_TYPE.text) {
                /* Get the element's text content */ const content = _stripTemplateExpressions(currentNode.textContent);
                if (currentNode.textContent !== content) {
                    arrayPush(DOMPurify.removed, {
                        element: currentNode.cloneNode()
                    });
                    currentNode.textContent = content;
                }
            }
            /* Execute a hook if present */ _executeHooks(hooks.afterSanitizeElements, currentNode, null);
            return false;
        };
        /**
     * _isValidAttribute
     *
     * @param lcTag Lowercase tag name of containing element.
     * @param lcName Lowercase attribute name.
     * @param value Attribute value.
     * @return Returns true if `value` is valid, otherwise false.
     */ // eslint-disable-next-line complexity
        const _isValidAttribute = function _isValidAttribute(lcTag, lcName, value) {
            /* FORBID_ATTR must always win, even if ADD_ATTR predicate would allow it */ if (FORBID_ATTR[lcName]) return false;
            /* Make sure attribute cannot clobber */ if (SANITIZE_DOM && (lcName === 'id' || lcName === 'name') && (value in document || value in formElement)) return false;
            const nameIsPermitted = ALLOWED_ATTR[lcName] || EXTRA_ELEMENT_HANDLING.attributeCheck instanceof Function && EXTRA_ELEMENT_HANDLING.attributeCheck(lcName, lcTag);
            /* Allow valid data-* attributes: At least one character after "-"
          (https://html.spec.whatwg.org/multipage/dom.html#embedding-custom-non-visible-data-with-the-data-*-attributes)
          XML-compatible (https://html.spec.whatwg.org/multipage/infrastructure.html#xml-compatible and http://www.w3.org/TR/xml/#d0e804)
          We don't need to check the value; it's always URI safe. */ if (ALLOW_DATA_ATTR && regExpTest(DATA_ATTR$1, lcName)) ;
            else if (ALLOW_ARIA_ATTR && regExpTest(ARIA_ATTR$1, lcName)) ;
            else if (!nameIsPermitted) {
                if (// First condition does a very basic check if a) it's basically a valid custom element tagname AND
                // b) if the tagName passes whatever the user has configured for CUSTOM_ELEMENT_HANDLING.tagNameCheck
                // and c) if the attribute name passes whatever the user has configured for CUSTOM_ELEMENT_HANDLING.attributeNameCheck
                _isBasicCustomElement(lcTag) && (CUSTOM_ELEMENT_HANDLING.tagNameCheck instanceof RegExp && regExpTest(CUSTOM_ELEMENT_HANDLING.tagNameCheck, lcTag) || CUSTOM_ELEMENT_HANDLING.tagNameCheck instanceof Function && CUSTOM_ELEMENT_HANDLING.tagNameCheck(lcTag)) && (CUSTOM_ELEMENT_HANDLING.attributeNameCheck instanceof RegExp && regExpTest(CUSTOM_ELEMENT_HANDLING.attributeNameCheck, lcName) || CUSTOM_ELEMENT_HANDLING.attributeNameCheck instanceof Function && CUSTOM_ELEMENT_HANDLING.attributeNameCheck(lcName, lcTag)) || // Alternative, second condition checks if it's an `is`-attribute, AND
                // the value passes whatever the user has configured for CUSTOM_ELEMENT_HANDLING.tagNameCheck
                lcName === 'is' && CUSTOM_ELEMENT_HANDLING.allowCustomizedBuiltInElements && (CUSTOM_ELEMENT_HANDLING.tagNameCheck instanceof RegExp && regExpTest(CUSTOM_ELEMENT_HANDLING.tagNameCheck, value) || CUSTOM_ELEMENT_HANDLING.tagNameCheck instanceof Function && CUSTOM_ELEMENT_HANDLING.tagNameCheck(value))) ;
                else return false;
            /* Check value is safe. First, is attr inert? If so, is safe */ } else if (URI_SAFE_ATTRIBUTES[lcName]) ;
            else if (regExpTest(IS_ALLOWED_URI$1, stringReplace(value, ATTR_WHITESPACE$1, ''))) ;
            else if ((lcName === 'src' || lcName === 'xlink:href' || lcName === 'href') && lcTag !== 'script' && stringIndexOf(value, 'data:') === 0 && DATA_URI_TAGS[lcTag]) ;
            else if (ALLOW_UNKNOWN_PROTOCOLS && !regExpTest(IS_SCRIPT_OR_DATA$1, stringReplace(value, ATTR_WHITESPACE$1, ''))) ;
            else if (value) return false;
            return true;
        };
        /* Names the HTML spec reserves from valid-custom-element-name; these must
     * never be treated as basic custom elements even when a permissive
     * CUSTOM_ELEMENT_HANDLING.tagNameCheck is configured. */ const RESERVED_CUSTOM_ELEMENT_NAMES = addToSet({}, [
            'annotation-xml',
            'color-profile',
            'font-face',
            'font-face-format',
            'font-face-name',
            'font-face-src',
            'font-face-uri',
            'missing-glyph'
        ]);
        /**
     * _isBasicCustomElement
     * checks if at least one dash is included in tagName, and it's not the first char
     * for more sophisticated checking see https://github.com/sindresorhus/validate-element-name
     *
     * @param tagName name of the tag of the node to sanitize
     * @returns Returns true if the tag name meets the basic criteria for a custom element, otherwise false.
     */ const _isBasicCustomElement = function _isBasicCustomElement(tagName) {
            return !RESERVED_CUSTOM_ELEMENT_NAMES[stringToLowerCase(tagName)] && regExpTest(CUSTOM_ELEMENT$1, tagName);
        };
        /**
     * Wrap an attribute value in the matching Trusted Types object when
     * the active policy requires it. Namespaced attributes pass through
     * unchanged (no TT support yet, see
     * https://bugs.chromium.org/p/chromium/issues/detail?id=1305293).
     *
     * @param lcTag lowercase tag name of the containing element
     * @param lcName lowercase attribute name
     * @param namespaceURI the attribute's namespace, if any
     * @param value the attribute value to wrap
     * @return the value, wrapped when Trusted Types demand it
     */ const _applyTrustedTypesToAttribute = function _applyTrustedTypesToAttribute(lcTag, lcName, namespaceURI, value) {
            if (trustedTypesPolicy && typeof trustedTypes === 'object' && typeof trustedTypes.getAttributeType === 'function' && !namespaceURI) switch(trustedTypes.getAttributeType(lcTag, lcName)){
                case 'TrustedHTML':
                    return _createTrustedHTML(value);
                case 'TrustedScriptURL':
                    return _createTrustedScriptURL(value);
            }
            return value;
        };
        /**
     * Write a modified attribute value back onto the element. On
     * success, re-probe for clobbering introduced by the new value and
     * remove the element when found; otherwise pop the removal entry
     * recorded by the earlier _removeAttribute (long-standing pairing
     * with the SANITIZE_NAMED_PROPS path - do not "fix" casually). On
     * failure, remove the attribute instead.
     *
     * @param currentNode the element carrying the attribute
     * @param name the attribute name as present on the element
     * @param namespaceURI the attribute's namespace, if any
     * @param value the new attribute value
     */ const _setAttributeValue = function _setAttributeValue(currentNode, name, namespaceURI, value) {
            try {
                if (namespaceURI) currentNode.setAttributeNS(namespaceURI, name, value);
                else /* Fallback to setAttribute() for browser-unrecognized namespaces e.g. "x-schema". */ currentNode.setAttribute(name, value);
                if (_isClobbered(currentNode)) _forceRemove(currentNode);
                else arrayPop(DOMPurify.removed);
            } catch (_) {
                _removeAttribute(name, currentNode);
            }
        };
        /**
     * _sanitizeAttributes
     *
     * @protect attributes
     * @protect nodeName
     * @protect removeAttribute
     * @protect setAttribute
     *
     * @param currentNode to sanitize
     */ const _sanitizeAttributes = function _sanitizeAttributes(currentNode) {
            /* Execute a hook if present */ _executeHooks(hooks.beforeSanitizeAttributes, currentNode, null);
            const attributes = currentNode.attributes;
            /* Check if we have attributes; if not we might have a text node */ if (!attributes || _isClobbered(currentNode)) return;
            const hookEvent = {
                attrName: '',
                attrValue: '',
                keepAttr: true,
                allowedAttributes: ALLOWED_ATTR,
                forceKeepAttr: undefined
            };
            let l = attributes.length;
            const lcTag = transformCaseFunc(currentNode.nodeName);
            /* Go backwards over all attributes; safely remove bad ones */ while(l--){
                const attr = attributes[l];
                const name = attr.name, namespaceURI = attr.namespaceURI, attrValue = attr.value;
                const lcName = transformCaseFunc(name);
                const initValue = attrValue;
                let value = name === 'value' ? initValue : stringTrim(initValue);
                /* Execute a hook if present */ hookEvent.attrName = lcName;
                hookEvent.attrValue = value;
                hookEvent.keepAttr = true;
                hookEvent.forceKeepAttr = undefined; // Allows developers to see this is a property they can set
                _executeHooks(hooks.uponSanitizeAttribute, currentNode, hookEvent);
                value = hookEvent.attrValue;
                /* Full DOM Clobbering protection via namespace isolation,
         * Prefix id and name attributes with `user-content-`
         */ if (SANITIZE_NAMED_PROPS && (lcName === 'id' || lcName === 'name') && stringIndexOf(value, SANITIZE_NAMED_PROPS_PREFIX) !== 0) {
                    // Remove the attribute with this value
                    _removeAttribute(name, currentNode);
                    // Prefix the value and later re-create the attribute with the sanitized value
                    value = SANITIZE_NAMED_PROPS_PREFIX + value;
                }
                // Else: already prefixed, leave the attribute alone — the prefix is
                // itself the clobbering protection, and re-applying it is incorrect.
                /* Work around a security issue with comments inside attributes */ if (SAFE_FOR_XML && regExpTest(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i, value)) {
                    _removeAttribute(name, currentNode);
                    continue;
                }
                /* Make sure we cannot easily use animated hrefs, even if animations are allowed */ if (lcName === 'attributename' && stringMatch(value, 'href')) {
                    _removeAttribute(name, currentNode);
                    continue;
                }
                /* Did the hooks force-keep the attribute? */ if (hookEvent.forceKeepAttr) continue;
                /* Did the hooks approve of the attribute? */ if (!hookEvent.keepAttr) {
                    _removeAttribute(name, currentNode);
                    continue;
                }
                /* Work around a security issue in jQuery 3.0 */ if (!ALLOW_SELF_CLOSE_IN_ATTR && regExpTest(SELF_CLOSING_TAG, value)) {
                    _removeAttribute(name, currentNode);
                    continue;
                }
                /* Sanitize attribute content to be template-safe */ if (SAFE_FOR_TEMPLATES) value = _stripTemplateExpressions(value);
                /* Is `value` valid for this attribute? */ if (!_isValidAttribute(lcTag, lcName, value)) {
                    _removeAttribute(name, currentNode);
                    continue;
                }
                /* Handle attributes that require Trusted Types */ value = _applyTrustedTypesToAttribute(lcTag, lcName, namespaceURI, value);
                /* Handle invalid data-* attribute set by try-catching it */ if (value !== initValue) _setAttributeValue(currentNode, name, namespaceURI, value);
            }
            /* Execute a hook if present */ _executeHooks(hooks.afterSanitizeAttributes, currentNode, null);
        };
        /**
     * _sanitizeShadowDOM
     *
     * @param fragment to iterate over recursively
     */ const _sanitizeShadowDOM2 = function _sanitizeShadowDOM(fragment) {
            let shadowNode = null;
            const shadowIterator = _createNodeIterator(fragment);
            /* Execute a hook if present */ _executeHooks(hooks.beforeSanitizeShadowDOM, fragment, null);
            while(shadowNode = shadowIterator.nextNode()){
                /* Execute a hook if present */ _executeHooks(hooks.uponSanitizeShadowNode, shadowNode, null);
                /* Sanitize tags and elements */ _sanitizeElements(shadowNode);
                /* Check attributes next */ _sanitizeAttributes(shadowNode);
                /* Deep shadow DOM detected.
           Realm-safe check (GHSA-hpcv-96wg-7vj8): use nodeType against the
           DOCUMENT_FRAGMENT_NODE constant rather than instanceof, so we
           recurse into <template>.content from foreign realms too. */ if (_isDocumentFragment(shadowNode.content)) _sanitizeShadowDOM2(shadowNode.content);
                /* An element iterated here may itself host an attached
           shadow root. The default NodeIterator does not enter shadow
           trees, so a shadow root nested inside template.content was
           previously reached by no walk at all (the pre-pass at
           _sanitizeAttachedShadowRoots descends via childNodes, which
           doesn't enter template.content; the template-content recursion
           above iterates the content but never inspected shadowRoot).
           Walk it explicitly. The nodeType guard avoids reading
           shadowRoot off text / comment / CDATA / PI nodes that the
           iterator also surfaces. */ const shadowNodeType = getNodeType ? getNodeType(shadowNode) : shadowNode.nodeType;
                if (shadowNodeType === NODE_TYPE.element) {
                    const innerSr = getShadowRoot(shadowNode);
                    if (_isDocumentFragment(innerSr)) {
                        _sanitizeAttachedShadowRoots(innerSr);
                        _sanitizeShadowDOM2(innerSr);
                    }
                }
            }
            /* Execute a hook if present */ _executeHooks(hooks.afterSanitizeShadowDOM, fragment, null);
        };
        /**
     * _sanitizeAttachedShadowRoots
     *
     * Walks `root` and feeds every attached shadow root we encounter into
     * the existing _sanitizeShadowDOM pipeline. The default node iterator
     * does not descend into shadow trees, so nodes inside an attached
     * shadow root would otherwise be skipped entirely.
     *
     * Two real input paths put attached shadow roots in front of us:
     *   1. IN_PLACE on a DOM node that already has shadow roots attached.
     *   2. DOM-node input where importNode(dirty, true) deep-clones the
     *      shadow root because it was created with `clonable: true`.
     *
     * This pass runs once, up front, so the main iteration loop (and the
     * existing _sanitizeShadowDOM template-content recursion) stay
     * untouched — string-input paths are not affected.
     *
     * @param root the subtree root to walk for attached shadow roots
     */ const _sanitizeAttachedShadowRoots = function _sanitizeAttachedShadowRoots(root) {
            /* Iterative (explicit stack) rather than per-child recursion. DOM APIs
         impose no depth cap, so an attacker-shaped tree (JSON/CRDT/editor data
         built straight into the DOM — the IN_PLACE surface) deeper than the JS
         call-stack budget would otherwise overflow native recursion here and
         throw at the IN_PLACE entry pre-pass, before a single node is
         sanitized, leaving the caller's live tree untouched (fail-open). See
         campaign-3 F4. A heap stack keeps depth off the call stack.
              Each work item is either a node to descend into, or a deferred
         `_sanitizeShadowDOM` for an already-walked shadow root. The deferred
         form preserves the original post-order discipline: a shadow root's
         nested shadow roots are discovered before the outer shadow is
         sanitized (which may remove hosts). Pushes are in reverse of the
         desired processing order (LIFO): template content, then children, then
         the shadow-sanitize, then the shadow walk — so the order matches the
         previous recursion exactly. */ const stack = [
                {
                    node: root,
                    shadow: null
                }
            ];
            while(stack.length > 0){
                const item = stack.pop();
                /* Deferred shadow-DOM sanitisation: runs after its subtree was walked. */ if (item.shadow) {
                    _sanitizeShadowDOM2(item.shadow);
                    continue;
                }
                const node = item.node;
                const nodeType = getNodeType ? getNodeType(node) : node.nodeType;
                const isElement = nodeType === NODE_TYPE.element;
                /* (pushed last → processed first) Children, snapshotted in reverse so
           the first child is processed first. Snapshotting matters because a
           hook may detach siblings mid-walk. */ const childNodes = getChildNodes(node);
                if (childNodes) for(let i = childNodes.length - 1; i >= 0; --i)stack.push({
                    node: childNodes[i],
                    shadow: null
                });
                /* (pushed before children → processed after them, matching the old
           "template content last" order) When the node is a <template>,
           descend into its content. */ if (isElement) {
                    const rootName = getNodeName ? getNodeName(node) : null;
                    if (typeof rootName === 'string' && transformCaseFunc(rootName) === 'template') {
                        const content = node.content;
                        if (_isDocumentFragment(content)) stack.push({
                            node: content,
                            shadow: null
                        });
                    }
                }
                /* Shadow root (processed first): walk its subtree, then sanitise it.
           Realm-safe check (GHSA-hpcv-96wg-7vj8): nodeType-based detection
           rather than `instanceof DocumentFragment`, which is realm-bound and
           silently skipped foreign-realm shadow roots (e.g.
           iframe.contentDocument attachShadow). */ if (isElement) {
                    const sr = getShadowRoot(node);
                    if (_isDocumentFragment(sr)) /* Push the deferred sanitise first so it pops after the shadow
               walk we push next, i.e. nested shadow roots are discovered
               before this one is sanitised. */ stack.push({
                        node: null,
                        shadow: sr
                    }, {
                        node: sr,
                        shadow: null
                    });
                }
            }
        };
        // eslint-disable-next-line complexity
        DOMPurify.sanitize = function(dirty) {
            let cfg = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
            let body = null;
            let importedNode = null;
            let currentNode = null;
            let returnNode = null;
            /* Make sure we have a string to sanitize.
        DO NOT return early, as this will return the wrong type if
        the user has requested a DOM object rather than a string */ IS_EMPTY_INPUT = !dirty;
            if (IS_EMPTY_INPUT) dirty = '<!-->';
            /* Stringify, in case dirty is an object */ if (typeof dirty !== 'string' && !_isNode(dirty)) {
                dirty = stringifyValue(dirty);
                if (typeof dirty !== 'string') throw typeErrorCreate('dirty is not a string, aborting');
            }
            /* Return dirty HTML if DOMPurify cannot run */ if (!DOMPurify.isSupported) return dirty;
            /* Assign config vars */ if (SET_CONFIG) {
                /* Persistent setConfig() path: _parseConfig is skipped, so the sets are
         * not re-derived per call. Restore them from the pristine bindings
         * captured at setConfig() time so a previous call's hook clone (mutated
         * below) does not carry over. */ ALLOWED_TAGS = SET_CONFIG_ALLOWED_TAGS;
                ALLOWED_ATTR = SET_CONFIG_ALLOWED_ATTR;
            } else _parseConfig(cfg);
            /* Clone the hook-mutable allowlists before the walk whenever an
       * uponSanitize* hook is registered. The hook event exposes ALLOWED_TAGS
       * and ALLOWED_ATTR by reference (as allowedTags / allowedAttributes), so
       * a hook that widens them would otherwise mutate the shared set
       * permanently: across later calls and across every element. Cloning per
       * walk keeps documented in-call widening working while scoping it to the
       * call. A single guard for both config paths - the per-call path rebinds
       * the sets in _parseConfig each call, the persistent path restores them
       * from the captured bindings just above - so the two cannot diverge. */ if (hooks.uponSanitizeElement.length > 0 || hooks.uponSanitizeAttribute.length > 0) ALLOWED_TAGS = clone(ALLOWED_TAGS);
            if (hooks.uponSanitizeAttribute.length > 0) ALLOWED_ATTR = clone(ALLOWED_ATTR);
            /* Clean up removed elements */ DOMPurify.removed = [];
            /* Resolve IN_PLACE for this call without mutating persistent config.
         Writing the IN_PLACE closure variable here leaks under setConfig(),
         where _parseConfig is skipped on later calls: a single string call would
         disable in-place mode for every subsequent node call, returning a
         sanitized copy while leaving the caller's node — which in-place callers
         keep using and whose return value they ignore — unsanitized. REPORT-2. */ const inPlace = IN_PLACE && typeof dirty !== 'string' && _isNode(dirty);
            if (inPlace) {
                /* Do some early pre-sanitization to avoid unsafe root nodes.
           Read nodeName through the cached prototype getter — a clobbering
           child named "nodeName" on the form root would otherwise shadow
           the property and let this check skip the root-allowlist
           validation entirely. */ const nn = getNodeName ? getNodeName(dirty) : dirty.nodeName;
                if (typeof nn === 'string') {
                    const tagName = transformCaseFunc(nn);
                    if (!ALLOWED_TAGS[tagName] || FORBID_TAGS[tagName]) throw typeErrorCreate('root node is forbidden and cannot be sanitized in-place');
                }
                /* Pre-flight the root through _isClobbered. The iterator-driven
           removal path can not detach a parent-less root: _forceRemove
           falls through to Element.prototype.remove(), which per spec
           is a no-op on a node with no parent. A clobbered root would
           then survive the main loop with its attributes uninspected,
           because _sanitizeAttributes early-returns on _isClobbered. The
           result would be an attacker-controlled form, complete with any
           event-handler attributes the caller passed in, handed back to
           the application unsanitized. Refuse to sanitize such a root
           the same way we refuse a forbidden tag. GHSA-r47g-fvhr-h676. */ if (_isClobbered(dirty)) throw typeErrorCreate('root node is clobbered and cannot be sanitized in-place');
                /* Sanitize attached shadow roots before the main iterator runs.
           The iterator does not descend into shadow trees. Same fail-closed
           barrier as the main walk (campaign-3 F2): a custom-element reaction
           inside a shadow root could abort this pre-pass before the walk runs,
           which would otherwise leave the entire live tree unsanitized. */ try {
                    _sanitizeAttachedShadowRoots(dirty);
                } catch (error) {
                    _neutralizeRoot(dirty);
                    throw error;
                }
            } else if (_isNode(dirty)) {
                /* If dirty is a DOM element, append to an empty document to avoid
           elements being stripped by the parser */ body = _initDocument('<!---->');
                importedNode = body.ownerDocument.importNode(dirty, true);
                if (importedNode.nodeType === NODE_TYPE.element && importedNode.nodeName === 'BODY') /* Node is already a body, use as is */ body = importedNode;
                else if (importedNode.nodeName === 'HTML') body = importedNode;
                else // eslint-disable-next-line unicorn/prefer-dom-node-append
                body.appendChild(importedNode);
                /* Clonable shadow roots are deep-cloned by importNode(); sanitize
           them before the main iterator runs, since the iterator does not
           descend into shadow trees. The walk routes every read through a
           cached prototype getter so clobbering descendants on a form root
           cannot hide a shadow host from this pass. */ _sanitizeAttachedShadowRoots(importedNode);
            } else {
                /* Exit directly if we have nothing to do */ if (!RETURN_DOM && !SAFE_FOR_TEMPLATES && !WHOLE_DOCUMENT && // eslint-disable-next-line unicorn/prefer-includes
                dirty.indexOf('<') === -1) return trustedTypesPolicy && RETURN_TRUSTED_TYPE ? _createTrustedHTML(dirty) : dirty;
                /* Initialize the document to work on */ body = _initDocument(dirty);
                /* Check we have a DOM node from the data */ if (!body) return RETURN_DOM ? null : RETURN_TRUSTED_TYPE ? emptyHTML : '';
            }
            /* Remove first element node (ours) if FORCE_BODY is set */ if (body && FORCE_BODY) _forceRemove(body.firstChild);
            /* Get node iterator */ const nodeIterator = _createNodeIterator(inPlace ? dirty : body);
            /* Now start iterating over the created document.
         The walk runs inside an exception barrier (campaign-3 F2): a re-entrant
         engine/custom-element mutation can detach a node mid-walk so
         `_forceRemove`'s parentless guard throws, aborting the loop. Without the
         barrier the caller's in-place tree would be left half-sanitized with the
         unvisited tail still armed. On any throw we fail closed — strip the
         in-place root bare — then rethrow so the existing throw contract is
         preserved. (String/DOM-copy paths never return the partial body, so the
         propagating throw is already fail-closed there.) */ try {
                while(currentNode = nodeIterator.nextNode()){
                    /* Sanitize tags and elements */ _sanitizeElements(currentNode);
                    /* Check attributes next */ _sanitizeAttributes(currentNode);
                    /* Shadow DOM detected, sanitize it.
             Realm-safe check (GHSA-hpcv-96wg-7vj8): nodeType-based detection
             instead of instanceof, so foreign-realm <template>.content is
             walked correctly. */ if (_isDocumentFragment(currentNode.content)) _sanitizeShadowDOM2(currentNode.content);
                }
            } catch (error) {
                if (inPlace) _neutralizeRoot(dirty);
                throw error;
            }
            /* If we sanitized `dirty` in-place, return it. */ if (inPlace) {
                /* Fail-closed completion of the audit-5 F1 fix: every node removed from
           the caller's live tree is detached but may still hold a queued
           resource-event handler that fires in page scope after we return. The
           move-hoist covers only disallowed-tag KEEP_CONTENT removals; strip the
           non-allow-listed attributes off every other removed subtree (clobber,
           mXSS, namespace, comments, KEEP_CONTENT:false, …) so those handlers are
           cancelled before any event can fire. Runs synchronously, pre-return. */ arrayForEach(DOMPurify.removed, (entry)=>{
                    if (entry.element) _neutralizeSubtree(entry.element);
                });
                if (SAFE_FOR_TEMPLATES) _scrubTemplateExpressions2(dirty);
                return dirty;
            }
            /* Return sanitized string or DOM */ if (RETURN_DOM) {
                if (SAFE_FOR_TEMPLATES) _scrubTemplateExpressions2(body);
                if (RETURN_DOM_FRAGMENT) {
                    returnNode = createDocumentFragment.call(body.ownerDocument);
                    while(body.firstChild)// eslint-disable-next-line unicorn/prefer-dom-node-append
                    returnNode.appendChild(body.firstChild);
                } else returnNode = body;
                if (ALLOWED_ATTR.shadowroot || ALLOWED_ATTR.shadowrootmode) /*
            AdoptNode() is not used because internal state is not reset
            (e.g. the past names map of a HTMLFormElement), this is safe
            in theory but we would rather not risk another attack vector.
            The state that is cloned by importNode() is explicitly defined
            by the specs.
          */ returnNode = importNode.call(originalDocument, returnNode, true);
                return returnNode;
            }
            let serializedHTML = WHOLE_DOCUMENT ? body.outerHTML : body.innerHTML;
            /* Serialize doctype if allowed */ if (WHOLE_DOCUMENT && ALLOWED_TAGS['!doctype'] && body.ownerDocument && body.ownerDocument.doctype && body.ownerDocument.doctype.name && regExpTest(DOCTYPE_NAME, body.ownerDocument.doctype.name)) serializedHTML = '<!DOCTYPE ' + body.ownerDocument.doctype.name + '>\n' + serializedHTML;
            /* Sanitize final string template-safe */ if (SAFE_FOR_TEMPLATES) serializedHTML = _stripTemplateExpressions(serializedHTML);
            return trustedTypesPolicy && RETURN_TRUSTED_TYPE ? _createTrustedHTML(serializedHTML) : serializedHTML;
        };
        DOMPurify.setConfig = function() {
            let cfg = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
            _parseConfig(cfg);
            SET_CONFIG = true;
            SET_CONFIG_ALLOWED_TAGS = ALLOWED_TAGS;
            SET_CONFIG_ALLOWED_ATTR = ALLOWED_ATTR;
        };
        DOMPurify.clearConfig = function() {
            CONFIG = null;
            SET_CONFIG = false;
            SET_CONFIG_ALLOWED_TAGS = null;
            SET_CONFIG_ALLOWED_ATTR = null;
            // Drop any caller-supplied Trusted Types policy so it cannot poison later
            // `RETURN_TRUSTED_TYPE` output. The internal default policy (cached, and
            // never recreated — Trusted Types throws on duplicate names) is restored by
            // the next `_parseConfig`. See GHSA-vxr8-fq34-vvx9.
            trustedTypesPolicy = defaultTrustedTypesPolicy;
            emptyHTML = '';
        };
        DOMPurify.isValidAttribute = function(tag, attr, value) {
            /* Initialize shared config vars if necessary. */ if (!CONFIG) _parseConfig({});
            const lcTag = transformCaseFunc(tag);
            const lcName = transformCaseFunc(attr);
            return _isValidAttribute(lcTag, lcName, value);
        };
        DOMPurify.addHook = function(entryPoint, hookFunction) {
            if (typeof hookFunction !== 'function') return;
            /* Reject unknown entry points. Without this, a non-hook key (e.g.
       * '__proto__') indexes off the prototype chain rather than a real
       * hook array, and arrayPush then writes to Object.prototype. Guard
       * with an own-property check against the known hook names. */ if (!objectHasOwnProperty(hooks, entryPoint)) return;
            arrayPush(hooks[entryPoint], hookFunction);
        };
        DOMPurify.removeHook = function(entryPoint, hookFunction) {
            if (!objectHasOwnProperty(hooks, entryPoint)) return undefined;
            if (hookFunction !== undefined) {
                const index = arrayLastIndexOf(hooks[entryPoint], hookFunction);
                return index === -1 ? undefined : arraySplice(hooks[entryPoint], index, 1)[0];
            }
            return arrayPop(hooks[entryPoint]);
        };
        DOMPurify.removeHooks = function(entryPoint) {
            if (!objectHasOwnProperty(hooks, entryPoint)) return;
            hooks[entryPoint] = [];
        };
        DOMPurify.removeAllHooks = function() {
            hooks = _createHooksMap();
        };
        return DOMPurify;
    }
    var purify = createDOMPurify();
    return purify;
});

},{}],"QCduq":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
parcelHelpers.export(exports, "IaosManager", ()=>IaosManager);
var _api = require("./api");
var _bootstrap = require("bootstrap");
var _fontawesomeJs = require("../fontawesome.js");
var _fontawesomeJsDefault = parcelHelpers.interopDefault(_fontawesomeJs);
const PLACEHOLDER_IMG_SRC = 'assets/img/disc_placeholder.svg';
const elements = {
    iaosModal: document.getElementById('iaosModal'),
    iaosDockCardImg: document.getElementById('iaosDockCardImg'),
    iaosDockCardTitle: document.getElementById('iaosDockCardTitle'),
    iaosDockCardDesc: document.getElementById('iaosDockCardDesc'),
    iaosInsertBtn: document.getElementById('iaosInsertBtn'),
    iaosEjectBtn: document.getElementById('iaosEjectBtn'),
    iaosTabList: document.getElementById('iaosTabList'),
    iaosTabContent: document.getElementById('iaosTabContent'),
    changeMediaBtn: document.getElementById('changeMediaBtn'),
    iaosTableFilter: document.getElementById('iaosTableFilter')
};
const MEDIA_TABLE_COLGROUP = '<colgroup><col span="1" class="iaos-media-name-col"/><col span="1" class="iaos-media-build-col"/><col span="1" class="iaos-media-arch-col"/><col span="1" class="iaos-media-year-col"/><col span="1" class="iaos-collapse-marker-col"/></colgroup>';
class IaosManager {
    modal;
    i18n;
    media;
    currentOpenTab;
    selectedEntry;
    modalTabs;
    VM;
    filterInputHandler = (ev)=>this.onFilterInput();
    constructor(i18n){
        this.i18n = i18n;
        this.media = null;
        this.currentOpenTab = null;
        this.selectedEntry = null;
        this.modalTabs = new Map();
        this.VM = null;
        this.modal = null;
        elements.iaosInsertBtn.addEventListener('click', ()=>this.onInsert());
        elements.iaosEjectBtn.addEventListener('click', ()=>this.onEject());
    }
    destroyIaosUi() {
        document.getElementById('vmview').classList.remove('iaos-vmview');
        elements.iaosTabList.replaceChildren();
        elements.iaosTabContent.replaceChildren();
        this.modalTabs.clear();
        elements.iaosDockCardImg.src = PLACEHOLDER_IMG_SRC;
        elements.iaosDockCardTitle.replaceChildren();
        elements.iaosDockCardDesc.replaceChildren();
        elements.iaosInsertBtn.disabled = true;
        this.selectedEntry = null;
        this.VM = null;
        elements.changeMediaBtn.classList.add('d-none');
        elements.iaosTableFilter.removeEventListener('input', this.filterInputHandler);
        elements.iaosTableFilter.value = '';
    }
    async initIaos(apiBase, mediaKindSupported, VM) {
        this.destroyIaosUi();
        this.modal = new (0, _bootstrap.Modal)(elements.iaosModal, {
            backdrop: true
        });
        let api = new (0, _api.IaosApi)(apiBase);
        this.VM = VM;
        // get the media list
        this.media = await api.getMediaList();
        document.getElementById('vmview').classList.add('iaos-vmview');
        // create tabs
        for (let kind of mediaKindSupported){
            let tabLi = document.createElement('li');
            tabLi.classList.add('nav-item');
            tabLi.setAttribute('role', 'presentation');
            let tabButton = document.createElement('button');
            tabButton.classList.add('nav-link', `iaos-tab-label-${kind}`);
            tabButton.type = 'button';
            tabButton.setAttribute('role', 'tab');
            tabLi.appendChild(tabButton);
            elements.iaosTabList.appendChild(tabLi);
            let tabContent = document.createElement('div');
            tabContent.classList.add('tab-pane', 'iaos-tab-pane');
            let table = document.createElement('table');
            table.classList.add('iaos-category-table', 'table', 'table-bordered', 'm-0');
            table.insertAdjacentHTML('afterbegin', MEDIA_TABLE_COLGROUP);
            let tableBody = document.createElement('tbody');
            table.appendChild(tableBody);
            tabContent.appendChild(table);
            elements.iaosTabContent.appendChild(tabContent);
            tabButton.addEventListener('click', ()=>{
                this.selectTab(kind);
            });
            this.modalTabs.set(kind, {
                kind,
                tabLi,
                tabButton,
                tabContent,
                tableBody,
                categories: new Map(),
                entryRows: new Map()
            });
            this.populateDock(kind);
        }
        elements.iaosTableFilter.addEventListener('input', this.filterInputHandler);
        this.i18n.LocalizeClassNames(...mediaKindSupported.map((kind)=>`iaos-tab-label-${kind}`), 'iaos-media-build-header', 'iaos-media-arch-header', 'iaos-media-year-header');
        this.selectTab(this.modalTabs.get(mediaKindSupported[0]).kind);
        elements.changeMediaBtn.classList.remove('d-none');
    }
    populateDock(mediaKind) {
        let tab = this.modalTabs.get(mediaKind);
        for (let entry of this.media.media.filter((m)=>m.kind === mediaKind)){
            let categorySection = tab.categories.get(entry.category);
            if (!categorySection) {
                let category = this.media.categories[entry.category];
                // create category header
                let headerTr = document.createElement('tr');
                headerTr.classList.add('iaos-category-header-row');
                let headerTh = document.createElement('th');
                headerTh.classList.add('iaos-media-category-header');
                headerTh.innerText = category.name;
                headerTr.appendChild(headerTh);
                headerTr.insertAdjacentHTML('beforeend', '<th class="iaos-media-build-header"></th><th class="iaos-media-arch-header"></th><th class="iaos-media-year-header"></th>');
                let collapseMarker = document.createElement('th');
                collapseMarker.classList.add('iaos-category-collapse-marker');
                collapseMarker.replaceChildren(...(0, _fontawesomeJsDefault.default).icon({
                    prefix: 'fas',
                    iconName: 'caret-down'
                }).node);
                collapseMarker.setAttribute('aria-expanded', 'true');
                headerTr.appendChild(collapseMarker);
                // create category section
                let sectionTr = document.createElement('tr');
                sectionTr.classList.add('iaos-category-entries-row');
                let sectionTd = document.createElement('td');
                sectionTd.colSpan = 5;
                // two divs are needed for the transition to look correct
                let sectionDiv = document.createElement('div');
                sectionDiv.classList.add('iaos-entry-table-container-outer');
                let sectionDivInner = document.createElement('div');
                sectionDivInner.classList.add('iaos-entry-table-container-inner');
                let sectionTable = document.createElement('table');
                sectionTable.classList.add('iaos-entry-table', 'table', 'table-striped', 'table-hover', 'mb-0');
                sectionTable.insertAdjacentHTML('afterbegin', MEDIA_TABLE_COLGROUP);
                let sectionTableBody = document.createElement('tbody');
                sectionTable.appendChild(sectionTableBody);
                sectionDivInner.appendChild(sectionTable);
                sectionDiv.appendChild(sectionDivInner);
                sectionTd.appendChild(sectionDiv);
                sectionTr.appendChild(sectionTd);
                // collapse functionality
                let collapse = new (0, _bootstrap.Collapse)(sectionDiv, {
                    toggle: true
                });
                sectionDiv.addEventListener('show.bs.collapse', ()=>collapseMarker.setAttribute('aria-expanded', 'true'));
                sectionDiv.addEventListener('hide.bs.collapse', ()=>collapseMarker.setAttribute('aria-expanded', 'false'));
                headerTr.addEventListener('click', ()=>collapse.toggle());
                tab.tableBody.appendChild(headerTr);
                tab.tableBody.appendChild(sectionTr);
                categorySection = {
                    headerRow: headerTr,
                    tableRow: sectionTr,
                    tableDiv: sectionDiv,
                    table: sectionTable,
                    tableBody: sectionTableBody
                };
                tab.categories.set(entry.category, categorySection);
            }
            let entryTr = document.createElement('tr');
            entryTr.classList.add('iaos-media-entry-row');
            entryTr.addEventListener('click', ()=>this.highlightEntry(entry));
            let entryName = document.createElement('td');
            entryName.classList.add('iaos-media-entry-name');
            entryName.innerText = entry.name;
            entryTr.appendChild(entryName);
            let entryBuild = document.createElement('td');
            entryBuild.classList.add('iaos-media-entry-build');
            entryBuild.innerText = entry.build_number ?? '';
            entryTr.appendChild(entryBuild);
            let entryArch = document.createElement('td');
            entryArch.classList.add('iaos-media-entry-arch');
            entryArch.innerText = entry.architecture ?? '';
            entryTr.appendChild(entryArch);
            let entryYear = document.createElement('td');
            entryYear.classList.add('iaos-media-entry-year');
            entryYear.innerText = entry.year ?? '';
            entryTr.appendChild(entryYear);
            // empty td so row extends full width
            entryTr.appendChild(document.createElement('td'));
            categorySection.tableBody.appendChild(entryTr);
            tab.entryRows.set(entry, entryTr);
        }
    }
    highlightEntry(entry) {
        if (!this.currentOpenTab) return;
        if (this.selectedEntry) this.currentOpenTab.entryRows.get(this.selectedEntry)?.classList.remove('table-active');
        this.selectedEntry = entry;
        if (!entry) {
            elements.iaosDockCardImg.src = PLACEHOLDER_IMG_SRC;
            elements.iaosDockCardTitle.replaceChildren();
            elements.iaosDockCardDesc.replaceChildren();
            elements.iaosInsertBtn.disabled = true;
            return;
        }
        this.currentOpenTab.entryRows.get(entry)?.classList.add('table-active');
        elements.iaosDockCardImg.src = entry.image_url ?? PLACEHOLDER_IMG_SRC;
        elements.iaosDockCardTitle.innerText = entry.name;
        elements.iaosDockCardDesc.innerText = entry.description ?? '';
        elements.iaosInsertBtn.disabled = false;
    }
    selectTab(mediaKind) {
        if (this.currentOpenTab) {
            this.currentOpenTab.tabButton.classList.remove('active');
            this.currentOpenTab.tabContent.classList.remove('active');
            this.clearFilter();
        }
        if (this.selectedEntry) this.highlightEntry(null);
        let tab = this.modalTabs.get(mediaKind);
        tab.tabButton.classList.add('active');
        tab.tabContent.classList.add('active');
        this.currentOpenTab = tab;
        this.onFilterInput();
    }
    onInsert() {
        if (!this.selectedEntry || !this.VM) return;
        this.VM.insertMedia(this.selectedEntry.id);
        this.modal?.hide();
    }
    onEject() {
        if (!this.currentOpenTab || !this.VM) return;
        this.VM.ejectMedia(this.currentOpenTab.kind);
        this.modal?.hide();
    }
    onFilterInput() {
        if (elements.iaosTableFilter.value.length > 0) this.filterEntries(elements.iaosTableFilter.value);
        else this.clearFilter();
    }
    filterEntries(filter) {
        if (!this.currentOpenTab) return;
        this.clearFilter();
        filter = filter.toLowerCase();
        let categoryHasResults = {};
        for (let [entry, entryEl] of this.currentOpenTab.entryRows.entries())if (entry.name.toLowerCase().includes(filter)) {
            entryEl.classList.add('iaos-filter-match');
            categoryHasResults[entry.category] = true;
        } else entryEl.classList.add('iaos-filter-no-match');
        for (let [cat, catSect] of this.currentOpenTab.categories.entries())if (categoryHasResults[cat]) {
            catSect.headerRow.classList.add('iaos-filter-match');
            catSect.tableRow.classList.add('iaos-filter-match');
        } else {
            catSect.headerRow.classList.add('iaos-filter-no-match');
            catSect.tableRow.classList.add('iaos-filter-no-match');
        }
    }
    clearFilter() {
        for (let tab of this.modalTabs.values()){
            for (let cat of tab.categories.values()){
                cat.headerRow.classList.remove('iaos-filter-match', 'iaos-filter-no-match');
                cat.tableRow.classList.remove('iaos-filter-match', 'iaos-filter-no-match');
            }
            for (let entry of tab.entryRows.values())entry.classList.remove('iaos-filter-match', 'iaos-filter-no-match');
        }
    }
    show() {
        this.modal?.show();
    }
    hide() {
        this.modal?.hide();
    }
}

},{"./api":"3252g","bootstrap":"hjCRY","../fontawesome.js":"5qw8m","@parcel/transformer-js/src/esmodule-helpers.js":"jnFvT"}],"3252g":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
parcelHelpers.export(exports, "IaosApi", ()=>IaosApi);
class IaosApi {
    apiBase;
    constructor(apiBase){
        this.apiBase = apiBase;
    }
    async getMediaList() {
        let res = await fetch(`${this.apiBase}/iaos/media`);
        if (!res.ok) throw new Error(`media api returned ${res.status}`);
        return await res.json();
    }
}

},{"@parcel/transformer-js/src/esmodule-helpers.js":"jnFvT"}]},["184lH","e1U8k"], "e1U8k", "parcelRequire1ea4", {})

//# sourceMappingURL=html.cad412a0.js.map
