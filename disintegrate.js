// Portrait that slowly cracks (bottom first) and crumbles into the dark, face last.
class Disintegrate extends Scene {
  constructor(img) {
    super("disintegrate");
    this.img = img;           // load in preload()
    this.DURATION = 240000;   // ms: length of the song
    this.TILE = 8;            // flake size, in image pixels
    this.DRIFT = -1;          // flakes drift left (-1) or right (1): the way she looks
  }

  setup() {
    randomSeed(7); noiseSeed(7); // same crack pattern every rehearsal
    const img = this.img;
    img.loadPixels();
    // Crush the dark-gray backdrop to true black so the projector shows nothing there.
    for (let i = 0; i < img.pixels.length; i += 4) {
      const b = (img.pixels[i] + img.pixels[i + 1] + img.pixels[i + 2]) / 3;
      const k = constrain(map(b, 45, 80, 0, 1), 0, 1); // below 45 = black; tune to her backdrop
      for (let c = 0; c < 3; c++) img.pixels[i + c] *= k;
    }
    img.updatePixels();

    this.pic = createGraphics(img.width, img.height); // the portrait we crack and erase
    this.pic.pixelDensity(1);
    this.pic.image(img, 0, 0);

    // Each tile on her body gets a time to break, lowest first, sorted so we can walk through them.
    this.tiles = [];
    for (let y = 0; y < img.height; y += this.TILE)
      for (let x = 0; x < img.width; x += this.TILE)
        if (this.lum(x + this.TILE / 2, y + this.TILE / 2) > 15)
          this.tiles.push({ x, y, t: this.when(x, y) + random(0.03) });
    this.tiles.sort((a, b) => a.t - b.t);

    this.cracks = [];
    this.flakes = [];
    this.next = 0;
    this.start = millis();
  }

  // 0 = breaks first, 1 = breaks last. Mostly height, plus noise so the edge is ragged.
  when(x, y) {
    return 0.65 * (1 - y / this.img.height) + 0.35 * noise(x * 0.006, y * 0.006);
  }

  lum(x, y) {
    const i = 4 * (floor(y) * this.img.width + floor(x)), p = this.img.pixels;
    return (p[i] + p[i + 1] + p[i + 2]) / 3; // NaN off-image, which fails every test
  }

  update() {
    // Progress: whole for ~20 s, cracks lead the crumbling, gone ~15 s before the end.
    const p = map(millis() - this.start, 0, this.DURATION, -0.25, 1.05);
    const g = this.pic;

    // 1. New cracks start just ahead of the crumbling front.
    const x = random(g.width), y = random(g.height), t = this.when(x, y);
    if (this.lum(x, y) > 40 && t > p && t < p + 0.15)
      this.cracks.push({ x, y, a: random(TWO_PI), life: random(20, 70) });

    // 2. Grow cracks straight into the portrait: dark line, faint pale edge, like porcelain.
    for (const c of this.cracks) {
      const nx = c.x + cos(c.a) * 3, ny = c.y + sin(c.a) * 3;
      g.stroke(0, 230); g.strokeWeight(1.4); g.line(c.x, c.y, nx, ny);
      g.stroke(255, 60); g.strokeWeight(0.8); g.line(c.x + 1, c.y + 1, nx + 1, ny + 1);
      Object.assign(c, { x: nx, y: ny, a: c.a + random(-0.35, 0.35), life: c.life - 1 });
      if (random() < 0.04)
        this.cracks.push({ ...c, a: c.a + random([-1, 1]) * random(0.5, 1.1), life: c.life * 0.6 });
      if (this.lum(c.x, c.y) < 40 || this.when(c.x, c.y) < p) c.life = 0; // left her body / hit a hole
    }
    this.cracks = this.cracks.filter(c => c.life > 0);

    // 3. Break every tile whose time has come: lift it out as a flake, leave black behind.
    g.noStroke(); g.fill(0);
    while (this.next < this.tiles.length && this.tiles[this.next].t < p) {
      const { x, y } = this.tiles[this.next++], s = this.TILE;
      this.flakes.push({ img: g.get(x, y, s, s), x, y, a: 0, life: 255,
        vx: this.DRIFT * random(0.2, 1.2), vy: random(-0.6, 0.2), va: random(-0.05, 0.05) });
      g.rect(x, y, s, s);
    }

    // 4. Flakes drift toward her gaze, sink a little, spin and fade.
    for (const f of this.flakes) {
      f.vx += this.DRIFT * 0.01; f.vy += 0.015;
      f.x += f.vx; f.y += f.vy; f.a += f.va; f.life -= 1.2;
    }
    this.flakes = this.flakes.filter(f => f.life > 0);
  }

  display() {
    background(0);
    const s = height / this.pic.height; // fit her to the screen height
    push();
    translate((width - this.pic.width * s) / 2, 0);
    scale(s);
    image(this.pic, 0, 0);
    imageMode(CENTER);
    for (const f of this.flakes) {
      push();
      translate(f.x + this.TILE / 2, f.y + this.TILE / 2);
      rotate(f.a);
      drawingContext.globalAlpha = f.life / 255; // much faster than tint()
      image(f.img, 0, 0);
      pop();
    }
    pop();
  }

  keyPressed() {
    if (key === "f") this.start -= 10000; // rehearsal: skip ahead 10 s
  }
}
