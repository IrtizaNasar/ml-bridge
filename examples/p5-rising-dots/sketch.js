// ML Bridge example: each class gets a colour, and rising dots follow the confidence. MIT licence (see ../README.md).
let ml;
let label = 'Waiting for ML Bridge';
let confidence = 0;
let shade;
const dots = [];
const palette = ['#5ec8f2', '#f2a65e', '#b48ef2', '#7fd18b'];
const classes = [];

function setup() {
  createCanvas(windowWidth, windowHeight);
  shade = color(palette[0]);
  ml = new MLBridge(); // Finds ML Bridge and connects
  ml.onPrediction((data) => {
    if (!data.label) return;
    label = data.label;
    confidence = data.confidence;
    if (!classes.includes(label)) classes.push(label);
  });
}

function draw() {
  background(12);
  const target = color(palette[classes.indexOf(label) % palette.length] || palette[0]);
  shade = lerpColor(shade, target, 0.08);
  if (random() < confidence) dots.push({ x: random(width), y: height + 10, r: random(6, 26), v: random(1.5, 4) });
  noStroke();
  for (let i = dots.length - 1; i >= 0; i--) {
    const d = dots[i];
    d.y -= d.v * (0.5 + confidence);
    fill(red(shade), green(shade), blue(shade), map(d.y, 0, height, 40, 220));
    circle(d.x, d.y, d.r);
    if (d.y < -30) dots.splice(i, 1);
  }
  fill(255);
  textAlign(CENTER, CENTER);
  textSize(44);
  text(label, width / 2, height / 2 - 20);
  textSize(18);
  fill(200);
  text(int(confidence * 100) + '%', width / 2, height / 2 + 30);
}

function windowResized() { resizeCanvas(windowWidth, windowHeight); }
