# Your first model in five minutes

A webcam model that tells three things apart, sending what it sees to other apps. No code.

> [!NOTE]
> Written for the next version of ML Bridge, in active development. In 1.1.7 some names and places differ.

<img src="../assets/readme/studio-classification.png#gh-dark-mode-only" width="100%" alt="Studio's Training tab with two classes, Fist and Point, each showing the webcam frames recorded for it, and the live confidence of each class in the rail." />
<img src="../assets/readme/studio-classification-light.png#gh-light-mode-only" width="100%" alt="Studio's Training tab with two classes, Fist and Point, each showing the webcam frames recorded for it, and the live confidence of each class in the rail." />

## 1. Choose what to teach

Pick two or three things that look clearly different to the camera: a thumbs up and a thumbs down, a cup and a book, you sitting and you standing. Always add one class for “nothing”: the empty view, or you doing neither. Without it, the model has to choose one of your classes even when nothing is happening.

## 2. Name the classes

ML Bridge opens in **Studio**, with **Webcam** as the input and **Classification** as the mode. On the **Training** tab:

1. Click **Class 1** and type its name, for example “Thumbs Up”. Do the same for **Class 2**.
2. Press **Add Class** and name it “Nothing”.

If you have more than one camera, choose it from the **Camera** menu under the preview.

## 3. Record

For each class, show it to the camera and press and hold **Hold to Record**. Each card counts its recordings and says how many more it needs: 10 is the minimum, and 15 to 20 is better.

While you hold the button, move a little: closer, further, a bit to the side. Varied recordings make a model that still works when you sit differently. Record each class in two or more goes, so ML Bridge can test the model on recordings it hasn't seen.

## 4. Train and run

The **Engine** menu at the top has two choices for classification:

- **K-Nearest Neighbors** (the default) learns as you record. There is nothing to train: press **Run**.
- **Neural Network** learns when you press **Train**, which takes seconds. It starts running when it has trained, and it can be exported for the web.

The rail on the right shows each class's confidence, live.

## 5. See it and send it

Open the **Deploy** tab. It names what the camera sees, in large type, and lists where the result can go under **Send to other apps**:

- **WebSocket** for p5.js and web pages: see [Connect to p5.js](javascript-api.md).
- **OSC** for TouchDesigner, Max and other creative tools: see [Send to TouchDesigner or Max](osc.md).
- **Serial Bridge** for an Arduino: see the [example sketches](../README.md#arduino).

The **Message** box under them shows exactly what is being sent.

## If it gets things wrong

- Record more of the class it confuses, from more angles and distances.
- Make sure “Nothing” has as many recordings as the others.
- Light matters: record some with the room lit as it will be when you use it.

To save the project, use the project menu at the top left (**Save As…**).
