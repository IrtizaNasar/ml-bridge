# JavaScript API

Back to the [README](../README.md).

ML Bridge serves a small library, `ml-bridge.js`, that connects a p5.js sketch or any web page to the running app. It receives each prediction over a WebSocket. It is plain JavaScript and works with p5.js, Three.js or a plain HTML page.

> [!NOTE]
> Written for the next version of ML Bridge, in active development. Where 1.1.7 differs, this page says so.

<img src="../assets/readme/sketch-running.webp#gh-dark-mode-only" width="100%" alt="ML Bridge running a Hand Pose regression model with the value at 0.8, beside the sketch's code and the sketch in a browser, where a large pink circle follows the value." />
<img src="../assets/readme/sketch-running-light.webp#gh-light-mode-only" width="100%" alt="ML Bridge running a Hand Pose regression model with the value at 0.8, beside the sketch's code and the sketch in a browser, where a large pink circle follows the value." />

- [In ML Bridge](#in-ml-bridge)
- [Loading the library](#loading-the-library)
- [A complete sketch](#a-complete-sketch)
- [Methods](#methods)
- [What arrives](#what-arrives)
- [A value that drives a circle](#a-value-that-drives-a-circle)
- [Finding the app](#finding-the-app)
- [The browser console](#the-browser-console)
- [When nothing arrives](#when-nothing-arrives)

## In ML Bridge

1. Train a model (see [Your first model](first-model.md)) and press **Run**.
2. On the **Deploy** tab, under **Send to other apps**, choose **WebSocket**. Its row shows the address, `ws://localhost:3100`, and how many apps are connected.

Nothing is sent until a model runs. The **Message** box under **Send to other apps** shows exactly what a page receives.

## Loading the library

Load p5.js, then the library from the running app, then your sketch:

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <script src="https://cdn.jsdelivr.net/npm/p5@1.11.3/lib/p5.min.js"></script>
  <!-- ML Bridge 1.1.7 needs Socket.IO from a CDN; the next version serves it itself, and this line does no harm -->
  <script src="https://cdn.socket.io/4.8.1/socket.io.min.js"></script>
  <script src="http://localhost:3100/ml-bridge.js"></script>
  <script src="sketch.js"></script>
</head>
<body></body>
</html>
```

- Load `ml-bridge.js` from `http://localhost:3100`, not from a saved copy, so it always matches the app.
- Open `index.html` in a browser, as a file or from a local server such as VS Code's Live Server.
- The connection runs in a Web Worker where the browser allows one, so predictions keep arriving while the tab is hidden.

## A complete sketch

**sketch.js**

```javascript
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
```

Both files are in [examples/p5-basic](../examples/p5-basic). A more visual sketch, where each class gets a colour and dots rise with the confidence, is in [examples/p5-rising-dots](../examples/p5-rising-dots).

## Methods

### `new MLBridge()`

Finds ML Bridge and connects to it.

```javascript
const ml = new MLBridge();
```

In 1.1.7 it connects to `http://localhost:3100`. In the next version it looks on ports 3100 to 3109 and connects to the ML Bridge that is sending predictions (see [Finding the app](#finding-the-app)).

### `new MLBridge(serverUrl)`

Connects to one address only, and stays there.

```javascript
const ml = new MLBridge("http://localhost:3101");
```

**Parameters:**

- `serverUrl` (string, optional): ML Bridge's address. Leave it out to find ML Bridge.
- `options` (object, optional, next version): a second argument, `new MLBridge(serverUrl, options)`, for special cases:
  - `worker`: `false` connects without a Web Worker.
  - `quietMs`: how long, in milliseconds, with nothing arriving before the console explains why (5000 by default).
  - `ports`: the ports to look on, for example `[3100, 3101]`.

### `onPrediction(callback)`

Called for every prediction, classification or regression. In the next version, also for each detection from the Playground's Brain Events and Nano screens, with **WebSocket** chosen on their screens.

```javascript
ml.onPrediction((data) => {
  console.log(data.label, data.confidence);   // classification
  console.log(data.regression);               // regression
});
```

**Parameters:**

- `callback` (function): `(data) => {}`. See [What arrives](#what-arrives).

### `onClassify(label, callback)`

Called for each prediction that names one class. The callback receives that class's confidence.

```javascript
ml.onClassify("Thumbs Up", (confidence) => {
  if (confidence > 0.8) background(0, 200, 120);
});
```

**Parameters:**

- `label` (string): the class name, exactly as it is in ML Bridge (for example `"Thumbs Up"`).
- `callback` (function): `(confidence) => {}`, with confidence from 0 to 1.

### `onRegression(name, callback)`

Called with one parameter's value, for each prediction.

```javascript
ml.onRegression("Volume", (value) => {
  volume = value;
});
```

**Parameters:**

- `name` (string): the parameter's name, exactly as it is in ML Bridge (the first is `"Parameter 1"` until you rename it).
- `callback` (function): `(value) => {}`, with value from 0 to 1.

### `onHand(callback)`

Next version. Called for each hand the Playground's **Hand Pose** finds, with **WebSocket** chosen under its **Send to other apps**.

```javascript
ml.onHand((hand) => {
  // hand.hand is "left" or "right"; each joint is [x, y], from 0 to 1 of the camera picture
  const [x, y] = hand.index_tip;
  circle(x * width, y * height, 20);
});
```

**Parameters:**

- `callback` (function): `(hand) => {}`. See [Hand Pose](#hand-pose).

### `onObject(callback)`

Next version. Called for each object the Playground's **Object Detection** finds, with **WebSocket** chosen under its **Send to other apps**.

```javascript
ml.onObject((obj) => {
  if (obj.label === "person") {
    noFill();
    rectMode(CENTER);
    rect(obj.x * width, obj.y * height, obj.w * width, obj.h * height);
  }
});
```

**Parameters:**

- `callback` (function): `(obj) => {}`. See [Object Detection](#object-detection).

### `onStatus(callback)`

Called when the connection changes.

```javascript
ml.onStatus((status) => {
  console.log(status);   // "connected" or "disconnected"
});
```

**Parameters:**

- `callback` (function): `(status) => {}`, with `"connected"` or `"disconnected"`. In the next version, `"connected"` means ML Bridge itself answered, not only something on the port.

### `connected`

`true` while the page is connected to ML Bridge.

```javascript
if (!ml.connected) text("Open ML Bridge", 20, 20);
```

### `disconnect()`

Closes the connection. Nothing more arrives, and the library stops looking for the app.

```javascript
ml.disconnect();
```

## What arrives

### Classification

```json
{
  "classId": "class_1",
  "label": "Thumbs Up",
  "labelName": "Thumbs Up",
  "confidence": 0.97,
  "confidences": { "Thumbs Up": 0.97, "Thumbs Down": 0.02, "Nothing": 0.01 }
}
```

| Field | What it is |
|---|---|
| `label` | The class name, as you typed it |
| `labelName` | The same name |
| `classId` | ML Bridge's own id for the class, which stays the same when you rename it |
| `confidence` | How sure the model is of `label`, from 0 to 1 |
| `confidences` | Every class's confidence, by name |

In the next version, if two classes share a name, the second arrives as `"Name (2)"`.

From the Playground's Brain Events and Nano screens (next version), each detection arrives in this same shape, so the same sketch works with either. Only detections are sent: above the screen's **Minimum confidence**, and never Everything Else. When the model runs on the board, `confidences` holds only the class it named.

### Regression

```json
{ "regression": { "Volume": 0.42, "Brightness": 0.85 } }
```

One value from 0 to 1 per parameter, by name. The **Smoothing** slider on the Deploy tab steadies them before they are sent.

### Hand Pose

With **Wrist and Fingertips** chosen under **Joints**:

```json
{
  "hand": "left",
  "wrist": [0.40, 0.62],
  "thumb_tip": [0.35, 0.45],
  "index_tip": [0.42, 0.31],
  "middle_tip": [0.46, 0.29],
  "ring_tip": [0.49, 0.32],
  "pinky_tip": [0.52, 0.37]
}
```

With **All 21 Joints**, `{ "hand": "left", "joints": [[x, y], ...] }`, 21 pairs in this order: `wrist`, `thumb_cmc`, `thumb_mcp`, `thumb_ip`, `thumb_tip`, `index_mcp`, `index_pip`, `index_dip`, `index_tip`, `middle_mcp`, `middle_pip`, `middle_dip`, `middle_tip`, `ring_mcp`, `ring_pip`, `ring_dip`, `ring_tip`, `pinky_mcp`, `pinky_pip`, `pinky_dip`, `pinky_tip`.

Positions are from 0 to 1 of the camera picture: multiply by `width` and `height` to draw them. Two hands in view arrive as two calls.

### Object Detection

```json
{ "label": "person", "x": 0.51, "y": 0.48, "w": 0.32, "h": 0.81, "score": 0.91 }
```

`x` and `y` are the box's centre, `w` and `h` its size, all from 0 to 1 of the camera picture. `score` is from 0 to 1. Each object in view arrives as its own call.

## A value that drives a circle

A regression model with one parameter, `"Parameter 1"`: the circle grows and turns from blue to red as the value goes from 0 to 1.

```javascript
let ml;
let value = 0;   // from 0 to 1, from ML Bridge

function setup() {
  createCanvas(400, 400);
  ml = new MLBridge();
  ml.onRegression("Parameter 1", (v) => {
    value = v;
  });
}

function draw() {
  background(20);
  noStroke();
  fill(lerpColor(color(40, 90, 255), color(255, 80, 60), value));
  circle(width / 2, height / 2, 40 + value * 300);

  fill(255);
  textSize(16);
  textAlign(CENTER, CENTER);
  text(nf(value, 1, 2), width / 2, height - 30);
}
```

Use your parameter's name in place of `"Parameter 1"`.

## Finding the app

ML Bridge listens on port 3100. In 1.1.7, the library connects there and nowhere else.

In the next version:

- If port 3100 is taken (by a second copy of ML Bridge, for example), ML Bridge uses the next free port, up to 3109. The **WebSocket** row under **Send to other apps** shows the address it is on.
- `new MLBridge()` asks every port from 3100 to 3109 and connects to the ML Bridge that is sending predictions. If none is sending yet, it connects to the one the library was loaded from.
- While nothing arrives, it keeps looking, so it follows ML Bridge to another port, and it reconnects when ML Bridge restarts.
- `new MLBridge("http://localhost:3101")` connects to that address only, and does not look elsewhere.

## The browser console

In the next version, the library says in the browser's console what it is doing, each line starting with `[ML Bridge]`:

```text
[ML Bridge] Connected to ML Bridge on port 3100.
[ML Bridge] Receiving predictions from port 3100. First: "Thumbs Up", confidence 0.97.
```

When the page is connected but nothing has arrived for 5 seconds, it says why, once:

| The console says | What to do |
|---|---|
| `... no predictions yet. Start the model with Run in ML Bridge.` | Press **Run**. |
| `... no predictions yet. Choose WebSocket under Send to other apps in ML Bridge.` | Choose **WebSocket** on the Deploy tab. |
| `... no predictions yet. On the Playground screen, choose WebSocket under Send to other apps and start the model.` | On the Playground screen you are using, choose **WebSocket**. |
| `... The model is running but has not answered yet. Check that its input is live.` | Check the camera, microphone or device is sending. |
| `... ML Bridge is sending, but nothing reaches this page. Reload the page.` | Reload the page. |

Other lines:

- `Port 3100 answered, but not as ML Bridge. Another program may be using it.` Another program has the port. Close it, or give the address of the port ML Bridge shows.
- `Moving to port 3101: the ML Bridge there is sending predictions, the one on port 3100 is not.` Two copies of ML Bridge are open; the library follows the one that is sending.
- `Disconnected from ML Bridge on port 3100. Reconnecting.` ML Bridge was closed or restarted. The page reconnects when it is back.
- `Could not load Socket.IO (...). Check that ML Bridge is open.` Open ML Bridge, then reload the page.

## When nothing arrives

- Press **Run** in ML Bridge: nothing is sent until a model runs.
- Check **WebSocket** is chosen under **Send to other apps**. Its row says how many apps are connected.
- Open the browser's console (above).
- Check the class or parameter name in `onClassify` or `onRegression` matches ML Bridge's exactly, including capitals.
- In 1.1.7, keep the Socket.IO line in `index.html`.

More fixes are in [Troubleshooting](troubleshooting.md#p5js-and-websocket). Every output and its format is in [Outputs](outputs.md).
