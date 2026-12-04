
/* =========================================
   3D ARTWORK PAGE
   Caleb Fant Portfolio
   Gallery + Three.js Model Inspector
   Studio Lighting Edition
========================================= */

"use strict";


/* =========================================
   MODEL CATALOG
========================================= */

const modelCatalog = Array.from({ length: 18 }, (_, index) => {

    const number = String(index + 1).padStart(2, "0");

    return {
        id: number,
        title: `Model ${number}`,
        category: "Uncategorized",
        software: "Blender",
        description: "Add a description of this model here.",
        keywords: "",
        thumbnail: `../assets/images/models/model-${number}.jpg`,
        file: `../assets/models/model-${number}.glb`
    };

});


/* =========================================
   STUDIO PRESETS
========================================= */

const STUDIO_PRESETS = {

    softbox: {
        label: "Softbox",

        floor: 0xd5d5d0,
        exposure: 1.05,

        sky: 0xf2f5ff,
        ground: 0x77716b,
        hemisphere: 1.15,

        keyColor: 0xfff0dc,
        keyIntensity: 7,

        fillColor: 0xdce9ff,
        fillIntensity: 4,

        rimColor: 0xffffff,
        rimIntensity: 5,

        shadowColor: 0xfff1de,
        shadowIntensity: 1.5
    },

    white: {
        label: "White Studio",

        floor: 0xe6e6e3,
        exposure: 1.12,

        sky: 0xffffff,
        ground: 0x999999,
        hemisphere: 1.45,

        keyColor: 0xffffff,
        keyIntensity: 7,

        fillColor: 0xffffff,
        fillIntensity: 5,

        rimColor: 0xffffff,
        rimIntensity: 5,

        shadowColor: 0xffffff,
        shadowIntensity: 1.2
    },

    dramatic: {
        label: "Dramatic",

        floor: 0x252b35,
        exposure: 1.1,

        sky: 0x91a9d8,
        ground: 0x141820,
        hemisphere: 0.7,

        keyColor: 0xffd5ae,
        keyIntensity: 8,

        fillColor: 0x6589c5,
        fillIntensity: 2.4,

        rimColor: 0x8db7ff,
        rimIntensity: 6,

        shadowColor: 0xffd9ba,
        shadowIntensity: 1.8
    },

    warm: {
        label: "Warm Studio",

        floor: 0xd6c4ac,
        exposure: 1.05,

        sky: 0xfff0dc,
        ground: 0x79624f,
        hemisphere: 1.05,

        keyColor: 0xffd2a1,
        keyIntensity: 7,

        fillColor: 0xfff0dc,
        fillIntensity: 3.5,

        rimColor: 0xe6a16e,
        rimIntensity: 4.5,

        shadowColor: 0xffd6aa,
        shadowIntensity: 1.5
    }

};


/* =========================================
   DOM REFERENCES
========================================= */

const modelGrid = document.getElementById("model-grid");
const searchInput = document.getElementById("model-search");
const modelCount = document.getElementById("model-count");
const noResults = document.getElementById("no-results");


/* VIEWER */

const viewer = document.getElementById("model-viewer");
const viewerVisual = document.querySelector(".viewer-visual");
const viewerContainer = document.getElementById("three-container");

const viewerLoading = document.getElementById("viewer-loading");
const viewerError = document.getElementById("viewer-error");

const viewerErrorMessage = document.getElementById(
    "viewer-error-message"
);

const viewerTitle = document.getElementById("viewer-title");
const viewerCategory = document.getElementById("viewer-category");
const viewerSoftware = document.getElementById("viewer-software");

const viewerDescription = document.getElementById(
    "viewer-description-text"
);

const viewerModelNumber = document.getElementById(
    "viewer-model-number"
);

const viewerCounter = document.getElementById("viewer-counter");


/* STATISTICS */

const meshCountElement = document.getElementById(
    "viewer-mesh-count"
);

const vertexCountElement = document.getElementById(
    "viewer-vertex-count"
);

const triangleCountElement = document.getElementById(
    "viewer-triangle-count"
);

const materialCountElement = document.getElementById(
    "viewer-material-count"
);


/* BUTTONS */

const previousButton = document.getElementById("viewer-previous");
const nextButton = document.getElementById("viewer-next");
const closeButton = document.getElementById("viewer-close");

const autoRotateButton = document.getElementById(
    "viewer-auto-rotate"
);

const modeButtons = Array.from(
    document.querySelectorAll("[data-view-mode]")
);

const studioPresetButtons = Array.from(
    document.querySelectorAll("[data-studio-preset]")
);


/* =========================================
   GALLERY STATE
========================================= */

let visibleModels = [...modelCatalog];

let activeModel = null;

let previouslyFocusedElement = null;


/* =========================================
   THREE.JS STATE
========================================= */

let THREE = null;

let scene = null;
let camera = null;
let renderer = null;
let controls = null;
let gltfLoader = null;

let currentModelRoot = null;

let originalMaterials = new Map();
let previewMaterials = [];

let currentDisplayMode = "solid";

let activeStudioPreset = "softbox";

let autoRotateEnabled = false;
let viewerIsOpen = false;

let animationFrameId = null;
let currentLoadId = 0;

let initializationPromise = null;
let resizeObserver = null;

let environmentRenderTarget = null;

let hemisphereLight = null;

let keyAreaLight = null;
let fillAreaLight = null;
let rimAreaLight = null;

let shadowLight = null;

let stageFloor = null;
let stageFloorMaterial = null;


/* =========================================
   GALLERY CARD CREATION
========================================= */

function createModelCard(model) {

    const card = document.createElement("button");

    card.type = "button";
    card.className = "model-card";

    card.setAttribute(
        "aria-label",
        `View ${model.title} in the 3D model viewer`
    );


    const visual = document.createElement("div");

    visual.className = "model-card-visual";


    // Thumbnail.

    const image = document.createElement("img");

    image.src = model.thumbnail;
    image.alt = model.title;
    image.loading = "lazy";

    image.addEventListener("error", () => {

        visual.classList.add("is-missing");

    }, { once: true });


    // Missing image placeholder.

    const placeholder = document.createElement("div");

    placeholder.className = "model-placeholder";

    const placeholderNumber = document.createElement("strong");

    placeholderNumber.textContent = model.id;

    const placeholderText = document.createElement("span");

    placeholderText.textContent = "ADD MODEL RENDER";

    placeholder.append(
        placeholderNumber,
        placeholderText
    );


    // Model number.

    const numberLabel = document.createElement("span");

    numberLabel.className = "model-card-number";

    numberLabel.textContent = `MODEL / ${model.id}`;


    // Open label.

    const openLabel = document.createElement("span");

    openLabel.className = "model-card-open";

    openLabel.textContent = "INSPECT MODEL ↗";


    visual.append(
        image,
        placeholder,
        numberLabel,
        openLabel
    );


    // Card information.

    const info = document.createElement("div");

    info.className = "model-card-info";


    const title = document.createElement("h3");

    title.textContent = model.title;


    const category = document.createElement("span");

    category.textContent = model.category.toUpperCase();


    info.append(title, category);

    card.append(visual, info);


    card.addEventListener("click", () => {

        openModelViewer(model, card);

    });

    return card;

}


/* =========================================
   RENDER GALLERY
========================================= */

function renderGallery(models) {

    modelGrid.replaceChildren();

    models.forEach((model) => {

        modelGrid.appendChild(
            createModelCard(model)
        );

    });

    modelCount.textContent = models.length;

    noResults.hidden = models.length !== 0;

    modelGrid.hidden = models.length === 0;

}


/* =========================================
   SEARCH
========================================= */

function filterModels() {

    const query = searchInput.value
        .trim()
        .toLowerCase();


    visibleModels = modelCatalog.filter((model) => {

        const searchableText = [

            model.title,
            model.category,
            model.software,
            model.description,
            model.keywords

        ].join(" ").toLowerCase();


        return searchableText.includes(query);

    });


    renderGallery(visibleModels);

}


searchInput.addEventListener("input", filterModels);


/* =========================================
   THREE.JS INITIALIZATION
========================================= */

async function initializeThree() {

    if (renderer) {
        return;
    }


    if (!initializationPromise) {

        initializationPromise = (async () => {


            // Load Three.js modules.

            const [

                threeModule,
                controlsModule,
                loaderModule,
                roomEnvironmentModule,
                rectAreaModule

            ] = await Promise.all([

                import("three"),

                import(
                    "three/addons/controls/OrbitControls.js"
                ),

                import(
                    "three/addons/loaders/GLTFLoader.js"
                ),

                import(
                    "three/addons/environments/RoomEnvironment.js"
                ),

                import(
                    "three/addons/lights/RectAreaLightUniformsLib.js"
                )

            ]);


            THREE = threeModule;

            const { OrbitControls } = controlsModule;
            const { GLTFLoader } = loaderModule;
            const { RoomEnvironment } = roomEnvironmentModule;
            const { RectAreaLightUniformsLib } = rectAreaModule;


            /* =============================
               SCENE
            ============================= */

            scene = new THREE.Scene();

            // Transparent scene background.
            // CSS provides the selected studio backdrop.

            scene.background = null;


            /* =============================
               CAMERA
            ============================= */

            camera = new THREE.PerspectiveCamera(
                38,
                1,
                0.01,
                1000
            );

            camera.position.set(4, 3, 5);


            /* =============================
               RENDERER
            ============================= */

            renderer = new THREE.WebGLRenderer({

                antialias: true,

                alpha: true,

                powerPreference: "high-performance"

            });


            renderer.setPixelRatio(
                Math.min(window.devicePixelRatio || 1, 1.75)
            );

            renderer.outputColorSpace = THREE.SRGBColorSpace;

            renderer.toneMapping = THREE.ACESFilmicToneMapping;

            renderer.toneMappingExposure = 1.05;

            renderer.setClearColor(0x000000, 0);

            renderer.shadowMap.enabled = true;

            renderer.shadowMap.type = THREE.PCFSoftShadowMap;


            viewerContainer.replaceChildren(
                renderer.domElement
            );


            /* =============================
               IMAGE-BASED ENVIRONMENT LIGHTING
            ============================= */

            const pmremGenerator = new THREE.PMREMGenerator(
                renderer
            );

            const roomEnvironment = new RoomEnvironment();


            environmentRenderTarget = pmremGenerator.fromScene(
                roomEnvironment,
                0.04
            );


            scene.environment = environmentRenderTarget.texture;


            roomEnvironment.dispose();

            pmremGenerator.dispose();


            /* =============================
               RECTANGULAR AREA LIGHT LIBRARY
            ============================= */

            RectAreaLightUniformsLib.init();


            /* =============================
               HEMISPHERE FILL
            ============================= */

            hemisphereLight = new THREE.HemisphereLight(
                0xf2f5ff,
                0x77716b,
                1.15
            );

            scene.add(hemisphereLight);


            /* =============================
               MAIN SOFTBOX
            ============================= */

            keyAreaLight = new THREE.RectAreaLight(
                0xfff0dc,
                7,
                4,
                5
            );

            scene.add(keyAreaLight);


            /* =============================
               FILL SOFTBOX
            ============================= */

            fillAreaLight = new THREE.RectAreaLight(
                0xdce9ff,
                4,
                3,
                5
            );

            scene.add(fillAreaLight);


            /* =============================
               RIM LIGHT
            ============================= */

            rimAreaLight = new THREE.RectAreaLight(
                0xffffff,
                5,
                3,
                4
            );

            scene.add(rimAreaLight);


            /* =============================
               DIRECTIONAL SHADOW LIGHT
            ============================= */

            shadowLight = new THREE.DirectionalLight(
                0xfff1de,
                1.5
            );

            shadowLight.castShadow = true;

            shadowLight.shadow.mapSize.set(1024, 1024);

            shadowLight.shadow.bias = -0.00015;

            shadowLight.shadow.normalBias = 0.02;

            shadowLight.shadow.radius = 4;

            scene.add(shadowLight);

            scene.add(shadowLight.target);


            /* =============================
               STUDIO FLOOR
            ============================= */

            const floorGeometry = new THREE.PlaneGeometry(
                1,
                1
            );

            stageFloorMaterial = new THREE.MeshStandardMaterial({

                color: 0xd5d5d0,

                roughness: 0.92,

                metalness: 0.02

            });


            stageFloor = new THREE.Mesh(
                floorGeometry,
                stageFloorMaterial
            );

            stageFloor.rotation.x = -Math.PI / 2;

            stageFloor.receiveShadow = true;

            stageFloor.visible = false;

            scene.add(stageFloor);


            /* =============================
               MODEL LOADER
            ============================= */

            gltfLoader = new GLTFLoader();


            /* =============================
               ORBIT CONTROLS
            ============================= */

            controls = new OrbitControls(
                camera,
                renderer.domElement
            );

            controls.enableDamping = true;

            controls.dampingFactor = 0.06;

            controls.enablePan = true;

            controls.enableZoom = true;

            controls.autoRotate = false;

            controls.autoRotateSpeed = 2;


            /* =============================
               RESIZE HANDLING
            ============================= */

            resizeObserver = new ResizeObserver(() => {

                resizeRenderer();

            });

            resizeObserver.observe(viewerContainer);

            window.addEventListener(
                "resize",
                resizeRenderer
            );


            resizeRenderer();


            // Apply the currently selected studio preset.

            applyStudioPreset(activeStudioPreset);


        })();

    }


    try {

        await initializationPromise;

    } catch (error) {

        initializationPromise = null;

        throw error;

    }

}


/* =========================================
   VIEWPORT RESIZING
========================================= */

function resizeRenderer() {

    if (!renderer || !camera) {
        return;
    }

    const width = viewerContainer.clientWidth;

    const height = viewerContainer.clientHeight;

    if (width <= 0 || height <= 0) {
        return;
    }

    camera.aspect = width / height;

    camera.updateProjectionMatrix();

    renderer.setSize(
        width,
        height,
        false
    );

}


/* =========================================
   STUDIO LIGHT POSITIONS
========================================= */

function updateStudioLightPositions(scale) {

    if (!keyAreaLight) {
        return;
    }


    const size = Math.max(scale, 0.1);


    // Main softbox: upper front-right.

    keyAreaLight.position.set(
        size * 2.5,
        size * 3.2,
        size * 3
    );

    keyAreaLight.width = size * 3.5;

    keyAreaLight.height = size * 4.5;

    keyAreaLight.lookAt(0, 0, 0);


    // Fill softbox: left side.

    fillAreaLight.position.set(
        -size * 3,
        size * 1.5,
        size * 2
    );

    fillAreaLight.width = size * 3;

    fillAreaLight.height = size * 4;

    fillAreaLight.lookAt(0, 0, 0);


    // Rim softbox: behind the model.

    rimAreaLight.position.set(
        -size * 1.5,
        size * 3,
        -size * 3
    );

    rimAreaLight.width = size * 3;

    rimAreaLight.height = size * 4;

    rimAreaLight.lookAt(0, 0, 0);


    // Directional shadow light.

    shadowLight.position.set(
        size * 2.5,
        size * 4,
        size * 3
    );

    shadowLight.target.position.set(0, 0, 0);

    const shadowCamera = shadowLight.shadow.camera;

    shadowCamera.left = -size * 2.5;

    shadowCamera.right = size * 2.5;

    shadowCamera.top = size * 2.5;

    shadowCamera.bottom = -size * 2.5;

    shadowCamera.near = 0.1;

    shadowCamera.far = size * 12;

    shadowCamera.updateProjectionMatrix();

    shadowLight.shadow.needsUpdate = true;

}


/* =========================================
   APPLY STUDIO PRESET
========================================= */

function applyStudioPreset(presetName) {

    const preset = STUDIO_PRESETS[presetName];

    if (!preset) {
        return;
    }


    activeStudioPreset = presetName;


    // Update CSS background.

    viewerVisual.dataset.studio = presetName;


    // Update active preset buttons.

    studioPresetButtons.forEach((button) => {

        const active =
            button.dataset.studioPreset === presetName;

        button.classList.toggle(
            "is-active",
            active
        );

        button.setAttribute(
            "aria-pressed",
            String(active)
        );

    });


    // Renderer and lights may not exist yet.

    if (!renderer) {
        return;
    }


    // Update exposure.

    renderer.toneMappingExposure = preset.exposure;


    // Hemisphere lighting.

    hemisphereLight.color.setHex(preset.sky);

    hemisphereLight.groundColor.setHex(preset.ground);

    hemisphereLight.intensity = preset.hemisphere;


    // Main softbox.

    keyAreaLight.color.setHex(preset.keyColor);

    keyAreaLight.intensity = preset.keyIntensity;


    // Fill softbox.

    fillAreaLight.color.setHex(preset.fillColor);

    fillAreaLight.intensity = preset.fillIntensity;


    // Rim softbox.

    rimAreaLight.color.setHex(preset.rimColor);

    rimAreaLight.intensity = preset.rimIntensity;


    // Shadow light.

    shadowLight.color.setHex(preset.shadowColor);

    shadowLight.intensity = preset.shadowIntensity;


    // Studio floor.

    stageFloorMaterial.color.setHex(preset.floor);

}


/* =========================================
   STUDIO BUTTON EVENTS
========================================= */

studioPresetButtons.forEach((button) => {

    button.addEventListener("click", () => {

        applyStudioPreset(
            button.dataset.studioPreset
        );

    });

});


/* =========================================
   RENDER LOOP
========================================= */

function animate() {

    if (!viewerIsOpen) {

        animationFrameId = null;

        return;

    }


    animationFrameId = requestAnimationFrame(animate);


    if (controls) {
        controls.update();
    }

    if (renderer && scene && camera) {

        renderer.render(scene, camera);

    }

}


function startRenderLoop() {

    viewerIsOpen = true;

    if (animationFrameId === null) {

        animate();

    }

}


function stopRenderLoop() {

    viewerIsOpen = false;

    if (animationFrameId !== null) {

        cancelAnimationFrame(animationFrameId);

        animationFrameId = null;

    }

}


/* =========================================
   DISPOSE MATERIAL RESOURCES
========================================= */

function disposeMaterialResources(
    materialOrArray,
    disposedMaterials = new Set(),
    disposedTextures = new Set()
) {

    if (!materialOrArray) {
        return;
    }

    const materials = Array.isArray(materialOrArray)
        ? materialOrArray
        : [materialOrArray];


    materials.forEach((material) => {

        if (!material || disposedMaterials.has(material)) {
            return;
        }

        disposedMaterials.add(material);


        Object.values(material).forEach((value) => {

            if (
                value &&
                value.isTexture &&
                !disposedTextures.has(value)
            ) {

                disposedTextures.add(value);

                value.dispose();

            }

        });


        material.dispose();

    });

}


/* =========================================
   DISPOSE CURRENT MODEL
========================================= */

function disposeCurrentModel() {

    if (!currentModelRoot) {
        return;
    }


    scene.remove(currentModelRoot);


    const disposedGeometries = new Set();

    const disposedMaterials = new Set();

    const disposedTextures = new Set();


    currentModelRoot.traverse((object) => {

        if (!object.isMesh) {
            return;
        }


        if (
            object.geometry &&
            !disposedGeometries.has(object.geometry)
        ) {

            disposedGeometries.add(object.geometry);

            object.geometry.dispose();

        }


        const originalMaterial = originalMaterials.get(object);

        disposeMaterialResources(
            originalMaterial,
            disposedMaterials,
            disposedTextures
        );

    });


    previewMaterials.forEach((material) => {

        material.dispose();

    });


    previewMaterials = [];

    originalMaterials.clear();

    currentModelRoot = null;

}


/* =========================================
   DISPOSE UNUSED MODEL
========================================= */

function disposeUnusedModel(root) {

    if (!root || !THREE) {
        return;
    }

    const disposedGeometries = new Set();

    const disposedMaterials = new Set();

    const disposedTextures = new Set();


    root.traverse((object) => {

        if (
            object.geometry &&
            !disposedGeometries.has(object.geometry)
        ) {

            disposedGeometries.add(object.geometry);

            object.geometry.dispose();

        }

        if (object.isMesh) {

            disposeMaterialResources(
                object.material,
                disposedMaterials,
                disposedTextures
            );

        }

    });

}


/* =========================================
   GEOMETRY STATISTICS
========================================= */

function collectModelStatistics(root) {

    let meshes = 0;

    let vertices = 0;

    let triangles = 0;

    const materials = new Set();


    root.traverse((object) => {

        if (!object.isMesh || !object.geometry) {
            return;
        }

        meshes++;


        const geometry = object.geometry;

        const position = geometry.getAttribute("position");

        const index = geometry.index;


        if (position) {
            vertices += position.count;
        }


        if (index) {

            triangles += Math.floor(index.count / 3);

        } else if (position) {

            triangles += Math.floor(position.count / 3);

        }


        const meshMaterials = Array.isArray(object.material)
            ? object.material
            : [object.material];


        meshMaterials.forEach((material) => {

            if (material) {
                materials.add(material);
            }

        });

    });


    return {
        meshes,
        vertices,
        triangles,
        materials: materials.size
    };

}


/* =========================================
   UPDATE STATISTICS DISPLAY
========================================= */

function updateStatistics(stats) {

    const formatter = new Intl.NumberFormat("en-US");


    meshCountElement.textContent =
        formatter.format(stats.meshes);

    vertexCountElement.textContent =
        formatter.format(stats.vertices);

    triangleCountElement.textContent =
        formatter.format(stats.triangles);

    materialCountElement.textContent =
        formatter.format(stats.materials);

}


function resetStatistics() {

    meshCountElement.textContent = "—";

    vertexCountElement.textContent = "—";

    triangleCountElement.textContent = "—";

    materialCountElement.textContent = "—";

}


/* =========================================
   CAMERA FRAMING AND STUDIO FLOOR
========================================= */

function frameModel(root) {

    root.updateMatrixWorld(true);


    const bounds = new THREE.Box3().setFromObject(root);

    if (bounds.isEmpty()) {

        throw new Error(
            "The model does not contain any visible geometry."
        );

    }


    const center = bounds.getCenter(
        new THREE.Vector3()
    );

    const size = bounds.getSize(
        new THREE.Vector3()
    );


    // Center model.

    root.position.sub(center);

    root.updateMatrixWorld(true);


    const largestDimension = Math.max(
        size.x,
        size.y,
        size.z,
        0.01
    );


    // Reposition studio lights for this model.

    updateStudioLightPositions(largestDimension);


    // Configure the studio floor beneath the model.

    stageFloor.position.y =
        -(size.y / 2) - largestDimension * 0.025;

    stageFloor.scale.set(
        largestDimension * 15,
        largestDimension * 15,
        1
    );

    stageFloor.visible = true;


    // Configure camera distance.

    const verticalFov = THREE.MathUtils.degToRad(
        camera.fov
    );

    const distance =
        (largestDimension / (2 * Math.tan(verticalFov / 2))) * 1.8;


    camera.position.set(
        distance * 0.85,
        distance * 0.6,
        distance
    );


    camera.near = Math.max(
        largestDimension / 1000,
        0.001
    );

    camera.far = Math.max(
        largestDimension * 100,
        100
    );

    camera.updateProjectionMatrix();


    controls.target.set(0, 0, 0);

    controls.minDistance = largestDimension * 0.35;

    controls.maxDistance = largestDimension * 8;

    controls.update();

}


/* =========================================
   DISPLAY MODES
========================================= */

function clearPreviewMaterials() {

    previewMaterials.forEach((material) => {

        material.dispose();

    });

    previewMaterials = [];

}


function applyDisplayMode(mode) {

    currentDisplayMode = mode;


    // Update buttons.

    modeButtons.forEach((button) => {

        const active = button.dataset.viewMode === mode;

        button.classList.toggle(
            "is-active",
            active
        );

        button.setAttribute(
            "aria-pressed",
            String(active)
        );

    });


    if (!currentModelRoot) {
        return;
    }


    clearPreviewMaterials();


    currentModelRoot.traverse((object) => {

        if (!object.isMesh) {
            return;
        }


        const originalMaterial = originalMaterials.get(object);


        // Original materials.

        if (mode === "solid") {

            object.material = originalMaterial;

            return;

        }


        // Wireframe.

        if (mode === "wireframe") {

            const wireframeMaterial = new THREE.MeshBasicMaterial({

                color: 0x30363a,

                wireframe: true,

                side: THREE.DoubleSide

            });

            object.material = wireframeMaterial;

            previewMaterials.push(wireframeMaterial);

            return;

        }


        // Clay.

        if (mode === "clay") {

            const clayMaterial = new THREE.MeshStandardMaterial({

                color: 0xb9ada0,

                roughness: 0.92,

                metalness: 0

            });

            object.material = clayMaterial;

            previewMaterials.push(clayMaterial);

        }

    });

}


/* =========================================
   LOAD MODEL
========================================= */

async function loadModel(model) {

    const requestId = ++currentLoadId;


    viewerLoading.hidden = false;

    viewerError.hidden = true;

    resetStatistics();


    try {


        // Initialize Three.js if needed.

        await initializeThree();


        // Ignore outdated requests or closed viewer.

        if (
            requestId !== currentLoadId ||
            !viewerIsOpen
        ) {

            return;

        }


        resizeRenderer();

        startRenderLoop();


        // Load GLB.

        const gltf = await gltfLoader.loadAsync(
            model.file
        );


        // User may have opened another model.

        if (
            requestId !== currentLoadId ||
            !viewerIsOpen
        ) {

            disposeUnusedModel(gltf.scene);

            return;

        }


        disposeCurrentModel();


        const root = gltf.scene;


        const stats = collectModelStatistics(root);

        if (stats.meshes === 0) {

            disposeUnusedModel(root);

            throw new Error(
                "The GLB file contains no mesh geometry."
            );

        }


        // Preserve original materials and configure shadows.

        originalMaterials.clear();

        root.traverse((object) => {

            if (object.isMesh) {

                originalMaterials.set(
                    object,
                    object.material
                );

                object.castShadow = true;

                object.receiveShadow = true;

            }

        });


        // Add model.

        currentModelRoot = root;

        scene.add(currentModelRoot);


        frameModel(currentModelRoot);


        // Set display mode.

        applyDisplayMode(currentDisplayMode);


        // Update statistics.

        updateStatistics(stats);


        viewerLoading.hidden = true;

        viewerError.hidden = true;


    } catch (error) {

        if (requestId !== currentLoadId) {
            return;
        }

        console.error(
            `Failed to load ${model.title}:`,
            error
        );


        viewerLoading.hidden = true;

        viewerError.hidden = false;


        viewerErrorMessage.textContent =
            `${error.message || "Unknown loading error"} ` +
            `Check that ${model.file} exists and the GLB file is valid.`;

    }

}


/* =========================================
   VIEWER INFORMATION
========================================= */

function updateViewerInformation(model) {

    viewerTitle.textContent = model.title;

    viewerCategory.textContent = model.category;

    viewerSoftware.textContent = model.software;

    viewerDescription.textContent = model.description;

    viewerModelNumber.textContent =
        `MODEL / ${model.id}`;


    const currentIndex = visibleModels.findIndex(
        (item) => item.id === model.id
    );

    const number = String(currentIndex + 1).padStart(2, "0");

    const total = String(visibleModels.length).padStart(2, "0");

    viewerCounter.textContent = `${number} / ${total}`;


    previousButton.disabled = currentIndex <= 0;

    nextButton.disabled =
        currentIndex === -1 ||
        currentIndex >= visibleModels.length - 1;

}


/* =========================================
   OPEN MODEL VIEWER
========================================= */

async function openModelViewer(model, triggerElement) {

    previouslyFocusedElement = triggerElement;

    activeModel = model;


    viewer.hidden = false;

    viewer.setAttribute("aria-hidden", "false");

    document.body.classList.add("modal-open");


    // Important: set this before loading Three.js.

    viewerIsOpen = true;


    updateViewerInformation(model);


    // Start with the solid view.

    currentDisplayMode = "solid";

    modeButtons.forEach((button) => {

        const active = button.dataset.viewMode === "solid";

        button.classList.toggle(
            "is-active",
            active
        );

        button.setAttribute(
            "aria-pressed",
            String(active)
        );

    });


    // Reset automatic rotation.

    autoRotateEnabled = false;

    autoRotateButton.setAttribute(
        "aria-pressed",
        "false"
    );


    // Keep the selected studio preset.

    applyStudioPreset(activeStudioPreset);


    closeButton.focus();


    await loadModel(model);

}


/* =========================================
   CLOSE VIEWER
========================================= */

function closeModelViewer() {

    if (viewer.hidden) {
        return;
    }


    currentLoadId++;


    stopRenderLoop();

    viewer.hidden = true;

    viewer.setAttribute("aria-hidden", "true");

    document.body.classList.remove("modal-open");


    disposeCurrentModel();

    resetStatistics();

    viewerLoading.hidden = true;

    viewerError.hidden = true;


    if (stageFloor) {

        stageFloor.visible = false;

    }


    activeModel = null;


    if (
        previouslyFocusedElement &&
        typeof previouslyFocusedElement.focus === "function"
    ) {

        previouslyFocusedElement.focus();

    }

}


/* =========================================
   NEXT / PREVIOUS MODELS
========================================= */

function switchModel(direction) {

    if (!activeModel) {
        return;
    }


    const currentIndex = visibleModels.findIndex(
        (model) => model.id === activeModel.id
    );

    const nextIndex = currentIndex + direction;


    if (
        nextIndex < 0 ||
        nextIndex >= visibleModels.length
    ) {

        return;

    }


    activeModel = visibleModels[nextIndex];

    updateViewerInformation(activeModel);

    loadModel(activeModel);

}


previousButton.addEventListener("click", () => {

    switchModel(-1);

});


nextButton.addEventListener("click", () => {

    switchModel(1);

});


closeButton.addEventListener(
    "click",
    closeModelViewer
);


/* =========================================
   DISPLAY MODE BUTTON EVENTS
========================================= */

modeButtons.forEach((button) => {

    button.addEventListener("click", () => {

        const mode = button.dataset.viewMode;

        if (
            mode !== "solid" &&
            mode !== "wireframe" &&
            mode !== "clay"
        ) {

            return;

        }

        applyDisplayMode(mode);

    });

});


/* =========================================
   AUTOMATIC ROTATION
========================================= */

autoRotateButton.addEventListener("click", () => {

    autoRotateEnabled = !autoRotateEnabled;


    if (controls) {

        controls.autoRotate = autoRotateEnabled;

        controls.autoRotateSpeed = 2;

    }


    autoRotateButton.setAttribute(
        "aria-pressed",
        String(autoRotateEnabled)
    );

});


/* =========================================
   BACKDROP CLICK
========================================= */

viewer.addEventListener("click", (event) => {

    if (event.target === viewer) {

        closeModelViewer();

    }

});


/* =========================================
   KEYBOARD CONTROLS
========================================= */

document.addEventListener("keydown", (event) => {

    if (viewer.hidden) {
        return;
    }


    if (event.key === "Escape") {

        event.preventDefault();

        closeModelViewer();

        return;

    }


    if (event.key === "ArrowLeft") {

        event.preventDefault();

        switchModel(-1);

        return;

    }


    if (event.key === "ArrowRight") {

        event.preventDefault();

        switchModel(1);

        return;

    }


    // Focus trap.

    if (event.key === "Tab") {

        const focusableElements = Array.from(

            viewer.querySelectorAll(
                'button:not([disabled]), [href], input:not([disabled]), [tabindex]:not([tabindex="-1"])'
            )

        ).filter((element) => {

            return element.getClientRects().length > 0;

        });


        if (focusableElements.length === 0) {
            return;
        }


        const firstElement = focusableElements[0];

        const lastElement =
            focusableElements[focusableElements.length - 1];


        if (
            event.shiftKey &&
            document.activeElement === firstElement
        ) {

            event.preventDefault();

            lastElement.focus();

        } else if (
            !event.shiftKey &&
            document.activeElement === lastElement
        ) {

            event.preventDefault();

            firstElement.focus();

        }

    }

});


/* =========================================
   PAGE CLEANUP
========================================= */

window.addEventListener("pagehide", () => {

    stopRenderLoop();

    disposeCurrentModel();


    if (resizeObserver) {

        resizeObserver.disconnect();

    }


    window.removeEventListener(
        "resize",
        resizeRenderer
    );


    if (controls) {

        controls.dispose();

    }


    if (environmentRenderTarget) {

        environmentRenderTarget.dispose();

    }


    if (stageFloor) {

        stageFloor.geometry.dispose();

        stageFloorMaterial.dispose();

    }


    if (renderer) {

        renderer.dispose();

    }

});


/* =========================================
   INITIALIZE GALLERY
========================================= */

renderGallery(modelCatalog);

// Establish the default studio appearance.

applyStudioPreset("softbox");
