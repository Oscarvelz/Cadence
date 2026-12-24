// Keeps the app working without internet after the first visit.
const CACHE = "app-2.1.18.2.327";
// The speech runtime (about 21 MB) is cached on first use, apart from the app, so an update never downloads it again.
const SPEECH = "cadence-speech-v1";
// Every app file (fonts included), written in at build time, so the app works offline from the first install.
const CORE = ["./BinaryModule-BmeyZWwZ-C1XKVG5z.js","./alegreya-sans-latin-500-DS713u5J.woff2","./alegreya-sans-latin-700-DEbcy2sF.woff2","./alegreya-sans-latin-ext-500-TH5u60nj.woff2","./alegreya-sans-latin-ext-700-HuHd3-Mg.woff2","./annotate-editor-BrTmxAh4.js","./annotate-editor-CFu4-Y7u.css","./backup-cert-BKwGQFFY.js","./backup-crypto-CCA4z04p.js","./backup-snapshot-Bw1_5R4y.js","./backup-worker-1al_PjDi.js","./boot-BgAQofhR.js","./cadence-app-B_L3Fu4X.css","./cadence-app-DQHM1Zr7.js","./capture-flow-B6Taekgw.js","./cinzel-latin-600-Dd5YO2UX.woff2","./clipboard-BJMiG2Wz.js","./cormorant-garamond-italic-latin-Y14P-dkT.woff2","./cormorant-garamond-latin-CUoBjw-S.woff2","./dist-BoHMOFax.js","./dist-Dz-6bxfp.js","./dist-YAA_FwZA.js","./edu1-worker-5ckoTWrO.js","./embed-worker-Cn5rcbjh.js","./favicon.svg","./fill-docx-DYMS2AMQ.js","./forms-DOqrhxU8.js","./harper_wasm_slim_bg-ChaU7UNk.wasm","./icon-192.png","./icon-512.png","./icon-maskable.png","./icon.svg","./index-CL2Nl9MR.js","./index-ckoLT5P_.css","./isp-index-data-BU5Yrzb8.js","./layout-b4Y4mFcL.js","./manifest.webmanifest","./middleware-jw6O9fVx.js","./note-prefs-CVFqiox1.js","./paraphrase-model-worker-BAweVlfi.js","./pdf-DQ6lJeT5.js","./pdf.worker.min.mjs","./react-dom-Sb3vDXHg.js","./render-html-JHTr0Gqe.js","./render-pdf-D4Zhjbg3.js","./schedule-sheet-CEfg-cgT.js","./slimBinary-BwZvfwI3.js","./spell-en-1.txt.gz","./spell-es-1.txt.gz","./spell-worker-Bhx_4272.js","./src-bwq87gBr.js","./store-qbxr_FeR.js","./tinos-latin-400-normal-rilFpyjL.woff2","./xlsx-BKER4Xe2.js","./yuji-syuku-latin-CXYA-8E_.woff2","./fonts/figtree-latin-ext-hinted.woff2","./fonts/figtree-latin-ext-unhinted.woff2","./fonts/figtree-latin-hinted.woff2","./fonts/figtree-latin-unhinted.woff2","./fonts/fonts-hinted.css","./fonts/fonts-unhinted.css","./fonts/newsreader-latin-ext-hinted.woff2","./fonts/newsreader-latin-ext-unhinted.woff2","./fonts/newsreader-latin-hinted.woff2","./fonts/newsreader-latin-unhinted.woff2","./fonts/newsreader-vietnamese-hinted.woff2","./fonts/newsreader-vietnamese-unhinted.woff2"];
// 2.1.18.2.308 (Oscar's order, Dec 15): the md5 of every CORE file, written in
// beside CORE at build time. An update no longer downloads the whole app
// again: at install, a file whose hash matches what the previous app cache
// recorded for it is COPIED from that cache, and only changed or new files
// are fetched. The previous cache records what it stored in its own
// "./__hashes" entry at its install.
const CORE_HASHES = {"./BinaryModule-BmeyZWwZ-C1XKVG5z.js":"d18f86e33fd17a02959865eab50316cd","./alegreya-sans-latin-500-DS713u5J.woff2":"43fe131a4e9299016ee067360126f70f","./alegreya-sans-latin-700-DEbcy2sF.woff2":"c198fa600447a1a708d9440d07ee8437","./alegreya-sans-latin-ext-500-TH5u60nj.woff2":"e2555cdfbd01c20f22cb30de226f0a41","./alegreya-sans-latin-ext-700-HuHd3-Mg.woff2":"b10558b07723ba20e86cfa7f17efea1f","./annotate-editor-BrTmxAh4.js":"e9b9fdab56b872dbb80ac91be92d2bc2","./annotate-editor-CFu4-Y7u.css":"ae385cdc6d9019f9fc94caf7d704c3a1","./backup-cert-BKwGQFFY.js":"1ef1009d3c375ebf9ccc28f6567c56bb","./backup-crypto-CCA4z04p.js":"d8457d7da01633c741428b2cfcafa271","./backup-snapshot-Bw1_5R4y.js":"f19dd140a273cb8803c88df0c3420e0e","./backup-worker-1al_PjDi.js":"f911c93cd8169727bcd9b0f8fd005d45","./boot-BgAQofhR.js":"30b12fcf62db6f736c1ae54fbfda833b","./cadence-app-B_L3Fu4X.css":"65aff45e07021b20a3526cc3dd53a0b5","./cadence-app-DQHM1Zr7.js":"4d9a8dc4a9bffd008263b0591e20d1b8","./capture-flow-B6Taekgw.js":"4586a148725215903aa0a51136d20b0f","./cinzel-latin-600-Dd5YO2UX.woff2":"bd1fede053763fbe1505f34ac2455cb5","./clipboard-BJMiG2Wz.js":"a1cd0a54fcf4d42d544713cdd025f0c2","./cormorant-garamond-italic-latin-Y14P-dkT.woff2":"9b8a16c9964e7123966c123bfd4482b1","./cormorant-garamond-latin-CUoBjw-S.woff2":"c47ff12887a36dac62f887a6fdb51066","./dist-BoHMOFax.js":"d67763a8c5f8dbd14fb053758a060e63","./dist-Dz-6bxfp.js":"699b4cd4156e4121693712d5a79978a9","./dist-YAA_FwZA.js":"ec5f6f0ba0a60c538e8078aed1eee705","./edu1-worker-5ckoTWrO.js":"290432404d381a9ab73cf2b97eabcd82","./embed-worker-Cn5rcbjh.js":"40109b6acdb5dc298c4bcd731b641185","./favicon.svg":"a4e38151d638a6f9cf45279321d9d8c4","./fill-docx-DYMS2AMQ.js":"8308fb48b9d6d9dee422af96e2f3577a","./forms-DOqrhxU8.js":"5e15973697416da1cf72cb95793321a7","./harper_wasm_slim_bg-ChaU7UNk.wasm":"f2b71bc581a995358d13e46380be257e","./icon-192.png":"a3dc06c048f27e5fac40d7b353be0ec7","./icon-512.png":"59bce5eef3e359f9e87c17eaaf134c99","./icon-maskable.png":"a41d4dd9cdc0df1e3e7ea5adf818e7a7","./icon.svg":"b7485257907aff3855583a4587ce92f8","./index-CL2Nl9MR.js":"0b43c47ab1c011715b5e7e878ec744a4","./index-ckoLT5P_.css":"3177042e2c5082aa33f2bbbfe482c243","./isp-index-data-BU5Yrzb8.js":"2855e852012dfb8e2e13bd0a88cf6706","./layout-b4Y4mFcL.js":"15813c7160a1bb4b575490835dc60aa5","./manifest.webmanifest":"4c29d506932319ab0a917a87b7a157ef","./middleware-jw6O9fVx.js":"516e51bb371f0935c3aa9b24960388cc","./note-prefs-CVFqiox1.js":"20a6b6a3d1fc0b691fbc8eb7021212a3","./paraphrase-model-worker-BAweVlfi.js":"8dd34bf5ce97f61a5e6bca7db4b4f9d7","./pdf-DQ6lJeT5.js":"28d3d1544f4c54a21ee6fbe38a162e7b","./pdf.worker.min.mjs":"1b3bec25faa882380aa81a1353c7734c","./react-dom-Sb3vDXHg.js":"9db7409e6eff64b2adbe6179d1910dc6","./render-html-JHTr0Gqe.js":"5fd1d66e3b36e5bd8f657673efd66a38","./render-pdf-D4Zhjbg3.js":"7e78f03a6b9697ca919912488c6d53b2","./schedule-sheet-CEfg-cgT.js":"fc12e53fc637d169961171dfb5d15b03","./slimBinary-BwZvfwI3.js":"e824bc2ec489280324e68f0f6a639d6c","./spell-en-1.txt.gz":"4d19f59d706e28d84bbd366f59d22907","./spell-es-1.txt.gz":"3ec85c2feb6b2b7fe9351a59e48d1181","./spell-worker-Bhx_4272.js":"001e65e44e7bd91d1456a52ef613de4e","./src-bwq87gBr.js":"92c38eb7d207206d3d35aa1683123c9d","./store-qbxr_FeR.js":"33985f830d55929bc99aef66487c037e","./tinos-latin-400-normal-rilFpyjL.woff2":"9399a8d32ba9c32d0eabd16e3a1a18db","./xlsx-BKER4Xe2.js":"b11f337e2ab21da73e4666ca64dee345","./yuji-syuku-latin-CXYA-8E_.woff2":"b4c679909dc18ff36ff736b32ed6a39e","./fonts/figtree-latin-ext-hinted.woff2":"eca8d8b337ff647d44857ad24dae0251","./fonts/figtree-latin-ext-unhinted.woff2":"8811e895c44884cc443e11ccad50d033","./fonts/figtree-latin-hinted.woff2":"202cfb54d4e66d1702404ade49339ceb","./fonts/figtree-latin-unhinted.woff2":"392aed3eb1423f8bb5f11bc4ab5ab061","./fonts/fonts-hinted.css":"ed08f89b5d4b8b14ae5390d2efd87c1a","./fonts/fonts-unhinted.css":"918b21c774b0780802ae75412d775d86","./fonts/newsreader-latin-ext-hinted.woff2":"2e01db0610b1390c32efd441b5f6de26","./fonts/newsreader-latin-ext-unhinted.woff2":"40f89707c10ea5004560631bad99a827","./fonts/newsreader-latin-hinted.woff2":"f94a697b16502ea4c1ea76b541b93b30","./fonts/newsreader-latin-unhinted.woff2":"0a301b6df4c74f022dc48cf9b1e8f3cf","./fonts/newsreader-vietnamese-hinted.woff2":"d243108b8045913d200051a6ac43628f","./fonts/newsreader-vietnamese-unhinted.woff2":"c78a4bc647bc7813f99b58c2f4128882"};
// The OCR engine for scanned PDFs (worker, core, English data, ~7 MB): kept apart from the app like the speech runtime,
// fetched once in the background (when the page sends "warm-ocr") and kept across updates. The name changes only when the OCR files change.
const OCR = "cadence-ocr-5.1.1";
// edu1's model files (about 276 MB, at edu1-bench/model-ext/): downloaded by the page on the app's first open
// (2.1.18.2.238) into this cache and served from it, kept across updates like the speech runtime.
const EDU1_MODEL = "cadence-edu1-model-v1";
const OCR_FILES = ["./ocr/worker.min.js","./ocr/tesseract-core-simd-lstm.wasm.js","./ocr/eng.traineddata.gz"];
self.addEventListener("install", (e) => {
  self.skipWaiting();
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    await c.addAll([new Request("./", { cache: "reload" }), new Request("./index.html", { cache: "reload" })]);
    // .308: find the previous app cache and what it recorded storing.
    const oldNames = (await caches.keys()).filter((k) => k.startsWith("app-") && k !== CACHE);
    let old = null;
    let oldHashes = {};
    for (const name of [...oldNames].reverse()) {
      const candidate = await caches.open(name);
      const record = await candidate.match("./__hashes");
      if (record) {
        try { oldHashes = JSON.parse(await record.text()); old = candidate; break; } catch { /* a cache without a readable record is not a donor */ }
      }
    }
    // Best effort: one missing file never blocks the install. A file the
    // donor holds at the same hash is copied with no network at all.
    await Promise.allSettled(CORE.map(async (f) => {
      if (await c.match(f)) return;
      if (old && oldHashes[f] && oldHashes[f] === CORE_HASHES[f]) {
        const hit = await old.match(f);
        if (hit) { await c.put(f, hit); return; }
      }
      const r = await fetch(f, { cache: "reload" });
      if (r.ok) await c.put(f, r);
    }));
    // Record what this cache holds, so the NEXT update can copy from it.
    await c.put("./__hashes", new Response(JSON.stringify(CORE_HASHES), { headers: { "content-type": "application/json" } }));
  })());
});
// The page asks for the OCR files once it is open (never during install, so an update is never held up by them).
const warmOcr = () => caches.open(OCR).then((c) => Promise.allSettled(OCR_FILES.map((f) => c.match(f).then((hit) => hit || fetch(f).then((r) => { if (r.ok) return c.put(f, r); }))))).catch(() => {});
self.addEventListener("message", (e) => { if (e.data && e.data.type === "warm-ocr") e.waitUntil(warmOcr()); });
// Only old app caches are cleared. The search model ("transformers-cache"), the voice package, the speech runtime and edu1's model stay.
self.addEventListener("activate", (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => (k.startsWith("app-") && k !== CACHE) || (k.startsWith("cadence-ocr-") && k !== OCR)).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (req.mode === "navigate") {
    // 2.1.18.2.238 (Oscar's order, on Hark's condition): the offline slot below belongs to
    // THIS app alone. Any other page of the origin under this scope — the edu1 bench at
    // edu1-bench/ above all — is served from the network and NEVER takes the slot, so
    // visiting it can no longer replace what an offline open of the app shows.
    const scopePath = new URL(self.registration.scope).pathname;
    const isAppNavigation =
      url.pathname === scopePath ||
      url.pathname === scopePath + "index.html" ||
      url.pathname === scopePath.slice(0, -1);
    if (!isAppNavigation) {
      e.respondWith(fetch(req, { cache: "no-store" }));
      return;
    }
    // Always ask the network for the newest page, so an update shows on the next open.
    // 2.1.18.2.39 (audit SW): the response used to be cached as the offline page unchecked —
    // a captive-portal login page or a proxy error page would replace the app and then be
    // served as "the app" offline. Only a valid document response (ok, and HTML when a
    // content type is declared) may take the slot; anything else leaves the last good page.
    e.respondWith(fetch(req, { cache: "no-store" }).then((r) => {
      const type = r.headers.get("content-type") || "";
      if (r.ok && (type === "" || type.includes("text/html"))) { const copy = r.clone(); caches.open(CACHE).then((c) => c.put("./index.html", copy)); }
      return r;
    }).catch(() => caches.match("./index.html")));
    return;
  }
  // Model files (models/...) are large; transformers.js stores them in its own cache. Leave them to it.
  if (url.origin === location.origin && url.pathname.includes("/models/")) return;
  if (url.origin === location.origin && /\/ort-wasm[^/]*\.wasm$/.test(url.pathname)) {
    e.respondWith(caches.open(SPEECH).then((c) => c.match(req, { ignoreSearch: true }).then((hit) => hit || fetch(req).then((r) => {
      if (r.ok) {
        // Keep one runtime: drop an older hashed copy once the new one is stored.
        c.put(req, r.clone()).then(() => c.keys()).then((rs) => rs.forEach((q) => { if (new URL(q.url).pathname !== url.pathname) c.delete(q); }));
      }
      return r;
    }))));
    return;
  }
  // edu1's model files: from edu1's own cache, else the network (then kept there) —
  // never the app cache, which an update replaces wholesale (2.1.18.2.238).
  if (url.origin === location.origin && url.pathname.includes("/edu1-bench/model-ext/")) {
    e.respondWith(caches.open(EDU1_MODEL).then((c) => c.match(req).then((hit) => hit || fetch(req).then((r) => { if (r.ok) c.put(req, r.clone()); return r; }))));
    return;
  }
  // The OCR files: from their own cache, else the network (then kept).
  if (url.origin === location.origin && url.pathname.includes("/ocr/")) {
    e.respondWith(caches.open(OCR).then((c) => c.match(req, { ignoreSearch: true }).then((hit) => hit || fetch(req).then((r) => { if (r.ok) c.put(req, r.clone()); return r; }))));
    return;
  }
  // Cadence needs no other site (fonts and models are its own). Anything else, e.g. an Email a Copy tab, is left alone.
  if (url.origin !== location.origin) return;
  e.respondWith(caches.match(req).then((hit) => hit || fetch(req).then((r) => { if (r.ok || r.type === "opaque") { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); } return r; })));
});
