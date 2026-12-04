
/* =========================================
   PRESSURE PROTOCOL
   PAGE EFFECTS AND INTERACTIONS
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );


    /* =====================================
       SUBTLE OPENING STATIC
    ====================================== */

    const intro = document.querySelector(".pp-intro");
    const canvas = document.querySelector(".pp-intro-static");

    if (reducedMotion.matches) {

        intro?.remove();

    } else if (intro && canvas) {

        const context = canvas.getContext("2d", {
            alpha: false
        });

        if (context) {

            const width = 320;
            const height = 180;

            canvas.width = width;
            canvas.height = height;

            const imageData = context.createImageData(
                width,
                height
            );

            const pixels = imageData.data;


            function drawStatic() {

                for (let i = 0; i < pixels.length; i += 4) {

                    const value = Math.random() * 255 | 0;

                    pixels[i] = value;
                    pixels[i + 1] = value;
                    pixels[i + 2] = value;
                    pixels[i + 3] = 255;

                }

                context.putImageData(imageData, 0, 0);

                for (let i = 0; i < 2; i++) {

                    const y = Math.random() * height | 0;

                    context.fillStyle =
                        Math.random() > 0.5
                            ? "rgba(255,255,255,0.08)"
                            : "rgba(0,0,0,0.10)";

                    context.fillRect(0, y, width, 1);

                }

            }


            const duration = 1100;
            let startTime = null;


            function animateStatic(timestamp) {

                if (startTime === null) {
                    startTime = timestamp;
                }

                drawStatic();

                if (timestamp - startTime < duration) {
                    requestAnimationFrame(animateStatic);
                }

            }

            requestAnimationFrame(animateStatic);

        }


        intro.addEventListener("animationend", event => {

            if (event.animationName === "pp-intro-fade") {
                intro.remove();
            }

        });

    } else if (intro) {

        intro.remove();

    }



    /* =====================================
       MODAL UTILITIES
    ====================================== */

    const detailModal = document.querySelector(
        "#pp-detail-modal"
    );

    const lightbox = document.querySelector(
        "#pp-lightbox"
    );


    function updateBodyLock() {

        const detailOpen =
            detailModal?.classList.contains("is-open");

        const lightboxOpen =
            lightbox?.classList.contains("is-open");

        document.body.classList.toggle(
            "pp-modal-open",
            Boolean(detailOpen || lightboxOpen)
        );

    }


    function trapFocus(modal, event) {

        if (event.key !== "Tab") {
            return;
        }

        const focusableElements = Array.from(
            modal.querySelectorAll(
                'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
            )
        ).filter(element => {

            // Do not include the full-screen backdrop in focus navigation.

            if (
                element.classList.contains("pp-detail-backdrop") ||
                element.classList.contains("pp-lightbox-backdrop")
            ) {
                return false;
            }

            return element.offsetParent !== null;

        });

        if (focusableElements.length === 0) {
            event.preventDefault();
            return;
        }

        const firstElement = focusableElements[0];

        const lastElement = focusableElements[
            focusableElements.length - 1
        ];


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



    /* =====================================
       IMAGE FALLBACK HANDLING
    ====================================== */

    const imageTriggers = Array.from(
        document.querySelectorAll(".pp-image-trigger")
    );


    function markImageMissing(item) {

        item.classList.add("is-missing");

        if (item.classList.contains("pp-pipeline-visual")) {

            item.setAttribute(
                "aria-label",
                "Screenshot not yet added"
            );

        }

    }


    imageTriggers.forEach(item => {

        const image = item.querySelector("img");

        if (!image) {

            markImageMissing(item);
            return;

        }


        image.addEventListener("error", () => {

            markImageMissing(item);

        });


        // Detect images that failed before the event listener was attached.

        if (image.complete && image.naturalWidth === 0) {

            markImageMissing(item);

        }

    });



    /* =====================================
       DEVELOPMENT DETAIL PANELS
    ====================================== */

    const detailCards = document.querySelectorAll(
        ".pp-contribution-trigger"
    );

    const detailDialog = document.querySelector(
        ".pp-detail-dialog"
    );

    const detailViews = document.querySelectorAll(
        ".pp-detail-view"
    );

    const detailCloseButtons = document.querySelectorAll(
        "[data-detail-close]"
    );

    const detailCloseButton = document.querySelector(
        ".pp-detail-close"
    );

    let detailLastFocused = null;


    function openDetail(card) {

        if (!detailModal) {
            return;
        }

        const target = card.dataset.detailTarget;

        let selectedView = null;


        // Hide all panels except the selected one.

        detailViews.forEach(view => {

            const isSelected =
                view.dataset.detailView === target;

            view.hidden = !isSelected;

            if (isSelected) {
                selectedView = view;
            }

        });


        if (!selectedView) {

            console.warn(
                `No development panel found for: ${target}`
            );

            return;

        }


        // Update the accessible dialog title.

        const heading = selectedView.querySelector("h2");

        if (heading) {

            detailDialog?.setAttribute(
                "aria-labelledby",
                heading.id
            );

        }


        detailLastFocused = card;

        detailModal.classList.add("is-open");

        detailModal.setAttribute(
            "aria-hidden",
            "false"
        );


        // Start each panel at the top.

        if (detailDialog) {
            detailDialog.scrollTop = 0;
        }


        updateBodyLock();


        requestAnimationFrame(() => {

            detailCloseButton?.focus();

        });

    }



    function closeDetail() {

        if (
            !detailModal ||
            !detailModal.classList.contains("is-open")
        ) {
            return;
        }

        detailModal.classList.remove("is-open");

        detailModal.setAttribute(
            "aria-hidden",
            "true"
        );

        updateBodyLock();


        // Restore focus to the card that opened the panel.

        if (
            detailLastFocused &&
            document.contains(detailLastFocused)
        ) {

            detailLastFocused.focus();

        }

    }



    detailCards.forEach(card => {

        card.addEventListener("click", () => {

            openDetail(card);

        });

    });



    detailCloseButtons.forEach(button => {

        button.addEventListener("click", closeDetail);

    });



    /* =====================================
       FULLSCREEN IMAGE VIEWER
    ====================================== */

    const lightboxImage = document.querySelector(
        "#pp-lightbox-image"
    );

    const lightboxCaption = document.querySelector(
        "#pp-lightbox-caption"
    );

    const lightboxCounter = document.querySelector(
        "#pp-lightbox-counter"
    );

    const lightboxCloseButtons = document.querySelectorAll(
        "[data-lightbox-close]"
    );

    const previousButton = document.querySelector(
        ".pp-lightbox-previous"
    );

    const nextButton = document.querySelector(
        ".pp-lightbox-next"
    );


    let lightboxItems = [];
    let activeGallery = null;

    let currentIndex = 0;
    let lightboxLastFocused = null;


    /* Get only valid images from the current gallery. */

    function getValidImageItems(gallery) {

        if (!gallery) {
            return [];
        }

        return Array.from(
            gallery.querySelectorAll(".pp-image-trigger")
        ).filter(item => {

            return (
                !item.classList.contains("is-missing") &&
                !item.disabled &&
                item.querySelector("img") !== null
            );

        });

    }



    /* =====================================
       DISPLAY SELECTED IMAGE
    ====================================== */

    function showImage(index) {

        if (
            !lightboxImage ||
            !lightboxCaption ||
            !lightboxCounter ||
            lightboxItems.length === 0
        ) {

            return false;

        }


        let attempts = 0;


        // Wrap around the image collection.

        while (attempts < lightboxItems.length) {

            currentIndex =
                (index + lightboxItems.length) %
                lightboxItems.length;


            const selectedItem =
                lightboxItems[currentIndex];

            const sourceImage =
                selectedItem.querySelector("img");


            if (
                !sourceImage ||
                selectedItem.classList.contains("is-missing")
            ) {

                index++;
                attempts++;

                continue;

            }


            // Use the source image from the selected gallery.

            lightboxImage.src =
                sourceImage.currentSrc || sourceImage.src;

            lightboxImage.alt = sourceImage.alt;


            // Show its individual archive caption.

            lightboxCaption.textContent =
                selectedItem.dataset.caption ||
                "PROJECT IMAGE";


            // Update the image counter.

            const currentNumber = String(
                currentIndex + 1
            ).padStart(2, "0");

            const totalNumber = String(
                lightboxItems.length
            ).padStart(2, "0");


            lightboxCounter.textContent =
                `${currentNumber} / ${totalNumber}`;


            // Replay the subtle image entrance animation.

            lightboxImage.style.animation = "none";

            requestAnimationFrame(() => {

                lightboxImage.style.animation = "";

            });

            return true;

        }

        return false;

    }



    /* =====================================
       OPEN IMAGE VIEWER
    ====================================== */

    function openLightbox(trigger) {

        if (!lightbox || !trigger) {
            return;
        }


        // Keep navigation within the gallery that was clicked.

        activeGallery = trigger.closest(
            ".pp-gallery, .pp-pipeline-gallery"
        );

        lightboxItems = getValidImageItems(activeGallery);


        const index = lightboxItems.indexOf(trigger);

        if (index === -1) {
            return;
        }


        lightboxLastFocused = trigger;


        if (!showImage(index)) {
            return;
        }


        lightbox.classList.add("is-open");

        lightbox.setAttribute(
            "aria-hidden",
            "false"
        );

        updateBodyLock();


        requestAnimationFrame(() => {

            lightbox.querySelector(
                ".pp-lightbox-close"
            )?.focus();

        });

    }



    /* =====================================
       CLOSE IMAGE VIEWER
    ====================================== */

    function closeLightbox() {

        if (
            !lightbox ||
            !lightbox.classList.contains("is-open")
        ) {
            return;
        }

        lightbox.classList.remove("is-open");

        lightbox.setAttribute(
            "aria-hidden",
            "true"
        );

        updateBodyLock();


        // Restore focus to the image that opened the viewer.

        if (
            lightboxLastFocused &&
            document.contains(lightboxLastFocused)
        ) {

            lightboxLastFocused.focus();

        }

    }



    /* =====================================
       IMAGE NAVIGATION
    ====================================== */

    function showPrevious() {

        showImage(currentIndex - 1);

    }


    function showNext() {

        showImage(currentIndex + 1);

    }



    /* =====================================
       IMAGE CLICK EVENTS
    ====================================== */

    imageTriggers.forEach(item => {

        item.addEventListener("click", () => {

            if (item.classList.contains("is-missing")) {
                return;
            }

            openLightbox(item);

        });

    });



    /* =====================================
       VIEWER BUTTON EVENTS
    ====================================== */

    previousButton?.addEventListener(
        "click",
        showPrevious
    );

    nextButton?.addEventListener(
        "click",
        showNext
    );


    lightboxCloseButtons.forEach(button => {

        button.addEventListener("click", closeLightbox);

    });



    /* =====================================
       HANDLE IMAGE LOADING ERRORS
    ====================================== */

    lightboxImage?.addEventListener("error", () => {

        const failedItem = lightboxItems[currentIndex];

        if (!failedItem) {
            return;
        }


        markImageMissing(failedItem);


        // Rebuild the current gallery's valid image collection.

        lightboxItems = getValidImageItems(activeGallery);


        if (lightboxItems.length > 0) {

            const nextIndex = Math.min(
                currentIndex,
                lightboxItems.length - 1
            );

            showImage(nextIndex);

        } else {

            closeLightbox();

        }

    });



    /* =====================================
       KEYBOARD CONTROLS
    ====================================== */

    document.addEventListener("keydown", event => {

        const detailIsOpen =
            detailModal?.classList.contains("is-open");

        const lightboxIsOpen =
            lightbox?.classList.contains("is-open");


        // IMAGE VIEWER CONTROLS

        if (lightboxIsOpen) {

            if (event.key === "Escape") {

                event.preventDefault();

                closeLightbox();

            } else if (event.key === "ArrowLeft") {

                event.preventDefault();

                showPrevious();

            } else if (event.key === "ArrowRight") {

                event.preventDefault();

                showNext();

            } else {

                trapFocus(lightbox, event);

            }

            return;

        }


        // DEVELOPMENT DETAIL CONTROLS

        if (detailIsOpen) {

            if (event.key === "Escape") {

                event.preventDefault();

                closeDetail();

            } else {

                trapFocus(detailModal, event);

            }

        }

    });

});
