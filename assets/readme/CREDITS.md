# Image credits

Every screenshot and animation in the README and the guides is a capture of ML Bridge itself (the version in development, December 2026), running in a test window, shown whole in a window frame on a plain backdrop. Each image has a dark and a light version (`-light`), matched to GitHub's dark and light pages. For the camera images, the app's camera played stock footage instead of a webcam; sensor images used recorded or simulated readings. Nothing here shows a real person's face.

## Stock footage

| Clip | Licence | Used in |
|---|---|---|
| [Close up of a Hand Raising the Index Finger](https://www.pexels.com/video/close-up-of-a-hand-raising-the-index-finger-9465544/) by ROCKETMANN TEAM, Pexels | [Pexels licence](https://www.pexels.com/license/): free to use, no attribution required | `hero.webp`, `sketch-running.webp`, `studio-classification.png`, `studio-regression.png`, `deploy-send-to-other-apps.png`, `playground-hand-pose.png` |
| [A Footage of Books and a Laptop on a Table](https://www.pexels.com/video/a-footage-of-books-and-a-laptop-on-a-table-5709150/) by Tima Miroshnichenko, Pexels | [Pexels licence](https://www.pexels.com/license/): free to use, no attribution required | `playground.webp`, `playground-object-detection.png` |

Each clip is one continuous shot, cropped to a camera's shape (4:3 for the hand, 16:9 for the room) without stretching, and played forwards then backwards so it loops without a jump. Nothing is keyed or composited into it. The clips themselves are not in this repository, only stills and animations made from them.

## Sensor readings

- `playground-nano-motion.png`: motion readings from a simulated Arduino Nano 33 BLE Sense (a person doing punches and waves), at the board's own rate and format.
- `playground-brain-events.png`: a recorded Muse S EEG stream played back through a stand-in for Serial Bridge.

## Other

- `hero.webp` and `sketch-running.webp`: the sketch is [examples/p5-regression-circle](../../examples/p5-regression-circle), running in a browser window and receiving from the app. The windows are arranged side by side for the animation, and the pointer is drawn where the clicks happened.
- The Playground gallery shows the six models planned for the first release.
- Each animation also has an MP4 next to it (`hero.mp4`, `sketch-running.mp4`, `playground.mp4`), on the dark background.
- `logo_ml.png`: the ML Bridge app icon.
