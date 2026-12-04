
/* =========================================
   MY FANTASY PET SHOP
   PAGE INTERACTIONS
========================================= */

document.addEventListener("DOMContentLoaded", () => {


    /* =====================================
       COVER IMAGE FALLBACK
    ====================================== */

    const cover = document.querySelector(".mfps-cover");

    const coverImage = document.querySelector(
        ".mfps-cover-image"
    );


    function markCoverMissing() {

        cover?.classList.add("is-missing");

    }


    if (coverImage) {

        coverImage.addEventListener(
            "error",
            markCoverMissing
        );

        if (
            coverImage.complete &&
            coverImage.naturalWidth === 0
        ) {

            markCoverMissing();

        }

    }



    /* =====================================
       MODAL UTILITIES
    ====================================== */

    const detailModal = document.querySelector(
        "#mfps-detail-modal"
    );

    const lightbox = document.querySelector(
        "#mfps-lightbox"
    );


    function updateBodyLock() {

        const detailOpen =
            detailModal?.classList.contains("is-open");

        const lightboxOpen =
            lightbox?.classList.contains("is-open");

        document.body.classList.toggle(
            "mfps-modal-open",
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

            // Exclude the backdrop from keyboard navigation.

            if (
                element.classList.contains("mfps-detail-backdrop") ||
                element.classList.contains("mfps-lightbox-backdrop")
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



    /* =====================================
       DEVELOPMENT DETAIL MODALS
    ====================================== */

    const detailCards = document.querySelectorAll(
        ".mfps-contribution-trigger"
    );

    const detailDialog = document.querySelector(
        ".mfps-detail-dialog"
    );

    const detailViews = document.querySelectorAll(
        ".mfps-detail-view"
    );

    const detailCloseButtons = document.querySelectorAll(
        "[data-detail-close]"
    );

    const detailCloseButton = document.querySelector(
        ".mfps-detail-close"
    );


    let detailLastFocused = null;


    function openDetail(card) {

        if (!detailModal) {
            return;
        }


        const target = card.dataset.detailTarget;

        let selectedView = null;


        // Hide all detail panels except the selected one.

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
                `No development record found for "${target}".`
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


        // Always start at the top of the selected record.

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


        // Return focus to the card that opened the modal.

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

        button.addEventListener(
            "click",
            closeDetail
        );

    });



    /* =====================================
       GALLERY IMAGE FALLBACKS
    ====================================== */

    const imageTriggers = Array.from(
        document.querySelectorAll(".mfps-image-trigger")
    );


    function markImageMissing(item) {

        item.classList.add("is-missing");

        item.setAttribute(
            "aria-label",
            "Screenshot not yet added"
        );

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

        if (
            image.complete &&
            image.naturalWidth === 0
        ) {

            markImageMissing(item);

        }

    });



    /* =====================================
       FULLSCREEN IMAGE VIEWER
    ====================================== */

    const lightboxImage = document.querySelector(
        "#mfps-lightbox-image"
    );

    const lightboxCaption = document.querySelector(
        "#mfps-lightbox-caption"
    );

    const lightboxCounter = document.querySelector(
        "#mfps-lightbox-counter"
    );

    const lightboxCloseButtons = document.querySelectorAll(
        "[data-lightbox-close]"
    );

    const previousButton = document.querySelector(
        ".mfps-lightbox-previous"
    );

    const nextButton = document.querySelector(
        ".mfps-lightbox-next"
    );


    let lightboxItems = [];

    let activeGallery = null;

    let currentIndex = 0;

    let lightboxLastFocused = null;



    /* =====================================
       GET VALID GALLERY IMAGES
    ====================================== */

    function getValidImages(gallery) {

        if (!gallery) {
            return [];
        }


        return Array.from(
            gallery.querySelectorAll(".mfps-image-trigger")
        ).filter(item => {

            const image = item.querySelector("img");

            return (
                image !== null &&
                !item.classList.contains("is-missing") &&
                !item.disabled
            );

        });

    }



    /* =====================================
       DISPLAY A SELECTED IMAGE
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


            // Set the selected image.

            lightboxImage.src =
                sourceImage.currentSrc || sourceImage.src;

            lightboxImage.alt = sourceImage.alt;


            // Set its archive caption.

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


            // Replay the image entrance animation.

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


        /*
         * Identify which gallery the clicked image belongs to.
         *
         * This supports both:
         * - The main project gallery
         * - The creature showcase gallery inside the detail modal
         *
         * Each gallery gets its own independent image navigation.
         */

        activeGallery = trigger.closest(
            ".mfps-gallery, .mfps-detail-gallery"
        );


        lightboxItems = getValidImages(activeGallery);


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
                ".mfps-lightbox-close"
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

        button.addEventListener(
            "click",
            closeLightbox
        );

    });



    /* =====================================
       HANDLE IMAGE LOADING ERRORS
    ====================================== */

    lightboxImage?.addEventListener("error", () => {

        const failedItem =
            lightboxItems[currentIndex];

        if (!failedItem) {
            return;
        }


        markImageMissing(failedItem);


        // Rebuild the current gallery's valid image collection.

        lightboxItems = getValidImages(activeGallery);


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
