export default {
  editor: {
    label: {
      en: "Creative Editor SDK",
    },
    icon: "fontawesome/solid/palette",
  },
  properties: {
    // License Configuration
    licenseKey: {
      label: {
        en: "License Key",
      },
      type: "Text",
      section: "settings",
      bindable: true,
      defaultValue: "iw6Zw5LavZTmXoDANnARJDr2oldngqvb09QSP1oKcM78wtyFMNdtifGlP2lwb81_",
      /* wwEditor:start */
      bindingValidation: {
        type: "string",
        tooltip: "Your CE.SDK license key (get free trial at img.ly)",
      },
      propertyHelp: {
        en: "Enter your CE.SDK license key. Get a free trial at https://img.ly",
      },
      /* wwEditor:end */
    },

    // Base URL Configuration (optional)
    baseURL: {
      label: {
        en: "Assets Base URL",
      },
      type: "Text",
      section: "settings",
      bindable: true,
      defaultValue: "https://cdn.img.ly/packages/imgly/cesdk-js/1.61.0/assets",
      /* wwEditor:start */
      bindingValidation: {
        type: "string",
        tooltip: "CDN URL for CE.SDK assets (advanced users only)",
      },
      propertyHelp: {
        en: "URL to serve CE.SDK assets. Default uses IMG.LY CDN. Change only if hosting assets on your own server.",
      },
      /* wwEditor:end */
    },

    // Scene JSON Configuration (optional)
    sceneJson: {
      label: {
        en: "Load Scene from JSON",
      },
      type: "Text",
      section: "settings",
      bindable: true,
      defaultValue: "",
      /* wwEditor:start */
      bindingValidation: {
        type: "string",
        tooltip: "JSON string or URL to load a saved scene",
      },
      propertyHelp: {
        en: "Provide a CE.SDK scene JSON string or URL to load a pre-configured scene instead of creating a new one",
      },
      /* wwEditor:end */
    },

    // Scene Mode
    sceneMode: {
      label: {
        en: "Scene Mode",
      },
      type: "TextSelect",
      section: "settings",
      options: {
        options: [
          { value: "Design", label: "Design" },
          { value: "Video", label: "Video" },
          { value: "Apparel", label: "Apparel" },
        ],
      },
      defaultValue: "Design",
      bindable: true,
      /* wwEditor:start */
      bindingValidation: {
        type: "string",
        tooltip: "Valid values: Design | Video | Apparel",
      },
      propertyHelp: {
        en: "Choose the editor scene mode: Design for graphics, Video for video editing, Apparel for clothing designs",
      },
      /* wwEditor:end */
    },

    // Enable Demo Assets
    enableDemoAssets: {
      label: {
        en: "Enable Demo Assets",
      },
      type: "OnOff",
      section: "settings",
      defaultValue: true,
      bindable: true,
      /* wwEditor:start */
      bindingValidation: {
        type: "boolean",
        tooltip: "Load demo assets for quick testing",
      },
      propertyHelp: {
        en: "Enable demo assets from IMG.LY for testing purposes",
      },
      /* wwEditor:end */
    },

    // Enable Upload Assets
    enableUploadAssets: {
      label: {
        en: "Enable Upload Assets",
      },
      type: "OnOff",
      section: "settings",
      defaultValue: true,
      bindable: true,
      /* wwEditor:start */
      bindingValidation: {
        type: "boolean",
        tooltip: "Allow users to upload their own assets",
      },
      /* wwEditor:end */
    },

    // Editor Width
    editorWidth: {
      label: {
        en: "Width",
      },
      type: "Length",
      section: "style",
      bindable: true,
      defaultValue: "100%",
      /* wwEditor:start */
      bindingValidation: {
        type: "string",
        tooltip: "Editor width (px, %, vw, etc.)",
      },
      /* wwEditor:end */
    },

    // Editor Height
    editorHeight: {
      label: {
        en: "Height",
      },
      type: "Length",
      section: "style",
      bindable: true,
      defaultValue: "600px",
      /* wwEditor:start */
      bindingValidation: {
        type: "string",
        tooltip: "Editor height (px, %, vh, etc.)",
      },
      /* wwEditor:end */
    },
  },
  triggerEvents: [
    {
      name: "editor-ready",
      label: { en: "On editor ready" },
      event: {
        cesdk: null,
      },
      /* wwEditor:start */
      propertyHelp: {
        en: "Triggered when the CE.SDK editor is fully initialized and ready. Use event.cesdk to access the editor API.",
      },
      /* wwEditor:end */
    },
    {
      name: "editor-error",
      label: { en: "On editor error" },
      event: {
        error: "",
      },
      /* wwEditor:start */
      propertyHelp: {
        en: "Triggered when an error occurs during editor initialization. Contains error message.",
      },
      /* wwEditor:end */
    },
    {
      name: "scene-changed",
      label: { en: "On scene changed" },
      event: {
        hasChanges: false,
      },
      /* wwEditor:start */
      propertyHelp: {
        en: "Triggered when the user makes changes to the scene. Use to track unsaved changes.",
      },
      /* wwEditor:end */
    },
    {
      name: "export-complete",
      label: { en: "On export complete" },
      event: {
        blob: null,
        format: "",
      },
      /* wwEditor:start */
      propertyHelp: {
        en: "Triggered when scene export completes successfully. Contains blob and format.",
      },
      /* wwEditor:end */
    },
  ],
};
