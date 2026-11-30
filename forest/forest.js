class Forest extends Scene {
  constructor() {
    super('forest');
    this.tree1 = loadImage('forest/tree1.png');
  }

  setup() {
    this.trees = [];
    this.v = 0.01;
    for (let i = 0; i < 30; i++) {
        const d = random() < 0.5 ? -1 : 1;
        this.trees.push({ x: d * random(0.8, 5), z: random(2, 20) });
    }
  }

  update() {
    for (let t of this.trees) {
        t.z -= this.v;
        if (t.z < 0.1) {
            const d = random() < 0.5 ? -1 : 1;
            t.x = d * random(0.8, 5);
            t.z = 20;
        }
    }
    this.trees.sort((a, b) => b.z - a.z);
  }

  display() {
    background(0);
    const f = height * 0.8;
    for (let t of this.trees) {
        const scale = f / t.z;
        const newX = width / 2 + t.x * scale;
        const newY = scale * 0.5 + 100;
        const a = map(t.z, 20, 15, 0, 255);
        tint(255, a);
        imageMode(CENTER);
        image(this.tree1, newX, newY, scale * 2, scale * 2);
        noTint();
    }
  }

  start() {
  }

  stop() {
    imageMode(CORNER);
  }
}