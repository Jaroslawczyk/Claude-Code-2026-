---
title: 'Fixing the interface from a screenshot'
card: 'Show the problem in a picture and describe how it should be.'
now:
  - 'On Windows paste an image with `Alt+V`, on macOS with `Ctrl+V`, and in iTerm2 also with `Cmd+V`.'
  - 'The `[Image #1]` label in the input field means the picture was accepted.'
  - 'Claude can open the page and check the fix itself through Claude in Chrome or `/verify`.'
changes:
  - was: 'On Windows an image is pasted with `Ctrl+V`'
    now: '`Alt+V` is assigned for Windows and WSL'
    how: 'If the image did not paste, press `Alt+V` or give the path to the image file'
  - was: 'You take the before and after screenshots yourself'
    now: 'Claude can open the app in a browser and look at the result'
    how: 'Add to the request: “open the page and check it at a width of 390 pixels”'
---

## Taking a picture

| System | Keys |
| --- | --- |
| Windows | `Win+Shift+S` |
| macOS | `Cmd+Ctrl+Shift+4` copies an area to the clipboard |

On macOS the shortcut without `Ctrl` saves the picture to a file. A file works too: write its path in the request.

## Writing the request

A good request answers three questions: where, what is there now, what is needed.

```text title="Request to Claude"
[Image #1]
Product card, /catalog page, 390 pixels wide.
Now: the name is cut off after the first line.
Needed: up to three lines, then an ellipsis.
Stack: Next.js, Tailwind CSS.
```

Compare that with “fix the card”. From such a request Claude has to guess what exactly you do not like.

## What else a picture is good for

- **A designer's mockup.** Claude will reproduce the structure and spacing closely. Add exact sizes and colours as numbers.
- **A screen with an error.** You can see both the text and what was around it. Copy a long error message separately.
- **Someone else's interface as a model.** Take the layout principle. You may not use another site's logos, icons and texts.

## Checking the result

```text title="Request to Claude"
Start the dev server, open /catalog in the browser
and check the card at widths of 390, 768 and 1440 pixels.
```

> Cut out only the part you need. A picture of the whole screen takes up context and distracts the model. Before sending, remove passwords, keys and other people's data from the frame.
