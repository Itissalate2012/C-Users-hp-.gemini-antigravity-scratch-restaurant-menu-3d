import * as THREE from 'three';

function createMaterial(color, roughness = 0.5, metalness = 0.05, extra = {}) {
  return new THREE.MeshStandardMaterial({
    color,
    roughness,
    metalness,
    ...extra
  });
}

function tagExplode(obj, x, y, z) {
  obj.userData.basePos = obj.position.clone();
  obj.userData.explodeOffset = new THREE.Vector3(x, y, z);
  return obj;
}

function createCeramicPlate(radius = 1.65, color = 0xfaf7f2, rimHeight = 0.14) {
  const plateGroup = new THREE.Group();
  const points = [
    new THREE.Vector2(0, 0),
    new THREE.Vector2(radius * 0.68, 0.02),
    new THREE.Vector2(radius * 0.88, rimHeight * 0.65),
    new THREE.Vector2(radius, rimHeight),
    new THREE.Vector2(radius * 0.99, rimHeight + 0.025),
    new THREE.Vector2(radius * 0.86, rimHeight * 0.72),
    new THREE.Vector2(radius * 0.66, 0.055),
    new THREE.Vector2(0, 0.045)
  ];
  const geo = new THREE.LatheGeometry(points, 56);
  const mat = createMaterial(color, 0.18, 0.06);
  const plate = new THREE.Mesh(geo, mat);
  plate.receiveShadow = true;
  plate.castShadow = true;
  plateGroup.add(plate);

  // Subtle gold rim accent
  const rimGeo = new THREE.TorusGeometry(radius * 0.96, 0.012, 10, 64);
  const rimMat = createMaterial(0xd4af37, 0.28, 0.75);
  const rim = new THREE.Mesh(rimGeo, rimMat);
  rim.rotation.x = Math.PI / 2;
  rim.position.y = rimHeight + 0.015;
  plateGroup.add(rim);

  return tagExplode(plateGroup, 0, -0.15, 0);
}

function buildBurger() {
  const group = new THREE.Group();
  group.add(createCeramicPlate(1.75, 0xf6f3ec, 0.12));

  const burgerCenter = new THREE.Group();
  burgerCenter.position.set(-0.22, 0.06, 0.05);

  // Bottom bun
  const bottomBun = new THREE.Mesh(
    new THREE.CylinderGeometry(0.68, 0.64, 0.22, 36),
    createMaterial(0xd68c45, 0.72, 0.02)
  );
  bottomBun.position.y = 0.11;
  bottomBun.castShadow = true;
  bottomBun.receiveShadow = true;
  burgerCenter.add(tagExplode(bottomBun, 0, 0.0, 0));

  // Lettuce wave
  const lettuceGroup = new THREE.Group();
  const lettuceMat = createMaterial(0x52b748, 0.58, 0.02);
  for (let i = 0; i < 10; i++) {
    const angle = (i / 10) * Math.PI * 2;
    const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.24, 14, 10), lettuceMat);
    leaf.scale.set(1.3, 0.25, 1.0);
    leaf.position.set(Math.cos(angle) * 0.45, 0.25 + (i % 2) * 0.03, Math.sin(angle) * 0.45);
    leaf.rotation.y = angle;
    leaf.castShadow = true;
    lettuceGroup.add(leaf);
  }
  burgerCenter.add(tagExplode(lettuceGroup, 0, 0.28, 0));

  // Wagyu Patty
  const patty = new THREE.Mesh(
    new THREE.CylinderGeometry(0.7, 0.71, 0.24, 36),
    createMaterial(0x4a2518, 0.78, 0.05)
  );
  patty.position.y = 0.39;
  patty.castShadow = true;
  patty.receiveShadow = true;
  burgerCenter.add(tagExplode(patty, 0, 0.55, 0));

  // Melted Cheddar
  const cheese = new THREE.Mesh(
    new THREE.BoxGeometry(1.12, 0.06, 1.12),
    createMaterial(0xf5a623, 0.35, 0.04)
  );
  cheese.position.y = 0.53;
  cheese.rotation.y = Math.PI / 6;
  cheese.castShadow = true;
  burgerCenter.add(tagExplode(cheese, 0, 0.82, 0));

  // Tomato slice
  const tomato = new THREE.Mesh(
    new THREE.CylinderGeometry(0.6, 0.6, 0.08, 32),
    createMaterial(0xd93829, 0.25, 0.05)
  );
  tomato.position.y = 0.61;
  tomato.castShadow = true;
  burgerCenter.add(tagExplode(tomato, 0, 1.08, 0));

  // Top brioche bun + sesame seeds
  const topBunGroup = new THREE.Group();
  const dome = new THREE.Mesh(
    new THREE.SphereGeometry(0.69, 36, 20, 0, Math.PI * 2, 0, Math.PI * 0.52),
    createMaterial(0xd98a3c, 0.55, 0.04)
  );
  dome.scale.set(1, 0.65, 1);
  dome.castShadow = true;
  topBunGroup.add(dome);

  const seedMat = createMaterial(0xfaf0d7, 0.5, 0.02);
  for (let i = 0; i < 18; i++) {
    const phi = Math.acos(1 - (i + 1) / 24);
    const theta = i * 2.39996;
    const seed = new THREE.Mesh(new THREE.SphereGeometry(0.022, 8, 6), seedMat);
    seed.scale.set(1.5, 0.6, 0.9);
    const r = 0.68;
    seed.position.set(
      Math.sin(phi) * Math.cos(theta) * r,
      Math.cos(phi) * r * 0.65 + 0.01,
      Math.sin(phi) * Math.sin(theta) * r
    );
    seed.lookAt(seed.position.clone().multiplyScalar(2));
    topBunGroup.add(seed);
  }
  topBunGroup.position.y = 0.66;
  burgerCenter.add(tagExplode(topBunGroup, 0, 1.38, 0));

  group.add(burgerCenter);

  // Fries side
  const friesGroup = new THREE.Group();
  const fryMat = createMaterial(0xeab543, 0.65, 0.02);
  for (let i = 0; i < 14; i++) {
    const fry = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.52 + (i % 3) * 0.1, 0.08), fryMat);
    fry.position.set(0.75 + (Math.sin(i * 1.7) * 0.18), 0.28, -0.25 + (Math.cos(i * 2.1) * 0.25));
    fry.rotation.set((i % 5 - 2) * 0.18, i * 0.4, (i % 3 - 1) * 0.24);
    fry.castShadow = true;
    friesGroup.add(fry);
  }
  group.add(tagExplode(friesGroup, 0.45, 0.25, -0.15));

  return group;
}

function buildSteak() {
  const group = new THREE.Group();
  group.add(createCeramicPlate(1.75, 0xf5f2eb, 0.13));

  // Peppercorn sauce pool
  const sauce = new THREE.Mesh(
    new THREE.CylinderGeometry(0.82, 0.85, 0.02, 36),
    createMaterial(0x3b2316, 0.15, 0.08)
  );
  sauce.scale.set(1.2, 1, 0.85);
  sauce.position.set(-0.08, 0.06, 0.08);
  group.add(tagExplode(sauce, 0, 0.08, 0));

  // Seared Ribeye Steak
  const steakShape = new THREE.Shape();
  steakShape.moveTo(-0.7, -0.35);
  steakShape.bezierCurveTo(-0.85, 0.15, -0.35, 0.55, 0.2, 0.45);
  steakShape.bezierCurveTo(0.75, 0.35, 0.82, -0.15, 0.5, -0.45);
  steakShape.bezierCurveTo(0.1, -0.6, -0.45, -0.55, -0.7, -0.35);

  const steakGeo = new THREE.ExtrudeGeometry(steakShape, {
    depth: 0.26,
    bevelEnabled: true,
    bevelThickness: 0.06,
    bevelSize: 0.05,
    bevelSegments: 4
  });
  steakGeo.rotateX(-Math.PI / 2);
  const steak = new THREE.Mesh(steakGeo, createMaterial(0x5c2618, 0.62, 0.08));
  steak.position.set(-0.05, 0.09, 0.05);
  steak.castShadow = true;
  steak.receiveShadow = true;
  group.add(tagExplode(steak, 0, 0.35, 0));

  // Herb butter pat
  const butter = new THREE.Mesh(
    new THREE.CylinderGeometry(0.18, 0.2, 0.08, 20),
    createMaterial(0xf7dc6f, 0.28, 0.04)
  );
  butter.position.set(-0.05, 0.42, 0.05);
  butter.castShadow = true;
  group.add(tagExplode(butter, 0, 0.72, 0));

  // Roasted cherry tomatoes
  const tomGroup = new THREE.Group();
  const tomMat = createMaterial(0xc0392b, 0.2, 0.05);
  [
    [0.75, 0.18, 0.35],
    [0.92, 0.17, 0.12],
    [0.65, 0.17, 0.55]
  ].forEach(([x, y, z]) => {
    const t = new THREE.Mesh(new THREE.SphereGeometry(0.13, 18, 14), tomMat);
    t.position.set(x, y, z);
    t.castShadow = true;
    tomGroup.add(t);
  });
  group.add(tagExplode(tomGroup, 0.35, 0.35, 0.25));

  // Potato wedges
  const potatoGroup = new THREE.Group();
  const potMat = createMaterial(0xd4a34c, 0.68, 0.02);
  for (let i = 0; i < 4; i++) {
    const wedge = new THREE.Mesh(new THREE.SphereGeometry(0.17, 14, 10), potMat);
    wedge.scale.set(1.4, 0.75, 0.9);
    wedge.position.set(-0.65 + i * 0.22, 0.16, -0.58 + (i % 2) * 0.12);
    wedge.rotation.y = i * 0.7;
    wedge.castShadow = true;
    potatoGroup.add(wedge);
  }
  group.add(tagExplode(potatoGroup, -0.3, 0.35, -0.35));

  return group;
}

function buildPasta() {
  const group = new THREE.Group();
  group.add(createCeramicPlate(1.65, 0xfaf8f5, 0.28));

  // Creamy truffle sauce base
  const sauce = new THREE.Mesh(
    new THREE.CylinderGeometry(0.95, 0.75, 0.08, 36),
    createMaterial(0xede0c8, 0.22, 0.05)
  );
  sauce.position.y = 0.1;
  group.add(tagExplode(sauce, 0, 0.1, 0));

  // Coiled tagliatelle
  const pastaGroup = new THREE.Group();
  const pastaMat = createMaterial(0xf3c65f, 0.45, 0.03);
  for (let i = 0; i < 7; i++) {
    const r = 0.22 + i * 0.095;
    const torus = new THREE.Mesh(new THREE.TorusGeometry(r, 0.055, 10, 32), pastaMat);
    torus.rotation.x = Math.PI / 2 + Math.sin(i) * 0.12;
    torus.rotation.y = i * 0.3;
    torus.position.y = 0.17 + (6 - i) * 0.028;
    torus.castShadow = true;
    pastaGroup.add(torus);
  }
  group.add(tagExplode(pastaGroup, 0, 0.38, 0));

  // Black truffle shavings
  const truffleGroup = new THREE.Group();
  const truffleMat = createMaterial(0x1f1a18, 0.7, 0.05);
  for (let i = 0; i < 6; i++) {
    const slice = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.015, 14), truffleMat);
    const a = (i / 6) * Math.PI * 2;
    slice.position.set(Math.cos(a) * 0.28, 0.36 + (i % 2) * 0.04, Math.sin(a) * 0.28);
    slice.rotation.set(0.35 * Math.sin(i), a, 0.3 * Math.cos(i));
    slice.castShadow = true;
    truffleGroup.add(slice);
  }
  group.add(tagExplode(truffleGroup, 0, 0.78, 0));

  // Basil leaves
  const basilMat = createMaterial(0x2d8a3e, 0.5, 0.02);
  const basil = new THREE.Group();
  for (let i = 0; i < 2; i++) {
    const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.12, 12, 8), basilMat);
    leaf.scale.set(1.5, 0.15, 0.8);
    leaf.position.set(i === 0 ? 0.08 : -0.1, 0.43, i === 0 ? 0.05 : -0.06);
    leaf.rotation.set(0.2, i * 1.3, 0.25);
    basil.add(leaf);
  }
  group.add(tagExplode(basil, 0, 1.05, 0));

  return group;
}

function buildSushi() {
  const group = new THREE.Group();

  // Dark slate board
  const slate = new THREE.Mesh(
    new THREE.BoxGeometry(2.6, 0.1, 1.65),
    createMaterial(0x23272d, 0.78, 0.08)
  );
  slate.position.y = 0.05;
  slate.receiveShadow = true;
  slate.castShadow = true;
  group.add(tagExplode(slate, 0, -0.15, 0));

  // Nigiri pieces
  const nigiriGroup = new THREE.Group();
  const riceMat = createMaterial(0xf7f7f2, 0.65, 0.02);
  const salmonMat = createMaterial(0xf27950, 0.25, 0.05);
  const tunaMat = createMaterial(0xb82937, 0.22, 0.05);

  [-0.75, -0.2].forEach((x, idx) => {
    const piece = new THREE.Group();
    const rice = new THREE.Mesh(new THREE.SphereGeometry(0.2, 16, 12), riceMat);
    rice.scale.set(1.3, 0.65, 0.75);
    rice.position.y = 0.18;
    rice.castShadow = true;
    piece.add(rice);

    const fish = new THREE.Mesh(
      new THREE.BoxGeometry(0.56, 0.08, 0.28),
      idx === 0 ? salmonMat : tunaMat
    );
    fish.position.y = 0.28;
    fish.castShadow = true;
    piece.add(fish);

    piece.position.set(x, 0, -0.22);
    piece.rotation.y = 0.15;
    nigiriGroup.add(piece);
  });
  group.add(tagExplode(nigiriGroup, -0.25, 0.45, -0.15));

  // Maki rolls
  const makiGroup = new THREE.Group();
  const noriMat = createMaterial(0x1b2b1e, 0.7, 0.04);
  const avoMat = createMaterial(0x7cb342, 0.45, 0.02);
  [0.45, 0.92].forEach((x, idx) => {
    const roll = new THREE.Group();
    const outer = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.19, 0.24, 24), noriMat);
    outer.castShadow = true;
    roll.add(outer);

    const innerRice = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.25, 24), riceMat);
    roll.add(innerRice);

    const core = new THREE.Mesh(
      new THREE.CylinderGeometry(0.07, 0.07, 0.26, 16),
      idx === 0 ? avoMat : salmonMat
    );
    roll.add(core);

    roll.position.set(x, 0.22, -0.2);
    makiGroup.add(roll);
  });
  group.add(tagExplode(makiGroup, 0.3, 0.55, -0.15));

  // Wasabi, ginger & soy dish
  const condGroup = new THREE.Group();
  const wasabi = new THREE.Mesh(
    new THREE.ConeGeometry(0.12, 0.16, 16),
    createMaterial(0x8bc34a, 0.65, 0.02)
  );
  wasabi.position.set(-0.75, 0.18, 0.42);
  condGroup.add(wasabi);

  const ginger = new THREE.Mesh(
    new THREE.SphereGeometry(0.14, 14, 10),
    createMaterial(0xf4a6a6, 0.4, 0.02)
  );
  ginger.scale.set(1.3, 0.6, 1);
  ginger.position.set(-0.35, 0.16, 0.42);
  condGroup.add(ginger);

  const soyCup = new THREE.Mesh(
    new THREE.CylinderGeometry(0.24, 0.18, 0.12, 24),
    createMaterial(0xf5f2eb, 0.2, 0.06)
  );
  soyCup.position.set(0.75, 0.16, 0.4);
  condGroup.add(soyCup);

  const soyLiquid = new THREE.Mesh(
    new THREE.CylinderGeometry(0.21, 0.21, 0.02, 24),
    createMaterial(0x1a0d08, 0.08, 0.15)
  );
  soyLiquid.position.set(0.75, 0.21, 0.4);
  condGroup.add(soyLiquid);

  group.add(tagExplode(condGroup, 0, 0.3, 0.35));

  return group;
}

function buildSalad() {
  const group = new THREE.Group();
  group.add(createCeramicPlate(1.68, 0xf3efe6, 0.24));

  // Arugula bed
  const greens = new THREE.Group();
  const greenMat = createMaterial(0x3a7d34, 0.55, 0.02);
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.22, 12, 8), greenMat);
    leaf.scale.set(1.4, 0.16, 0.8);
    leaf.position.set(Math.cos(a) * 0.65, 0.13 + (i % 3) * 0.02, Math.sin(a) * 0.65);
    leaf.rotation.set(0.2, a, 0.15);
    leaf.castShadow = true;
    greens.add(leaf);
  }
  group.add(tagExplode(greens, 0, 0.2, 0));

  // Burrata sphere
  const burrata = new THREE.Mesh(
    new THREE.SphereGeometry(0.42, 28, 22),
    createMaterial(0xfbf9f4, 0.28, 0.04)
  );
  burrata.scale.set(1.12, 0.82, 1.08);
  burrata.position.set(0, 0.28, 0);
  burrata.castShadow = true;
  group.add(tagExplode(burrata, 0, 0.65, 0));

  // Figs & cherry tomatoes
  const fruits = new THREE.Group();
  const figMat = createMaterial(0x6c2d5c, 0.45, 0.03);
  const tomMat = createMaterial(0xd93829, 0.22, 0.05);
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + 0.4;
    const fig = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.24, 16), figMat);
    fig.position.set(Math.cos(a) * 0.62, 0.24, Math.sin(a) * 0.62);
    fig.rotation.z = 0.5;
    fig.castShadow = true;
    fruits.add(fig);

    const tom = new THREE.Mesh(new THREE.SphereGeometry(0.11, 14, 12), tomMat);
    tom.position.set(Math.cos(a + 0.4) * 0.72, 0.2, Math.sin(a + 0.4) * 0.72);
    fruits.add(tom);
  }
  group.add(tagExplode(fruits, 0, 0.45, 0));

  return group;
}

function buildTarte() {
  const group = new THREE.Group();
  group.add(createCeramicPlate(1.5, 0xfaf7f2, 0.1));

  // Pastry crust
  const crust = new THREE.Mesh(
    new THREE.CylinderGeometry(0.76, 0.68, 0.24, 32),
    createMaterial(0xd49a56, 0.7, 0.02)
  );
  crust.position.y = 0.17;
  crust.castShadow = true;
  group.add(tagExplode(crust, 0, 0.15, 0));

  // Lemon curd
  const curd = new THREE.Mesh(
    new THREE.CylinderGeometry(0.7, 0.7, 0.06, 32),
    createMaterial(0xf7d02c, 0.18, 0.05)
  );
  curd.position.y = 0.28;
  group.add(tagExplode(curd, 0, 0.45, 0));

  // Piped meringue peaks
  const meringueGroup = new THREE.Group();
  const merMat = createMaterial(0xfffdf7, 0.45, 0.02);
  const toastedMat = createMaterial(0xc98845, 0.55, 0.02);
  for (let i = 0; i < 9; i++) {
    const a = (i / 8) * Math.PI * 2;
    const r = i === 8 ? 0 : 0.42;
    const peak = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.34, 18), i % 2 === 0 ? merMat : toastedMat);
    peak.position.set(Math.cos(a) * r, 0.44, Math.sin(a) * r);
    peak.castShadow = true;
    meringueGroup.add(peak);
  }
  group.add(tagExplode(meringueGroup, 0, 0.85, 0));

  // Mint leaf
  const mint = new THREE.Mesh(
    new THREE.SphereGeometry(0.11, 10, 8),
    createMaterial(0x3a9d48, 0.45, 0.02)
  );
  mint.scale.set(1.5, 0.15, 0.8);
  mint.position.set(0.08, 0.62, 0.05);
  mint.rotation.set(0.3, 0.6, 0.2);
  group.add(tagExplode(mint, 0, 1.15, 0));

  return group;
}

function buildFondant() {
  const group = new THREE.Group();
  group.add(createCeramicPlate(1.55, 0xfaf7f2, 0.11));

  // Chocolate cake
  const cake = new THREE.Mesh(
    new THREE.CylinderGeometry(0.48, 0.52, 0.46, 32),
    createMaterial(0x331a12, 0.72, 0.04)
  );
  cake.position.set(-0.22, 0.28, 0.05);
  cake.castShadow = true;
  group.add(tagExplode(cake, -0.2, 0.35, 0));

  // Flowing chocolate ganache
  const ganache = new THREE.Mesh(
    new THREE.CylinderGeometry(0.42, 0.65, 0.08, 28),
    createMaterial(0x1f0d08, 0.12, 0.12)
  );
  ganache.position.set(-0.1, 0.09, 0.15);
  group.add(tagExplode(ganache, -0.1, 0.15, 0.1));

  // Vanilla ice cream scoop
  const scoop = new THREE.Mesh(
    new THREE.SphereGeometry(0.28, 24, 18),
    createMaterial(0xf9f1dc, 0.38, 0.03)
  );
  scoop.position.set(0.48, 0.28, -0.12);
  scoop.castShadow = true;
  group.add(tagExplode(scoop, 0.35, 0.55, -0.15));

  // Raspberry
  const berry = new THREE.Mesh(
    new THREE.SphereGeometry(0.11, 14, 12),
    createMaterial(0xc2185b, 0.35, 0.04)
  );
  berry.position.set(-0.22, 0.56, 0.05);
  berry.castShadow = true;
  group.add(tagExplode(berry, -0.2, 0.9, 0));

  return group;
}

function buildCocktail() {
  const group = new THREE.Group();

  // Coaster
  const coaster = new THREE.Mesh(
    new THREE.CylinderGeometry(0.85, 0.85, 0.05, 36),
    createMaterial(0x2b241d, 0.75, 0.05)
  );
  coaster.position.y = 0.025;
  coaster.receiveShadow = true;
  group.add(tagExplode(coaster, 0, -0.15, 0));

  // Crystal glass
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    transparent: true,
    opacity: 0.35,
    roughness: 0.06,
    metalness: 0.05,
    transmission: 0.65
  });
  const glass = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.42, 1.35, 36, 1, true), glassMat);
  glass.position.y = 0.73;
  group.add(tagExplode(glass, 0, 0.15, 0));

  const glassBase = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.12, 36), glassMat);
  glassBase.position.y = 0.11;
  group.add(tagExplode(glassBase, 0, 0.05, 0));

  // Passionfruit liquid
  const liquid = new THREE.Mesh(
    new THREE.CylinderGeometry(0.51, 0.4, 1.02, 32),
    createMaterial(0xf28b20, 0.15, 0.05, { transparent: true, opacity: 0.88 })
  );
  liquid.position.y = 0.66;
  group.add(tagExplode(liquid, 0, 0.35, 0));

  // Ice cubes
  const iceGroup = new THREE.Group();
  const iceMat = createMaterial(0xe3f4fc, 0.08, 0.1, { transparent: true, opacity: 0.72 });
  for (let i = 0; i < 3; i++) {
    const cube = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.24, 0.24), iceMat);
    cube.position.set((i - 1) * 0.14, 0.95 + (i % 2) * 0.1, (i % 2 - 0.5) * 0.14);
    cube.rotation.set(i * 0.4, i * 0.7, 0.3);
    iceGroup.add(cube);
  }
  group.add(tagExplode(iceGroup, 0, 0.72, 0));

  // Lime wheel + basil + straw
  const garnish = new THREE.Group();
  const lime = new THREE.Mesh(
    new THREE.CylinderGeometry(0.22, 0.22, 0.04, 24),
    createMaterial(0x7cb342, 0.35, 0.02)
  );
  lime.position.set(0.48, 1.38, 0);
  lime.rotation.z = Math.PI / 3;
  garnish.add(lime);

  const straw = new THREE.Mesh(
    new THREE.CylinderGeometry(0.022, 0.022, 1.65, 12),
    createMaterial(0xd4af37, 0.25, 0.85)
  );
  straw.position.set(-0.15, 0.95, 0.05);
  straw.rotation.z = 0.22;
  garnish.add(straw);
  group.add(tagExplode(garnish, 0.2, 0.98, 0));

  return group;
}

const BUILDERS = {
  'burger-wagyu': buildBurger,
  'entrecote-poivre': buildSteak,
  'tagliatelles-truffe': buildPasta,
  'sushi-omakase': buildSushi,
  'burrata-figues': buildSalad,
  'tarte-citron': buildTarte,
  'fondant-chocolat': buildFondant,
  'cocktail-passion': buildCocktail
};

export function createDishModel(dishId) {
  const builder = BUILDERS[dishId] || buildBurger;
  const model = builder();
  return model;
}
