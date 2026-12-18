# Arduino

Back to the [README](../README.md).

There are two ways to use ML Bridge with an Arduino:

- [Your board reacts to predictions](#your-board-reacts-to-predictions). The model runs in ML Bridge, on any input. [Serial Bridge](https://github.com/IrtizaNasar/SerialBridge) passes each result to the board as a line of text, and your sketch lights an LED, turns a servo or plays a sound. Works with any board that can read serial or Bluetooth.
- [Run the model on the board](#run-the-model-on-the-board). You train in ML Bridge, then upload the model to an Arduino Nano 33 BLE, which recognises gestures, sounds, words, vibrations or colours by itself, with no computer attached.

## Your board reacts to predictions

### Steps

1. Upload a sketch that reads lines from serial: one of the [example sketches](#example-sketches), or the [short examples](#short-examples) below.
2. Open Serial Bridge and connect the board, over USB or Bluetooth. Over USB, set the baud rate to the one in the sketch's `Serial.begin()`.
3. In ML Bridge, train a model (see [Your first model](first-model.md)) and press **Run**.
4. On the **Deploy** tab, under **Send to other apps**, choose **Serial Bridge**. Pick the board under **Send to**.
5. Choose the **Format**: **JSON** or **CSV**.

The **Message** box under **Send to other apps** shows the exact line the board receives.

### What the board receives

One line per result, ending with a newline.

| | JSON | CSV |
|---|---|---|
| Classification | `{"label":"Thumbs Up","confidence":0.97}` | `Thumbs Up,0.97` |
| Regression, one parameter | `{"Parameter 1":0.48}` | `0.48` |
| Regression, two parameters | `{"Volume":0.48,"Brightness":1}` | `0.48,1.00` |

- A class is sent when it changes, not on every prediction. A board that starts after the model hears the next change.
- Regression values are sent at most twice a second, from 0 to 1. In CSV, they come in the order the parameters are listed in ML Bridge.
- Class and parameter names arrive exactly as you typed them in ML Bridge. A sketch that compares names must use the same ones, including capitals.

The Playground's screens send their own lines: see [Outputs](outputs.md#serial-bridge).

### Example sketches

In the top folder of this repository:

| Sketch | What it does |
|---|---|
| [arduino_serial_led_control.ino](../arduino_serial_led_control.ino) | Over USB at 115200 baud. Turns an LED on pin 2 on for the class `Class 1` and off for `Class 2`. Reads JSON or CSV. |
| [arduino_bluetooth_led_control.ino](../arduino_bluetooth_led_control.ino) | The same over Bluetooth, with the ArduinoBLE library. The board appears in Serial Bridge as `ML-Bridge-LED`; its built-in LED lights while it is connected. |
| [arduino_serial_regression.ino](../arduino_serial_regression.ino) | Over USB at 115200 baud. Sets the brightness of an LED on pin 3 (a PWM pin) from the parameter `Parameter 1` in JSON, or the first value in CSV. |
| [arduino_adxl343.ino](../arduino_adxl343.ino) | An input, not an output: sends an Adafruit ADXL343 accelerometer's readings as `{"x":0.12,"y":-0.50,"z":9.80}`, about 50 times a second at 115200 baud, for Studio's **Serial Bridge** input. Needs the Adafruit ADXL343 and Adafruit Unified Sensor libraries. |

The LED sketches were written for an Arduino Uno R4 WiFi. They expect ML Bridge's default names: rename your classes `Class 1` and `Class 2` (or your parameter `Parameter 1`), or change the names in the sketch.

### Short examples

**An LED for one class.** Set **Format** to **CSV**. The built-in LED is on while ML Bridge names `Thumbs Up`, and off for any other class.

```cpp
// ML Bridge example code. MIT License, Copyright (c) 2025-2026 Irtiza Nasar.
// Lines look like: Thumbs Up,0.97

void setup() {
  Serial.begin(9600);            // the same baud rate as the board's card in Serial Bridge
  pinMode(LED_BUILTIN, OUTPUT);
}

void loop() {
  if (Serial.available()) {
    String line = Serial.readStringUntil('\n');
    int comma = line.lastIndexOf(',');
    if (comma < 0) return;
    String label = line.substring(0, comma);   // "Thumbs Up"
    digitalWrite(LED_BUILTIN, label == "Thumbs Up" ? HIGH : LOW);
  }
}
```

**A servo from a value.** Set **Format** to **CSV**, with a regression model. The servo on pin 9 turns from 0 to 180 degrees as the value goes from 0 to 1.

```cpp
// ML Bridge example code. MIT License, Copyright (c) 2025-2026 Irtiza Nasar.
// Lines look like: 0.48 (one parameter) or 0.48,1.00 (two): this uses the first value.
#include <Servo.h>

Servo servo;

void setup() {
  Serial.begin(9600);            // the same baud rate as the board's card in Serial Bridge
  servo.attach(9);
}

void loop() {
  if (Serial.available()) {
    String line = Serial.readStringUntil('\n');
    float value = constrain(line.toFloat(), 0.0, 1.0);   // reads up to the first comma
    servo.write((int)(value * 180));
  }
}
```

For an LED's brightness in place of a servo, use `analogWrite(3, (int)(value * 255));` on a PWM pin.

## Run the model on the board

> [!NOTE]
> The Playground arrives with the next version of ML Bridge, in active development.

Teach the board, then upload the model so the board recognises what it was taught by itself. This section follows the **Nano Motion Classifier**; the Sound and Colour classifiers work the same way, with their own recording steps on screen.

<img src="../assets/readme/playground-nano-motion.png#gh-dark-mode-only" width="100%" alt="The Nano Motion Classifier: live motion lanes from the board, recordings of Punch, Wave and Everything Else, and the Live Test naming Wave." />
<img src="../assets/readme/playground-nano-motion-light.png#gh-light-mode-only" width="100%" alt="The Nano Motion Classifier: live motion lanes from the board, recordings of Punch, Wave and Everything Else, and the Live Test naming Wave." />

### Which board

| Playground model | Board |
|---|---|
| Nano Motion Classifier | Nano 33 BLE or Nano 33 BLE Sense |
| Nano Sound Classifier | Nano 33 BLE Sense (it has a microphone) |
| Nano Colour Classifier | Nano 33 BLE Sense (it has a colour sensor) |

The Rev2 of each board works too.

### What you need

- The board, and a USB cable that carries data. Uploading does not work over Bluetooth.
- [Serial Bridge](https://github.com/IrtizaNasar/SerialBridge), open. It passes the board's readings to ML Bridge, and lets go of the board's port while ML Bridge uploads.
- An internet connection the first time you upload: ML Bridge downloads the Arduino tools it needs.

Uploading from ML Bridge has been tested on macOS so far. On Windows and Linux, **Export Sketch** gives you a sketch to upload with the Arduino IDE.

### Steps

1. **Connect.** Plug the board in by USB. In Serial Bridge, add a USB connection and pick the board's port. In ML Bridge, open **Playground**, then **Nano Motion Classifier**, and start a new project. The **Board** section shows the board, Serial Bridge (**Running** once it is found) and the recording sketch.
2. **Choose the board.** For motion, if your board is a Rev2, choose **Nano 33 BLE Sense Rev2** in the **Arduino** menu; otherwise leave **Nano 33 BLE Sense**. The sound and colour screens name the board themselves.
3. **Upload the recording sketch.** Press **Upload Recording Sketch**. ML Bridge uploads a sketch that sends the board's readings. Hold the board and move it: the six lanes at the top (acceleration `ax ay az` and rotation `gx gy gz`) should jump. To put it back later, use **Upload Again** beside **Recording sketch**.
4. **Record.** Each gesture has a card: click its name to rename it, and use **Add Gesture** for more. Press **Record** on a card, then do the gesture; a recording is taken each time the board moves past the **Motion trigger**. Press **Stop** when you have enough. Record each gesture about 20 times (10 at least), in two goes, and **Everything Else** 20 times: picking the board up, putting it down, lowering your arm.
5. **Train.** Press **Train**.
6. **Live Test.** Do your gestures. **Live Test** names each one with its confidence. Anything below **Minimum confidence** is left alone, and the same minimum is used on the board.
7. **Put it on the board**, from the **Run on Board** panel:
   - **Upload Model** puts the model on the board.
   - **Export Sketch** saves the sketch instead, to open in the Arduino IDE and build on.


### What Upload Model does

Each step shows in the panel while it runs:

1. Finds the Arduino tools (it can use the ones that come with Arduino IDE 2), or downloads them the first time.
2. Installs support for the Nano 33 BLE and the libraries the sketch needs. This is a large download, and happens once.
3. Compiles the sketch with your model in it, before touching the board. The first time takes about a minute.
4. Asks Serial Bridge to let go of the board's port.
5. Uploads.
6. Waits for the board to restart, and has Serial Bridge connect it again.

If two boards are plugged in, it asks which one should get the sketch.

When it has finished, the panel says `Uploaded. The board now recognises your gestures on its own.`

### Export Sketch

**Export Sketch** saves a zip. Unzip it, open the sketch's folder, and open the `.ino` file in the Arduino IDE; keep the files in that folder together.

- In the Arduino IDE, install **Arduino Mbed OS Nano Boards** from the Boards Manager, and the libraries named at the top of the sketch (for motion, ArduinoBLE and Arduino_LSM9DS1, or Arduino_BMI270_BMM150 for a Rev2).
- The model is in `model.h`. To change what the board recognises, train again in ML Bridge and export again; do not edit `model.h`.

### Where the results appear

A board running a model reports each detection in three places:

| Model | Serial Monitor (USB) | Bluetooth | Bluetooth name |
|---|---|---|---|
| Motion | `Gesture: Wave (97%)` | `gesture:Wave,confidence:0.97` | `ML_BRIDGE_GESTURE` |
| Sound | `Sound: Clap (97%)` | `sound:Clap,confidence:0.97` | `ML_BRIDGE_SOUND` |
| Colour | `Colour: Red (97%)` | `colour:Red,confidence:0.97` | `ML_BRIDGE_COLOUR` |

- **Over USB**, each line goes to the Serial Monitor at 9600 baud. Serial Bridge has the port open, so click **Disconnect** for the board in Serial Bridge before opening the Arduino IDE's Serial Monitor.
- **Over Bluetooth**, the board advertises under the name in the table, with the Nordic UART service that Serial Bridge connects to.
- **On the board:** the built-in LED blinks a different number of times for each class. The colour model shows the colour on the board's RGB LED instead, once the thing is taken away.
- **In ML Bridge:** with the board connected in Serial Bridge and the screen open, **Live Test** shows the board's own answers, marked **On the board**. **Send to other apps** on the screen passes each one on to p5.js, TouchDesigner, Max or another board, in the formats in [Outputs](outputs.md).

### Tips

- Record in the grip and place you will use. A model trained with the board flat in your palm may miss gestures made holding it upright.
- If one gesture is often taken for another, record more of both, in another go.
- To record more after uploading a model, press **Record More**: it puts the recording sketch back on the board, in place of the model, until you upload the model again.
- For colours, set up the board's white card first: press **Set Up** beside **White card** and hold white paper flat on the sensor for 2 seconds.

If an upload fails, see [Troubleshooting](troubleshooting.md#arduino-uploads).
