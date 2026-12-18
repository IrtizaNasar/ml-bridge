# Troubleshooting

Fixes for common problems with ML Bridge. Back to the [README](../README.md).

Most of these are written for the next version of ML Bridge; some messages differ in 1.1.7.

## Installing and opening

### macOS: "ML Bridge is damaged and can't be opened"

- The app is not code-signed yet. Move ML Bridge to your **Applications** folder, then in Terminal run:
  ```bash
  xattr -cr /Applications/ML\ Bridge.app
  ```
- Open ML Bridge as usual. Full steps are in [Installation](../README.md#installation).


### Windows: "Windows protected your PC"

- Click **More info**, then **Run anyway**. SmartScreen shows this for apps that are not code-signed.


### Linux: the AppImage does not start

- Make it executable: `chmod a+x ML-Bridge-*.AppImage`.
- On Ubuntu 22.04 and later, install FUSE: `sudo apt install libfuse2`.
- On Ubuntu 24.04 and later, for a "SUID sandbox helper binary" error, run it with `--no-sandbox`. Details are in [Installation](../README.md#installation).


## Camera and microphone

### "Camera access is blocked." or "Microphone access is blocked."

- On macOS, allow ML Bridge in System Settings › Privacy & Security › Camera (or Microphone), then press **Try Again**.


### "The camera is in use by another app." or "The camera isn't responding."

- Close other apps that use the camera, such as a video call, then press **Try Again**.
- The same goes for "The microphone is in use by another app." and "The microphone isn't sending sound."


### "No camera found." or "No microphone found."

- Plug one in, then press **Try Again**.
- With more than one camera, choose another from the **Camera** menu under the preview.


### "The camera stopped." or "The microphone stopped."

- Check it is still plugged in, then press **Try Again**.


### The picture says a model couldn't load

- Check your internet connection, then press **Try Again**.
- For "The sound model didn't load.", press **Try Again**. If it keeps failing, restart ML Bridge.


### "The microphone sent silence."

- Check the microphone isn't muted, then record again.


## Serial Bridge and devices

### "Serial Bridge isn't running."

- Open [Serial Bridge](https://github.com/IrtizaNasar/SerialBridge). ML Bridge looks for it on ports 3000 to 3010 and connects as soon as it appears.
- If a firewall asks, allow local connections.


### "No readings yet." or "Readings stopped."

- Serial Bridge is open, but nothing is arriving from the device. Connect the device in Serial Bridge, or check it is still connected there.
- Check the board's sketch sends its readings, one line at a time.


### "No devices connected in Serial Bridge."

- Shown under **Send to** when Serial Bridge has no device connected. Connect the board in Serial Bridge first; it then appears in the list.


### The board receives nothing, or doesn't react

- Check the board is chosen under **Send to**, and the **Message** box under **Send to other apps** shows a line.
- Over USB, the baud rate on the board's card in Serial Bridge must match the sketch's `Serial.begin()`. The [example sketches](arduino.md#example-sketches) use 115200.
- A class is sent only when it changes. A board that restarted hears the next change.
- The names in the sketch must match ML Bridge's exactly, including capitals. The LED example sketches expect `Class 1` and `Class 2`.
- Close the Arduino IDE's Serial Monitor: it holds the board's port.


### A Nano screen says the board is running another sketch

- The board has a different sketch on it, such as another screen's recording sketch or model. Press **Upload Recording Sketch** to replace it.


## p5.js and WebSocket

### The sketch connects but receives nothing

- Press **Run** in ML Bridge: nothing is sent until a model runs.
- Check **WebSocket** is chosen under **Send to other apps**. Its row says how many apps are connected.
- On a Playground screen, choose **WebSocket** under that screen's own **Send to other apps**.
- Open the browser's console. The library says there why nothing is arriving: see [The browser console](javascript-api.md#the-browser-console).


### `onClassify` or `onRegression` never fires

- The name must match the class or parameter in ML Bridge exactly, including capitals and spaces.
- `onPrediction` receives everything: log `data` to see the names that arrive.


### "Port 3100 answered, but not as ML Bridge."

- Another program is using port 3100. ML Bridge uses the next free port when 3100 is taken, and the **WebSocket** row shows its address. Close the other program, or connect to that address: `new MLBridge("http://localhost:3101")`.


### Two copies of ML Bridge are open

- The second uses the next free port, up to 3109. `new MLBridge()` follows the one that is sending predictions. Close the copy you are not using.


### 1.1.7: "Socket.IO not found"

- Keep the Socket.IO line in `index.html`, before `ml-bridge.js`:
  ```html
  <script src="https://cdn.socket.io/4.8.1/socket.io.min.js"></script>
  ```


### Nothing is sent while Hand Pose or Object Detection is Studio's input

- The model waits while no hand, or nothing it looks for, is in view, and nothing is sent until it is back. The **Message** box says `Paused`.


## OSC

### TouchDesigner or Max receives nothing

- ML Bridge sends to `127.0.0.1:12000` unless you changed the port in the **OSC** row. Listen on that port.
- Check **OSC** is chosen under **Send to other apps**, and the model is running.


### "ML Bridge listens for OSC on 12000 too. Send to another port."

- Studio's input is OSC, on the port it sends to, so its own answers would come back in. Change the **Port** in the **OSC** row, or the input's port with the gear beside the input menu.


### TouchDesigner shows nothing in an OSC In CHOP

- Use an **OSC In DAT**. The messages carry text (class and parameter names), and a CHOP only takes numbers. See [Send to TouchDesigner or Max](osc.md).


### Max reads 0 for some values

- In 1.1.7, a value of exactly 0 or 1 can arrive as an integer. The next version always sends floats.


## Training and results

### "… has 3 recordings. Record at least 10 of each class."

- Record more of that class. Ten is the minimum; 15 to 20, from slightly different angles and distances, work better.


### "Some recordings were made with other channels."

- The input changed after some recordings were made (another device, or other channels). Delete those recordings and record again.


### "Some of … recordings are a different length from the rest."

- Delete those recordings and record again.


### "The model doesn't match these recordings any more."

- Recordings changed since it was trained. Press **Train** again, then try again.


### "Training stopped unexpectedly."

- Try again. If it keeps failing, restart ML Bridge.


### The model keeps naming the wrong class

- Record more varied examples, in more than one go, and add a class for "nothing".
- Keep the classes about the same size. See [Tips for good results](../README.md#tips-for-good-results).


### Regression values jitter

- Raise **Smoothing** on the Deploy tab. It steadies the values without retraining.
- Record across the whole range, not only the two ends.
- Try the **Linear Regression** engine: it is the steadiest between recordings.


### Export for Web can't be pressed

- Classification exports with the **Neural Network** engine only; regression with **Neural Network** or **Linear Regression**. Switch **Engine** at the top, then train.
- "Train the model first." Press **Train**, then export.


### A Nano screen's Live Test leaves a gesture alone

- "Closest was Wave at 62%, under your 75% minimum." Record more of that gesture in another go, or lower **Minimum confidence**.
- "That wasn't one of your gestures." The model took it for Everything Else. Record more of the gesture, or fewer movements like it in Everything Else.


## Arduino uploads

Uploading from ML Bridge has been tested on macOS so far. On Windows and Linux, **Export Sketch** and the Arduino IDE work too: see [Arduino](arduino.md#export-sketch).

### "No Arduino Nano 33 BLE found on USB."

- Plug the board in with a USB cable that carries data. Some cables only charge.
- Uploading does not work over Bluetooth.


### "Could not reach the board to upload."

- Another program is using its USB port. Close the Arduino IDE's Serial Monitor, or click **Disconnect** for the board in Serial Bridge, then try again.


### "Serial Bridge is using the board and would not release it."

- Click **Disconnect** for the board in Serial Bridge, then try again.


### "The upload failed."

- Unplug the board, plug it back in, and try again.


### "Could not download the Arduino tools." or "Could not install support for the Nano 33 BLE."

- The first upload downloads the Arduino tools and the board support, which needs an internet connection and takes a while. Check the connection and try again.
- If the tools will not download, install the Arduino IDE and try again: ML Bridge can use the tools that come with it.


### Two boards are plugged in

- ML Bridge asks which one should get the sketch. It replaces whatever that board is running.


### "Uploaded. Connect the board in Serial Bridge to start recording."

- The board was not connected in Serial Bridge before the upload. Connect it there; its readings appear on the screen.
- For "Serial Bridge could not reconnect the board", click **Connect** for it in Serial Bridge.


### Uploaded, but no readings have arrived

- Unplug the board and plug it back in.


### "It restarted, so reconnect it over Bluetooth in Serial Bridge."

- A Bluetooth link does not survive the restart an upload causes. Reconnect the board over Bluetooth in Serial Bridge.


### "This board has no microphone, so a sound model can't run on it."

- The Sound classifier needs a Nano 33 BLE Sense; so does the Colour classifier, for its colour sensor. See [Which board](arduino.md#which-board).


### Record can't be pressed after uploading a model

- "Record works once the recording sketch is back on the board." The model replaced the recording sketch. Press **Record More** where the screen says "The board is running your gesture model.": it uploads the recording sketch again. Upload the model again when you have trained.
