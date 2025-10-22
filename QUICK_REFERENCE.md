# Quick Reference Card

## 🚀 Start Development
```bash
npm run serve --port=8080
```
**URL:** `https://localhost:8080`

## 📝 Load JSON Scene
```javascript
// In WeWeb: Set "Load Scene from JSON" property to:
{
  "version": "1.0",
  "scenes": [{
    "id": "page1",
    "type": "//ly.img.ubq/page",
    "width": 1080,
    "height": 1080,
    "children": [/* your elements */]
  }]
}
```

## 🎨 JSON Elements

### Text
```json
{
  "type": "//ly.img.ubq/text",
  "text": "Your text here",
  "properties": {
    "position/x": 100,
    "position/y": 100,
    "position/width": 400,
    "position/height": 80,
    "text/fontSize": 48,
    "text/color": { "r": 0, "g": 0, "b": 0 }
  }
}
```

### Image
```json
{
  "type": "//ly.img.ubq/graphic",
  "properties": {
    "position/x": 100,
    "position/y": 200,
    "position/width": 600,
    "position/height": 400,
    "fill/image/imageFileURI": "https://example.com/image.jpg"
  }
}
```

### Shape (Rectangle)
```json
{
  "type": "//ly.img.ubq/shape",
  "shape": { "type": "//ly.img.ubq/shape/rect" },
  "properties": {
    "position/x": 50,
    "position/y": 50,
    "position/width": 200,
    "position/height": 150,
    "fill/solid/color": { "r": 0.2, "g": 0.4, "b": 0.8 }
  }
}
```

## 🔧 Internal Variables
```javascript
component.sceneJson          // Get current scene JSON
component.pageCount          // Number of pages
component.hasUnsavedChanges  // Boolean
```

## 💡 Common Tasks

### Save Scene
```javascript
const sceneJson = component.sceneJson;
await saveToDatabase({ sceneData: sceneJson });
```

### Load Scene
```javascript
const saved = await loadFromDatabase();
// Set "Load Scene from JSON" to saved.sceneData
```

### Export Image
```javascript
const cesdk = variables.editorInstance; // From editor-ready event
const blob = await cesdk.engine.block.export(
  cesdk.engine.scene.getCurrentPage(),
  'image/png',
  { ppi: 300 }
);
```

### Use Template
```javascript
let template = `{"scenes":[{"children":[{"text":"{{NAME}}"}]}]}`;
template = template.replace('{{NAME}}', 'John Doe');
// Set "Load Scene from JSON" to template
```

## 🎨 Colors
RGB values: **0 to 1** (not 0-255)
```javascript
{ "r": 1.0, "g": 0.5, "b": 0.0 }  // Orange
{ "r": 0.0, "g": 0.0, "b": 0.0 }  // Black
{ "r": 1.0, "g": 1.0, "b": 1.0 }  // White
```

## 📁 Ready-to-Use Examples
- `examples/social-media-post.json`
- `examples/business-card.json`
- `examples/template-with-placeholders.json`
- `examples/multi-page-document.json`

## 📖 Full Documentation
- **Complete Guide:** [FINAL_WORKING_SOLUTION.md](./FINAL_WORKING_SOLUTION.md)
- **JSON API:** [SCENE_JSON_GUIDE.md](./SCENE_JSON_GUIDE.md)
- **Quick Start:** [JSON_CONTROL_SUMMARY.md](./JSON_CONTROL_SUMMARY.md)

## 🔑 Configuration
- **License:** Pre-configured ✅
- **Port:** 8080
- **Status:** Working ✅

