# Outputs

Back to the [README](../README.md).

Where a running model's results can go, and exactly what each app receives.

> [!NOTE]
> Written for the next version of ML Bridge, in active development. Where 1.1.7 differs, this page says so.

| Output | Where it goes | What it is for |
|---|---|---|
| OSC | `127.0.0.1:12000`, this computer, port 12000 unless you change it | TouchDesigner, Max, Pure Data, Unity and other apps that listen for OSC |
| WebSocket | `ws://localhost:3100` | p5.js and web pages, through `ml-bridge.js` |
| Serial Bridge | One line of text to a device connected in [Serial Bridge](https://github.com/IrtizaNasar/SerialBridge) | An Arduino or other board that reacts to each result |
| Export for Web | A `.zip` file you save | The trained model itself, to use in a web page without ML Bridge open |

<img src="../assets/readme/deploy-send-to-other-apps.png#gh-dark-mode-only" width="100%" alt="The Deploy tab's rail: Point detected, Send to other apps with OSC at 127.0.0.1:12000, WebSocket at ws://localhost:3100 with 1 app connected and Serial Bridge, Export for Web, and the Message panel showing what is sent." />
<img src="../assets/readme/deploy-send-to-other-apps-light.png#gh-light-mode-only" width="100%" alt="The Deploy tab's rail: Point detected, Send to other apps with OSC at 127.0.0.1:12000, WebSocket at ws://localhost:3100 with 1 app connected and Serial Bridge, Export for Web, and the Message panel showing what is sent." />

- [Choosing where to send](#choosing-where-to-send)
- [OSC](#osc)
- [WebSocket](#websocket)
- [Serial Bridge](#serial-bridge)
- [Export for Web](#export-for-web)

## Choosing where to send

In Studio, open the **Deploy** tab. Under **Send to other apps**, click a row to choose it; click it again to stop. You can choose more than one.

The **Message** box under them shows exactly what is being sent. Its last line says whether the message is live or an example:

- `Example. Run the model to see live messages.` Nothing runs yet: press **Run**.
- `Not sending anywhere yet. Pick where to send above.`
- `Live, but nothing is receiving it yet.` The model runs, but no page is connected and no device is chosen.
- `Live: the last message sent.`

The Playground's screens have their own **Send to other apps** section (next version). They send while the screen is open.

## OSC

Each result goes as an OSC message to `127.0.0.1`, port 12000.

- **The port:** in the next version, the **OSC** row has a **Port** field. Type a port from 1024 to 65535 and press Enter. The one setting is used by Studio and every Playground screen. In 1.1.7, the port is always 12000.
- **Numbers are always floats** in the next version, so a value of exactly 0 or 1 still arrives as a float. In 1.1.7, a whole number can arrive as an integer.
- If Studio's input is also OSC, on the same port, the row says `ML Bridge listens for OSC on 12000 too. Send to another port.` Choose a different port for one of them.

### Studio

| Mode | Address | Arguments |
|---|---|---|
| Classification | `/ml/classification` | The class id and the class name, as text: `"class_1" "Thumbs Up"` |
| Regression | `/ml/regression` | The parameter name and its value, a float from 0 to 1: `"Volume" 0.42`. One message per parameter. |

The class id is ML Bridge's own name for the class: `class_1` and `class_2` for the first two, and it stays the same when you rename the class. Use the second argument, the name, to tell classes apart.

### Playground (next version)

| Screen | Address | Arguments |
|---|---|---|
| Hand Pose, **Wrist and Fingertips** | `/hand/left/wrist`, `/hand/left/thumb_tip`, `/hand/left/index_tip`, `/hand/left/middle_tip`, `/hand/left/ring_tip`, `/hand/left/pinky_tip` (or `/hand/right/...`) | `x y`. One message per joint. |
| Hand Pose, **All 21 Joints** | `/hand/left/joints` (or `/hand/right/joints`) | 42 floats: `x0 y0 x1 y1 ... x20 y20`, in the joint order listed in the [JavaScript API](javascript-api.md#hand-pose) |
| Object Detection | `/object/<label>`, for example `/object/person`, `/object/potted_plant` | `x y w h score` |
| Brain Events, Nano screens | `/ml/classification` | The class id and name, as text, as from Studio: `"gesture_1" "Blink"` |

Positions are from 0 to 1 of the camera picture. A box's `x` and `y` are its centre. Spaces in an object's label become underscores in its address.

For TouchDesigner and Max, see [Send to TouchDesigner or Max with OSC](osc.md).

## WebSocket

ML Bridge runs a WebSocket (Socket.IO) server at `http://localhost:3100`. In the next version, if that port is taken, it uses the next free one, up to 3109; the **WebSocket** row shows the address, and how many apps are connected.

The easiest way to receive is `ml-bridge.js`, served by the app: see the [JavaScript API](javascript-api.md). Any Socket.IO client can also connect and listen for these events.

| Event | Sent by | Data |
|---|---|---|
| `prediction` | Studio, classification | `{ "classId": "class_1", "label": "Thumbs Up", "labelName": "Thumbs Up", "confidence": 0.97, "confidences": { "Thumbs Up": 0.97, ... } }` |
| `prediction` | Studio, regression | `{ "regression": { "Volume": 0.42, "Brightness": 0.85 } }` |
| `prediction` | Brain Events, Nano screens (next version) | The classification shape above, one message per detection |
| `hand` | Hand Pose (next version) | `{ "hand": "left", "wrist": [x, y], "index_tip": [x, y], ... }`, or with **All 21 Joints**, `{ "hand": "left", "joints": [[x, y], ...] }` |
| `object` | Object Detection (next version) | `{ "label": "person", "x": 0.51, "y": 0.48, "w": 0.32, "h": 0.81, "score": 0.91 }` |

Studio sends every prediction while it runs. Hand Pose and Object Detection send every hand or object they find, frame by frame.

## Serial Bridge

Each result goes to one device connected in Serial Bridge, as one line of text. Serial Bridge passes it to the board, which reads it with `Serial.readStringUntil('\n')` or similar. ML Bridge finds Serial Bridge by itself, on ports 3000 to 3010.

1. Open Serial Bridge and connect the board, over USB or Bluetooth.
2. In ML Bridge, choose **Serial Bridge** under **Send to other apps**, then the device under **Send to**. If the list says `No devices connected in Serial Bridge.`, connect the board there first.
3. In Studio, choose the **Format**: **JSON** (one JSON object per line) or **CSV** (the values, separated by commas).

### Studio

| | JSON | CSV |
|---|---|---|
| Classification | `{"label":"Thumbs Up","confidence":0.97}` | `Thumbs Up,0.97` |
| Regression, one parameter | `{"Parameter 1":0.48}` | `0.48` |
| Regression, two parameters | `{"Volume":0.48,"Brightness":1}` | `0.48,1.00` |

- CSV gives numbers with two decimals; JSON gives them as the model does.
- In CSV, regression values come in the order the parameters are listed in ML Bridge.
- **Pacing:** a class is sent when it changes, not on every prediction. Regression values are sent at most twice a second. This keeps a board's serial port from being flooded.

### Playground (next version)

The Playground's screens send JSON only.

| Screen | Line | How often |
|---|---|---|
| Hand Pose, Object Detection | The WebSocket message above, for example `{"label":"person","x":0.51,"y":0.48,"w":0.32,"h":0.81,"score":0.91}`. One line per hand or object. | At most 10 times a second (two hands in view: 20 lines a second) |
| Brain Events, Nano screens | `{"label":"Blink","confidence":0.93}` | Once per detection |

Brain Events and the Nano screens send only detections: above the screen's **Minimum confidence**, and never Everything Else. The same event twice in a row is sent twice.

What to put on the board is in [Arduino](arduino.md).

## Export for Web

Next version. On the **Deploy** tab, under **Export**, **Export for Web** saves the trained model as `ml-bridge-model-web.zip`: a TensorFlow.js model with its labels, for p5.js and ml5.js.

| Mode | Engines that can export |
|---|---|
| Classification | Neural Network (train it first) |
| Regression | Neural Network or Linear Regression |

With another engine, the section says `Web export needs the Neural Network engine. Switch Engine at the top, then train.` (classification) or `Web export needs Neural Network or Linear Regression. Switch Engine at the top.` (regression).

The zip holds:

| File | What it is |
|---|---|
| `model/model.json`, `model/weights.bin` | The model, for TensorFlow.js: `tf.loadLayersModel('model/model.json')` |
| `model/metadata.json` | The labels, in the order of the model's outputs, and what its inputs are |
| `models/mobilenet/` | The MobileNet files a webcam model reads pictures with |
| `models/yamnet/`, `model/novelty.json` | For a microphone model of sound features: the YAMNet files and the rule ML Bridge decides by |
| `README.txt` | For a microphone model, exactly what its inputs are. For a regression model, how ML Bridge smooths the values. |
