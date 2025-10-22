# CE.SDK JSON Examples

Ready-to-use JSON examples you can load directly into the Creative Editor SDK component.

## 📁 Available Examples

### 1. **social-media-post.json**
Instagram-style social media post (1080x1080px)

**Features:**
- Gradient background
- Bold title text
- Call-to-action button
- Professional layout

**Use for:** Social media content, promotional posts, announcements

### 2. **business-card.json**
Professional business card (1050x600px)

**Features:**
- Name, title, contact info
- Logo placeholder
- Clean, modern design
- Dark theme

**Use for:** Business cards, contact cards, professional materials

### 3. **template-with-placeholders.json**
Dynamic template with replaceable placeholders (1200x630px)

**Features:**
- `{{USER_NAME}}` placeholder for name
- `{{USER_PHOTO_URL}}` placeholder for image
- `{{MESSAGE}}` placeholder for custom text
- Gradient background

**Use for:** Personalized content, certificate generation, dynamic cards

### 4. **multi-page-document.json**
3-page document example (A4 size: 2100x2970px)

**Features:**
- Cover page
- Content pages
- Page numbers
- Professional layout

**Use for:** Reports, presentations, multi-page documents

## 🚀 How to Use

### Method 1: Load in WeWeb Editor

1. Copy the JSON from any example file
2. In WeWeb, select your CE.SDK component
3. Set the "Load Scene from JSON" property to the JSON content
4. Scene loads automatically!

### Method 2: Load via Code

```javascript
// Read the example file
const sceneJson = await fetch('/examples/social-media-post.json').then(r => r.json());

// Set component property
// Bind "Load Scene from JSON" to JSON.stringify(sceneJson)
```

### Method 3: Use with Placeholders

**For template-with-placeholders.json:**

```javascript
// 1. Load the template
const templateJson = await fetch('/examples/template-with-placeholders.json').then(r => r.text());

// 2. Replace placeholders
let personalizedScene = templateJson;
personalizedScene = personalizedScene.replace('{{USER_NAME}}', 'John Doe');
personalizedScene = personalizedScene.replace('{{USER_PHOTO_URL}}', 'https://example.com/photo.jpg');
personalizedScene = personalizedScene.replace('{{MESSAGE}}', 'Welcome to our platform!');

// 3. Load into component
// Set "Load Scene from JSON" property to personalizedScene
```

## 🎨 Customization Guide

### Change Text

Find the text block by `id` or `name`:

```json
{
  "id": "main-title",
  "type": "//ly.img.ubq/text",
  "text": "YOUR NEW TEXT HERE",  // ← Change this
  "properties": {
    "text/fontSize": 96,        // ← And size
    "text/color": {
      "r": 1, "g": 0, "b": 0    // ← And color (red)
    }
  }
}
```

### Change Colors

Colors use RGB values from 0 to 1 (not 0-255):

```json
"text/color": {
  "r": 1.0,    // Red (255 ÷ 255 = 1.0)
  "g": 0.5,    // Green (128 ÷ 255 = 0.5)
  "b": 0.0     // Blue (0 ÷ 255 = 0.0)
}
```

**Common colors:**
- White: `{ r: 1, g: 1, b: 1 }`
- Black: `{ r: 0, g: 0, b: 0 }`
- Red: `{ r: 1, g: 0, b: 0 }`
- Blue: `{ r: 0, g: 0, b: 1 }`
- Green: `{ r: 0, g: 1, b: 0 }`

### Change Images

```json
{
  "type": "//ly.img.ubq/graphic",
  "properties": {
    "fill/image/imageFileURI": "https://your-image-url.com/image.jpg"  // ← Change URL
  }
}
```

### Change Position/Size

```json
"properties": {
  "position/x": 100,        // Left position
  "position/y": 200,        // Top position
  "position/width": 400,    // Width
  "position/height": 300,   // Height
  "position/rotation": 45   // Rotation in degrees (optional)
}
```

### Add More Elements

Copy an existing element and change the `id`:

```json
{
  "id": "new-text-1",  // ← Make unique
  "type": "//ly.img.ubq/text",
  "text": "New element",
  "properties": { /* ... */ }
}
```

## 💡 Use Case Examples

### E-commerce Product Cards

Use `social-media-post.json` + replace:
- Title → Product name
- Discount → Product price
- Description → Product features
- Add product image

### Employee ID Cards

Use `business-card.json` + replace:
- Name → Employee name
- Title → Department/Role
- Photo → Employee photo
- Contact → Company info

### Certificate Generator

Use `template-with-placeholders.json` + replace:
- `{{USER_NAME}}` → Recipient name
- `{{MESSAGE}}` → Certificate text
- Add date, signature, seal

### Marketing Materials

Use any template + customize:
- Colors → Brand colors
- Fonts → Brand fonts
- Images → Product photos
- Text → Marketing copy

## 🔄 Dynamic Generation Workflow

```javascript
// 1. Get your data
const users = [
  { name: 'Alice', photo: 'https://...', role: 'Designer' },
  { name: 'Bob', photo: 'https://...', role: 'Developer' }
];

// 2. Load template
const template = await fetch('/examples/business-card.json').then(r => r.json());

// 3. Generate for each user
for (const user of users) {
  // Clone template
  const card = JSON.parse(JSON.stringify(template));
  
  // Update fields
  card.scenes[0].children.forEach(child => {
    if (child.id === 'name') child.text = user.name;
    if (child.id === 'title') child.text = user.role;
    if (child.id === 'logo-placeholder') {
      child.properties['fill/image/imageFileURI'] = user.photo;
    }
  });
  
  // Load and export
  await loadScene(JSON.stringify(card));
  const image = await exportAsPNG();
  await uploadImage(image, `${user.name}-card.png`);
}
```

## 📚 Learn More

- **[SCENE_JSON_GUIDE.md](../SCENE_JSON_GUIDE.md)** - Complete JSON structure reference
- **[JSON_CONTROL_SUMMARY.md](../JSON_CONTROL_SUMMARY.md)** - Quick start guide
- **[CE.SDK API Docs](https://img.ly/docs/cesdk/)** - Official documentation

## 🎯 Quick Test

**Try this now:**

1. Open WeWeb editor
2. Add CE.SDK component to page
3. Copy content from `social-media-post.json`
4. Paste into "Load Scene from JSON" property
5. See it render!

Then try modifying the text or colors and reload.

---

**All examples are ready to use and fully customizable!** 🎨

