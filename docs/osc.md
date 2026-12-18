# Send to TouchDesigner or Max with OSC

ML Bridge sends each result as an OSC message to `127.0.0.1:12000` (this computer, port 12000). Any app that listens for OSC can use it.

## In ML Bridge

1. Run a model (see [Your first model](first-model.md)).
2. On the **Deploy** tab, under **Send to other apps**, choose **OSC**. Its row shows where it sends; the port can be changed there.
3. The **Message** box shows exactly what is being sent.

## The messages

| Mode | Address | Arguments |
|---|---|---|
| Classification | `/ml/classification` | the class id and the class name: `"class_1" "Thumbs Up"` |
| Regression | `/ml/regression` | the parameter name and its value, a float from 0 to 1: `"Volume" 0.42`. One message per parameter. |

Numbers are always sent as floats, so a value of exactly 0 or 1 still arrives as a float.

In the next version, the Playground's Hand Pose and Object Detection can send too: `/hand/left/wrist x y` (one message per joint) and `/object/<label> x y w h score`, with positions from 0 to 1 of the camera picture.

## TouchDesigner

1. Add an **OSC In DAT** and set its **Network Port** to `12000`.
2. Run the model: each message appears as a row, with its address and arguments.
3. To use the values, select the rows you need with a **Select DAT**, or react to new rows with a **DAT Execute DAT**.

Use the DAT rather than an OSC In CHOP: the messages carry text (the class or parameter name), and a CHOP only takes numbers.

## Max

```text
[udpreceive 12000]
|
[route /ml/classification /ml/regression]
|                          |
[unpack s s]               [route Volume Brightness]
   |                          |
   (class name: 2nd outlet)   (each parameter's value, a float)
```

- `[route /ml/classification]` passes the class id and name; `[unpack s s]` splits them.
- `[route /ml/regression]` passes the name and value; a second `[route]` with your parameter names gives each value on its own outlet, ready for `[scale]` or `[line]`.

## Sending OSC into ML Bridge

Studio can also learn from OSC: choose **OSC** as the input, and each number a message carries becomes a channel, named after its address (three numbers sent to `/wek/inputs` become `wek_inputs_0`, `wek_inputs_1` and `wek_inputs_2`). Studio's OSC input has its own port, set with the gear beside the input menu. Use a different port from the one ML Bridge sends to, or the answers would come back in; ML Bridge says so if the two are the same.
