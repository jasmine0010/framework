let scenes = [];
let cur = 0;

function preload() {
    scenes = [new BlackScreen(), new DollyParton(), new LalaLand(),
              new ForestWater(), new Forest(), new Jellyfish(), new CherryBlossoms(),
              new Circles(), new Disintegrate()
             ];
}

function setup() {
    createCanvas(windowWidth, windowHeight);

    for (let scene of scenes) {
        scene.setup();
    }
}

function draw() {
    scenes[cur].update();
    scenes[cur].display();
}

function keyPressed() {
    if (key >= '1' & key <= '9') {
        scenes[cur].stop();
        cur = key-'0'-1;
        scenes[cur].start();
    } else if (key == 'f') {
        let fs = fullscreen();
        fullscreen(!fs);
    } else {
        scenes[cur].keyPressed();
    }
}

function mouseClicked() {
    scenes[cur].mouseClicked();
}
