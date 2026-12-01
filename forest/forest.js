class Forest extends Scene {
  constructor() {
    super('forest');
    this.ground = loadImage('forest/ground.png');
    this.tree1 = loadImage('forest/tree1.png');
    this.tree2 = loadImage('forest/tree2.png');
    this.tree3 = loadImage('forest/tree3.png');
    this.bush1 = loadImage('forest/bush1.png');
    this.bush2 = loadImage('forest/bush2.png');
  }

  setup() {
    randomSeed(5);
    this.stuff = [];
    this.imgs = [
      { img: this.tree1, h: 2, shadX: 0.3, shadY: 0.96 },
      { img: this.tree2, h: 3, shadX: 0.47, shadY: 0.95 },
      { img: this.tree3, h: 3, shadX: 0.4, shadY: 0.94 },
      { img: this.bush1, h: .8, shadX: 0.15, shadY: 0.87 },
      { img: this.bush2, h: .8, shadX: 0.15, shadY: 0.87 }
    ];
    this.v = 0.01;
    for (let i = 0; i < 80; i++) {
        const d = random() < 0.5 ? -1 : 1;
        this.stuff.push({ n: int(random(0, this.imgs.length)), size: random(0.7, 1.5), x: d * random(0.4, 5), z: random(1, 20) });
    }
    this.distTravel = 0;
  }

  update() {
    for (let s of this.stuff) {
        s.z -= this.v;
        if (s.z < 0.1) {
            const d = random() < 0.5 ? -1 : 1;
            s.x = d * random(0.8, 5);
            s.z = 20;
        }
    }
    this.stuff.sort((a, b) => b.z - a.z);
  }

  display() {
    background(0);

    const f = height * 0.8, horizon = height * 0.45, camHeight = 1;

    this.distTravel += this.v;
    const img = this.ground;
    const groundW = 15;

    for (let y = int(horizon) + 2; y < height; y += 2) {
      const z = camHeight * f / (y - horizon);
      if (z > 30) continue;
      const newW = groundW * f / z;
      const row = int((z + this.distTravel) * img.width / groundW) % img.height;
      image(img, width / 2 - newW / 2, y, newW, 2, 0, row, img.width, 1);
    }

    imageMode(CORNER);
    noStroke();
    for (let s of this.stuff) {
      const a = constrain(map(s.z, 20, 16, 0, 255), 0, 255);
      const b = constrain(map(s.z, 20, 2, 0, 255), 0, 255);
      tint(b, a);
      const img = this.imgs[s.n].img;
      const scale = f / s.z;
      const newH = this.imgs[s.n].h * scale * s.size;
      const newW = newH * img.width / img.height;
      const x = width / 2 + s.x * scale - newW / 2;
      const y = horizon + camHeight * scale - newH;
      fill(0, a * 0.4);
      ellipse(x + newW * this.imgs[s.n].shadX, y + newH * this.imgs[s.n].shadY, newW * 0.6, newW * 0.1);
    }

    for (let s of this.stuff) {
      const a = constrain(map(s.z, 20, 16, 0, 255), 0, 255);
      const b = constrain(map(s.z, 20, 2, 0, 255), 0, 255);
      tint(b, a);
      const img = this.imgs[s.n].img;
      const scale = f / s.z;
      const newH = this.imgs[s.n].h * scale * s.size;
      const newW = newH * img.width / img.height;
      const x = width / 2 + s.x * scale - newW / 2;
      const y = horizon + camHeight * scale - newH;
      image(img, x, y, newW, newH);
    }
    noTint();
  }

  start() {
  }

  stop() {
  }
}