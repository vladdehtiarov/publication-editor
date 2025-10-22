# CE.SDK Scene JSON Control Guide

Complete guide for controlling the Creative Editor SDK via JSON - set text, images, pages, colors, positions, and more programmatically.

## Overview

CE.SDK stores everything as JSON. You can:
- ✅ Load complete scenes from JSON
- ✅ Export current scene to JSON
- ✅ Update scene dynamically by changing JSON
- ✅ Control text, images, shapes, colors, positions
- ✅ Add/remove pages
- ✅ Set fonts, sizes, styles

## Internal Variables

The component exposes 3 internal variables you can use in WeWeb:

| Variable | Type | Description |
|----------|------|-------------|
| `sceneJson` | String | Current scene as JSON (updates automatically) |
| `pageCount` | Number | Number of pages in the scene |
| `hasUnsavedChanges` | Boolean | True if user has made changes since last load |

### Access in WeWeb

```javascript
// In WeWeb formulas or workflows:
component.sceneJson      // Get current scene JSON
component.pageCount      // Get number of pages
component.hasUnsavedChanges  // Check if there are unsaved changes
```

## Loading Scenes

### Method 1: Set Property (Reactive)

Bind the "Load Scene from JSON" property to a variable:

```javascript
// 1. Store your scene JSON in a variable
const myScene = {
  "scenes": [...],
  "version": "1.0"
}

// 2. Bind component property to variable
// Component will automatically load when variable changes
```

### Method 2: On Editor Ready Event

Use the cesdk API directly:

```javascript
// Store cesdk from "On Editor Ready" trigger
const cesdk = event.cesdk;

// Load scene
await cesdk.engine.scene.loadFromString(sceneJsonString);
```

## Scene JSON Structure

### Basic Structure

```json
{
  "version": "1.0",
  "scenes": [
    {
      "id": "page1",
      "type": "//ly.img.ubq/page",
      "name": "Page 1",
      "width": 1920,
      "height": 1080,
      "children": [
        // Your design elements here
      ]
    }
  ]
}
```

### Text Block Example

```json
{
  "id": "text1",
  "type": "//ly.img.ubq/text",
  "name": "Title",
  "text": "Hello World!",
  "properties": {
    "position/x": 100,
    "position/y": 50,
    "position/width": 400,
    "position/height": 100,
    "text/fontSize": 48,
    "text/fontFamily": "Arial",
    "text/color": {
      "r": 0,
      "g": 0,
      "b": 0
    },
    "text/horizontalAlignment": "Center"
  }
}
```

### Image Block Example

```json
{
  "id": "image1",
  "type": "//ly.img.ubq/graphic",
  "name": "Photo",
  "properties": {
    "position/x": 100,
    "position/y": 200,
    "position/width": 600,
    "position/height": 400,
    "fill/image/imageFileURI": "https://example.com/image.jpg"
  }
}
```

### Shape Block Example

```json
{
  "id": "rect1",
  "type": "//ly.img.ubq/shape",
  "name": "Rectangle",
  "properties": {
    "position/x": 50,
    "position/y": 50,
    "position/width": 200,
    "position/height": 150,
    "fill/color": {
      "r": 0.2,
      "g": 0.4,
      "b": 0.8
    },
    "stroke/enabled": true,
    "stroke/width": 2,
    "stroke/color": {
      "r": 0,
      "g": 0,
      "b": 0
    }
  }
}
```

## Common Use Cases

### 1. Update Text Content

```javascript
// Get scene
const cesdk = variables.editorInstance;
const sceneJson = await cesdk.engine.scene.saveToString();
const scene = JSON.parse(sceneJson);

// Find and update text
scene.scenes[0].children.forEach(child => {
  if (child.type === '//ly.img.ubq/text') {
    child.text = 'New text content';
  }
});

// Reload scene
await cesdk.engine.scene.loadFromString(JSON.stringify(scene));
```

### 2. Change Images

```javascript
// Update all images
scene.scenes[0].children.forEach(child => {
  if (child.type === '//ly.img.ubq/graphic') {
    child.properties['fill/image/imageFileURI'] = 'https://newimage.com/photo.jpg';
  }
});

await cesdk.engine.scene.loadFromString(JSON.stringify(scene));
```

### 3. Add a New Page

```javascript
const newPage = {
  "id": `page_${Date.now()}`,
  "type": "//ly.img.ubq/page",
  "name": "New Page",
  "width": 1920,
  "height": 1080,
  "children": []
};

scene.scenes.push(newPage);
await cesdk.engine.scene.loadFromString(JSON.stringify(scene));
```

### 4. Dynamic Template with User Data

```javascript
// Your template scene JSON
const templateScene = {
  "scenes": [{
    "children": [
      {
        "id": "userName",
        "type": "//ly.img.ubq/text",
        "text": "{{NAME}}",  // Placeholder
        "properties": { /* ... */ }
      },
      {
        "id": "userPhoto",
        "type": "//ly.img.ubq/graphic",
        "properties": {
          "fill/image/imageFileURI": "{{PHOTO_URL}}"  // Placeholder
        }
      }
    ]
  }]
};

// Replace placeholders with user data
let sceneString = JSON.stringify(templateScene);
sceneString = sceneString.replace('{{NAME}}', userData.name);
sceneString = sceneString.replace('{{PHOTO_URL}}', userData.photoUrl);

// Load personalized scene
await cesdk.engine.scene.loadFromString(sceneString);
```

### 5. Batch Update Colors

```javascript
// Change all text to red
scene.scenes.forEach(page => {
  page.children.forEach(child => {
    if (child.type === '//ly.img.ubq/text') {
      child.properties['text/color'] = { r: 1, g: 0, b: 0 };
    }
  });
});

await cesdk.engine.scene.loadFromString(JSON.stringify(scene));
```

## Using CE.SDK Engine API (Alternative)

Instead of JSON manipulation, you can use the engine API:

### Find and Update Text

```javascript
const cesdk = variables.editorInstance;

// Find all text blocks
const allBlocks = cesdk.engine.block.findAllBlocks();
const textBlocks = allBlocks.filter(id => 
  cesdk.engine.block.getType(id) === '//ly.img.ubq/text'
);

// Update each text block
textBlocks.forEach(blockId => {
  cesdk.engine.block.setString(blockId, 'text', 'New content');
  cesdk.engine.block.setFloat(blockId, 'text/fontSize', 36);
});
```

### Update Images

```javascript
const imageBlocks = allBlocks.filter(id => 
  cesdk.engine.block.getType(id) === '//ly.img.ubq/graphic'
);

imageBlocks.forEach(blockId => {
  cesdk.engine.block.setString(
    blockId, 
    'fill/image/imageFileURI', 
    'https://example.com/new-image.jpg'
  );
});
```

### Add New Elements

```javascript
// Create a text block
const textBlockId = cesdk.engine.block.create('//ly.img.ubq/text');
cesdk.engine.block.setString(textBlockId, 'text', 'Hello World');
cesdk.engine.block.setFloat(textBlockId, 'text/fontSize', 48);
cesdk.engine.block.setFloat(textBlockId, 'position/x', 100);
cesdk.engine.block.setFloat(textBlockId, 'position/y', 100);

// Add to current page
const currentPage = cesdk.engine.scene.getCurrentPage();
cesdk.engine.block.appendChild(currentPage, textBlockId);
```

## WeWeb Workflow Examples

### Save Scene Button

**Button Click Workflow:**
```javascript
// 1. Get scene JSON from component variable
const sceneJson = component.sceneJson;

// 2. Save to database
await weweb.actions.callApi('saveScene', {
  sceneData: sceneJson,
  userId: user.id
});

// 3. Mark as saved (optional)
// This happens automatically when scene loads
```

### Load Saved Scene

**On Page Load:**
```javascript
// 1. Fetch scene from database
const savedScene = await weweb.actions.callApi('getScene', {
  userId: user.id
});

// 2. Set component property
// Bind "Load Scene from JSON" to variable with savedScene.sceneData
```

### Export as Image

**Export Button Workflow:**
```javascript
const cesdk = variables.editorInstance;

// Export current page as PNG
const blob = await cesdk.engine.block.export(
  cesdk.engine.scene.getCurrentPage(),
  'image/png',
  {
    ppi: 300  // High quality
  }
);

// Create download
const url = URL.createObjectURL(blob);
const link = document.createElement('a');
link.href = url;
link.download = 'design.png';
link.click();

// Or upload to server
const formData = new FormData();
formData.append('image', blob, 'design.png');
await fetch('/api/upload', { method: 'POST', body: formData });
```

### Template System

**1. Create Template JSON** (design in CE.SDK, export JSON)
**2. Store template in database with placeholders**
**3. On use:**

```javascript
// Get template
const template = await getTemplate(templateId);

// Replace placeholders
let sceneJson = JSON.stringify(template);
sceneJson = sceneJson.replace(/\{\{([^}]+)\}\}/g, (match, key) => {
  return userData[key] || match;
});

// Load personalized scene
// Set component "Load Scene from JSON" property to sceneJson
```

## Common Properties Reference

### Position & Size
```javascript
'position/x': number,           // X coordinate
'position/y': number,           // Y coordinate
'position/width': number,       // Width
'position/height': number,      // Height
'position/rotation': number     // Rotation in degrees
```

### Text Properties
```javascript
'text/fontSize': number,
'text/fontFamily': string,
'text/color': { r, g, b },     // 0-1 range
'text/horizontalAlignment': 'Left' | 'Center' | 'Right',
'text/verticalAlignment': 'Top' | 'Center' | 'Bottom',
'text/bold': boolean,
'text/italic': boolean
```

### Fill & Stroke
```javascript
'fill/color': { r, g, b },
'fill/enabled': boolean,
'stroke/enabled': boolean,
'stroke/width': number,
'stroke/color': { r, g, b }
```

### Image
```javascript
'fill/image/imageFileURI': string,  // Image URL
'fill/image/scaleMode': 'Fill' | 'Fit' | 'Crop'
```

## Tips & Best Practices

1. **Always validate JSON** before loading to avoid errors
2. **Use try/catch** when manipulating scene JSON
3. **Test with simple scenes first** before complex ones
4. **Keep IDs unique** when adding elements
5. **Colors use 0-1 range** not 0-255
6. **Store templates** as JSON in your database
7. **Use placeholders** for dynamic content
8. **Track unsaved changes** with `hasUnsavedChanges` variable

## Troubleshooting

### Scene won't load
- Check JSON is valid (use JSON validator)
- Verify all required properties are present
- Check image URLs are accessible
- Look at browser console for detailed errors

### Changes not appearing
- Ensure you reload the scene after modifications
- Check if you're modifying the correct page/element
- Verify property names are correct (case-sensitive)

### Performance issues
- Avoid frequent scene reloads (batch changes)
- Use engine API for small updates instead of full reload
- Optimize image sizes and formats

---

## Next Steps

1. **Export a scene** from CE.SDK to see the JSON structure
2. **Modify the JSON** and reload to see changes
3. **Create templates** with placeholders
4. **Build dynamic workflows** in WeWeb

**For complete API reference:** https://img.ly/docs/cesdk/


