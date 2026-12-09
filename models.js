
/* =========================================
   3D ARTWORK PAGE
   Caleb Fant Portfolio

   Gallery + Three.js Model Inspector
   Professional Studio Lighting
   Wireframe Overlay + Topology Inspection
   Texture Filtering + Shadow Improvements
========================================= */

"use strict";


/* =========================================
   MODEL CATALOG
   Manually editable portfolio entries
========================================= */

const modelCatalog = [

    {
        id: "01",
        title: "Angler Horror | Pressure Protocol",
        category: "Horror",
        software: "Blender",
        description: 'This model was made for the game "Pressure Protocol".',
        keywords: "angler horror, pressure protocol, creature, horror, game asset",
        thumbnail: "../assets/images/models/model-01.jpg",
        file: "../assets/models/model-01.glb"
    },

    {
        id: "02",
        title: "T Rex",
        category: "Dinosaurs",
        software: "Blender, Substance Painter",
        description: "A t-rex model I made for my portfolio.",
        keywords: "add, search, keywords",
        thumbnail: "../assets/images/models/model-02.jpg",
        file: "../assets/models/model-02.glb"
    },

    {
        id: "03",
        title: "Low Poly Dragon",
        category: "Fantasy, Low Poly",
        software: "Blender",
        description: "A dragon I made for my portfolio.",
        keywords: "add, search, keywords",
        thumbnail: "../assets/images/models/model-03.jpg",
        file: "../assets/models/model-03.glb"
    },

    {
        id: "04",
        title: "Low Poly Horse",
        category: "Low Poly",
        software: "Blender",
        description: "A low poly horse I made for my portfolio.",
        keywords: "add, search, keywords",
        thumbnail: "../assets/images/models/model-04.jpg",
        file: "../assets/models/model-04.glb"
    },

    {
        id: "05",
        title: "Bison Character",
        category: "Fantasy, Low Poly",
        software: "Blender",
        description: "A bison character that is fully rigged and animated for a game I worked on (Creature Rumble).",
        keywords: "add, search, keywords",
        thumbnail: "../assets/images/models/model-05.jpg",
        file: "../assets/models/model-05.glb"
    },

    {
        id: "06",
        title: "Armored Carnosaur",
        category: "Dinosaurs, Low Poly",
        software: "Blender",
        description: "An armored carnosaur that I made for the game Creature Rumble.",
        keywords: "add, search, keywords",
        thumbnail: "../assets/images/models/model-06.jpg",
        file: "../assets/models/model-06.glb"
    },

    {
        id: "07",
        title: "Scottish Fold Cat (Anime Style)",
        category: "Animals",
        software: "Blender",
        description: "A scottish anime fold cat I made for a client.",
        keywords: "add, search, keywords",
        thumbnail: "../assets/images/models/model-07.jpg",
        file: "../assets/models/model-07.glb"
    },

    {
        id: "08",
        title: "Walrus Character",
        category: "Fantasy, Low Poly",
        software: "Blender",
        description: "A walrus character model I made for the game Creature Rumble.",
        keywords: "add, search, keywords",
        thumbnail: "../assets/images/models/model-08.jpg",
        file: "../assets/models/model-08.glb"
    },

    {
        id: "09",
        title: "Model 09",
        category: "Uncategorized",
        software: "Blender",
        description: "Write your model description here.",
        keywords: "add, search, keywords",
        thumbnail: "../assets/images/models/model-09.jpg",
        file: "../assets/models/model-09.glb"
    },

    {
        id: "10",
        title: "Model 10",
        category: "Uncategorized",
        software: "Blender",
        description: "Write your model description here.",
        keywords: "add, search, keywords",
        thumbnail: "../assets/images/models/model-10.jpg",
        file: "../assets/models/model-10.glb"
    },

    {
        id: "11",
        title: "Model 11",
        category: "Uncategorized",
        software: "Blender",
        description: "Write your model description here.",
        keywords: "add, search, keywords",
        thumbnail: "../assets/images/models/model-11.jpg",
        file: "../assets/models/model-11.glb"
    },

    {
        id: "12",
        title: "Model 12",
        category: "Uncategorized",
        software: "Blender",
        description: "Write your model description here.",
        keywords: "add, search, keywords",
        thumbnail: "../assets/images/models/model-12.jpg",
        file: "../assets/models/model-12.glb"
    },

    {
        id: "13",
        title: "Model 13",
        category: "Uncategorized",
        software: "Blender",
        description: "Write your model description here.",
        keywords: "add, search, keywords",
        thumbnail: "../assets/images/models/model-13.jpg",
        file: "../assets/models/model-13.glb"
    },

    {
        id: "14",
        title: "Model 14",
        category: "Uncategorized",
        software: "Blender",
        description: "Write your model description here.",
        keywords: "add, search, keywords",
        thumbnail: "../assets/images/models/model-14.jpg",
        file: "../assets/models/model-14.glb"
    },

    {
        id: "15",
        title: "Model 15",
        category: "Uncategorized",
        software: "Blender",
        description: "Write your model description here.",
        keywords: "add, search, keywords",
        thumbnail: "../assets/images/models/model-15.jpg",
        file: "../assets/models/model-15.glb"
    },

    {
        id: "16",
        title: "Model 16",
        category: "Uncategorized",
        software: "Blender",
        description: "Write your model description here.",
        keywords: "add, search, keywords",
        thumbnail: "../assets/images/models/model-16.jpg",
        file: "../assets/models/model-16.glb"
    },

    {
        id: "17",
        title: "Model 17",
        category: "Uncategorized",
        software: "Blender",
        description: "Write your model description here.",
        keywords: "add, search, keywords",
        thumbnail: "../assets/images/models/model-17.jpg",
        file: "../assets/models/model-17.glb"
    },

    {
        id: "18",
        title: "Model 18",
        category: "Uncategorized",
        software: "Blender",
        description: "Write your model description here.",
        keywords: "add, search, keywords",
        thumbnail: "../assets/images/models/model-18.jpg",
        file: "../assets/models/model-18.glb"
    }

];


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
        shadowIntensity: 1.5,

        edgeColor: 0x26343b,
        vertexColor: 0xf16b45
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
        shadowIntensity: 1.2,

        edgeColor: 0x30383b,
        vertexColor: 0xe35b37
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
        shadowIntensity: 1.8,

        edgeColor: 0xe5eaf4,
        vertexColor: 0xff986f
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
        shadowIntensity: 1.5,

        edgeColor: 0x594330,
        vertexColor: 0xb94f2f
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


/* GEOMETRY STATISTICS */

const meshCountElement = document.getElementById(
    "viewer-mesh-count"
);

const vertexCountElement = document.getElementById(
    "viewer-vertex-count"
);

const triangleCountElement = document.getElementById(
    "viewer-triangle-count"
);

const edgeCountElement = document.getElementById(
    "viewer-edge-count"
);

const materialCountElement = document.getElementById(
    "viewer-material-count"
);


/* NAVIGATION BUTTONS */

const previousButton = document.getElementById("viewer-previous");

const nextButton = document.getElementById("viewer-next");

const closeButton = document.getElementById("viewer-close");


/* VIEWER CONTROLS */

const autoRotateButton = document.getElementById(
    "viewer-auto-rotate"
);

const edgeOverlayButton = document.getElementById(
    "viewer-edge-overlay"
);

const vertexOverlayButton = document.getElementById(
    "viewer-vertex-overlay"
);

const modeButtons = Array.from(
    document.querySelectorAll("[data-view-mode]")
);

const studioPresetButtons = Array.from(
    document.querySelectorAll("[data-studio-preset]")
);


/* =========================================
   VALIDATE REQUIRED PAGE ELEMENTS
========================================= */

const requiredElements = [

    modelGrid,
    searchInput,
    viewer,
    viewerVisual,
    viewerContainer,
    viewerLoading,
    viewerError,
    viewerErrorMessage,
    viewerTitle,
    viewerCategory,
    viewerSoftware,
    viewerDescription,
    viewerModelNumber,
    viewerCounter,
    meshCountElement,
    vertexCountElement,
    triangleCountElement,
    edgeCountElement,
    materialCountElement,
    previousButton,
    nextButton,
    closeButton,
    autoRotateButton,
    edgeOverlayButton,
    vertexOverlayButton

];

if (requiredElements.some((element) => !element)) {

    throw new Error(
        "The 3D model viewer HTML is missing one or more required elements."
    );

}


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


/* Current model */

let currentModelRoot = null;

let originalMaterials = new Map();

let previewMaterials = [];

let topologyOverlays = [];


/* Material depth-offset preservation */

let materialDepthStates = new Map();


/* Display modes */

let currentDisplayMode = "solid";

let edgesEnabled = false;

let verticesEnabled = false;


/* Studio */

let activeStudioPreset = "softbox";

let environmentRenderTarget = null;


/* Lighting */

let hemisphereLight = null;

let keyAreaLight = null;

let fillAreaLight = null;

let rimAreaLight = null;

let shadowLight = null;


/* Floor */

let stageFloor = null;

let stageFloorMaterial = null;


/* Runtime */

let autoRotateEnabled = false;

let viewerIsOpen = false;

let animationFrameId = null;

let currentLoadId = 0;

let initializationPromise = null;

let resizeObserver = null;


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


    /* Visual container */

    const visual = document.createElement("div");

    visual.className = "model-card-visual";


    /* Thumbnail */

    const image = document.createElement("img");

    image.src = model.thumbnail;

    image.alt = model.title;

    image.loading = "lazy";

    image.addEventListener("error", () => {

        visual.classList.add("is-missing");

    }, { once: true });


    /* Missing image placeholder */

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


    /* Model number */

    const numberLabel = document.createElement("span");

    numberLabel.className = "model-card-number";

    numberLabel.textContent = `MODEL / ${model.id}`;


    /* Open label */

    const openLabel = document.createElement("span");

    openLabel.className = "model-card-open";

    openLabel.textContent = "INSPECT MODEL ↗";


    visual.append(
        image,
        placeholder,
        numberLabel,
        openLabel
    );


    /* Card information */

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
   Runs when the first model is opened.
========================================= */

async function initializeThree() {

    if (renderer) {
        return;
    }


    if (!initializationPromise) {

        initializationPromise = (async () => {


            /* Load Three.js modules */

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


            /* =================================
               SCENE
            ================================= */

            scene = new THREE.Scene();

            // Keep the scene transparent.
            // CSS supplies the selected studio background.

            scene.background = null;


            /* =================================
               CAMERA
            ================================= */

            camera = new THREE.PerspectiveCamera(
                38,
                1,
                0.01,
                1000
            );

            camera.position.set(4, 3, 5);


            /* =================================
               RENDERER
            ================================= */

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


            // Enable shadows for the studio floor.

            renderer.shadowMap.enabled = true;

            renderer.shadowMap.type = THREE.PCFSoftShadowMap;


            viewerContainer.replaceChildren(
                renderer.domElement
            );


            /* =================================
               ENVIRONMENT REFLECTIONS
            ================================= */

            const pmremGenerator = new THREE.PMREMGenerator(
                renderer
            );

            const roomEnvironment = new RoomEnvironment();

            environmentRenderTarget = pmremGenerator.fromScene(
                roomEnvironment,
                0.04
            );


            scene.environment = environmentRenderTarget.texture;

            scene.environmentIntensity = 1;


            roomEnvironment.dispose();

            pmremGenerator.dispose();


            /* =================================
               AREA LIGHT UNIFORMS
            ================================= */

            RectAreaLightUniformsLib.init();


            /* =================================
               HEMISPHERE LIGHT
            ================================= */

            hemisphereLight = new THREE.HemisphereLight(
                0xf2f5ff,
                0x77716b,
                1.15
            );

            scene.add(hemisphereLight);


            /* =================================
               MAIN SOFTBOX
            ================================= */

            keyAreaLight = new THREE.RectAreaLight(
                0xfff0dc,
                7,
                4,
                5
            );

            scene.add(keyAreaLight);


            /* =================================
               FILL SOFTBOX
            ================================= */

            fillAreaLight = new THREE.RectAreaLight(
                0xdce9ff,
                4,
                3,
                5
            );

            scene.add(fillAreaLight);


            /* =================================
               RIM LIGHT
            ================================= */

            rimAreaLight = new THREE.RectAreaLight(
                0xffffff,
                5,
                3,
                4
            );

            scene.add(rimAreaLight);


            /* =================================
               DIRECTIONAL SHADOW LIGHT
            ================================= */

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


            /* =================================
               STUDIO FLOOR
            ================================= */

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

            // The floor receives shadows cast by models.

            stageFloor.receiveShadow = true;

            stageFloor.visible = false;

            scene.add(stageFloor);


            /* =================================
               MODEL LOADER
            ================================= */

            gltfLoader = new GLTFLoader();


            /* =================================
               ORBIT CONTROLS
            ================================= */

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


            /* =================================
               RESIZE HANDLING
            ================================= */

            resizeObserver = new ResizeObserver(() => {

                resizeRenderer();

            });

            resizeObserver.observe(viewerContainer);

            window.addEventListener(
                "resize",
                resizeRenderer
            );


            resizeRenderer();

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
   MODEL RENDERING CONFIGURATION

   1. Improve texture filtering.
   2. Prevent model self-shadow artifacts.

   Imported glTF texture color spaces are
   deliberately left unchanged.
========================================= */

function configureModelRendering(root) {

    if (!renderer || !root) {
        return;
    }


    // Use the highest anisotropic filtering level
    // supported by the current graphics hardware.

    const maxAnisotropy = Math.max(
        1,
        renderer.capabilities.getMaxAnisotropy()
    );


    // A texture can be shared by multiple materials.
    // Process each texture only once.

    const processedTextures = new Set();


    root.traverse((object) => {

        if (!object.isMesh) {
            return;
        }


        /* =================================
           SHADOW CONFIGURATION
        ================================= */

        // Models can still cast shadows onto the floor.

        object.castShadow = true;

        // Prevent self-shadowing artifacts on model surfaces.

        object.receiveShadow = false;


        /* =================================
           TEXTURE CONFIGURATION
        ================================= */

        const materials = Array.isArray(object.material)
            ? object.material
            : [object.material];


        materials.forEach((material) => {

            if (!material) {
                return;
            }


            // Inspect the material's properties for textures.
            // This includes base color, normal, roughness,
            // metallic, ambient occlusion and other maps.

            Object.values(material).forEach((value) => {

                if (
                    !value ||
                    !value.isTexture ||
                    processedTextures.has(value)
                ) {

                    return;

                }


                processedTextures.add(value);


                // Improve texture detail at oblique viewing angles.

                value.anisotropy = maxAnisotropy;

                // Ensure the renderer uploads the updated setting.

                value.needsUpdate = true;

            });

        });

    });

}


/* =========================================
   STUDIO LIGHT POSITIONS
========================================= */

function updateStudioLightPositions(scale) {

    if (!keyAreaLight) {
        return;
    }

    const size = Math.max(scale, 0.1);


    /* MAIN SOFTBOX */

    keyAreaLight.position.set(
        size * 2.5,
        size * 3.2,
        size * 3
    );

    keyAreaLight.width = size * 3.5;

    keyAreaLight.height = size * 4.5;

    keyAreaLight.lookAt(0, 0, 0);


    /* FILL SOFTBOX */

    fillAreaLight.position.set(
        -size * 3,
        size * 1.5,
        size * 2
    );

    fillAreaLight.width = size * 3;

    fillAreaLight.height = size * 4;

    fillAreaLight.lookAt(0, 0, 0);


    /* RIM LIGHT */

    rimAreaLight.position.set(
        -size * 1.5,
        size * 3,
        -size * 3
    );

    rimAreaLight.width = size * 3;

    rimAreaLight.height = size * 4;

    rimAreaLight.lookAt(0, 0, 0);


    /* DIRECTIONAL SHADOW LIGHT */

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
   UPDATE TOPOLOGY COLORS
========================================= */

function updateTopologyAppearance(preset) {

    topologyOverlays.forEach((overlay) => {

        overlay.edgeMaterial.color.setHex(
            preset.edgeColor
        );

        overlay.vertexMaterial.color.setHex(
            preset.vertexColor
        );

    });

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


    // CSS background.

    viewerVisual.dataset.studio = presetName;


    // Active studio buttons.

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


    if (!renderer) {
        return;
    }


    renderer.toneMappingExposure = preset.exposure;


    // Hemisphere lighting.

    hemisphereLight.color.setHex(preset.sky);

    hemisphereLight.groundColor.setHex(preset.ground);

    hemisphereLight.intensity = preset.hemisphere;


    // Key light.

    keyAreaLight.color.setHex(preset.keyColor);

    keyAreaLight.intensity = preset.keyIntensity;


    // Fill light.

    fillAreaLight.color.setHex(preset.fillColor);

    fillAreaLight.intensity = preset.fillIntensity;


    // Rim light.

    rimAreaLight.color.setHex(preset.rimColor);

    rimAreaLight.intensity = preset.rimIntensity;


    // Shadow light.

    shadowLight.color.setHex(preset.shadowColor);

    shadowLight.intensity = preset.shadowIntensity;


    // Floor.

    stageFloorMaterial.color.setHex(preset.floor);


    // Topology colors.

    updateTopologyAppearance(preset);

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
   MATERIAL RESOURCE DISPOSAL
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


        // Dispose textures used by the material.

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
   MATERIAL DEPTH OFFSET
   Prevents wireframe overlay z-fighting.
========================================= */

function restoreMaterialDepthBias() {

    materialDepthStates.forEach((state, material) => {

        material.polygonOffset = state.polygonOffset;

        material.polygonOffsetFactor =
            state.polygonOffsetFactor;

        material.polygonOffsetUnits =
            state.polygonOffsetUnits;

    });

    materialDepthStates.clear();

}


function applyMaterialDepthBias() {

    if (!currentModelRoot || !edgesEnabled) {
        return;
    }


    currentModelRoot.traverse((object) => {

        if (!object.isMesh) {
            return;
        }


        const materials = Array.isArray(object.material)
            ? object.material
            : [object.material];


        materials.forEach((material) => {

            if (!material) {
                return;
            }


            // Preserve the material's original settings.

            if (!materialDepthStates.has(material)) {

                materialDepthStates.set(material, {

                    polygonOffset: material.polygonOffset,

                    polygonOffsetFactor:
                        material.polygonOffsetFactor,

                    polygonOffsetUnits:
                        material.polygonOffsetUnits

                });

            }


            // Push the shaded surface slightly away from the camera.

            material.polygonOffset = true;

            material.polygonOffsetFactor = 1;

            material.polygonOffsetUnits = 1;

        });

    });

}


/* =========================================
   TOPOLOGY OVERLAY CREATION
========================================= */

function createTopologyOverlays(root, modelScale) {

    // Dispose any previous overlay objects.

    clearTopologyOverlays();


    let totalEdges = 0;


    // The chosen studio supplies the topology colors.

    const preset = STUDIO_PRESETS[activeStudioPreset];


    root.traverse((object) => {

        if (!object.isMesh || !object.geometry) {
            return;
        }


        /* =================================
           EDGE GEOMETRY
        ================================= */

        const edgeGeometry = new THREE.WireframeGeometry(
            object.geometry
        );


        const edgeMaterial = new THREE.LineBasicMaterial({

            color: preset.edgeColor,

            transparent: true,

            opacity: 0.92,

            depthTest: true,

            depthWrite: false,

            toneMapped: false

        });


        const edgeLines = new THREE.LineSegments(
            edgeGeometry,
            edgeMaterial
        );


        edgeLines.name = "TopologyEdgeOverlay";

        edgeLines.visible = edgesEnabled;

        edgeLines.renderOrder = 10;

        edgeLines.frustumCulled = false;


        // Attach as a child so it follows the mesh transform.

        object.add(edgeLines);


        const edgePosition = edgeGeometry.getAttribute("position");

        if (edgePosition) {

            totalEdges += Math.floor(
                edgePosition.count / 2
            );

        }


        /* =================================
           VERTEX POINTS
        ================================= */

        const vertexMaterial = new THREE.PointsMaterial({

            color: preset.vertexColor,

            size: Math.max(modelScale * 0.009, 0.003),

            sizeAttenuation: true,

            transparent: true,

            opacity: 1,

            depthTest: true,

            depthWrite: false,

            toneMapped: false

        });


        // Reuse the original geometry.
        // The Points object gets its own material only.

        const vertexPoints = new THREE.Points(
            object.geometry,
            vertexMaterial
        );


        vertexPoints.name = "TopologyVertexOverlay";

        vertexPoints.visible = verticesEnabled;

        vertexPoints.renderOrder = 11;

        vertexPoints.frustumCulled = false;


        object.add(vertexPoints);


        topologyOverlays.push({

            mesh: object,

            edgeLines,

            edgeGeometry,

            edgeMaterial,

            vertexPoints,

            vertexMaterial

        });

    });


    return totalEdges;

}


/* =========================================
   UPDATE TOPOLOGY VISIBILITY
========================================= */

function updateTopologyVisibility() {

    topologyOverlays.forEach((overlay) => {

        overlay.edgeLines.visible = edgesEnabled;

        overlay.vertexPoints.visible = verticesEnabled;

    });


    edgeOverlayButton.setAttribute(
        "aria-pressed",
        String(edgesEnabled)
    );

    vertexOverlayButton.setAttribute(
        "aria-pressed",
        String(verticesEnabled)
    );


    // Only edge overlays need depth bias.

    if (edgesEnabled) {

        restoreMaterialDepthBias();

        applyMaterialDepthBias();

    } else {

        restoreMaterialDepthBias();

    }

}


/* =========================================
   TOGGLE EDGE OVERLAY
========================================= */

function toggleEdgeOverlay() {

    edgesEnabled = !edgesEnabled;

    updateTopologyVisibility();

}


/* =========================================
   TOGGLE VERTICES
========================================= */

function toggleVertexOverlay() {

    verticesEnabled = !verticesEnabled;

    updateTopologyVisibility();

}


edgeOverlayButton.addEventListener(
    "click",
    toggleEdgeOverlay
);


vertexOverlayButton.addEventListener(
    "click",
    toggleVertexOverlay
);


/* =========================================
   CLEAR TOPOLOGY OVERLAYS
========================================= */

function clearTopologyOverlays() {

    topologyOverlays.forEach((overlay) => {

        // Remove children from their mesh.

        overlay.mesh.remove(overlay.edgeLines);

        overlay.mesh.remove(overlay.vertexPoints);


        // Edge geometry is separate.

        overlay.edgeGeometry.dispose();

        overlay.edgeMaterial.dispose();


        // Vertex points share the original mesh geometry.
        // Do not dispose that shared geometry here.

        overlay.vertexMaterial.dispose();

    });


    topologyOverlays = [];

}


/* =========================================
   PREVIEW MATERIAL CLEANUP
========================================= */

function clearPreviewMaterials() {

    previewMaterials.forEach((material) => {

        material.dispose();

    });

    previewMaterials = [];

}


/* =========================================
   DISPOSE CURRENT MODEL
========================================= */

function disposeCurrentModel() {

    if (!currentModelRoot) {
        return;
    }


    // Restore the original material depth settings.

    restoreMaterialDepthBias();


    // Remove generated topology helpers first.

    clearTopologyOverlays();


    // Restore resources.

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


    clearPreviewMaterials();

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

        if (object.geometry && !disposedGeometries.has(object.geometry)) {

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

function collectModelStatistics(root, edgeCount) {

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


        // Respect drawRange when provided.

        const totalElements = index
            ? index.count
            : (position ? position.count : 0);

        const drawCount = geometry.drawRange.count === Infinity
            ? totalElements
            : Math.min(
                geometry.drawRange.count,
                totalElements
            );


        if (index) {

            triangles += Math.floor(drawCount / 3);

        } else if (position) {

            triangles += Math.floor(drawCount / 3);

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

        edges: edgeCount,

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

    edgeCountElement.textContent =
        formatter.format(stats.edges);

    materialCountElement.textContent =
        formatter.format(stats.materials);

}


function resetStatistics() {

    meshCountElement.textContent = "—";

    vertexCountElement.textContent = "—";

    triangleCountElement.textContent = "—";

    edgeCountElement.textContent = "—";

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


    // Position floor beneath the model.

    stageFloor.position.y =
        -(size.y / 2) - largestDimension * 0.025;

    stageFloor.scale.set(
        largestDimension * 15,
        largestDimension * 15,
        1
    );

    stageFloor.visible = true;


    // Camera distance.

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


    return largestDimension;

}


/* =========================================
   DISPLAY MODES
========================================= */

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


    // Remove material offset before replacing materials.

    restoreMaterialDepthBias();


    // Restore original materials before clearing previews.

    currentModelRoot.traverse((object) => {

        if (object.isMesh) {

            object.material = originalMaterials.get(object);

        }

    });


    clearPreviewMaterials();


    currentModelRoot.traverse((object) => {

        if (!object.isMesh) {
            return;
        }


        const originalMaterial = originalMaterials.get(object);


        /* SOLID */

        if (mode === "solid") {

            object.material = originalMaterial;

            return;

        }


        /* FULL WIREFRAME */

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


        /* CLAY */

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


    // Reapply depth offset if edges are still enabled.

    if (edgesEnabled) {

        applyMaterialDepthBias();

    }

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


        // Remove previous model.

        disposeCurrentModel();


        const root = gltf.scene;


        const initialStats = collectModelStatistics(
            root,
            0
        );

        if (initialStats.meshes === 0) {

            disposeUnusedModel(root);

            throw new Error(
                "The GLB file contains no mesh geometry."
            );

        }


        // Preserve original materials.

        originalMaterials.clear();

        root.traverse((object) => {

            if (object.isMesh) {

                originalMaterials.set(
                    object,
                    object.material
                );

            }

        });


        // Configure texture filtering and shadow behavior.

        configureModelRendering(root);


        // Add model to the scene.

        currentModelRoot = root;

        scene.add(currentModelRoot);


        // Frame the model and position lighting.

        const modelScale = frameModel(currentModelRoot);


        // Generate wireframe edges and vertex markers.

        const edgeCount = createTopologyOverlays(
            currentModelRoot,
            modelScale
        );


        // Apply current shading mode.

        applyDisplayMode(currentDisplayMode);


        // Apply current topology visibility.

        updateTopologyVisibility();


        // Final geometry statistics.

        const stats = collectModelStatistics(
            currentModelRoot,
            edgeCount
        );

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
   RESET TOPOLOGY BUTTONS
========================================= */

function resetTopologyControls() {

    edgesEnabled = false;

    verticesEnabled = false;


    edgeOverlayButton.setAttribute(
        "aria-pressed",
        "false"
    );

    vertexOverlayButton.setAttribute(
        "aria-pressed",
        "false"
    );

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


    // Start with solid shading.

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


    // Reset topology display for a newly opened model.

    resetTopologyControls();


    // Reset automatic rotation.

    autoRotateEnabled = false;

    autoRotateButton.setAttribute(
        "aria-pressed",
        "false"
    );


    // Preserve the selected studio preset.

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


    // Invalidate any model being loaded.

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
   SHADING MODE BUTTONS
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


    // Escape closes the viewer.

    if (event.key === "Escape") {

        event.preventDefault();

        closeModelViewer();

        return;

    }


    // Left arrow moves to the previous model.

    if (event.key === "ArrowLeft") {

        event.preventDefault();

        switchModel(-1);

        return;

    }


    // Right arrow moves to the next model.

    if (event.key === "ArrowRight") {

        event.preventDefault();

        switchModel(1);

        return;

    }


    // Keep keyboard focus inside the modal.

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

// Set initial studio appearance.

applyStudioPreset("softbox");
