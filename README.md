# Creative Editor SDK (CE.SDK) - WeWeb Custom Component

**Status:** ✅ **WORKING** - Fully functional with complete JSON control

A professional WeWeb custom component integrating [IMG.LY's Creative Editor SDK](https://img.ly/docs/cesdk/vue/get-started/existing-project-o8789u/) for powerful design, video, and apparel editing capabilities.

> **💡 Quick Start:** Component is ready to use! See [FINAL_WORKING_SOLUTION.md](./FINAL_WORKING_SOLUTION.md) for complete overview.

## ✨ Features

- 🎨 **Design Editor** - Create graphics, social media posts, presentations
- 🎬 **Video Editor** - Edit videos with timeline, effects, and export
- 👕 **Apparel Editor** - Design clothing with mockups and templates
- 📄 **Multi-page Support** - Work with multiple pages in a single scene
- 💾 **Scene Export/Import** - Save and load scenes as JSON
- 🖼️ **Image Export** - Export designs as PNG, PDF, and more
- 📦 **Demo Assets** - Built-in templates and assets for quick start
- 🔧 **Fully Reactive** - All properties update in real-time in WeWeb editor

## 🚀 Installation

### Prerequisites

- **WeWeb account** with custom element support
- **CE.SDK license key** - [Get free trial](https://img.ly)
- **Node.js v20+** and npm

### Setup Instructions

1. **Clone or download this component**
2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Copy CE.SDK assets** (already done):
   - ESM build is in `public/cesdk/index.js`
   - Assets folder is in `public/cesdk/assets/`
   - These are served locally to avoid Babel transpilation issues

4. **Serve locally for development**:
   ```bash
   npm run serve --port=8080
   ```

5. **Add to WeWeb**:
   - Open WeWeb Editor
   - Go to **Add-ons > Custom elements**
   - Click **+ Add custom element**
   - Enter development URL: `http://localhost:8080`

6. **Build for production**:
   ```bash
   npm run build --name=creative-editor-sdk
   ```

## 🎯 Usage in WeWeb

### Basic Setup

1. **Drag component** onto your page
2. **Add license key** in component settings (required)
3. **Choose scene mode**: Design, Video, or Apparel
4. **Configure dimensions** and other options

## 📊 Internal Variables (Exposed to WeWeb)

The component exposes these internal variables for use in formulas and workflows:

| Variable | Type | Description | Use Case |
|----------|------|-------------|----------|
| `sceneJson` | String | Current scene as JSON | Save to database, export scene state |
| `pageCount` | Number | Number of pages in scene | Show page counter, pagination |
| `hasUnsavedChanges` | Boolean | True if user made changes | Show "Save" button, warn before leaving |

**Access in WeWeb:**
```javascript
// In formulas or workflows:
component.sceneJson           // Get current scene JSON
component.pageCount           // Get number of pages  
component.hasUnsavedChanges   // Check if there are unsaved changes
```

### Configuration Properties

#### Settings Section

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| **License Key** | Text | - | Your CE.SDK license key (required) |
| **Scene Mode** | Select | Design | Editor mode: Design / Video / Apparel |
| **Load Scene from JSON** | Text | - | JSON string or URL to load saved scene |
| **Enable Demo Assets** | Toggle | true | Include IMG.LY demo templates and images |
| **Enable Upload Assets** | Toggle | true | Allow users to upload their own files |

#### Style Section

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| **Width** | Length | 100% | Editor width (px, %, vw) |
| **Height** | Length | 600px | Editor height (px, %, vh) |

### Event Triggers

#### On Editor Ready
Triggered when CE.SDK is fully initialized and ready to use.

**Event data:**
```javascript
{
  cesdk: <CE.SDK instance> // Full CE.SDK API access
}
```

**Use case:** Store the cesdk instance in a variable to call API methods later

#### On Editor Error
Triggered when initialization fails or an error occurs.

**Event data:**
```javascript
{
  error: "Error message string"
}
```

### Advanced Usage Examples

#### 🎨 Control Everything via JSON

**Yes, you can control text, images, pages, colors, positions - everything via JSON!**

See **[SCENE_JSON_GUIDE.md](./SCENE_JSON_GUIDE.md)** for complete documentation.

**Quick Example - Dynamic Template:**

```javascript
// 1. Create template with placeholders
const template = {
  "scenes": [{
    "children": [
      {
        "type": "//ly.img.ubq/text",
        "text": "{{USER_NAME}}",  // Will be replaced
        "properties": { "text/fontSize": 48 }
      },
      {
        "type": "//ly.img.ubq/graphic",
        "properties": {
          "fill/image/imageFileURI": "{{USER_PHOTO}}"  // Will be replaced
        }
      }
    ]
  }]
};

// 2. Replace placeholders with real data
let sceneJson = JSON.stringify(template);
sceneJson = sceneJson.replace('{{USER_NAME}}', user.name);
sceneJson = sceneJson.replace('{{USER_PHOTO}}', user.photoUrl);

// 3. Load personalized scene
// Set component's "Load Scene from JSON" property to sceneJson
// Scene automatically updates!
```

**What you can do:**
- ✅ Load/save complete scenes
- ✅ Update text content dynamically
- ✅ Change images programmatically
- ✅ Add/remove pages
- ✅ Modify colors, fonts, sizes
- ✅ Control positions and layouts
- ✅ Create template systems

#### Load a Saved Scene

Bind a variable containing scene JSON to the "Load Scene from JSON" property:

```javascript
// Your scene JSON (saved from previous session)
{
  "scenes": [...],
  "version": "1.0"
}
```

**Or use component internal variable:**
```javascript
// Access current scene anytime
const currentScene = component.sceneJson;

// Save to database
await saveToDatabase(currentScene);
```

#### Export Image Programmatically

Use the **On Editor Ready** trigger to store the cesdk instance:

1. Add **On Editor Ready** trigger
2. Store `event.cesdk` in a variable: `editorInstance`
3. Create a button with workflow action
4. In workflow, execute JavaScript:

```javascript
const cesdk = variables.editorInstance;
const blob = await cesdk.engine.block.export(
  cesdk.engine.scene.getCurrentPage(),
  'image/png',
  { ppi: 300 }  // High quality
);

// Download or upload
const url = URL.createObjectURL(blob);
const link = document.createElement('a');
link.href = url;
link.download = 'design.png';
link.click();
```

#### Save Scene as JSON

```javascript
// Automatic - use component variable
const sceneJson = component.sceneJson;

// Or manual with API
const cesdk = variables.editorInstance;
const sceneString = await cesdk.engine.scene.saveToString();
// Store sceneString in your database or variable
```

#### Track Unsaved Changes

```javascript
// Show save button only when there are changes
<button v-if="component.hasUnsavedChanges">
  Save Changes
</button>

// Warn before leaving
if (component.hasUnsavedChanges) {
  const confirmed = confirm('You have unsaved changes. Leave anyway?');
  if (!confirmed) return;
}
```

## 🏗️ Architecture

### Why Local ESM Build?

This component uses a **local copy** of CE.SDK instead of importing from `node_modules` to:

✅ **Avoid Babel transpilation** - Prevents private field errors (`#privateField`)  
✅ **Same execution context** - Editor runs in browser, not bundled  
✅ **Full API support** - Scene loading, multi-page, image export all work  
✅ **WeWeb compatible** - No build configuration conflicts  

### File Structure

```
ceSdk/
├── public/
│   └── cesdk/
│       ├── index.js          # ESM build (dynamically imported)
│       └── assets/           # Fonts, icons, UI assets
├── src/
│   └── wwElement.vue         # Main component (Vue 3 Composition API)
├── ww-config.js              # WeWeb property configuration
├── package.json              # Dependencies
└── README.md                 # This file
```

### Component Lifecycle

1. **onMounted** → `initializeEditor()`
2. **Dynamic import** → `import('/cesdk/index.js')`
3. **Create instance** → `CreativeEditorSDK.create(config)`
4. **Add assets** → `addDefaultAssetSources()`, `addDemoAssetSources()`
5. **Load/Create scene** → Load from JSON or create new scene
6. **Emit ready** → Trigger "On Editor Ready" event
7. **onBeforeUnmount** → `cesdk.dispose()`

### Reactivity Pattern

Following WeWeb best practices:

- ✅ All `props.content` references use optional chaining (`?.`)
- ✅ Computed properties for reactive values
- ✅ Watchers for properties requiring reinitialization
- ✅ Proper cleanup in `onBeforeUnmount`
- ✅ Error handling with user-friendly messages

## 🔄 Updating CE.SDK

To update to a newer version:

```bash
# Update package
npm update @cesdk/cesdk-js

# Re-copy files
cp node_modules/@cesdk/cesdk-js/index.js public/cesdk/
cp -r node_modules/@cesdk/cesdk-js/assets public/cesdk/
```

## 🐛 Troubleshooting

### Editor not loading

- **Check license key** - Ensure it's valid and not expired
- **Check browser console** - Look for initialization errors
- **Check assets path** - Verify `/cesdk/assets/` is accessible

### "Cannot read private member" error

This shouldn't happen with local ESM build. If you see this:
- Ensure you're using `/cesdk/index.js` dynamic import
- Don't import from `@cesdk/cesdk-js` in the component
- Verify `public/cesdk/` folder exists

### Scene not loading from JSON

- **Validate JSON** - Ensure it's valid CE.SDK scene format
- **Check console** - Error messages show parse failures
- **Fallback behavior** - Component creates new scene if JSON fails

### Dimensions not updating

- Dimensions are reactive via computed CSS
- Check if values are valid CSS lengths
- Ensure parent container isn't constraining size

## 📚 Resources

- [CE.SDK Documentation](https://img.ly/docs/cesdk/vue/get-started/existing-project-o8789u/)
- [CE.SDK API Reference](https://img.ly/docs/cesdk/)
- [Get License Key](https://img.ly)
- [WeWeb Documentation](https://docs.weweb.io)

## 📝 License

This WeWeb component wrapper is provided as-is. CE.SDK requires a valid license from IMG.LY.

## 🤝 Support

For CE.SDK issues: [IMG.LY Support](https://img.ly/support)  
For WeWeb issues: [WeWeb Community](https://community.weweb.io)

---

**Built with ❤️ for WeWeb**
