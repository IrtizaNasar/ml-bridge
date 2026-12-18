// ML Bridge example: a circle whose size and colour follow a regression value. MIT licence (see ../README.md).
let ml;
let value = 0; // from ML Bridge: 0 to 1
let shown = 0; // eases towards it

function setup() {
  createCanvas(windowWidth, windowHeight);
  colorMode(HSB, 360, 100, 100);
  ml = new MLBridge(); // ws://localhost:3100

  ml.onPrediction((data) => {
    if (data.regression) {
      value = data.regression["Finger"];
    }
  });
}

function draw() {
  background(0, 0, 8);
  shown = lerp(shown, value, 0.15);

  noStroke();
  fill(lerp(200, 330, shown), 70, 95);
  circle(width / 2, height / 2, 40 + shown * 160);

  fill(0, 0, 70);
  textSize(14);
  text(`Finger: ${nf(shown, 1, 2)}`, 12, 24);
}
