class CherryBlossoms extends Scene {

  constructor() {
    super('Cherry Blossoms')
    this.treeImg = loadImage("cherryblossom.png");
    this.petals = [];
  }

  setup() {
	  this.petals=[];
	  this.treeImg.resize(0, height);
  }

  display() {
	colorMode(RGB);
    angleMode(DEGREES);
    background(0);
    
    image(this.treeImg, (width - this.treeImg.width) / 2, 30);
    
    fill(200, 140, 175, 200);
    noStroke();
    for (let p of this.petals) {
      push();
      translate(p.x, p.y);
      rotate(p.angle);
      scale(p.size);
      this.flower();
      pop();
    }

	
  }

  update() {
	  
	  if (random()< 0.15){
		  this.petals.push({
		  x: width/2 + random(-0.3, 0.3) * this.treeImg.width,
		  y: random(0.25, 0.6) * height,
		  speed: random(0.3,0.8),
		  size: random(0.4, 0.7),
		  angle: random(360),
	  });
  }
	  
	  for (let p of this.petals){
		  p.y+=p.speed;
		  p.x += sin(p.y * 2) * 0.5 + 0.2;
		  p.angle += 2;
	  }
	  
	  this.petals = this.petals.filter(p => p.y < height);
  }



	flower(){
		beginShape();
		
		for (var i = 45; i < 135; i++) {
			vertex(15 * cos(i), 15 * sin(i));
		}
		for (var i = 135; i > 40; i--) {
			vertex(15 * cos(i), 15 * sin(-i) + 20);
		}
		endShape(CLOSE);
		}

	start() {
	}

	stop() {
	}
}
