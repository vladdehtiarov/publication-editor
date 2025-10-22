# Actual UBQ Scene Format

The **native CE.SDK UBQ format** is what `loadFromString()` expects. It's different from our simplified format.

## UBQ Format Example

This is what CE.SDK actually expects when you call `loadFromString()`:

```json
{
  "format": "application/vnd.ly.img.ubq.scene+json",
  "version": "1.0.0",
  "metadata": {},
  "blocks": {
    "scene_1": {
      "type": "//ly.img.ubq/scene",
      "children": ["page_1"]
    },
    "page_1": {
      "type": "//ly.img.ubq/page",
      "width": 1080,
      "height": 1080,
      "fill": "fill_1",
      "children": ["text_1"]
    },
    "fill_1": {
      "type": "//ly.img.ubq/fill/color",
      "color": {
        "colorSpace": "sRGB",
        "components": [0.95, 0.85, 0.75, 1.0]
      }
    },
    "text_1": {
      "type": "//ly.img.ubq/text",
      "text": "Hello World!",
      "positionX": 540,
      "positionY": 540,
      "width": 800,
      "height": 200,
      "fill": "fill_2"
    },
    "fill_2": {
      "type": "//ly.img.ubq/fill/color",
      "color": {
        "colorSpace": "sRGB",
        "components": [0.2, 0.2, 0.8, 1.0]
      }
    }
  }
}
```

## Key Differences

| Our Simple Format | UBQ Format |
|-------------------|------------|
| `"version": "1.0"` | `"format": "application/vnd.ly.img.ubq.scene+json"` |
| Nested structure with `children` arrays | Flat structure with `blocks` object |
| Color: `{ r, g, b }` | Color: `{ colorSpace, components: [r,g,b,a] }` |
| Properties inline | Separate block references |

## What I Implemented

Since the UBQ format is complex, I implemented a **JSON parser** that:
1. Detects our simple format
2. **Builds the scene programmatically** using CE.SDK's block API
3. Bypasses `loadFromString()` entirely

This is why you see in the code:
```javascript
// Detected simple scene format, converting...
const page = cesdk.engine.block.create('page');
cesdk.engine.block.setWidth(page, sceneConfig.width);
cesdk.engine.block.setColor(fill, 'fill/color/value', r, g, b, a);
// etc...
```

## How to Get Real UBQ Format

To export actual UBQ format from the editor:

```javascript
// After making changes in the editor
const ubqJson = await cesdk.engine.scene.saveToString();
console.log(ubqJson);
```

This will give you the **real UBQ format** which you can then load with `loadFromString()`.

## Current Status

✅ **Programmatic conversion is working** (as of the latest color fix)  
✅ **Simple format is easier to write/understand**  
✅ **No need to manually create UBQ format**

If you prefer to use **native UBQ format**, you can:
1. Create a scene in the editor
2. Export it with `saveToString()`
3. Use that JSON directly (it will have the `format` field)

