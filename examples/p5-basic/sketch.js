// ML Bridge example: shows each prediction as text. MIT licence (see ../README.md).
let ml;
let currentLabel = "Waiting...";

function setup() {
  createCanvas(400, 400);
  ml = new MLBridge(); // Finds ML Bridge and connects

  ml.onPrediction((data) => {
    if (data.label) {
      // Classification: the class name and its confidence (0 to 1)
      currentLabel = data.label + " (" + int(data.confidence * 100) + "%)";
    } else if (data.regression) {
      // Regression: one value from 0 to 1 per parameter, by name
      currentLabel = "";
      for (let key in data.regression) {
        currentLabel += key + ": " + nf(data.regression[key], 1, 2) + "\n";
      }
    }
  });
}

function draw() {
  background(20);
  fill(255);
  textSize(32);
  textAlign(CENTER, CENTER);
  text(currentLabel, width / 2, height / 2);
}
