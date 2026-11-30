class Galaxies extends Scene {

    constructor() {
        super('Galaxies');
    }

    setup() {
        this.G = 1;
        this.epsilon = 0.1;
        this.dt = 0.004;
        this.scale = min(width, height) / 7;

        this.M1 = 1, this.M2 = 0.7, this.Mt = this.M1 + this.M2;
        this.r0 = 6;
        this.rp = 1.2;
        this.v = 0.9 * Math.sqrt(2 * G * M / r0);
        this.E = 0.5 * v**2 - this.G * this.M

        this.cores = [{ x, y, z, vx, vy, vz, ax, ay, az, m }];
    }

    reset() {
    }

    make() {
    }

    display() {
    }

    compute() {
    }

    step(dt) {
    }

    start() {
    }

    stop() {
    }
}