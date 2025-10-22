<template>
  <div class="cesdk-wrapper" :style="wrapperStyle">
    <!-- Always-present fallback element for CE.SDK focus trap -->
    <div id="cesdk-fallback-focus" tabindex="-1" style="position: fixed; top: -9999px; left: -9999px; width: 1px; height: 1px; opacity: 0;"></div>
    
    <div v-if="showError" class="cesdk-error">
      <p>❌ {{ errorMessage }}</p>
      <small v-if="!props.content?.licenseKey">Please add your CE.SDK license key in the component settings</small>
    </div>
    
    <!-- Initialization UI -->
    <div v-else-if="!isInitialized" class="cesdk-init-prompt">
      <div class="init-card">
        <div class="init-icon">🎨</div>
        <h3>Creative Editor SDK</h3>
        <p v-if="props.content?.sceneJson">Ready to load your scene</p>
        <p v-else>Add JSON to load a custom scene, or start with a blank canvas</p>
        <button @click="startEditor" class="init-button">
          <span class="button-icon">▶</span>
          Initialize Editor
        </button>
        <small v-if="props.content?.sceneJson" class="json-ready">✓ JSON scene detected</small>
      </div>
    </div>
    
    
    
    <!-- Editor Container -->
    <div v-else class="editor-wrapper">
      <CreativeEditor
        :config="editorConfig"
        :init="initEditor"
        :width="editorDimensions.width"
        :height="editorDimensions.height"
      />
      
      <!-- Action Buttons -->
      <div class="action-buttons">
        <button @click="exportScene('image/png', 'design')" class="export-button" title="Export as PNG">
          <span class="export-icon">📥</span>
          Export PNG
        </button>
        <button @click="exportScene('image/jpeg', 'design')" class="export-button export-jpg" title="Export as JPEG">
          <span class="export-icon">📥</span>
          Export JPG
        </button>
        <button @click="reloadEditor" class="reload-button" title="Reload editor with current JSON">
          <span class="reload-icon">🔄</span>
          Reload
        </button>
      </div>
    </div>
  </div>
</template>

<script>
import { computed, ref, shallowRef } from 'vue';
import CreativeEditor from '@cesdk/cesdk-js/vue';

export default {
  name: 'CreativeEditorSDK',
  components: {
    CreativeEditor,
  },
  props: {
    uid: { type: String, required: true },
    content: { type: Object, required: true },
    /* wwEditor:start */
    wwEditorState: { type: Object, required: true },
    /* wwEditor:end */
  },
  emits: ['trigger-event'],
  setup(props, { emit }) {
    const showError = ref(false);
    const errorMessage = ref('');
    const isInitialized = ref(false);
    const cesdkInstance = shallowRef(null); // Use shallowRef to avoid Vue proxy wrapping CE.SDK instance
    const editorKey = ref(0); // For forcing remount

    // MANDATORY: Internal variables for NoCode users to access scene data
    const { value: currentSceneJson, setValue: setCurrentSceneJson } = wwLib.wwVariable.useComponentVariable({
      uid: props.uid,
      name: 'sceneJson',
      type: 'string',
      defaultValue: '',
    });

    const { value: pageCount, setValue: setPageCount } = wwLib.wwVariable.useComponentVariable({
      uid: props.uid,
      name: 'pageCount',
      type: 'number',
      defaultValue: 0,
    });

    const { value: hasUnsavedChanges, setValue: setHasUnsavedChanges } = wwLib.wwVariable.useComponentVariable({
      uid: props.uid,
      name: 'hasUnsavedChanges',
      type: 'boolean',
      defaultValue: false,
    });

    // MANDATORY: Use optional chaining for all content references
    // Assets are loaded from CDN (standard - npm package doesn't include assets)
    const editorConfig = computed(() => ({
      license: props.content?.licenseKey || '',
      baseURL: props.content?.baseURL || 'https://cdn.img.ly/packages/imgly/cesdk-js/1.61.0/assets',
      ui: {
        elements: {
          view: 'default',
          navigation: {
            action: {
              export: {
                show: true,
                format: ['image/png', 'application/pdf']
              }
            }
          },
          panels: {
            settings: true
          },
          dock: {
            iconSize: 'normal',
            groups: [
              {
                id: 'ly.img.defaultGroup',
                entryIds: ['ly.img.page']
              }
            ]
          }
        },
        focusTrapOptions: {
          fallbackFocus: '#cesdk-fallback-focus'
        }
      }
    }));

    // Reactive editor dimensions
    const editorDimensions = computed(() => ({
      width: props.content?.editorWidth || '100%',
      height: props.content?.editorHeight || '600px',
    }));

    // Wrapper style for fluid layout (MANDATORY: root element must be fluid)
    const wrapperStyle = computed(() => ({
      width: '100%',
      height: '100%',
      minHeight: editorDimensions.value.height,
    }));

    // Helper to create block from config
    const createBlockFromConfig = async (cesdk, parent, config) => {
      try {
        let block;
        
        // Detect format: simplified (type: "text") vs UBQ (type: "//ly.img.ubq/text")
        const isSimplified = config.type && !config.type.startsWith('//ly.img.ubq/');
        
        if (isSimplified) {
          // Handle simplified format
          if (config.type === 'text') {
            block = cesdk.engine.block.create('text');
            
            // Set text content
            if (config.text) {
              cesdk.engine.block.replaceText(block, config.text);
            }
            
            // Set position
            if (config.position) {
              cesdk.engine.block.setPositionX(block, config.position.x || 0);
              cesdk.engine.block.setPositionY(block, config.position.y || 0);
            }
            
            // Set size
            if (config.width) {
              cesdk.engine.block.setWidth(block, config.width);
            }
            if (config.height) {
              cesdk.engine.block.setHeight(block, config.height);
            }
            
            // Set font size
            if (config.fontSize) {
              cesdk.engine.block.setFloat(block, 'text/fontSize', config.fontSize);
            }
            
            // Set font weight
            if (config.fontWeight) {
              try {
                cesdk.engine.block.setString(block, 'text/fontWeight', config.fontWeight === 'bold' ? 'bold' : 'normal');
              } catch (e) {
                console.warn('Could not set font weight:', e.message);
              }
            }
            
            // Set text alignment (CE.SDK expects capitalized values: Left, Center, Right)
            if (config.textAlign) {
              const alignment = config.textAlign.charAt(0).toUpperCase() + config.textAlign.slice(1).toLowerCase();
              try {
                cesdk.engine.block.setEnum(block, 'text/horizontalAlignment', alignment);
              } catch (e) {
                console.warn('Could not set text alignment:', e.message);
              }
            }
            
            // Set text color
            if (config.color) {
              let fill = cesdk.engine.block.getFill(block);
              if (!fill) {
                fill = cesdk.engine.block.createFill('color');
                cesdk.engine.block.setFill(block, fill);
              }
              cesdk.engine.block.setColor(fill, 'fill/solid/color', {
                r: config.color.r,
                g: config.color.g,
                b: config.color.b,
                a: config.color.a !== undefined ? config.color.a : 1.0
              });
            }
            
          } else if (config.type === 'shape') {
            // Try to create shape block (not available in all scene modes)
            try {
              const shapeType = config.shape === 'ellipse' ? 'shapes/ellipse' : 'shapes/rect';
              block = cesdk.engine.block.create(shapeType);
            } catch (shapeError) {
              console.warn('Shapes not available, using graphic block instead:', shapeError.message);
              // Fallback to graphic block with colored fill
              block = cesdk.engine.block.create('graphic');
            }
            
            if (!block) {
              console.warn('Could not create shape or graphic block');
              return;
            }
            
            // Set position
            if (config.position) {
              cesdk.engine.block.setPositionX(block, config.position.x || 0);
              cesdk.engine.block.setPositionY(block, config.position.y || 0);
            }
            
            // Set size
            if (config.width) {
              cesdk.engine.block.setWidth(block, config.width);
            }
            if (config.height) {
              cesdk.engine.block.setHeight(block, config.height);
            }
            
            // Set fill color
            if (config.color) {
              try {
                let fill = cesdk.engine.block.getFill(block);
                if (!fill) {
                  fill = cesdk.engine.block.createFill('color');
                  cesdk.engine.block.setFill(block, fill);
                }
                cesdk.engine.block.setColor(fill, 'fill/solid/color', {
                  r: config.color.r,
                  g: config.color.g,
                  b: config.color.b,
                  a: config.color.a !== undefined ? config.color.a : 1.0
                });
              } catch (colorError) {
                console.warn('Could not set shape color:', colorError.message);
              }
            }
          } else {
            console.warn('Unknown element type:', config.type);
            return;
          }
          
        } else {
          // Handle UBQ format (legacy)
          if (config.type === '//ly.img.ubq/text') {
            block = cesdk.engine.block.create('text');
            if (config.text) {
              cesdk.engine.block.replaceText(block, config.text);
            }
          } else if (config.type === '//ly.img.ubq/shape') {
            block = cesdk.engine.block.create('shapes/rect');
          } else if (config.type === '//ly.img.ubq/graphic') {
            block = cesdk.engine.block.create('graphic');
          } else {
            console.warn('Unknown block type:', config.type);
            return;
          }
          
          // Set name
          if (config.name) {
            cesdk.engine.block.setName(block, config.name);
          }
          
          // Apply properties
          if (config.properties) {
            for (const [key, value] of Object.entries(config.properties)) {
              try {
                if (key === 'position/x') {
                  cesdk.engine.block.setPositionX(block, value);
                } else if (key === 'position/y') {
                  cesdk.engine.block.setPositionY(block, value);
                } else if (key === 'position/width') {
                  cesdk.engine.block.setWidth(block, value);
                } else if (key === 'position/height') {
                  cesdk.engine.block.setHeight(block, value);
                } else if (key === 'text/fontSize') {
                  cesdk.engine.block.setFloat(block, 'text/fontSize', value);
                } else if (key === 'text/color') {
                  let fill = cesdk.engine.block.getFill(block);
                  if (!fill) {
                    fill = cesdk.engine.block.createFill('color');
                    cesdk.engine.block.setFill(block, fill);
                  }
                  cesdk.engine.block.setColor(fill, 'fill/solid/color', {
                    r: value.r,
                    g: value.g,
                    b: value.b,
                    a: value.a !== undefined ? value.a : 1.0
                  });
                } else if (key === 'text/fontFamily') {
                  cesdk.engine.block.setString(block, 'text/fontFileUri', value);
                } else if (key === 'text/fontWeight') {
                  cesdk.engine.block.setString(block, 'text/fontWeight', value);
                } else if (key === 'text/horizontalAlignment') {
                  cesdk.engine.block.setString(block, 'text/horizontalAlignment', value);
                } else if (key === 'fill/solid/color') {
                  let fill = cesdk.engine.block.getFill(block);
                  if (!fill) {
                    fill = cesdk.engine.block.createFill('color');
                    cesdk.engine.block.setFill(block, fill);
                  }
                  cesdk.engine.block.setColor(fill, 'fill/solid/color', {
                    r: value.r,
                    g: value.g,
                    b: value.b,
                    a: value.a !== undefined ? value.a : 1.0
                  });
                }
              } catch (e) {
                console.warn(`Could not set property ${key}:`, e.message);
              }
            }
          }
        }
        
        // Append to parent
        cesdk.engine.block.appendChild(parent, block);
        
        return block;
      } catch (error) {
        console.error('Failed to create block:', error);
        return null;
      }
    };

    // Helper to create scene based on mode
    const createSceneByMode = async (cesdk, sceneMode) => {
      const mode = sceneMode || 'Design';
      switch (mode) {
        case 'Video':
          await cesdk.createVideoScene();
          break;
        case 'Apparel':
          await cesdk.createApparelScene();
          break;
        case 'Design':
        default:
          await cesdk.createDesignScene();
          break;
      }
    };

    // Update internal variables from current scene
    const updateSceneInfo = async (cesdk) => {
      if (!cesdk) return;
      
      try {
        // Get current scene JSON
        const sceneJson = await cesdk.engine.scene.saveToString();
        setCurrentSceneJson(sceneJson);
        
        // Get page count
        const pages = cesdk.engine.scene.getPages();
        setPageCount(pages?.length || 0);
        
        // Reset unsaved changes flag after update
        setHasUnsavedChanges(false);
      } catch (error) {
        console.warn('Failed to update scene info:', error);
      }
    };

    // Setup change tracking
    const setupChangeTracking = (cesdk) => {
      if (!cesdk) return;
      
      try {
        // Subscribe to history changes (undo/redo events indicate changes)
        cesdk.engine.editor.onHistoryUpdated(() => {
          setHasUnsavedChanges(true);
          
          // Emit scene-changed event
          emit('trigger-event', {
            name: 'scene-changed',
            event: { hasChanges: true },
          });
        });
      } catch (error) {
        console.warn('Failed to setup change tracking:', error);
      }
    };

    // Start editor initialization
    const startEditor = () => {
      if (!props.content?.licenseKey) {
        showError.value = true;
        errorMessage.value = 'License key is required';
        return;
      }
      
      console.log('🚀 Starting CE.SDK editor...');
      showError.value = false;
      errorMessage.value = '';
      isInitialized.value = true;
    };

    // Reload editor with current JSON (destroy and recreate)
    const reloadEditor = () => {
      console.log('🔄 Reloading editor...');
      
      // Cleanup existing instance
      if (cesdkInstance.value) {
        try {
          cesdkInstance.value.dispose();
          cesdkInstance.value = null;
        } catch (error) {
          console.error('Error disposing CE.SDK:', error);
        }
      }
      
      // Reset and reinitialize
      isInitialized.value = false;
      showError.value = false;
      errorMessage.value = '';
      editorKey.value++;
      
      // Re-initialize after a brief delay
      setTimeout(() => {
        isInitialized.value = true;
      }, 100);
    };

    // Editor initialization callback (called by CreativeEditor component)
    const initEditor = async (cesdk) => {
      try {
        console.log('✅ CE.SDK instance created, configuring...');
        showError.value = false;
        errorMessage.value = '';
        cesdkInstance.value = cesdk;

        // Add default asset sources
        await cesdk.addDefaultAssetSources();

        // Add demo assets if enabled (includes built-in upload functionality)
        if (props.content?.enableDemoAssets) {
          await cesdk.addDemoAssetSources({
            sceneMode: props.content?.sceneMode || 'Design',
            withUploadAssetSources: props.content?.enableUploadAssets ?? true,
          });
        }
        
        console.log('✅ Asset sources configured');

        // Load scene from JSON if provided, otherwise create new scene
        const sceneJson = props.content?.sceneJson?.trim();
        if (sceneJson) {
          try {
            console.log('📝 Loading scene from JSON...');
            console.log('JSON length:', sceneJson.length, 'characters');
            console.log('JSON preview:', sceneJson.substring(0, 100) + '...');
            
            // Check if it's a URL or JSON string
            if (sceneJson.startsWith('http://') || sceneJson.startsWith('https://')) {
              console.log('🌐 Loading from URL...');
              const response = await fetch(sceneJson);
              const sceneData = await response.json();
              console.log('📦 Scene data loaded from URL');
              await cesdk.engine.scene.loadFromString(JSON.stringify(sceneData));
            } else {
              console.log('📦 Loading from JSON string...');
              // Validate JSON
              let sceneData;
              try {
                sceneData = JSON.parse(sceneJson);
                console.log('✓ JSON is valid');
              } catch (e) {
                console.error('❌ Invalid JSON:', e.message);
                throw new Error('Invalid JSON format: ' + e.message);
              }
              
              // Check if it's the simple format (version + scenes) or full export format
              if (sceneData.version && sceneData.scenes) {
                console.log('📋 Detected simple scene format, converting...');
                
                // Get the scene FIRST before destroying anything
                let scene = cesdk.engine.scene.get();
                
                // If no scene exists, create one (engine-only mode)
                if (!scene) {
                  console.log('Creating new scene...');
                  scene = cesdk.engine.scene.create();
                }
                
                // Clear existing pages
                const existingPages = cesdk.engine.scene.getPages();
                console.log(`Clearing ${existingPages.length} existing page(s)...`);
                existingPages.forEach(id => {
                  try {
                    cesdk.engine.block.destroy(id);
                  } catch (e) {
                    console.warn('Could not destroy page:', id, e.message);
                  }
                });
                
                // Create pages from scenes array
                for (const sceneConfig of sceneData.scenes) {
                  console.log(`Creating page: ${sceneConfig.width}x${sceneConfig.height}`);
                  const page = cesdk.engine.block.create('page');
                  cesdk.engine.block.setWidth(page, sceneConfig.width);
                  cesdk.engine.block.setHeight(page, sceneConfig.height);
                  
                  if (sceneConfig.name) {
                    cesdk.engine.block.setName(page, sceneConfig.name);
                  }
                  
                  // Set background color if provided
                  if (sceneConfig.background?.color) {
                    const fill = cesdk.engine.block.getFill(page);
                    const color = sceneConfig.background.color;
                    // setColor expects a Color object, not individual values
                    cesdk.engine.block.setColor(fill, 'fill/color/value', {
                      r: color.r,
                      g: color.g,
                      b: color.b,
                      a: color.a !== undefined ? color.a : 1.0
                    });
                  }
                  
                  // Add elements to page
                  if (sceneConfig.elements && Array.isArray(sceneConfig.elements)) {
                    for (const elementConfig of sceneConfig.elements) {
                      await createBlockFromConfig(cesdk, page, elementConfig);
                    }
                  }
                  
                  // Append page to scene
                  cesdk.engine.block.appendChild(scene, page);
                  console.log(`✓ Page created and added to scene`);
                }
                
                console.log('✅ Scene created from simple format');
              } else {
                console.log('📋 Using native loadFromString format');
                await cesdk.engine.scene.loadFromString(sceneJson);
              }
            }
            console.log('✅ Scene loaded successfully!');
            
            // Log what was loaded
            const scenes = cesdk.engine.scene.getPages();
            console.log('📄 Loaded', scenes.length, 'page(s)');
          } catch (jsonError) {
            console.error('❌ Failed to load scene from JSON:', jsonError);
            console.error('Error details:', jsonError.message);
            console.error('Stack:', jsonError.stack);
            console.log('🔄 Creating default scene instead...');
            await createSceneByMode(cesdk, props.content?.sceneMode);
          }
        } else {
          console.log('📄 No JSON provided, creating new blank scene...');
          await createSceneByMode(cesdk, props.content?.sceneMode);
        }

        // Update internal variables with scene info
        await updateSceneInfo(cesdk);
        
        // Setup change tracking
        setupChangeTracking(cesdk);

        console.log('🎉 Editor ready!');

        // Emit trigger event - editor ready
        emit('trigger-event', {
          name: 'editor-ready',
          event: { cesdk },
        });
      } catch (error) {
        console.error('❌ CE.SDK initialization error:', error);
        showError.value = true;
        errorMessage.value = error?.message || 'Failed to initialize';
        isInitialized.value = false;
        
        emit('trigger-event', {
          name: 'editor-error',
          event: { error: errorMessage.value },
        });
      }
    };

    // Export current scene as image or PDF
    const exportScene = async (format = 'image/png', filename = 'design') => {
      if (!cesdkInstance.value) {
        console.error('❌ Editor not initialized');
        return;
      }

      try {
        console.log(`📤 Exporting as ${format}...`);
        
        const cesdk = cesdkInstance.value;
        const pages = cesdk.engine.scene.getPages();
        
        if (!pages || pages.length === 0) {
          throw new Error('No pages to export');
        }

        // Export all pages
        const blobs = [];
        for (let i = 0; i < pages.length; i++) {
          const pageId = pages[i];
          const blob = await cesdk.engine.block.export(pageId, format);
          blobs.push(blob);
        }

        // Download each exported page
        for (let i = 0; i < blobs.length; i++) {
          const blob = blobs[i];
          const url = URL.createObjectURL(blob);
          const link = document.createElement('a');
          link.href = url;
          
          // Determine file extension
          const ext = format.includes('png') ? 'png' : 
                      format.includes('jpeg') || format.includes('jpg') ? 'jpg' : 
                      format.includes('pdf') ? 'pdf' : 'png';
          
          link.download = pages.length > 1 ? `${filename}-page-${i + 1}.${ext}` : `${filename}.${ext}`;
          link.click();
          URL.revokeObjectURL(url);
        }

        console.log(`✅ Exported ${blobs.length} page(s)`);
        
        // Emit export complete event
        emit('trigger-event', {
          name: 'export-complete',
          event: { 
            pageCount: blobs.length,
            format: format,
            filename: filename
          },
        });
        
        return blobs;
      } catch (error) {
        console.error('❌ Export failed:', error);
        showError.value = true;
        errorMessage.value = 'Export failed: ' + (error?.message || 'Unknown error');
        
        // Emit error event
        emit('trigger-event', {
          name: 'editor-error',
          event: { error: errorMessage.value },
        });
      }
    };

      return {
      props,
      editorConfig,
      editorDimensions,
      wrapperStyle,
      isInitialized,
      startEditor,
      reloadEditor,
      initEditor,
      exportScene,
      showError,
      errorMessage,
      cesdkInstance,
      currentSceneJson,
      pageCount,
      hasUnsavedChanges,
    };
  },
};
</script>

<style lang="scss" scoped>
.cesdk-wrapper {
  display: flex;
  flex-direction: column;
  position: relative;
  width: 100%;
  height: 100%;
}

.cesdk-error {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 40px 20px;
  background: #fff3cd;
  border: 2px solid #ffc107;
  border-radius: 8px;
  text-align: center;

  p {
    font-size: 16px;
    color: #856404;
    margin: 0 0 8px 0;
    font-weight: 600;
  }

  small {
    font-size: 14px;
    color: #856404;
    opacity: 0.8;
  }
}

.cesdk-init-prompt {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  min-height: 400px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 40px 20px;

  .init-card {
    background: white;
    border-radius: 16px;
    padding: 48px 40px;
    text-align: center;
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
    max-width: 400px;
    width: 100%;
    animation: fadeInUp 0.4s ease-out;

    .init-icon {
      font-size: 64px;
      margin-bottom: 16px;
      animation: float 3s ease-in-out infinite;
    }

    h3 {
      font-size: 24px;
      font-weight: 700;
      color: #2d3748;
      margin: 0 0 12px 0;
    }

    p {
      font-size: 15px;
      color: #718096;
      margin: 0 0 24px 0;
      line-height: 1.6;
    }

    .init-button {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      border: none;
      border-radius: 12px;
      padding: 16px 32px;
      font-size: 16px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s ease;
      display: inline-flex;
      align-items: center;
      gap: 8px;
      box-shadow: 0 4px 15px rgba(102, 126, 234, 0.4);

      &:hover {
        transform: translateY(-2px);
        box-shadow: 0 6px 20px rgba(102, 126, 234, 0.6);
      }

      &:active {
        transform: translateY(0);
      }

      .button-icon {
        font-size: 14px;
      }
    }

    .json-ready {
      display: block;
      margin-top: 16px;
      color: #48bb78;
      font-size: 13px;
      font-weight: 600;
    }
  }
}

.editor-wrapper {
  position: relative;
  width: 100%;
  height: 100%;

  .action-buttons {
    position: absolute;
    bottom: 16px;
    right: 16px;
    z-index: 1000;
    display: flex;
    gap: 8px;
  }

  .export-button,
  .reload-button {
    background: rgba(255, 255, 255, 0.95);
    color: #4a5568;
    border: 2px solid #e2e8f0;
    border-radius: 8px;
    padding: 10px 16px;
    font-size: 14px;
    font-weight: 600;
    cursor: pointer;
    display: flex;
    align-items: center;
    gap: 6px;
    transition: all 0.2s ease;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);

    &:hover {
      background: #667eea;
      color: white;
      border-color: #667eea;
      transform: translateY(-1px);
      box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
    }

    &:active {
      transform: translateY(0);
    }

    .export-icon,
    .reload-icon {
      font-size: 14px;
      display: inline-block;
      transition: transform 0.3s ease;
    }

    &:hover .reload-icon {
      transform: rotate(180deg);
    }
  }

  .export-button {
    background: linear-gradient(135deg, #48bb78 0%, #38a169 100%);
    color: white;
    border-color: #48bb78;

    &:hover {
      background: linear-gradient(135deg, #38a169 0%, #2f855a 100%);
      border-color: #38a169;
      box-shadow: 0 4px 12px rgba(72, 187, 120, 0.4);
    }
  }

  .export-jpg {
    background: linear-gradient(135deg, #ed8936 0%, #dd6b20 100%);
    border-color: #ed8936;

    &:hover {
      background: linear-gradient(135deg, #dd6b20 0%, #c05621 100%);
      border-color: #dd6b20;
      box-shadow: 0 4px 12px rgba(237, 137, 54, 0.4);
    }
  }
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes float {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-10px);
  }
}

/* Ensure the editor takes full available space */
:deep(.cesdk) {
  width: 100% !important;
  height: 100% !important;
}
</style>
