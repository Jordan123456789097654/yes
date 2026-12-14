const handlers = { message: [], fetch: [] };
let loaded = false;
let loading = null;

function getAsset(assetPath) {
  return `${location.origin}/stuff/${assetPath}`;
}

function load() {
  if (loading) return loading;

  loading = Promise.resolve().then(() => {
    self.addEventListener = (type, fn, options) => {
      if (handlers[type]) {
        handlers[type].push(fn);
      } else {
        EventTarget.prototype.addEventListener.call(self, type, fn, options);
      }
    };

    try {
      importScripts(getAsset("sw.js"));
      loaded = true;
    } finally {
      delete self.addEventListener;
    }

    if (!loaded && handlers.fetch.length === 0) {
      throw new Error("Could not import /stuff/sw.js");
    }
  });

  return loading;
}

function run(type, event) {
  for (const fn of handlers[type]) {
    try {
      fn.call(self, event);
    } catch (err) {
      console.error(err);
    }
  }
}

function fetchWithHandlers(event) {
  return new Promise((resolve) => {
    let handled = false;
    run("fetch", {
      request: event.request,
      clientId: event.clientId,
      resultingClientId: event.resultingClientId,
      waitUntil: (p) => event.waitUntil(p),
      respondWith: (response) => {
        handled = true;
        resolve(response);
      }
    });
    if (!handled) {
      resolve(fetch(event.request));
    }
  });
}

self.addEventListener("install", (event) => {
  event.waitUntil(
    load().then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("message", (event) => {
  if (loaded) return run("message", event);
  event.waitUntil(load().then(() => run("message", event)));
});

self.addEventListener("fetch", (event) => {
  if (loaded) return run("fetch", event);
  event.respondWith(
    load().then(
      () => fetchWithHandlers(event),
      () => fetch(event.request)
    )
  );
});
