# Examples

Small p5.js sketches that receive ML Bridge's predictions. Open ML Bridge, run a model with **WebSocket** chosen under **Send to other apps**, then open a sketch's `index.html` in a browser (as a file, or from a local server such as VS Code's Live Server).

| Example | What it does |
|---|---|
| [p5-basic](p5-basic) | Shows each prediction as text: the class and its confidence, or each regression value |
| [p5-rising-dots](p5-rising-dots) | Gives each class a colour; dots rise faster the more confident the model is |
| [p5-regression-circle](p5-regression-circle) | A circle whose size and colour follow a regression parameter called “Finger” (rename it to match yours) |

The Arduino example sketches are in the repository's top folder; see [Serial Bridge and Arduino](../README.md#arduino).

## Licence

The example code in this folder is released under the MIT licence:

```text
MIT License

Copyright (c) 2025-2026 Irtiza Nasar

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```
