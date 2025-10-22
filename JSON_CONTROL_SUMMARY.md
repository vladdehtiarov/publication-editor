# JSON Control - Quick Start Guide

## ✅ Yes! You Can Control Everything via JSON

Your CE.SDK component now supports **complete JSON control** of:
- ✅ Text content
- ✅ Images
- ✅ Number of pages
- ✅ Colors, fonts, sizes
- ✅ Positions, rotations
- ✅ Shapes, graphics
- ✅ Everything in the editor!

## 🚀 What's New

### 1. Internal Variables (Automatic)

These are **automatically updated** and accessible in WeWeb:

```javascript
component.sceneJson          // Current scene as JSON string
component.pageCount          // Number of pages (1, 2, 3...)
component.hasUnsavedChanges  // true/false - user made changes?
```

### 2. Dynamic Scene Loading (Reactive)

Change the `sceneJson` property → Scene automatically updates!

```javascript
// In WeWeb workflow:
1. Modify your scene JSON
2. Bind "Load Scene from JSON" property to your variable
3. Component automatically reloads when JSON changes
```

### 3. Change Tracking

The component tracks when users make changes:

```javascript
// Use in workflows:
if (component.hasUnsavedChanges) {
  // Show "Save" button
  // Warn before leaving
  // Enable auto-save
}
```

## 📋 Quick Examples

### Example 1: Simple Template System

**Step 1:** Create template (see `example-template.json`)

```json
{
  "scenes": [{
    "children": [
      {
        "type": "//ly.img.ubq/text",
        "text": "{{USER_NAME}}",
        "properties": { "text/fontSize": 48 }
      }
    ]
  }]
}
```

**Step 2:** Replace placeholders in WeWeb workflow

```javascript
// Get template
const template = await fetchTemplate('social-post');

// Replace placeholders
let sceneJson = JSON.stringify(template);
sceneJson = sceneJson.replace('{{USER_NAME}}', user.name);
sceneJson = sceneJson.replace('{{IMAGE_URL}}', post.imageUrl);

// Set component property
// → Scene loads automatically!
```

### Example 2: Save/Load System

**Save Button:**
```javascript
// Get current scene JSON
const currentScene = component.sceneJson;

// Save to database
await saveToDatabase({
  userId: user.id,
  sceneData: currentScene,
  pageCount: component.pageCount
});

// Mark as saved (happens automatically)
```

**Load Button:**
```javascript
// Fetch from database
const saved = await loadFromDatabase(user.id);

// Set property
// Bind "Load Scene from JSON" to saved.sceneData
// → Scene loads automatically!
```

### Example 3: Dynamic Content

**Product Card Generator:**

```javascript
// Template with placeholders
const cardTemplate = {
  "scenes": [{
    "children": [
      {
        "type": "//ly.img.ubq/text",
        "text": "{{PRODUCT_NAME}}",
        "properties": { /* ... */ }
      },
      {
        "type": "//ly.img.ubq/text",
        "text": "${{PRICE}}",
        "properties": { /* ... */ }
      },
      {
        "type": "//ly.img.ubq/graphic",
        "properties": {
          "fill/image/imageFileURI": "{{PRODUCT_IMAGE}}"
        }
      }
    ]
  }]
};

// Loop through products
products.forEach(product => {
  let sceneJson = JSON.stringify(cardTemplate);
  sceneJson = sceneJson.replace('{{PRODUCT_NAME}}', product.name);
  sceneJson = sceneJson.replace('{{PRICE}}', product.price);
  sceneJson = sceneJson.replace('{{PRODUCT_IMAGE}}', product.image);
  
  // Load and export
  // Set component property, then export as image
});
```

### Example 4: Multi-Page Document

**Add pages dynamically:**

```javascript
// Get current scene
const scene = JSON.parse(component.sceneJson);

// Add new page
scene.scenes.push({
  "id": `page_${Date.now()}`,
  "type": "//ly.img.ubq/page",
  "name": "New Page",
  "width": 1920,
  "height": 1080,
  "children": [
    // Your content here
  ]
});

// Reload scene
// Set "Load Scene from JSON" to JSON.stringify(scene)
```

## 🎯 Common Workflows

### Workflow 1: Auto-Save

```
1. User makes changes → hasUnsavedChanges = true
2. Wait 5 seconds (debounce)
3. Auto-save:
   - Get component.sceneJson
   - Save to database
   - Show "Saved!" notification
```

### Workflow 2: Template Selector

```
1. Show list of templates
2. User selects template
3. Fetch template JSON from database
4. Set component "Load Scene from JSON" property
5. User edits as needed
6. Save their customized version
```

### Workflow 3: Bulk Image Generation

```
1. Get template JSON
2. Get list of data (users, products, etc.)
3. For each item:
   a. Clone template
   b. Replace placeholders with item data
   c. Load into component
   d. Export as PNG
   e. Upload to storage
4. Return URLs of generated images
```

### Workflow 4: Version History

```
1. On every save, store:
   - sceneJson
   - timestamp
   - version number
2. Show version list
3. User clicks version → Load that sceneJson
4. Component shows old version
5. User can continue editing or save as new
```

## 📖 Full Documentation

- **[SCENE_JSON_GUIDE.md](./SCENE_JSON_GUIDE.md)** - Complete JSON structure reference
- **[example-template.json](./example-template.json)** - Ready-to-use template
- **[README.md](./README.md)** - Component usage guide

## 🔧 Internal Variables Reference

| Variable | Type | When Updated | Use For |
|----------|------|--------------|---------|
| `sceneJson` | String | On init, after changes saved | Saving to DB, versioning, export |
| `pageCount` | Number | On init, when pages added/removed | UI counters, pagination |
| `hasUnsavedChanges` | Boolean | When user edits | Save buttons, warnings |

## 💡 Pro Tips

1. **Use placeholders** (`{{KEY}}`) in templates for easy replacement
2. **Validate JSON** before loading to avoid errors
3. **Store templates** in your database for reusability
4. **Use try/catch** when loading scenes
5. **Debounce auto-save** to avoid too many database writes
6. **Keep template IDs unique** when cloning
7. **Colors are 0-1 range**, not 0-255
8. **Test with simple scenes** before complex ones

## 🚦 Testing Checklist

- [ ] Load a scene from JSON
- [ ] Get current scene JSON from component variable
- [ ] Modify JSON and reload
- [ ] Add/remove pages via JSON
- [ ] Change text content dynamically
- [ ] Update images programmatically
- [ ] Track hasUnsavedChanges
- [ ] Save/load from database
- [ ] Create template with placeholders
- [ ] Export modified scene as image

## 🎉 You're Ready!

The component is fully configured for JSON control. Start with:

1. **Try the example template** - Load `example-template.json`
2. **Export a scene** - Design something, get the JSON
3. **Modify and reload** - Change text, reload scene
4. **Build a workflow** - Save/load system

**Development server running:** `http://localhost:8080`

---

**Questions? Check [SCENE_JSON_GUIDE.md](./SCENE_JSON_GUIDE.md) for detailed examples and API reference.**

