<p align="center">
  <img width="150" alt="ML Bridge logo" src="assets/logo_ml.png" />
</p>

<h1 align="center">ML Bridge</h1>

<p align="center"><b>A visual machine learning studio for artists, designers and creative technologists.</b> Train models on live webcam, microphone, sensor or OSC data, then send the results to p5.js, TouchDesigner and Max, or run them on an Arduino.</p>

<p align="center">
  <a href="https://github.com/IrtizaNasar/ml-bridge/releases/latest"><img src="https://img.shields.io/github/v/release/IrtizaNasar/ml-bridge?label=release&style=flat&labelColor=1a1a1a&color=2b2b2b" alt="Latest release" /></a>
  <img src="https://img.shields.io/badge/platform-macOS%20%7C%20Windows%20%7C%20Linux-2b2b2b?style=flat&labelColor=1a1a1a&color=2b2b2b" alt="Platforms: macOS, Windows, Linux" />
  <a href="LICENSE"><img src="https://img.shields.io/badge/licence-Free%20for%20Individuals%20%7C%20Commercial%20for%20Organisations-2b2b2b?style=flat&labelColor=1a1a1a&color=2b2b2b" alt="Licence: free for individuals, commercial for organisations" /></a>
</p>

<img src="assets/readme/hero.webp#gh-dark-mode-only" width="100%" alt="Two windows. In ML Bridge, with Hand Pose as the input, a fist is recorded at 0 and a raised index finger at 1, then Run opens the Deploy tab, where the value follows the hand. Beside it, a browser runs a p5.js sketch whose circle grows and turns from blue to pink as the finger rises." />
<img src="assets/readme/hero-light.webp#gh-light-mode-only" width="100%" alt="Two windows. In ML Bridge, with Hand Pose as the input, a fist is recorded at 0 and a raised index finger at 1, then Run opens the Deploy tab, where the value follows the hand. Beside it, a browser runs a p5.js sketch whose circle grows and turns from blue to pink as the finger rises." />

Teaching ML Bridge a raised finger with Hand Pose; a p5.js sketch follows the value.

> [!NOTE]
> **In active development.** This page describes the next version of ML Bridge, which is not released yet. The current release is [1.1.7](https://github.com/IrtizaNasar/ml-bridge/releases/latest); see [What's new](#whats-new) for what the next version adds.

## What's new

In the next version (the current release is 1.1.7):

- **The Playground**: ready-made models with their own screens: Hand Pose, Object Detection, Brain Events, and Arduino Nano models for motion, sound and colour. See [The Playground](#the-playground).
- **Models that run on the Arduino**: train on a Nano 33 BLE Sense, then upload the model from ML Bridge so the board works with no computer. See [Arduino](#arduino).
- **Linear Regression**: a third engine for regression, the steadiest between the values you record.
- **Smoothing**: a slider on the Deploy tab that steadies regression values while the model runs, with no retraining.
- **Microphone and Export for Web**: Studio learns from sound, and a trained model can be saved as a TensorFlow.js model for p5.js and ml5.js.
- **p5.js connection**: `ml-bridge.js` follows ML Bridge to another port, says in the console why nothing arrives, and receives Hand Pose and Object Detection.

Earlier changes are listed on the [Releases page](https://github.com/IrtizaNasar/ml-bridge/releases).

## Contents

- [Features](#features)
- [Installation](#installation)
- [Quick start](#quick-start)
- [Studio](#studio)
- [The Playground](#the-playground)
- [Outputs](#outputs)
- [Ideas to start with](#ideas-to-start-with)
- [Use it in p5.js](#use-it-in-p5js)
- [Arduino](#arduino)
- [OSC: TouchDesigner and Max](#osc-touchdesigner-and-max)
- [Tips for good results](#tips-for-good-results)
- [Troubleshooting](#troubleshooting)
- [Licence](#licence)
- [Built with](#built-with)
- [Feedback](#feedback)
- [Support](#support)

Further guides: [Your first model](docs/first-model.md) · [Outputs](docs/outputs.md) · [JavaScript API](docs/javascript-api.md) · [Arduino](docs/arduino.md) · [OSC](docs/osc.md) · [Troubleshooting](docs/troubleshooting.md)

## Features

- **No code to train**: add classes or values, hold a button to record examples, and train in seconds
- **Classification and regression**: name what the input shows, or turn it into smooth values from 0 to 1
- **Live inputs**: webcam, microphone, an Arduino or other device through Serial Bridge, OSC from another app, or images from files
- **Three engines**: K-Nearest Neighbors (nothing to train), Neural Network and Linear Regression
- **The Playground**: ready-made models for hands, objects, EEG blinks and the Arduino Nano's sensors
- **On-board models**: upload a trained model to an Arduino Nano 33 BLE Sense from the app
- **Send results anywhere**: OSC, WebSocket for p5.js, Serial Bridge to a board, or Export for Web
- **Projects**: save your recordings and model, and open them again later
- **Cross-platform**: macOS, Windows and Linux

## Installation

Download the latest release for your computer from the [Releases page](https://github.com/IrtizaNasar/ml-bridge/releases/latest): a `.dmg` for macOS (Apple silicon or Intel), an installer `.exe` for Windows, or an `.AppImage` or `.deb` for Linux. For an Arduino or a Muse headband, also install [Serial Bridge](https://github.com/IrtizaNasar/SerialBridge), which connects the device and passes its readings to ML Bridge.

The app is not code-signed yet, so your system asks before opening it the first time.

<details>
<summary>macOS: “ML Bridge is damaged and can’t be opened”</summary>

1. Move ML Bridge to your **Applications** folder.
2. Open Terminal and run:
   ```bash
   xattr -cr /Applications/ML\ Bridge.app
   ```
3. Open ML Bridge as usual. The first time you use the camera or microphone, macOS asks for permission.

</details>

<details>
<summary>Windows: “Windows protected your PC”</summary>

Microsoft SmartScreen shows this for apps that are not code-signed. Click **More info**, then **Run anyway**.

</details>

<details>
<summary>Linux: making the AppImage run</summary>

1. Make it executable: right-click the file, then Properties, Permissions, “Allow executing file as program”. Or in a terminal:
   ```bash
   chmod a+x ML-Bridge-*.AppImage
   ```
2. On Ubuntu 22.04 and later, AppImages need FUSE:
   ```bash
   sudo apt install libfuse2
   ```
3. On Ubuntu 24.04 and later, if you see a “SUID sandbox helper binary” error, either run it with `--no-sandbox`:
   ```bash
   ./ML-Bridge-*.AppImage --no-sandbox
   ```
   or allow unprivileged user namespaces:
   ```bash
   sudo sysctl -w kernel.apparmor_restrict_unprivileged_userns=0
   ```

</details>

## Quick start

Your first model, with a webcam, in about five minutes:

1. Open ML Bridge. **Studio** opens with **Webcam** as the input and **Classification** as the mode.
2. On the **Training** tab, rename **Class 1** and **Class 2** to what you will show, and press **Add Class** for a third, “Nothing”, recorded while you do neither.
3. For each class, do the thing and press and hold **Hold to Record**. Ten recordings is the minimum; 15 to 20, from slightly different angles and distances, work better.
4. With **K-Nearest Neighbors** (the default engine) there is nothing to train: press **Run**. With **Neural Network**, press **Train** first.
5. The **Deploy** tab names what it sees, live. Under **Send to other apps**, choose where the result goes.

The full walkthrough is in [Your first model](docs/first-model.md).

## Studio

Studio is where you build your own model: choose an input at the top, a mode (classification or regression), and an engine.

**Inputs**: Webcam (MobileNet image features), Image Upload, Microphone (sound features for classification; loudness and pitch for regression), Serial Bridge (the numbers a device sends), OSC (numbers from another app), and the Playground's Hand Pose and Object Detection.

**Engines**: **K-Nearest Neighbors** learns as you record, with nothing to train. **Neural Network** trains in seconds and can be exported for the web. **Linear Regression** (regression only) fits a straight line from input to value as you record.

### Classification

<img src="assets/readme/studio-classification.png#gh-dark-mode-only" width="100%" alt="Studio's Training tab: two class cards, Fist and Point, each holding the webcam frames recorded for it, and the live confidence of each class in the right-hand rail, Point at 100 percent." />
<img src="assets/readme/studio-classification-light.png#gh-light-mode-only" width="100%" alt="Studio's Training tab: two class cards, Fist and Point, each holding the webcam frames recorded for it, and the live confidence of each class in the right-hand rail, Point at 100 percent." />

Each class card holds its recordings; the rail shows the live confidence of every class.

### Regression

<img src="assets/readme/studio-regression.png#gh-dark-mode-only" width="100%" alt="Studio's Deploy tab in regression mode: two parameters, Size at 0.47 and Hue at 0.51, shown as rows with bars, with the Smoothing slider and Send to other apps in the rail." />
<img src="assets/readme/studio-regression-light.png#gh-light-mode-only" width="100%" alt="Studio's Deploy tab in regression mode: two parameters, Size at 0.47 and Hue at 0.51, shown as rows with bars, with the Smoothing slider and Send to other apps in the rail." />

One value from 0 to 1 per parameter, live, with the Smoothing slider in the rail.

## The Playground

The Playground has two kinds of model, each with its own screen. Filter them by where they run: on the Arduino, or on this computer.

- **Ready-made models you can use straight away.** Object Detection and Hand Pose work as soon as you open them. Send what they see to other apps, or use them as an input in Studio and train your own model on top.
- **Models you train yourself.** Record your own examples, train, and test. The Nano models (Motion, Sound and Colour) then upload to the Arduino and run on the board with no computer attached. Brain Events trains on your own blinks and jaw clenches from a Muse headband.

<img src="assets/readme/playground.webp#gh-dark-mode-only" width="100%" alt="The Playground gallery of six models, filtered by where they run; Object Detection is opened and finds a laptop, a book, chairs, potted plants and a table in a room." />
<img src="assets/readme/playground-light.webp#gh-light-mode-only" width="100%" alt="The Playground gallery of six models, filtered by where they run; Object Detection is opened and finds a laptop, a book, chairs, potted plants and a table in a room." />

The gallery, then Object Detection finding everyday objects in a room.

| Model | Kind | What it does | Where it runs | What you need |
|---|---|---|---|---|
| Nano Motion Classifier | Train your own | Recognises gestures from the board’s motion sensor | Arduino | Nano 33 BLE or BLE Sense |
| Nano Sound Classifier | Train your own | Recognises sounds such as a clap, a knock or “hello” | Arduino | Nano 33 BLE Sense |
| Nano Colour Classifier | Train your own | Recognises colours held to its sensor | Arduino | Nano 33 BLE Sense |
| Brain Events | Train your own | Detects blinks, jaw clenches and other moments in your EEG | This computer | Muse headband, through Serial Bridge |
| Object Detection | Ready-made | Finds people and everyday objects with YOLO11 | This computer | Webcam |
| Hand Pose | Ready-made | Tracks the joints of up to two hands | This computer | Webcam |

### Hand Pose

<img src="assets/readme/playground-hand-pose.png#gh-dark-mode-only" width="100%" alt="Hand Pose: a raised index finger with its tracked joints drawn over the webcam picture, Right Hand in the list, and Send to other apps." />
<img src="assets/readme/playground-hand-pose-light.png#gh-light-mode-only" width="100%" alt="Hand Pose: a raised index finger with its tracked joints drawn over the webcam picture, Right Hand in the list, and Send to other apps." />

The joints of each hand, streamed to other apps or used as Studio's input.

### Object Detection

<img src="assets/readme/playground-object-detection.png#gh-dark-mode-only" width="100%" alt="Object Detection: boxes around a laptop, a book, chairs, potted plants and a dining table in a room, with the objects listed on the right and Send to other apps." />
<img src="assets/readme/playground-object-detection-light.png#gh-light-mode-only" width="100%" alt="Object Detection: boxes around a laptop, a book, chairs, potted plants and a dining table in a room, with the objects listed on the right and Send to other apps." />

What it finds and where, ready to send or to train on.

### Nano Motion Classifier

<img src="assets/readme/playground-nano-motion.png#gh-dark-mode-only" width="100%" alt="Nano Motion Classifier: six live motion lanes from the board, recordings of Punch and Wave, the Live Test naming Wave, and Run on Board with Upload Model and Export Sketch." />
<img src="assets/readme/playground-nano-motion-light.png#gh-light-mode-only" width="100%" alt="Nano Motion Classifier: six live motion lanes from the board, recordings of Punch and Wave, the Live Test naming Wave, and Run on Board with Upload Model and Export Sketch." />

Gestures from the board’s motion sensor, trained here and uploaded to run on the board.

### Brain Events

<img src="assets/readme/playground-brain-events.png#gh-dark-mode-only" width="100%" alt="Brain Events: the steps, the Serial Bridge connection and the Calibrate step on the left, and four live EEG lanes (tp9, af7, af8, tp10) above event cards for Blink and Clench." />
<img src="assets/readme/playground-brain-events-light.png#gh-light-mode-only" width="100%" alt="Brain Events: the steps, the Serial Bridge connection and the Calibrate step on the left, and four live EEG lanes (tp9, af7, af8, tp10) above event cards for Blink and Clench." />

Blinks and jaw clenches from a Muse headband, after a short guided calibration.

## Outputs

Send each result to the tools you already use. On the **Deploy** tab, choose one or more under **Send to other apps**; the **Message** panel shows exactly what is being sent.

| Output | Where it goes | For |
|---|---|---|
| OSC | `127.0.0.1:12000` (the port can be changed) | TouchDesigner, Max/MSP, Pure Data, Processing |
| WebSocket | `ws://localhost:3100` | p5.js through `ml-bridge.js`, or any Socket.IO client |
| Serial Bridge | A device connected in Serial Bridge, one line of JSON or CSV per result | An Arduino reacting to predictions |
| Export for Web | A TensorFlow.js model with its labels (Neural Network or Linear Regression) | p5.js and ml5.js, without ML Bridge running |

<img src="assets/readme/deploy-send-to-other-apps.png#gh-dark-mode-only" width="100%" alt="The Deploy tab: Point detected in a large circle, the class confidences, Send to other apps with OSC at 127.0.0.1:12000, WebSocket at ws://localhost:3100 with 1 app connected and Serial Bridge, Export for Web, and the Message panel showing the label and confidence being sent." />
<img src="assets/readme/deploy-send-to-other-apps-light.png#gh-light-mode-only" width="100%" alt="The Deploy tab: Point detected in a large circle, the class confidences, Send to other apps with OSC at 127.0.0.1:12000, WebSocket at ws://localhost:3100 with 1 app connected and Serial Bridge, Export for Web, and the Message panel showing the label and confidence being sent." />

The Deploy tab: the live result, where it goes, and the message being sent.

The exact messages for each output, for Studio and the Playground, are in [Outputs](docs/outputs.md).

## Ideas to start with

A few ideas to start with. Because results go out over OSC, WebSocket and Serial, you can pass them on to almost any software or hardware, from visuals and sound to lights, robots or a drone; ML Bridge sends the results, and your own setup acts on them.

- **Visuals**: raise a finger to change the colour and size of shapes in a p5.js sketch.
- **Sound**: switch between sounds in Max or Pure Data when the webcam sees a different hand shape.
- **Physical**: lean left or right in front of the camera to fade a light connected to an Arduino.
- **On the board**: a Nano that recognises a wave and a punch on its own, with no computer attached.
- **Performance**: trigger visuals in TouchDesigner with a blink, using a Muse headband and Brain Events.

## Use it in p5.js

ML Bridge serves a small library for p5.js and other web pages. Load it from the running app, then listen for predictions.

**index.html**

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

**sketch.js**: a circle whose size and colour follow a regression parameter called “Finger” (use your own parameter's name).

```javascript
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
```

<img src="assets/readme/sketch-running.webp#gh-dark-mode-only" width="100%" alt="The sketch.js code beside a browser running it: the circle grows and turns pink as the Finger value from ML Bridge rises, and shrinks back to blue as it falls." />
<img src="assets/readme/sketch-running-light.webp#gh-light-mode-only" width="100%" alt="The sketch.js code beside a browser running it: the circle grows and turns pink as the Finger value from ML Bridge rises, and shrinks back to blue as it falls." />

The sketch above, running.

In ML Bridge, press **Run** and make sure **WebSocket** is chosen under **Send to other apps**. The sketch works opened as a file or from a local server such as VS Code’s Live Server. For classification, `data.label` is the class name and `data.confidence` its confidence from 0 to 1; a sketch that shows either is in [examples/p5-basic](examples/p5-basic). Every method and message is in the [JavaScript API](docs/javascript-api.md).

## Arduino

There are two ways to use ML Bridge with an Arduino. Both use [Serial Bridge](https://github.com/IrtizaNasar/SerialBridge) to reach the board.

### Your board reacts to predictions

The model runs in ML Bridge, and each result is sent to the board as a line of text.

1. Connect the board in Serial Bridge.
2. In ML Bridge, run a model, choose **Serial Bridge** under **Send to other apps**, pick the board, and choose JSON or CSV.
3. The board receives a line such as `{"label":"Point","confidence":0.97}` for classification, or `{"Size":0.42}` for regression.

| Example sketch | What it does |
|---|---|
| [arduino_serial_led_control.ino](arduino_serial_led_control.ino) | Turns an LED on for “Class 1” and off for “Class 2”, over USB |
| [arduino_bluetooth_led_control.ino](arduino_bluetooth_led_control.ino) | The same over Bluetooth (the board advertises as “ML-Bridge-LED”) |
| [arduino_serial_regression.ino](arduino_serial_regression.ino) | Sets an LED’s brightness from a regression value |
| [arduino_adxl343.ino](arduino_adxl343.ino) | Sends an ADXL343 accelerometer’s readings, as an input to train on |

### Run the model on the board

With an Arduino Nano 33 BLE or BLE Sense, the Playground's Nano models train in ML Bridge and then run on the board, with no computer needed.

1. Connect the Nano by USB in Serial Bridge, then open its model in the Playground and press **Upload Recording Sketch**.
2. Record your gestures, sounds or colours, then **Train** and try them in the **Live Test**.
3. Under **Run on Board**, press **Upload Model**: ML Bridge compiles a sketch with your model in it and uploads it, asking Serial Bridge to let go of the board while it does. Or press **Export Sketch** to open it in the Arduino IDE.
4. The board names what it recognises over USB (the Serial Monitor) and Bluetooth.

Both paths, step by step, with what each board receives and prints, are in [Arduino](docs/arduino.md).

## OSC: TouchDesigner and Max

ML Bridge sends `/ml/classification` with the class id and name, and `/ml/regression` with each parameter's name and value, to `127.0.0.1:12000`. In TouchDesigner use an **OSC In DAT** on port 12000 (the messages carry text, which an OSC In CHOP leaves out); in Max, `[udpreceive 12000]` into `[route /ml/classification /ml/regression]`. Studio can also learn from OSC sent by those apps. See [OSC](docs/osc.md).

## Tips for good results

- **Record a “nothing” class.** Without one, the model has to name one of your classes all the time. The Nano screens and Brain Events have Everything Else for this.
- **Record in two or more goes.** Step away, change the light a little, or put the board down and pick it up, then record more. ML Bridge tests the model on recordings it hasn’t seen, so the score means something.
- **Vary each example a little**: angle, distance, speed, who is doing it.
- **Record where it will be used.** For sounds, record some beside the board and some from across the room.
- **For regression, record across the range**, not just the two ends, then use **Smoothing** if the values jitter.
- **Let someone else try it** before you rely on it.

## Troubleshooting

The most common fixes:

- **The p5.js sketch receives nothing.** Press **Run** in ML Bridge, check **WebSocket** is chosen under **Send to other apps**, and load `ml-bridge.js` from `http://localhost:3100`.
- **ML Bridge says Serial Bridge isn’t running.** Open Serial Bridge; ML Bridge finds it on ports 3000 to 3010 and connects as soon as it appears.
- **The camera is black or isn’t responding.** Close other apps that use the camera and press **Try Again**; on macOS, allow ML Bridge in System Settings, Privacy & Security, Camera.
- **The model keeps naming the wrong class.** Record more varied examples, in more than one go, and add a class for “nothing”.

More fixes, including OSC, training messages and Arduino uploads, are in [Troubleshooting](docs/troubleshooting.md).

## Licence

**ML Bridge** is proprietary software. See the full [LICENSE](LICENSE) for details.

| Use case | Licence | Cost |
|---|---|---|
| Personal projects, hobbies, creative coding | Individual Use | Free |
| Self-directed learning | Individual Use | Free |
| University or school coursework | Commercial Licence | Paid |
| Coding bootcamp curriculum | Commercial Licence | Paid |
| Company or corporate use | Commercial Licence | Paid |
| Research institute projects | Commercial Licence | Paid |
| Example code (Arduino sketches, client library) | MIT | Free |

> [!NOTE]
> If an organisation directs, recommends, or facilitates the use of ML Bridge — even if individuals download it on their own devices — a Commercial Licence is required. Organisations may evaluate the Software for 30 days before purchasing.

For Commercial Licence enquiries, volume pricing, and educational packages, contact **Irtiza Nasar** (<irtizanasar@gmail.com>).

Copyright © 2025-2026 Irtiza Nasar. All rights reserved.

## Built with

- [Electron](https://www.electronjs.org/): desktop app framework
- [React](https://react.dev/): user interface
- [TensorFlow.js](https://www.tensorflow.org/js): machine learning in the app
- [MobileNet](https://github.com/tensorflow/tfjs-models/tree/master/mobilenet): image features for the webcam
- [YAMNet](https://www.kaggle.com/models/google/yamnet): sound features for the microphone
- [MediaPipe Hands](https://github.com/google-ai-edge/mediapipe): Hand Pose
- [YOLO11](https://github.com/ultralytics/ultralytics): Object Detection
- [Socket.IO](https://socket.io/): WebSocket communication
- [node-osc](https://github.com/MylesBorins/node-osc): Open Sound Control (OSC)

The screenshots and animations on this page are of the app itself, with stock footage in its camera; sources and licences are in [assets/readme/CREDITS.md](assets/readme/CREDITS.md).

## Feedback

Found a bug or have an idea? [Open an issue](https://github.com/IrtizaNasar/ml-bridge/issues/new/choose). For a bug, say which computer and version of ML Bridge you use, which input, what you did and what happened, and add a screenshot if you can.

## Support

If ML Bridge is useful to you, you can support its development:

<a href="https://www.buymeacoffee.com/irti">
  <img src="assets/bmc-button.png" alt="Buy Me A Coffee" width="200" />
</a>
