// Synchronous root Service Worker bootstrap for MathLab
// Must register event listeners on initial script evaluation (via importScripts)

function getAsset(assetPath) {
  return `${location.origin}/stuff/${assetPath}`;
}

importScripts(getAsset("sw.js"));
