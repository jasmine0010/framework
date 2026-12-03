class Disintegrate extends Scene {
  constructor() {
    super('disintegrate');
    this.img = loadImage('disintegrate/annabelle.jpg');
    this.song = loadSound('disintegrate/song.mp3');
  }

  setup() {
    randomSeed(1);
    noiseSeed(1);

    if (!this.ok) {
      this.img.resize(0, height);
      this.img.loadPixels();
      for (let i = 0; i < this.img.pixels.length; i += 4) {
        const brightness = (this.img.pixels[i] + this.img.pixels[i + 1] + this.img.pixels[i + 2]) / 3;
        if (brightness < 26) {
          this.img.pixels[i] = 0;
          this.img.pixels[i + 1] = 0;
          this.img.pixels[i + 2] = 0;
        }
      }
      this.img.updatePixels();
      this.ok = true;
    }

    this.pic = createGraphics(this.img.width, this.img.height);
    this.pic.pixelDensity(1);
    this.pic.image(this.img, 0, 0);

    this.tileSize = 2;
    this.tiles = [];
    for (let x = 0; x < this.img.width; x += this.tileSize) {
      for (let y = 0; y < this.img.height; y += this.tileSize) {
        const idx = 4 * (y * this.img.width + x);
        const brightness = (this.img.pixels[idx] + this.img.pixels[idx + 1] + this.img.pixels[idx + 2]) / 3
        if (brightness >= 26) {
          const t = 0.5 * (1 - y / this.img.height) + 0.5 * noise(x * 0.005, y * 0.005);;
          this.tiles.push({ x: x, y: y, t: t + 0.06 * noise(x * 0.05, y * 0.05, 10), c: [this.img.pixels[idx], this.img.pixels[idx + 1], this.img.pixels[idx + 2]] });
        }
      }
    }
    this.tiles.sort((a, b) => a.t - b.t);

    const mn = this.tiles[0].t;
    const mx = this.tiles[this.tiles.length - 1].t;
    for (const tile of this.tiles) {
      tile.t = map(tile.t, mn, mx, 0, 1);
    }

    this.next = 0;
    this.frags = [];
  }

  reset() {
    this.pic.image(this.img, 0, 0);
    this.next = 0;
    this.frags = [];
    this.running = false;
  }

  update() {
    if (!this.running) return;

    const cur = map((millis() - this.initTime) * 0.001, 0, 243 * 0.98, 0, 1);

    while (this.next < this.tiles.length && this.tiles[this.next].t < cur) {
      const x = this.tiles[this.next].x, y = this.tiles[this.next].y;
      const idx = 4 * (y * this.img.width + x);
      this.frags.push({ x: x, y: y, a: 300, vx: random(0.01, 0.1), vy: random(-0.02, -0.3),
                        c: [this.img.pixels[idx], this.img.pixels[idx + 1], this.img.pixels[idx + 2]]
      });
      this.frags.push({ x: x, y: y, a: 300, vx: random(0.01, 0.1), vy: random(-0.02, -0.3),
                        c: [this.img.pixels[idx], this.img.pixels[idx + 1], this.img.pixels[idx + 2]]
      });
      this.next++;

      this.pic.fill(0);
      this.pic.noStroke();
      this.pic.rect(x, y, this.tileSize, this.tileSize);
    }

    for (let i = this.frags.length - 1; i >= 0; i--) {
      this.frags[i].vx += 0.005;
      this.frags[i].vy -= 0.01;
      this.frags[i].x += this.frags[i].vx;
      this.frags[i].y += this.frags[i].vy;
      this.frags[i].a -= 1;
      if (this.frags[i].a <= 0) {
        this.frags.splice(i, 1);
      }
    }
  }

  display() {
    colorMode(RGB, 255);
    imageMode(CENTER);
    background(0);
    image(this.pic, width / 2, height / 2);
    for (const f of this.frags) {
      fill(f.c[0], f.c[1], f.c[2], f.a);
      noStroke();
      rect((width - this.pic.width) / 2 + f.x + this.tileSize / 2,
           (height - this.pic.height) / 2 + f.y + this.tileSize / 2,
           this.tileSize * 1.5, this.tileSize * 1.5);
    }
  }

  start() {
    this.reset();
  }

  stop() {
    this.reset();
    imageMode(CORNER);
  }

  keyPressed() {
    if (key === 'a') {
      if (this.running) {
        this.reset();
      } else {
        this.running = true;
        this.initTime = millis();
      }
    }
  }
}