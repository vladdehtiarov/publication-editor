# Carousel JSON Format Guide

## Overview

Create multi-page carousels (Instagram posts, presentations, etc.) using a simple JSON structure. The component will automatically convert your JSON into an editable CE.SDK scene.

---

## Basic Structure

```json
{
  "version": "1.0",
  "scenes": [
    { ...page1... },
    { ...page2... },
    { ...page3... }
  ]
}
```

- **`version`**: Always `"1.0"`
- **`scenes`**: Array of page objects (each page = one carousel slide)

---

## Page Object

Each page in the `scenes` array:

```json
{
  "name": "Optional page name",
  "width": 1080,
  "height": 1920,
  "background": {
    "color": { "r": 1, "g": 1, "b": 1, "a": 1 }
  },
  "elements": [ /* array of elements */ ]
}
```

### Properties:

- **`name`** (optional): Page name for reference
- **`width`**: Page width in pixels (Instagram: 1080)
- **`height`**: Page height in pixels (Instagram Story: 1920, Post: 1080)
- **`background`**: Background color
  - `color`: RGBA values (0.0 to 1.0)
    - `r`: Red (0.0 - 1.0)
    - `g`: Green (0.0 - 1.0)
    - `b`: Blue (0.0 - 1.0)
    - `a`: Alpha/Opacity (0.0 - 1.0)
- **`elements`**: Array of text/shape elements

---

## Text Element

```json
{
  "type": "text",
  "text": "Your text content",
  "fontSize": 48,
  "fontWeight": "normal",
  "color": { "r": 0, "g": 0, "b": 0, "a": 1 },
  "position": { "x": 100, "y": 100 },
  "width": 880,
  "height": 200,
  "textAlign": "center"
}
```

### Properties:

- **`type`**: Must be `"text"`
- **`text`**: Text content (use `\n` for line breaks)
- **`fontSize`**: Font size in pixels (16-200)
- **`fontWeight`**: `"normal"` or `"bold"`
- **`color`**: Text color (RGBA, 0.0 - 1.0)
- **`position`**: Position on page
  - `x`: Distance from left edge (pixels)
  - `y`: Distance from top edge (pixels)
- **`width`**: Text box width (pixels)
- **`height`**: Text box height (pixels)
- **`textAlign`**: `"left"`, `"center"`, or `"right"`

---

## Shape Element

```json
{
  "type": "shape",
  "shape": "rect",
  "color": { "r": 0.5, "g": 0.5, "b": 0.5, "a": 1 },
  "position": { "x": 100, "y": 400 },
  "width": 300,
  "height": 300
}
```

### Properties:

- **`type`**: Must be `"shape"`
- **`shape`**: `"rect"` (rectangle/square) or `"ellipse"` (circle/oval)
- **`color`**: Fill color (RGBA, 0.0 - 1.0)
- **`position`**: Position on page
  - `x`: Distance from left edge (pixels)
  - `y`: Distance from top edge (pixels)
- **`width`**: Shape width (pixels)
- **`height`**: Shape height (pixels)

---

## Color Reference

Colors use **RGBA format** with values from **0.0 to 1.0**:

```json
{ "r": 1.0, "g": 0.0, "b": 0.0, "a": 1.0 }  // Red
{ "r": 0.0, "g": 1.0, "b": 0.0, "a": 1.0 }  // Green
{ "r": 0.0, "g": 0.0, "b": 1.0, "a": 1.0 }  // Blue
{ "r": 1.0, "g": 1.0, "b": 1.0, "a": 1.0 }  // White
{ "r": 0.0, "g": 0.0, "b": 0.0, "a": 1.0 }  // Black
{ "r": 0.5, "g": 0.5, "b": 0.5, "a": 0.5 }  // Semi-transparent gray
```

### Converting Hex to RGB:

If you have hex colors like `#667eea`:
1. Red: `66` (hex) = `102` (dec) ÷ 255 = `0.4`
2. Green: `7e` (hex) = `126` (dec) ÷ 255 = `0.49`
3. Blue: `ea` (hex) = `234` (dec) ÷ 255 = `0.92`

Result: `{ "r": 0.4, "g": 0.49, "b": 0.92, "a": 1 }`

---

## Instagram Carousel Sizes

### Instagram Post (Square)
- Width: `1080`
- Height: `1080`

### Instagram Story
- Width: `1080`
- Height: `1920`

### Instagram Reel
- Width: `1080`
- Height: `1920`

---

## Complete Example

5-page motivational carousel for Instagram:

```json
{
  "version": "1.0",
  "scenes": [
    {
      "name": "Cover",
      "width": 1080,
      "height": 1080,
      "background": {
        "color": { "r": 0.4, "g": 0.25, "b": 0.6, "a": 1 }
      },
      "elements": [
        {
          "type": "text",
          "text": "5 Daily Habits",
          "fontSize": 72,
          "fontWeight": "bold",
          "color": { "r": 1, "g": 1, "b": 1, "a": 1 },
          "position": { "x": 80, "y": 400 },
          "width": 920,
          "height": 150,
          "textAlign": "center"
        },
        {
          "type": "text",
          "text": "For Success",
          "fontSize": 48,
          "fontWeight": "normal",
          "color": { "r": 1, "g": 1, "b": 1, "a": 0.9 },
          "position": { "x": 80, "y": 570 },
          "width": 920,
          "height": 100,
          "textAlign": "center"
        }
      ]
    },
    {
      "name": "Habit 1",
      "width": 1080,
      "height": 1080,
      "background": {
        "color": { "r": 0.28, "g": 0.49, "b": 0.92, "a": 1 }
      },
      "elements": [
        {
          "type": "shape",
          "shape": "rect",
          "color": { "r": 1, "g": 1, "b": 1, "a": 0.2 },
          "position": { "x": 140, "y": 380 },
          "width": 800,
          "height": 320
        },
        {
          "type": "text",
          "text": "1",
          "fontSize": 120,
          "fontWeight": "bold",
          "color": { "r": 1, "g": 1, "b": 1, "a": 1 },
          "position": { "x": 80, "y": 200 },
          "width": 920,
          "height": 150,
          "textAlign": "center"
        },
        {
          "type": "text",
          "text": "Wake up\nearly",
          "fontSize": 56,
          "fontWeight": "bold",
          "color": { "r": 1, "g": 1, "b": 1, "a": 1 },
          "position": { "x": 140, "y": 430 },
          "width": 800,
          "height": 220,
          "textAlign": "center"
        }
      ]
    },
    {
      "name": "Habit 2",
      "width": 1080,
      "height": 1080,
      "background": {
        "color": { "r": 0.28, "g": 0.73, "b": 0.47, "a": 1 }
      },
      "elements": [
        {
          "type": "text",
          "text": "2",
          "fontSize": 120,
          "fontWeight": "bold",
          "color": { "r": 1, "g": 1, "b": 1, "a": 1 },
          "position": { "x": 80, "y": 200 },
          "width": 920,
          "height": 150,
          "textAlign": "center"
        },
        {
          "type": "text",
          "text": "Exercise\ndaily",
          "fontSize": 56,
          "fontWeight": "bold",
          "color": { "r": 1, "g": 1, "b": 1, "a": 1 },
          "position": { "x": 140, "y": 430 },
          "width": 800,
          "height": 220,
          "textAlign": "center"
        }
      ]
    },
    {
      "name": "Habit 3",
      "width": 1080,
      "height": 1080,
      "background": {
        "color": { "r": 0.93, "g": 0.53, "b": 0.21, "a": 1 }
      },
      "elements": [
        {
          "type": "text",
          "text": "3",
          "fontSize": 120,
          "fontWeight": "bold",
          "color": { "r": 1, "g": 1, "b": 1, "a": 1 },
          "position": { "x": 80, "y": 200 },
          "width": 920,
          "height": 150,
          "textAlign": "center"
        },
        {
          "type": "text",
          "text": "Read\n20 minutes",
          "fontSize": 56,
          "fontWeight": "bold",
          "color": { "r": 1, "g": 1, "b": 1, "a": 1 },
          "position": { "x": 140, "y": 430 },
          "width": 800,
          "height": 220,
          "textAlign": "center"
        }
      ]
    },
    {
      "name": "Call to Action",
      "width": 1080,
      "height": 1080,
      "background": {
        "color": { "r": 0.2, "g": 0.2, "b": 0.2, "a": 1 }
      },
      "elements": [
        {
          "type": "text",
          "text": "Start Today!",
          "fontSize": 64,
          "fontWeight": "bold",
          "color": { "r": 1, "g": 1, "b": 1, "a": 1 },
          "position": { "x": 80, "y": 400 },
          "width": 920,
          "height": 120,
          "textAlign": "center"
        },
        {
          "type": "text",
          "text": "Follow for more tips 👉",
          "fontSize": 36,
          "fontWeight": "normal",
          "color": { "r": 1, "g": 1, "b": 1, "a": 0.9 },
          "position": { "x": 80, "y": 550 },
          "width": 920,
          "height": 80,
          "textAlign": "center"
        }
      ]
    }
  ]
}
```

---

## Tips

1. **Instagram Post**: Use `1080x1080` for square posts
2. **Instagram Story**: Use `1080x1920` for vertical stories
3. **Text positioning**: Leave margins (80-100px from edges)
4. **Font sizes**: 
   - Titles: 56-80px
   - Body text: 32-48px
   - Small text: 24-32px
5. **Line breaks**: Use `\n` in text: `"Line 1\nLine 2"`
6. **Safe area**: Keep important content away from edges (100px margin)

---

## How to Use

1. **Copy one of the example files** (`carousel-example.json` or `carousel-template.json`)
2. **Modify** colors, text, sizes, and positions
3. **Paste JSON** into the component's `sceneJson` field
4. **Click "Initialize Editor"**
5. **Export** each page as PNG/JPG using the export buttons

Your carousel is now ready for Instagram! 🎉

