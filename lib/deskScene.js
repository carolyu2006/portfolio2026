// The home page's desk: a top-down still life in Three.js, laid out like a
// product flat lay on crumpled kraft paper. On it a waxed-canvas notebook and a
// card-covered one (both stamped with Carol's own mark), a speckled bud vase
// with dried stems and a pewter cup of pens. The paper is a scan; every other
// surface is drawn here on a canvas.
//
// createDeskScene(THREE, extras, host, canvas, options) builds it into `canvas`,
// sized to `host`, and returns a function that tears it all down.
// options.fitRect() returns the box (in host pixels) the objects should fit
// into; options.paperImages holds the scanned paper. The scene is still: it is
// drawn once before this returns, and again on resize.

// Seeded, so the creases and the speckles are the same on every visit.
let seed = 26;
const rand = () => {
  seed = (seed * 16807) % 2147483647;
  return (seed - 1) / 2147483646;
};
const between = (a, b) => a + (b - a) * rand();

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return [c, c.getContext('2d')];
}

// ---- Surfaces ---------------------------------------------------------------

// Crumpled kraft paper, as a colour map and a matching bump map. Both are
// drawn from the same creases: a few soft folds and small wrinkles, then fine
// grain and sparse dark slivers of fibre on the colour.
function drawKraftPaper(w, h, bumpScale = 0.5) {
  const [c, g] = makeCanvas(w, h);
  const [b, bg] = makeCanvas(Math.round(w * bumpScale), Math.round(h * bumpScale));
  const k = bumpScale;
  const canFilter = 'filter' in g;

  g.fillStyle = '#4e4740';
  g.fillRect(0, 0, w, h);
  bg.fillStyle = 'rgb(128,128,128)';
  bg.fillRect(0, 0, b.width, b.height);

  // Broad mottling, lighter and darker.
  for (let i = 0; i < 90; i += 1) {
    const x = rand() * w;
    const y = rand() * h;
    const r = between(120, 520);
    const grad = g.createRadialGradient(x, y, 0, x, y, r);
    const light = rand() < 0.5;
    grad.addColorStop(0, light ? `rgba(128,118,106,${between(0.04, 0.09)})` : `rgba(30,26,22,${between(0.05, 0.1)})`);
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = grad;
    g.fillRect(x - r, y - r, r * 2, r * 2);
  }

  // A crease: a wandering line. Light catches one side (the window is up and
  // to the left) and the other falls into shade; on the bump map it's a ridge.
  const crease = (length, stepMin, stepMax, jitter, strength, width) => {
    let x = rand() * w;
    let y = rand() * h;
    let angle = rand() * Math.PI * 2;
    const pts = [[x, y]];
    let travelled = 0;
    while (travelled < length) {
      const step = between(stepMin, stepMax);
      angle += between(-jitter, jitter);
      x += Math.cos(angle) * step;
      y += Math.sin(angle) * step;
      pts.push([x, y]);
      travelled += step;
    }
    const path = (ctx, dx, dy, scale) => {
      ctx.beginPath();
      pts.forEach(([px, py], i) => {
        const X = (px + dx) * scale;
        const Y = (py + dy) * scale;
        if (i === 0) ctx.moveTo(X, Y); else ctx.lineTo(X, Y);
      });
    };
    g.lineJoin = 'round';
    g.lineCap = 'round';
    // Soft shading either side.
    if (canFilter) g.filter = `blur(${width * 2.5}px)`;
    g.lineWidth = width * 6;
    g.strokeStyle = `rgba(22,19,16,${strength * 0.35})`;
    path(g, width * 2.5, width * 2.5, 1);
    g.stroke();
    g.strokeStyle = `rgba(150,140,128,${strength * 0.3})`;
    path(g, -width * 2.5, -width * 2.5, 1);
    g.stroke();
    if (canFilter) g.filter = 'none';
    // The fold itself.
    g.lineWidth = width;
    g.strokeStyle = `rgba(140,131,120,${strength})`;
    path(g, -width * 0.6, -width * 0.6, 1);
    g.stroke();
    g.strokeStyle = `rgba(20,17,14,${strength * 0.9})`;
    path(g, width * 0.6, width * 0.6, 1);
    g.stroke();
    // Ridge on the bump map.
    bg.lineJoin = 'round';
    bg.lineCap = 'round';
    if (canFilter) bg.filter = `blur(${Math.max(1, width * k * 1.5)}px)`;
    bg.lineWidth = Math.max(1, width * k * 2.2);
    bg.strokeStyle = `rgba(255,255,255,${Math.min(1, strength * 2.4)})`;
    path(bg, 0, 0, k);
    bg.stroke();
    if (canFilter) bg.filter = 'none';
  };

  for (let i = 0; i < 12; i += 1) crease(between(500, 1600), 60, 220, 0.45, between(0.06, 0.12), between(1.8, 3));
  for (let i = 0; i < 70; i += 1) crease(between(30, 160), 8, 40, 0.9, between(0.03, 0.07), between(0.8, 1.4));

  // Big soft rises and dips on the bump map, so the sheet isn't flat.
  for (let i = 0; i < 40; i += 1) {
    const x = rand() * b.width;
    const y = rand() * b.height;
    const r = between(40, 160);
    const grad = bg.createRadialGradient(x, y, 0, x, y, r);
    grad.addColorStop(0, rand() < 0.5 ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.12)');
    grad.addColorStop(1, 'rgba(128,128,128,0)');
    bg.fillStyle = grad;
    bg.fillRect(x - r, y - r, r * 2, r * 2);
  }

  // Grain: every pixel nudged lighter or darker, with now and then a pale
  // fleck, so the sheet reads as paper up close. The bump map gets the same.
  const grain = (ctx, cw, ch, amount, pale) => {
    const img = ctx.getImageData(0, 0, cw, ch);
    const d = img.data;
    for (let i = 0; i < d.length; i += 4) {
      let n = (rand() - 0.5) * amount;
      if (pale && rand() < 0.012) n += between(18, 34);
      d[i] += n;
      d[i + 1] += n;
      d[i + 2] += n * 0.92;
    }
    ctx.putImageData(img, 0, 0);
  };
  grain(g, w, h, 30, true);
  grain(bg, b.width, b.height, 26, false);

  // Sparse dark slivers of fibre, and a few dots.
  g.lineCap = 'round';
  for (let i = 0; i < 260; i += 1) {
    const x = rand() * w;
    const y = rand() * h;
    const a = rand() * Math.PI * 2;
    const len = between(3, rand() < 0.15 ? 26 : 12);
    g.strokeStyle = `rgba(${between(18, 34)},${between(15, 28)},${between(12, 24)},${between(0.55, 0.9)})`;
    g.lineWidth = between(0.8, 2.2);
    g.beginPath();
    g.moveTo(x, y);
    g.quadraticCurveTo(x + Math.cos(a + 0.4) * len * 0.5, y + Math.sin(a + 0.4) * len * 0.5, x + Math.cos(a) * len, y + Math.sin(a) * len);
    g.stroke();
  }
  for (let i = 0; i < 500; i += 1) {
    g.fillStyle = `rgba(${between(18, 34)},${between(15, 28)},${between(12, 24)},${between(0.35, 0.8)})`;
    g.beginPath();
    g.arc(rand() * w, rand() * h, between(0.6, 2.2), 0, Math.PI * 2);
    g.fill();
  }
  return { color: c, bump: b };
}

// Mottling and fibre for a cover; `weave` adds the cross-hatch of canvas cloth.
function drawCover(w, h, base, { weave = false, fleck = 'rgba(0,0,0,0.08)' } = {}) {
  const [c, g] = makeCanvas(w, h);
  g.fillStyle = base;
  g.fillRect(0, 0, w, h);
  for (let i = 0; i < 40; i += 1) {
    const x = rand() * w;
    const y = rand() * h;
    const r = between(60, 220);
    const grad = g.createRadialGradient(x, y, 0, x, y, r);
    const light = rand() < 0.5;
    grad.addColorStop(0, light ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.09)');
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = grad;
    g.fillRect(x - r, y - r, r * 2, r * 2);
  }
  if (weave) {
    g.lineWidth = 1;
    for (let x = 0; x < w; x += 3) {
      g.strokeStyle = `rgba(0,0,0,${between(0.03, 0.1)})`;
      g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke();
    }
    for (let y = 0; y < h; y += 3) {
      g.strokeStyle = `rgba(255,255,255,${between(0.01, 0.05)})`;
      g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke();
    }
  }
  for (let i = 0; i < 5000; i += 1) {
    g.fillStyle = fleck;
    g.fillRect(rand() * w, rand() * h, between(1, 4), 1);
  }
  // Darker, worn edges.
  const edge = g.createLinearGradient(0, 0, w, 0);
  edge.addColorStop(0, 'rgba(0,0,0,0.22)');
  edge.addColorStop(0.05, 'rgba(0,0,0,0)');
  edge.addColorStop(0.95, 'rgba(0,0,0,0)');
  edge.addColorStop(1, 'rgba(0,0,0,0.22)');
  g.fillStyle = edge;
  g.fillRect(0, 0, w, h);
  return [c, g];
}

function spaced(g, text, x, y, spacing) {
  // Canvas letter-spacing where supported; otherwise plain.
  if ('letterSpacing' in g) g.letterSpacing = `${spacing}px`;
  g.fillText(text, x, y);
  if ('letterSpacing' in g) g.letterSpacing = '0px';
}

// Stamped type: an ink colour, plus a highlight and a shadow either side for a
// pressed-in look.
function stamp(g, draw, ink, { pressed = 0.6 } = {}) {
  g.save();
  g.fillStyle = `rgba(0,0,0,${0.35 * pressed})`;
  g.translate(0, -2);
  draw();
  g.restore();
  g.save();
  g.fillStyle = `rgba(255,255,255,${0.18 * pressed})`;
  g.translate(0, 2);
  draw();
  g.restore();
  g.fillStyle = ink;
  draw();
}

// The waxed canvas notebook, stamped in faded gold.
function drawDarkNotebook(w, h) {
  const [c, g] = drawCover(w, h, '#3f3e39', { weave: true });
  // Stitching inset from the edge.
  g.setLineDash([14, 10]);
  g.strokeStyle = 'rgba(20,20,18,0.55)';
  g.lineWidth = 3;
  g.strokeRect(26, 26, w - 52, h - 52);
  g.setLineDash([]);

  g.textAlign = 'center';
  g.textBaseline = 'alphabetic';
  const cx = w / 2;
  const top = h * 0.34;
  const ink = 'rgba(196, 178, 128, 0.88)';
  stamp(g, () => {
    g.font = '700 150px "Barlow Condensed", "Arial Narrow", sans-serif';
    spaced(g, 'CAROL YU', cx, top, 6);
    g.font = '600 52px "Barlow Condensed", "Arial Narrow", sans-serif';
    spaced(g, 'PRODUCT DESIGN', cx, top + 74, 10);
    g.fillRect(cx - 150, top + 104, 300, 3);
    g.font = '400 34px "Courier Prime", "Courier New", monospace';
    spaced(g, 'N° 26 — NEW YORK', cx, top + 156, 2);
  }, ink, { pressed: 0.5 });
  return c;
}

// The card-covered notebook, off-white, stamped in dark ink.
function drawCardNotebook(w, h) {
  const [c, g] = drawCover(w, h, '#e4ddcf', { fleck: 'rgba(90,70,45,0.1)' });
  g.textAlign = 'center';
  const cx = w / 2;
  const top = h * 0.4;
  stamp(g, () => {
    g.font = '700 118px "Barlow Condensed", "Arial Narrow", sans-serif';
    spaced(g, 'WORK & PLAY', cx, top, 4);
    g.font = '400 36px "Courier Prime", "Courier New", monospace';
    spaced(g, 'notes on making things', cx, top + 66, 1);
    g.font = '600 46px "Barlow Condensed", "Arial Narrow", sans-serif';
    spaced(g, 'C. Y. — 2026', cx, top + 136, 8);
  }, 'rgba(48, 44, 40, 0.82)', { pressed: 0.5 });
  return c;
}

// Speckled stoneware glaze.
function drawGlaze(w, h) {
  const [c, g] = drawCover(w, h, '#9b978f', { fleck: 'rgba(255,255,255,0.05)' });
  for (let i = 0; i < 2600; i += 1) {
    const r = between(0.6, rand() < 0.08 ? 5 : 2.2);
    g.fillStyle = `rgba(${between(20, 60)}, ${between(18, 50)}, ${between(15, 40)}, ${between(0.4, 0.9)})`;
    g.beginPath();
    g.arc(rand() * w, rand() * h, r, 0, Math.PI * 2);
    g.fill();
  }
  return c;
}

// Brushed pewter.
function drawPewter(w, h) {
  const [c, g] = makeCanvas(w, h);
  g.fillStyle = '#7b7972';
  g.fillRect(0, 0, w, h);
  for (let y = 0; y < h; y += 1) {
    g.fillStyle = `rgba(${rand() < 0.5 ? '0,0,0' : '255,255,255'},${between(0.01, 0.06)})`;
    g.fillRect(0, y, w, 1);
  }
  for (let i = 0; i < 30; i += 1) {
    const x = rand() * w;
    const y = rand() * h;
    const r = between(20, 90);
    const grad = g.createRadialGradient(x, y, 0, x, y, r);
    grad.addColorStop(0, 'rgba(30,28,24,0.18)');
    grad.addColorStop(1, 'rgba(30,28,24,0)');
    g.fillStyle = grad;
    g.fillRect(x - r, y - r, r * 2, r * 2);
  }
  return c;
}

// ---- Scene ------------------------------------------------------------------

export function createDeskScene(THREE, extras, host, canvas, options = {}) {
  seed = 26;
  const { RoundedBoxGeometry, RoomEnvironment } = extras;
  const disposables = [];
  const keep = (thing) => { disposables.push(thing); return thing; };

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.VSMShadowMap;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#635648');

  // Soft reflections for the pewter and the glaze.
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTexture = keep(pmrem.fromScene(new RoomEnvironment(), 0.04).texture);
  pmrem.dispose();
  scene.environment = envTexture;
  scene.environmentIntensity = 0.35;

  // Looking straight down. Screen right is +x, screen down is +z.
  const FOV = 26;
  const camera = new THREE.PerspectiveCamera(FOV, 1, 0.5, 200);
  camera.up.set(0, 0, -1);

  const maxAniso = renderer.capabilities.getMaxAnisotropy();
  const texture = (source, { srgb = true, wrap = false } = {}) => {
    const t = keep(new THREE.CanvasTexture(source));
    if (srgb) t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = maxAniso;
    if (wrap) t.wrapS = t.wrapT = THREE.MirroredRepeatWrapping;
    return t;
  };

  // ---- Lights: a window up and to the left, so shadows fall down-right.
  scene.add(new THREE.HemisphereLight('#f6f1ea', '#33302c', 0.65));
  const sun = new THREE.DirectionalLight('#fbf4ea', 2.0);
  sun.position.set(-5, 10, -6);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.radius = 9;
  sun.shadow.blurSamples = 20;
  sun.shadow.bias = -0.0004;
  Object.assign(sun.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8, near: 1, far: 30 });
  scene.add(sun);
  scene.add(sun.target);

  // ---- The paper. Normally scanned kraft (options.paperImages: a colour map
  // with the speckled grain, and the crumples' normal map), sized in layout()
  // so one scan spans more than the hero and never visibly repeats. If the
  // scans didn't load, the drawn paper stands in.
  let paperMaterial;
  const scaledPaper = [];
  if (options.paperImages) {
    const scan = (image, srgb) => {
      const t = keep(new THREE.Texture(image));
      if (srgb) t.colorSpace = THREE.SRGBColorSpace;
      t.wrapS = t.wrapT = THREE.RepeatWrapping;
      t.anisotropy = maxAniso;
      t.needsUpdate = true;
      scaledPaper.push(t);
      return t;
    };
    paperMaterial = new THREE.MeshStandardMaterial({
      map: scan(options.paperImages.color, true),
      normalMap: scan(options.paperImages.normal, false),
      // The crumples' light is baked into the colour map (the camera and sun
      // never move), so the normal map only adds a touch of real shading.
      // The colour is dimmed to the flat lay's grey-brown under the lights.
      color: new THREE.Color(0.42, 0.42, 0.42),
      normalScale: new THREE.Vector2(0.6, 0.6),
      roughness: 0.97,
      metalness: 0
    });
  } else {
    // One drawing covers 8 × 4 units, so the grain stays fine; mirrored.
    const paper = drawKraftPaper(2560, 1280, 0.6);
    const paperMap = texture(paper.color, { wrap: true });
    const paperBump = texture(paper.bump, { srgb: false, wrap: true });
    paperMap.repeat.set(40 / 8, 40 / 4);
    paperBump.repeat.set(40 / 8, 40 / 4);
    paperMaterial = new THREE.MeshStandardMaterial({ map: paperMap, bumpMap: paperBump, bumpScale: 1.6, roughness: 0.97, metalness: 0 });
  }
  const desk = new THREE.Mesh(keep(new THREE.PlaneGeometry(40, 40)), keep(paperMaterial));
  desk.rotation.x = -Math.PI / 2;
  desk.receiveShadow = true;
  scene.add(desk);

  // ---- The objects, in a group laid out about its own centre:
  // vase · canvas notebook · kraft notebook · cup, left to right.
  const group = new THREE.Group();
  scene.add(group);

  const addItem = (root, x, z, ry = 0) => {
    root.position.set(x, 0, z);
    root.rotation.y = ry;
    root.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
    group.add(root);
    return root;
  };

  // Notebooks.
  const notebook = (w, d, drawFace, edgeColor, pageColor) => {
    const t = 0.075;
    const root = new THREE.Group();
    const body = new THREE.Mesh(
      keep(new RoundedBoxGeometry(w, t, d, 3, 0.018)),
      keep(new THREE.MeshStandardMaterial({ color: edgeColor, roughness: 0.9 }))
    );
    body.position.y = t / 2;
    // A sliver of pages showing along the open edge.
    const pages = new THREE.Mesh(
      keep(new THREE.BoxGeometry(w * 0.96, t * 0.55, d * 0.97)),
      keep(new THREE.MeshStandardMaterial({ color: pageColor, roughness: 0.95 }))
    );
    pages.position.set(0.012, t / 2, 0);
    const face = new THREE.Mesh(
      keep(new THREE.PlaneGeometry(w - 0.012, d - 0.012)),
      keep(new THREE.MeshStandardMaterial({ map: texture(drawFace(1024, Math.round(1024 * d / w))), roughness: 0.82 }))
    );
    face.rotation.x = -Math.PI / 2;
    face.position.y = t + 0.0015;
    root.add(body, pages, face);
    return root;
  };

  addItem(notebook(1.36, 1.96, drawDarkNotebook, '#2f2e2a', '#d9d2c2'), -0.62, 0.02, 0.015);
  addItem(notebook(1.24, 1.78, drawCardNotebook, '#cfc6b4', '#f1ece2'), 0.92, 0.05, -0.03);

  // The bud vase: turned, speckled, with dried stems leaning out over the desk.
  {
    const root = new THREE.Group();
    const profile = [
      [0.0, 0.0], [0.16, 0.0], [0.24, 0.05], [0.31, 0.16], [0.33, 0.27], [0.3, 0.39],
      [0.2, 0.5], [0.1, 0.57], [0.075, 0.62], [0.085, 0.66], [0.06, 0.665], [0.05, 0.6]
    ].map(([r, y]) => new THREE.Vector2(r, y));
    const vase = new THREE.Mesh(
      keep(new THREE.LatheGeometry(profile, 64)),
      keep(new THREE.MeshStandardMaterial({ map: texture(drawGlaze(1024, 512)), roughness: 0.5, metalness: 0.02 }))
    );
    root.add(vase);

    const stemMat = keep(new THREE.MeshStandardMaterial({ color: '#8b8560', roughness: 0.9 }));
    const budMat = keep(new THREE.MeshStandardMaterial({ color: '#dccfae', roughness: 0.85 }));
    const stems = [
      [[0, 0.6, 0], [-0.06, 0.9, -0.05], [-0.3, 1.0, -0.2], [-0.62, 0.86, -0.42]],
      [[0, 0.6, 0], [-0.1, 0.86, 0.02], [-0.42, 0.9, 0.04], [-0.78, 0.72, 0.1]],
      [[0, 0.6, 0], [0.02, 0.88, -0.08], [-0.12, 1.02, -0.36], [-0.3, 0.96, -0.66]],
      [[0, 0.6, 0], [-0.04, 0.82, 0.06], [-0.24, 0.84, 0.26], [-0.5, 0.7, 0.44]]
    ];
    stems.forEach((pts) => {
      const curve = new THREE.CatmullRomCurve3(pts.map(([x, y, z]) => new THREE.Vector3(x, y, z)));
      root.add(new THREE.Mesh(keep(new THREE.TubeGeometry(curve, 40, 0.008, 6, false)), stemMat));
      // A small cluster of dried buds at the tip, and one or two along the way.
      const tip = curve.getPoint(1);
      for (let i = 0; i < 6; i += 1) {
        const bud = new THREE.Mesh(keep(new THREE.SphereGeometry(between(0.022, 0.036), 12, 10)), budMat);
        bud.position.set(tip.x + between(-0.05, 0.05), tip.y + between(-0.02, 0.03), tip.z + between(-0.05, 0.05));
        root.add(bud);
      }
      const mid = curve.getPoint(between(0.6, 0.8));
      const bud = new THREE.Mesh(keep(new THREE.SphereGeometry(0.026, 12, 10)), budMat);
      bud.position.copy(mid);
      root.add(bud);
    });
    addItem(root, -2.02, -0.1);
  }

  // The pewter cup, with pens leaning out of it.
  {
    const root = new THREE.Group();
    const profile = [
      [0.0, 0.0], [0.25, 0.0], [0.265, 0.015], [0.27, 0.56], [0.262, 0.575],
      [0.25, 0.565], [0.245, 0.04], [0.0, 0.04]
    ].map(([r, y]) => new THREE.Vector2(r, y));
    const cupTex = texture(drawPewter(512, 256));
    const cup = new THREE.Mesh(
      keep(new THREE.LatheGeometry(profile, 64)),
      keep(new THREE.MeshStandardMaterial({ map: cupTex, metalness: 0.85, roughness: 0.42, side: THREE.DoubleSide }))
    );
    root.add(cup);

    const pen = (length, radius, color, { metal = 0.2, rough = 0.5, sides = 20, tilt, turn, offset }) => {
      const m = new THREE.Mesh(
        keep(new THREE.CylinderGeometry(radius, radius, length, sides)),
        keep(new THREE.MeshStandardMaterial({ color, metalness: metal, roughness: rough }))
      );
      // Stand it in the cup, then lean it out.
      const holder = new THREE.Group();
      m.position.y = length / 2;
      holder.add(m);
      holder.position.set(offset[0], 0.05, offset[1]);
      holder.rotation.set(0, turn, tilt);
      root.add(holder);
    };
    pen(1.0, 0.026, '#161616', { rough: 0.35, tilt: 0.62, turn: 0.35, offset: [0.06, 0.03] });
    pen(0.94, 0.024, '#b8935a', { metal: 0.9, rough: 0.28, tilt: 0.7, turn: -0.75, offset: [-0.05, 0.06] });
    pen(1.05, 0.03, '#6b6a64', { sides: 6, rough: 0.6, tilt: 0.55, turn: 1.25, offset: [0.0, -0.07] });
    addItem(root, 2.08, -0.24);
  }

  // The group's extent in its own units (stems and pens included), measured
  // once, with a little air around it; used to fit it to the hero.
  const bounds = new THREE.Box3().setFromObject(group);
  const GROUP = { minX: bounds.min.x - 0.1, maxX: bounds.max.x + 0.1, minZ: bounds.min.z - 0.1, maxZ: bounds.max.z + 0.1 };

  // ---- Fitting it to the hero.
  const view = { w: 1, h: 1, visH: 4, cam: new THREE.Vector3(), look: new THREE.Vector3() };

  function layout() {
    const w = host.clientWidth || 1;
    const h = host.clientHeight || 1;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;

    // The box the objects go in (host pixels), from the page's layout.
    const box = options.fitRect ? options.fitRect(w, h) : { x: w * 0.42, y: h * 0.1, w: w * 0.55, h: h * 0.8 };
    const gw = GROUP.maxX - GROUP.minX;
    const gd = GROUP.maxZ - GROUP.minZ;
    const pxPerUnit = Math.max(20, 0.86 * Math.min(box.w / gw, box.h / gd, h / 2.4));
    const visH = h / pxPerUnit;
    const visW = visH * camera.aspect;
    const height = (visH / 2) / Math.tan(THREE.MathUtils.degToRad(FOV / 2));

    // World position of the box's centre, and the group centred on it.
    const cx = ((box.x + box.w / 2) / w - 0.5) * visW;
    const cz = ((box.y + box.h / 2) / h - 0.5) * visH;
    group.position.set(cx - (GROUP.minX + GROUP.maxX) / 2, 0, cz - (GROUP.minZ + GROUP.maxZ) / 2);

    // One paper scan spans 1.6 × the hero's longer side, centred on the view.
    if (scaledPaper.length) {
      const tile = (1.6 * Math.max(w, h)) / pxPerUnit;
      const repeat = 40 / tile;
      const offset = (((0.5 - 0.5 * repeat) % 1) + 1) % 1;
      scaledPaper.forEach((t) => {
        t.repeat.set(repeat, repeat);
        t.offset.set(offset, offset);
      });
    }

    view.w = w;
    view.h = h;
    view.visH = visH;
    view.cam.set(0, height, 0);
    camera.near = height * 0.4;
    camera.far = height * 2;
    camera.updateProjectionMatrix();
    sun.target.position.set(group.position.x, 0, group.position.z);
    sun.position.set(group.position.x - 5, 10, group.position.z - 6);
    dirty = true;
  }

  // ---- Drawing. Nothing moves: a frame is drawn on load and again when the
  // hero is resized, and only while it is on screen.
  let dirty = true;
  let visible = true;
  function render() {
    camera.position.copy(view.cam);
    camera.lookAt(0, 0, 0);
    renderer.render(scene, camera);
    dirty = false;
  }

  const io = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible && dirty) render();
  });
  io.observe(host);

  const ro = new ResizeObserver(() => {
    layout();
    if (visible) render();
  });
  ro.observe(host);

  // The first frame is drawn before this returns, so the hero can be shown
  // complete straight away.
  layout();
  render();

  return function destroy() {
    io.disconnect();
    ro.disconnect();
    disposables.forEach((d) => d.dispose && d.dispose());
    renderer.dispose();
  };
}
