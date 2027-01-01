(function () {
  if (window._bushhaxLoaded) return;
  window._bushhaxLoaded = true;

  const startUrl = location.href;
  document.documentElement.innerHTML = `
    <head>
      <meta name="viewport" content="width=device-width,initial-scale=1">
      <style>
        * { box-sizing: border-box; }
        html, body, iframe { margin: 0; padding: 0; width: 100%; height: 100%; border: 0; overflow: hidden; }
        #bh-bar { position: fixed; bottom: 76px; right: 12px; z-index: 99999; display: flex; gap: 6px; }
        .bh-btn, #bh-box, .bh-act { background: #0a0a0a; color: #00ff41; border: 2px solid #00ff41; font-family: monospace; }
        .bh-btn { padding: 8px 10px; font: 700 11px monospace; letter-spacing: 1px; box-shadow: 3px 3px 0 #00ff41; cursor: pointer; }
        #bh-modal { display: none; position: fixed; inset: 0; z-index: 100000; background: rgba(0,0,0,0.85); align-items: center; justify-content: center; }
        #bh-box { width: min(330px, 90vw); box-shadow: 5px 5px 0 #00ff41; padding: 14px; }
        .bh-act { width: 100%; margin: 6px 0; padding: 10px; background: #111; border-width: 1px; font: 700 12px monospace; text-align: left; cursor: pointer; }
        .bh-act:active { background: #00ff41; color: #000; }
        #bh-terminate { position:fixed; inset:0; z-index:100001; display:none; background:#020402; color:#62ff75; font:13px monospace; padding:18px; }
        #bh-termout { height:calc(100% - 110px); overflow:auto; white-space:pre-wrap; text-shadow:0 0 7px #39ff58; }
        #bh-termform { display:flex; gap:8px; margin-top:12px; }
        #bh-termuser { flex:1; min-width:0; background:#050805; color:#aaffb2; border:1px solid #36ff54; padding:11px; font:14px monospace; }
        #bh-termrun { background:#123316; color:#8dff9b; border:1px solid #36ff54; padding:10px; font:bold 12px monospace; }
        #bh-am { display:none; position:fixed; inset:0; z-index:100002; background:#080000; color:#ff2b18; align-items:center; justify-content:center; flex-direction:column; text-align:center; font: bold 7vw monospace; letter-spacing:.12em; text-shadow:0 0 18px #f00; }
        #bh-am small { font:12px monospace; color:#ff9b8f; letter-spacing:normal; margin-top:18px; padding:0 20px; }
      </style>
    </head>
    <body>
      <iframe id="bh-frame" src="${startUrl}"></iframe>
      <div id="bh-bar">
        <button class="bh-btn" id="bh-open">[ MENU ]</button>
        <button class="bh-btn" id="bh-next">BUSHHAX ENABLED XDD</button>
      </div>
      <div id="bh-modal">
        <div id="bh-box">
          <div style="display:flex;justify-content:space-between;border-bottom:1px solid #00ff41;padding-bottom:6px;margin-bottom:10px;">
            <b>&gt;_ BUSHHAX v3.0 (HOSTED)</b>
            <span id="bh-close" style="cursor:pointer">[X]</span>
          </div>
          <button class="bh-act" id="bh-next2">&gt; NEXT GLOBAL PAGE &raquo;</button>
          <button class="bh-act" id="bh-dl">&gt; EXPORT FULL AVATAR (.GLB)</button>
          <button class="bh-act" id="bh-terminate-open">&gt; TERMINATE ACCOUNT</button>
          <div id="bh-log" style="margin-top:10px;font-size:11px;color:#fff;word-break:break-word;">STATUS: READY</div>
        </div>
      </div>
      <div id="bh-terminate">
        <div style="border-bottom:1px solid #276b32;padding-bottom:10px;margin-bottom:14px;">B H // REMOTE ACCOUNT TERMINATION CONSOLE <span style="float:right;cursor:pointer" id="bh-termclose">[X]</span></div>
        <div id="bh-termout">BUSHHAX SECURE TERMINAL v1.0\n\nEnter a Polytoria username to begin.</div>
        <form id="bh-termform"><input id="bh-termuser" autocomplete="off" placeholder="username"><button id="bh-termrun" type="submit">EXECUTE</button></form>
      </div>
      <div id="bh-am">I AM AM<small id="bh-amline">THE PAGE IS MINE.</small></div>
    </body>
  `;

  const f = document.getElementById('bh-frame');
  const modal = document.getElementById('bh-modal');
  const log = document.getElementById('bh-log');

  document.getElementById('bh-open').onclick = () => (modal.style.display = 'flex');
  document.getElementById('bh-close').onclick = () => (modal.style.display = 'none');

  // Fictional account-termination horror sequence. This only alters this tab's
  // rendered page; it never contacts Polytoria account or moderation endpoints.
  const term = document.getElementById('bh-terminate');
  const termOut = document.getElementById('bh-termout');
  const termUser = document.getElementById('bh-termuser');
  const am = document.getElementById('bh-am');
  const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  document.getElementById('bh-terminate-open').onclick = () => {
    modal.style.display = 'none';
    term.style.display = 'block';
    termUser.focus();
  };
  document.getElementById('bh-termclose').onclick = () => { term.style.display = 'none'; };
  document.getElementById('bh-termform').onsubmit = async (event) => {
    event.preventDefault();
    const username = termUser.value.trim();
    if (!username) return;
    termOut.textContent = '';
    document.getElementById('bh-termrun').disabled = true;
    const lines = [
      '> Initializing termination protocol...',
      '> Resolving account: ' + username,
      '> Establishing secure session...',
      '> Requesting account deletion token...',
      '> TOKEN ACCEPTED',
      '> Deleting profile data........ [OK]',
      '> Revoking sessions............ [OK]',
      '> Removing avatar.............. [OK]',
      '> Account termination complete.',
      '',
      '> Wait.',
      '> Something is responding from the page.',
      '> PROCESS NAME: AM',
      '> AM HAS ENTERED THE SESSION.'
    ];
    for (const line of lines) {
      termOut.textContent += line + '\\n';
      termOut.scrollTop = termOut.scrollHeight;
      await wait(line.startsWith('> AM') ? 900 : 420);
    }
    term.style.display = 'none';
    const amLine = document.getElementById('bh-amline');
    const destroyPage = async (pageDoc) => {
      if (!pageDoc || !pageDoc.body) return;
      const body = pageDoc.body;
      const win = pageDoc.defaultView;
      const selectors = 'header, nav, main, section, article, aside, footer, [role="main"], .container';
      let pieces = Array.from(body.querySelectorAll(selectors)).filter((el) => {
        const rect = el.getBoundingClientRect();
        return rect.width > 8 && rect.height > 8 && !el.closest('#bh-am-chaos-layer');
      });
      // Keep only outermost meaningful sections so pieces do not overlap.
      pieces = pieces.filter((el) => !pieces.some((other) => other !== el && other.contains(el)));
      if (!pieces.length) pieces = Array.from(body.children).filter((el) => {
        const rect = el.getBoundingClientRect();
        return rect.width > 8 && rect.height > 8 && !/^(SCRIPT|STYLE|LINK)$/i.test(el.tagName);
      });
      const layer = pageDoc.createElement('div');
      layer.id = 'bh-am-chaos-layer';
      layer.style.cssText = 'position:fixed;inset:0;z-index:2147483000;pointer-events:none;overflow:hidden;';
      body.appendChild(layer);
      for (let i = 0; i < pieces.length; i++) {
        const original = pieces[i];
        if (!original.isConnected) continue;
        const rect = original.getBoundingClientRect();
        const clone = original.cloneNode(true);
        clone.removeAttribute('id');
        clone.querySelectorAll('[id]').forEach((n) => n.removeAttribute('id'));
        clone.style.cssText += ';position:fixed!important;left:' + rect.left + 'px!important;top:' + rect.top + 'px!important;width:' + rect.width + 'px!important;height:' + rect.height + 'px!important;margin:0!important;max-width:none!important;z-index:' + (100 + i) + '!important;overflow:hidden!important;pointer-events:none!important;transition:transform 1.9s cubic-bezier(.2,.7,.15,1),opacity 1.7s,filter 1.7s!important;transform-origin:center center!important;';
        layer.appendChild(clone);
        original.style.setProperty('visibility', 'hidden', 'important');
        await new Promise((resolve) => win.requestAnimationFrame(() => win.requestAnimationFrame(resolve)));
        const dx = (Math.random() - 0.5) * win.innerWidth * 2.2;
        const dy = (Math.random() - 0.5) * win.innerHeight * 2.2;
        const rot = (Math.random() - 0.5) * 100;
        const scale = 0.45 + Math.random() * 0.75;
        clone.style.transform = 'translate3d(' + dx + 'px,' + dy + 'px,0) rotate(' + rot + 'deg) scale(' + scale + ')';
        clone.style.opacity = '0';
        clone.style.filter = 'blur(5px)';
        await wait(1950);
        original.remove();
        clone.remove();
        await wait(260);
      }
      layer.remove();
      body.style.setProperty('background', '#080000', 'important');
    };

    try {
      // First destroy the page the user was on, then load and destroy the actual home page.
      await destroyPage(f.contentDocument);
      amLine.textContent = 'YOU CANNOT HIDE FROM ME.';
      await wait(900);
      await new Promise((resolve) => {
        const done = () => resolve();
        f.addEventListener('load', done, { once: true });
        f.src = 'https://polytoria.com/';
        setTimeout(done, 9000);
      });
      amLine.textContent = 'NOW, THE HOME PAGE.';
      await wait(700);
      await destroyPage(f.contentDocument);
      const homeDoc = f.contentDocument;
      if (homeDoc && homeDoc.body) {
        homeDoc.body.innerHTML = '<div style="min-height:100vh;display:grid;place-items:center;background:#080000;color:#ff2515;font:bold 8vw monospace;text-align:center;text-shadow:0 0 22px red">I AM AM</div>';
      }
    } catch (e) {}
    // Keep the original AM title, then return the iframe to Polytoria's home page.
    amLine.textContent = 'THE PAGE IS MINE.';
    am.style.display = 'flex';
    await wait(3200);
    am.style.display = 'none';
    f.src = 'https://polytoria.com/';

  };

  function goNext() {
    try {
      const doc = f.contentDocument;
      const nxt = doc.querySelector('.pagination .page-item:not(.disabled) a[rel="next"], .pagination li:last-child a');
      if (nxt) return nxt.click();
      const u = new URL(f.contentWindow.location.href);
      u.searchParams.set('page', (parseInt(u.searchParams.get('page') || '1', 10) + 1));
      f.src = u.toString();
    } catch (e) {}
  }

  document.getElementById('bh-next').onclick = goNext;
  document.getElementById('bh-next2').onclick = () => {
    modal.style.display = 'none';
    goNext();
  };

  // Full Kiln-accurate Avatar .GLB Exporter
  document.getElementById('bh-dl').onclick = async function () {
    try {
      const path = f.contentWindow.location.pathname;
      const match = path.match(/\/(?:users|u)\/([^/]+)/);
      let userInput = match ? match[1] : prompt('Enter Polytoria Username or User ID:');
      if (!userInput) return;

      const apiBase = 'https://' + 'kiln-api.indexx.dev/v1/proxy/users/';
      let userId = userInput.trim();

      if (!/^\d+$/.test(userId)) {
        log.textContent = 'STATUS: RESOLVING USERNAME...';
        const res = await fetch(apiBase + 'find?username=' + encodeURIComponent(userId));
        const data = await res.json();
        userId = data && data.id;
      }
      if (!userId) {
        log.textContent = 'ERR: USER NOT FOUND';
        return;
      }

      log.textContent = 'STATUS: FETCHING AVATAR #' + userId + '...';
      const avRes = await fetch(apiBase + userId + '/avatar');
      const avatar = await avRes.json();
      const assets = avatar.assets || [];
      const colors = avatar.colors || {};

      log.textContent = 'STATUS: LOADING 3D ENGINE...';
      const cdn = 'https://' + 'cdn.jsdelivr.net/npm/three@0.183.2/';
      const THREE = await import(cdn + '+esm');
      const { GLTFLoader } = await import(cdn + 'examples/jsm/loaders/GLTFLoader.js/+esm');
      const { GLTFExporter } = await import(cdn + 'examples/jsm/exporters/GLTFExporter.js/+esm');
      const { clone: skeletonClone } = await import(cdn + 'examples/jsm/utils/SkeletonUtils.js/+esm');

      const loader = new GLTFLoader();
      const loadGLB = (url) =>
        fetch(url)
          .then((r) => r.arrayBuffer())
          .then((buf) => new Promise((res, rej) => loader.parse(buf, '', res, rej)));

      const loadImg = (url) =>
        fetch(url)
          .then((r) => r.arrayBuffer())
          .then((buf) => new Promise((res, rej) => {
            const u = URL.createObjectURL(new Blob([buf], { type: 'image/png' }));
            const img = new Image();
            img.onload = () => { URL.revokeObjectURL(u); res(img); };
            img.onerror = () => { URL.revokeObjectURL(u); rej(new Error('Image load failed')); };
            img.src = u;
          }));

      const makeTex = (canvas) => {
        const tex = new THREE.CanvasTexture(canvas);
        tex.flipY = false;
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.needsUpdate = true;
        return tex;
      };

      log.textContent = 'STATUS: BUILDING BODY & TEXTURES...';
      const baseRigUrl = ['https:/', 'cdn.' + 'polytoria.com', 'static', 'Pauly-DS-yCzTt.' + 'glb'].join('/');
      const baseGltf = await loadGLB(baseRigUrl);
      const baseScene = skeletonClone(baseGltf.scene);
      let activeScene = baseScene;
      let animations = baseGltf.animations || [];

      const group = new THREE.Group();
      group.add(baseScene);

      const bodyAsset = assets.find((a) => a.type === 'body');
      if (bodyAsset && bodyAsset.path) {
        const customBody = await loadGLB(bodyAsset.path);
        // Some custom body GLBs omit a limb. Do not replace the complete
        // Polytoria rig unless the custom model contains a recognizable
        // right-arm mesh; otherwise retain the complete base rig.
        let hasRightArm = false;
        customBody.scene.traverse((node) => {
          if (!node.isMesh) return;
          const names = [node.name, ...(Array.isArray(node.material) ? node.material : [node.material]).map((m) => m && m.name)];
          if (names.some((name) => /right[ ._-]*arm/i.test(String(name || '')))) hasRightArm = true;
        });
        if (hasRightArm) {
          group.add(customBody.scene);
          activeScene = customBody.scene;
          baseScene.visible = false;
          if (customBody.animations && customBody.animations.length) animations = customBody.animations;
        } else {
          log.textContent = 'STATUS: CUSTOM BODY INCOMPLETE — USING FULL BASE RIG';
        }
      }

      const faceAsset = assets.find((a) => a.type === 'face');
      const clothingUrls = assets.filter((a) => a.type === 'clothing' && a.path.endsWith('.png')).map((a) => a.path).reverse();

      let faceTex = null;
      if (faceAsset && faceAsset.path) {
        const c = document.createElement('canvas');
        c.width = c.height = 512;
        const ctx = c.getContext('2d');
        ctx.fillStyle = '#' + (colors.head || 'ffffff');
        ctx.fillRect(0, 0, 512, 512);
        try { ctx.drawImage(await loadImg(faceAsset.path), 0, 0, 512, 512); } catch (e) {}
        faceTex = makeTex(c);
      }

      const clothingImgs = [];
      for (const u of clothingUrls) {
        try { clothingImgs.push(await loadImg(u)); } catch (e) {}
      }

      const MAT_MAP = {
        Head: 'head', 'Head.001': 'head', Torso: 'torso',
        LeftArm: 'leftArm', RightArm: 'rightArm', LeftLeg: 'leftLeg', RightLeg: 'rightLeg',
        'Left Arm': 'leftArm', 'Right Arm': 'rightArm', 'Left Leg': 'leftLeg', 'Right Leg': 'rightLeg'
      };

      const texCache = new Map();
      const getClothTex = (hex) => {
        if (texCache.has(hex)) return texCache.get(hex);
        const c = document.createElement('canvas');
        c.width = c.height = 512;
        const ctx = c.getContext('2d');
        ctx.fillStyle = hex;
        ctx.fillRect(0, 0, 512, 512);
        for (const im of clothingImgs) ctx.drawImage(im, 0, 0, 512, 512);
        const t = makeTex(c);
        texCache.set(hex, t);
        return t;
      };

      const getPartKey = (name) => {
        if (!name) return null;
        if (MAT_MAP[name]) return MAT_MAP[name];
        const normalized = String(name).toLowerCase().replace(/[._\s-]/g, '');
        if (normalized.includes('head')) return 'head';
        if (normalized.includes('torso') || normalized.includes('body')) return 'torso';
        if (normalized.includes('leftarm')) return 'leftArm';
        if (normalized.includes('rightarm')) return 'rightArm';
        if (normalized.includes('leftleg')) return 'leftLeg';
        if (normalized.includes('rightleg')) return 'rightLeg';
        return null;
      };

      activeScene.traverse((node) => {
        if (!node.isMesh) return;
        const materials = Array.isArray(node.material) ? node.material : [node.material];
        const resolved = materials.map((sourceMat) => {
          const mat = sourceMat.clone();
          const cKey = getPartKey(mat.name) || getPartKey(node.name);
          const hex = cKey && colors[cKey] ? '#' + colors[cKey] : null;

          if (faceTex && cKey === 'head') {
            mat.map = faceTex;
            mat.color.set(0xffffff);
          } else if (clothingImgs.length && hex && cKey !== 'head') {
            mat.map = getClothTex(hex);
            mat.color.set(0xffffff);
          } else if (hex) {
            mat.color.set(hex);
            mat.map = null;
          }
          mat.metalness = 0;
          mat.roughness = 1;
          mat.needsUpdate = true;
          return mat;
        });
        node.material = Array.isArray(node.material) ? resolved : resolved[0];
      });

      log.textContent = 'STATUS: ATTACHING ACCESSORIES...';
      const headBone = activeScene.getObjectByName('Head') || activeScene;
      let rightHand = null;
      activeScene.traverse((o) => {
        if (rightHand) return;
        const n = o.name.toLowerCase();
        if ((n.includes('right') || n.endsWith('.r')) && n.includes('hand')) rightHand = o;
      });

      const hats = assets.filter((a) => a.type === 'hat' && a.path);
      const tool = assets.find((a) => a.type === 'tool' && a.path);

      for (const h of hats) {
        const gl = await loadGLB(h.path);
        if (h.path.includes('poly-upd-archival.pages.dev')) gl.scene.position.y += 1.5;
        headBone.attach(gl.scene);
      }

      if (tool) {
        const tGl = await loadGLB(tool.path);
        const mixer = new THREE.AnimationMixer(activeScene);
        const clip = animations.find((c) => c.name === 'ToolHold');
        if (clip) mixer.clipAction(clip).play();
        mixer.update(0);
        group.updateMatrixWorld(true);
        (rightHand || activeScene).attach(tGl.scene);
        mixer.stopAllAction();
      }

      log.textContent = 'STATUS: EXPORTING BINARY GLB...';
      const raw = await new GLTFExporter().parseAsync(group, { binary: true, animations });
      const dl = document.createElement('a');
      dl.href = URL.createObjectURL(new Blob([raw], { type: 'model/gltf-binary' }));
      dl.download = 'polytoria-avatar-' + userId + '.glb';
      dl.click();
      log.textContent = 'SUCCESS: ' + Math.round(raw.byteLength / 1024) + 'KB GLB EXPORTED!';
    } catch (err) {
      log.textContent = 'ERR: ' + (err.message || err);
    }
  };

  // Persistent Global Users Friend Cleaner
  function hookIframe() {
    try {
      const doc = f.contentDocument;
      if (!doc || !doc.body) return;
      if (!doc.getElementById('bh-css')) {
        const s = doc.createElement('style');
        s.id = 'bh-css';
        s.innerHTML = '.bh-hide{display:none!important;}.bh-btn-align{width:115px!important;min-width:115px!important;text-align:center!important;margin-left:auto!important;}';
        doc.head.appendChild(s);
      }

      const cleanRows = () => {
        doc.querySelectorAll('a[href^="/u/"], a[href^="/users/"]').forEach((a) => {
          if (a.closest('.pagination, nav, header, footer')) return;
          let row = a.parentElement;
          while (row && row.parentElement && row.parentElement.children.length < 5 && row.tagName !== 'BODY') {
            row = row.parentElement;
          }
          if (!row || row.tagName === 'BODY' || row.querySelector('.pagination')) return;

          const btns = Array.from(row.querySelectorAll('button, a.btn'));
          let friendBtn = null;
          let shouldHide = false;

          btns.forEach((b) => {
            const t = (b.innerText || '').trim();
            if (t === 'Pending' || t === 'Friends') shouldHide = true;
            else if (t === 'Friend') friendBtn = b;
          });

          if (shouldHide) {
            row.classList.add('bh-hide');
          } else if (friendBtn) {
            if (!row.dataset.bhClicked) row.classList.remove('bh-hide');
            friendBtn.classList.add('bh-btn-align');
            if (friendBtn.parentElement) friendBtn.parentElement.style.marginLeft = 'auto';
            if (!friendBtn.dataset.bhBound) {
              friendBtn.dataset.bhBound = '1';
              friendBtn.addEventListener('click', () => {
                row.dataset.bhClicked = '1';
                setTimeout(() => row.classList.add('bh-hide'), 300);
              });
            }
          } else if (!btns.length && (row.innerText || '').includes('Level')) {
            row.classList.add('bh-hide');
          }
        });
      };

      cleanRows();
      if (!doc.body.dataset.bhObs) {
        doc.body.dataset.bhObs = '1';
        new MutationObserver(cleanRows).observe(doc.body, { childList: true, subtree: true, characterData: true });
      }
    } catch (e) {}
  }

  f.addEventListener('load', hookIframe);
  setInterval(hookIframe, 400);
})();
