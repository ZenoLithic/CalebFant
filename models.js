
/* =========================================
   3D ARTWORK PAGE
   Caleb Fant Portfolio
   Gallery + Three.js Model Inspector
========================================= */

"use strict";


/* =========================================
   MODEL CATALOG
   Edit these entries as you add your models.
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
   DOM REFERENCES
========================================= */

const modelGrid = document.getElementById("model-grid");

const searchInput = document.getElementById("model-search");

const modelCount = document.getElementById("model-count");

const noResults = document.getElementById("no-results");


/* VIEWER */

const viewer = document.getElementById("model-viewer");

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

const previousButton = document.getElementById("viewer-previous");

const nextButton = document.getElementById("viewer-next");

const closeButton = document.getElementById("viewer-close");

const autoRotateButton = document.getElementById(
    "viewer-auto-rotate"
);

const modeButtons = Array.from(
    document.querySelectorAll("[data-view-mode]")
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

let OrbitControls = null;

let GLTFLoader = null;

let scene = null;

let camera = null;

let renderer = null;

let controls = null;

let gltfLoader = null;

let currentModelRoot = null;

let originalMaterials = new Map();

let previewMaterials = [];

let currentDisplayMode = "solid";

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


    // Visual container.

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


    // Placeholder when a thumbnail is missing.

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


    // Open viewer.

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
   Runs only when the first model is opened.
========================================= */

async function initializeThree() {

    if (renderer) {
        return;
    }


    // Prevent multiple simultaneous initializations.

    if (!initializationPromise) {

        initializationPromise = (async () => {


            // Load Three.js and required add-ons.

            const [

                threeModule,

                controlsModule,

                loaderModule

            ] = await Promise.all([

                import("three"),

                import(
                    "three/addons/controls/OrbitControls.js"
                ),

                import(
                    "three/addons/loaders/GLTFLoader.js"
                )

            ]);


            THREE = threeModule;

            OrbitControls = controlsModule.OrbitControls;

            GLTFLoader = loaderModule.GLTFLoader;


            // Scene.

            scene = new THREE.Scene();

            scene.background = new THREE.Color(0xe9e9e5);


            // Camera.

            camera = new THREE.PerspectiveCamera(
                38,
                1,
                0.01,
                1000
            );

            camera.position.set(4, 3, 5);


            // Renderer.

            renderer = new THREE.WebGLRenderer({

                antialias: true,

                alpha: false,

                powerPreference: "high-performance"

            });

            renderer.setPixelRatio(
                Math.min(window.devicePixelRatio || 1, 1.75)
            );

            renderer.outputColorSpace = THREE.SRGBColorSpace;

            renderer.toneMapping = THREE.ACESFilmicToneMapping;

            renderer.toneMappingExposure = 1;


            viewerContainer.replaceChildren(
                renderer.domElement
            );


            // Camera controls.

            controls = new OrbitControls(
                camera,
                renderer.domElement
            );

            controls.enableDamping = true;

            controls.dampingFactor = 0.06;

            controls.enablePan = true;

            controls.enableZoom = true;

            controls.autoRotate = autoRotateEnabled;

            controls.autoRotateSpeed = 2;


            // Lighting.

            const hemisphereLight = new THREE.HemisphereLight(
                0xffffff,
                0x777777,
                2
            );

            scene.add(hemisphereLight);


            const keyLight = new THREE.DirectionalLight(
                0xffffff,
                3
            );

            keyLight.position.set(5, 8, 5);

            scene.add(keyLight);


            const fillLight = new THREE.DirectionalLight(
                0xffe1c4,
                1.2
            );

            fillLight.position.set(-5, 2, -4);

            scene.add(fillLight);


            // Model loader.

            gltfLoader = new GLTFLoader();


            // Resize handling.

            resizeObserver = new ResizeObserver(() => {

                resizeRenderer();

            });

            resizeObserver.observe(viewerContainer);

            window.addEventListener(
                "resize",
                resizeRenderer
            );


            resizeRenderer();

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


        // Dispose the original materials.

        const originalMaterial = originalMaterials.get(object);

        disposeMaterialResources(
            originalMaterial,
            disposedMaterials,
            disposedTextures
        );

    });


    // Dispose generated clay / wireframe materials.

    previewMaterials.forEach((material) => {

        disposeMaterialResources(
            material,
            disposedMaterials,
            disposedTextures
        );

    });


    previewMaterials = [];

    originalMaterials.clear();

    currentModelRoot = null;

}


/* =========================================
   DISPOSE UNUSED MODEL
   Handles outdated asynchronous loads.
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
   CAMERA FRAMING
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


    // Center the model around the world origin.

    root.position.sub(center);

    root.updateMatrixWorld(true);


    const largestDimension = Math.max(
        size.x,
        size.y,
        size.z,
        0.01
    );


    // Calculate camera distance.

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


    // Center orbit controls on the model.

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


    // Update buttons even when the model is loading.

    modeButtons.forEach((button) => {

        const isActive = button.dataset.viewMode === mode;

        button.classList.toggle(
            "is-active",
            isActive
        );

        button.setAttribute(
            "aria-pressed",
            String(isActive)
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


        // Restore the original GLB materials.

        if (mode === "solid") {

            object.material = originalMaterial;

            return;

        }


        // Generate a wireframe material.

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


        // Generate a neutral clay material.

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


        // Initialize Three.js if this is the first model.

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


        // Load the GLB model.

        const gltf = await gltfLoader.loadAsync(
            model.file
        );


        // The user may have selected another model while loading.

        if (
            requestId !== currentLoadId ||
            !viewerIsOpen
        ) {

            disposeUnusedModel(gltf.scene);

            return;

        }


        // Remove the previous model before adding the new one.

        disposeCurrentModel();


        const root = gltf.scene;


        const stats = collectModelStatistics(root);

        if (stats.meshes === 0) {

            disposeUnusedModel(root);

            throw new Error(
                "The GLB file contains no mesh geometry."
            );

        }


        // Keep original material references.

        originalMaterials.clear();

        root.traverse((object) => {

            if (object.isMesh) {

                originalMaterials.set(
                    object,
                    object.material
                );

            }

        });


        // Add model to the scene and frame it.

        currentModelRoot = root;

        scene.add(currentModelRoot);

        frameModel(currentModelRoot);


        // Apply selected display mode.

        applyDisplayMode(currentDisplayMode);


        // Display statistics.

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


    // IMPORTANT:
    // Set this BEFORE awaiting Three.js initialization.
    // loadModel() checks viewerIsOpen after initialization.

    viewerIsOpen = true;


    updateViewerInformation(model);


    // Restore the default display mode.

    currentDisplayMode = "solid";

    modeButtons.forEach((button) => {

        const active = button.dataset.viewMode === "solid";

        button.classList.toggle("is-active", active);

        button.setAttribute(
            "aria-pressed",
            String(active)
        );

    });


    // Reset auto-rotation for each newly opened model.

    autoRotateEnabled = false;

    autoRotateButton.setAttribute(
        "aria-pressed",
        "false"
    );


    closeButton.focus();


    // Begin model loading.

    await loadModel(model);

}


/* =========================================
   CLOSE VIEWER
========================================= */

function closeModelViewer() {

    if (viewer.hidden) {
        return;
    }


    // Invalidate any model currently being loaded.

    currentLoadId++;


    // Stop rendering.

    stopRenderLoop();

    viewer.hidden = true;

    viewer.setAttribute("aria-hidden", "true");

    document.body.classList.remove("modal-open");


    // Release GPU resources.

    disposeCurrentModel();

    resetStatistics();

    viewerLoading.hidden = true;

    viewerError.hidden = true;


    activeModel = null;


    // Return focus to the card.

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


closeButton.addEventListener("click", closeModelViewer);


/* =========================================
   DISPLAY MODE BUTTONS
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


    if (renderer) {

        renderer.dispose();

    }

});


/* =========================================
   INITIALIZE GALLERY
========================================= */

renderGallery(modelCatalog);
