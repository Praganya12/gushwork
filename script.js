/**
 * ============================================
 * SCRIPT.JS - Mangalam HDPE Pipes
 * Interactive functionality including:
 * - Sticky header with scroll detection
 * - Image carousel with zoom on hover
 * - FAQ accordion
 * - Modal dialogs
 * - Process tabs
 * - Mobile navigation
 * ============================================
 */

(function () {
    "use strict";

    // ==========================================
    // DOM Element References
    // ==========================================
    const stickyBar = document.getElementById("stickyProductBar");
    const menuBtn = document.getElementById("menuBtn");
    const mobileNav = document.getElementById("mobileNav");
    const carousel = document.getElementById("carousel");
    const carouselLeft = document.getElementById("carouselLeft");
    const carouselRight = document.getElementById("carouselRight");
    const heroMainImage = document.getElementById("heroMainImage");
    const thumbRow = document.getElementById("thumbRow");

    // Hero image gallery data
    const heroImages = [
        "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=600&h=600&fit=crop",
        "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=600&h=600&fit=crop",
        "https://images.unsplash.com/photo-1587293852726-70cdb56c2866?w=600&h=600&fit=crop",
        "https://images.unsplash.com/photo-1590959651373-a3db0f38a961?w=600&h=600&fit=crop",
        "https://images.unsplash.com/photo-1565043589221-1a6fd9ae45c7?w=600&h=600&fit=crop",
        "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=600&h=600&fit=crop"
    ];
    let currentHeroIndex = 0;

    // ==========================================
    // 1. STICKY HEADER - Appears on scroll
    // ==========================================
    let lastScrollY = 0;
    let ticking = false;

    function handleStickyBar() {
        const scrollY = window.scrollY;
        const triggerPoint = window.innerHeight * 0.6;

        if (scrollY > triggerPoint && scrollY > lastScrollY) {
            // Scrolling down past fold - show sticky bar
            stickyBar.classList.add("active");
            stickyBar.setAttribute("aria-hidden", "false");
        } else if (scrollY < triggerPoint) {
            // Scrolled back up above fold - hide sticky bar
            stickyBar.classList.remove("active");
            stickyBar.setAttribute("aria-hidden", "true");
        }

        lastScrollY = scrollY;
        ticking = false;
    }

    if (stickyBar) {
        window.addEventListener("scroll", function () {
            if (!ticking) {
                window.requestAnimationFrame(handleStickyBar);
                ticking = true;
            }
        });
    }

    // ==========================================
    // 2. MOBILE NAVIGATION TOGGLE
    // ==========================================
    if (menuBtn && mobileNav) {
        menuBtn.addEventListener("click", function () {
            const isOpen = mobileNav.classList.toggle("show");
            menuBtn.setAttribute("aria-expanded", isOpen);
        });

        // Close mobile nav when clicking a link
        mobileNav.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                mobileNav.classList.remove("show");
                menuBtn.setAttribute("aria-expanded", "false");
            });
        });
    }

    // ==========================================
    // 3. HERO IMAGE GALLERY WITH ZOOM
    // ==========================================

    /**
     * Updates the main hero image and active thumbnail
     * @param {number} index - Index of the image to display
     */
    function updateHeroImage(index) {
        if (index < 0) index = heroImages.length - 1;
        if (index >= heroImages.length) index = 0;
        currentHeroIndex = index;

        if (heroMainImage) {
            heroMainImage.src = heroImages[index];
        }

        // Update zoomed image immediately
        var zoomResultImg = document.getElementById("zoomResultImg");
        if (zoomResultImg) {
            zoomResultImg.src = heroImages[index];
        }

        // Update active thumbnail
        if (thumbRow) {
            thumbRow.querySelectorAll(".thumb").forEach(function (thumb, i) {
                thumb.classList.toggle("active", i === index);
            });
        }
    }

    // Preload all hero images to avoid flicker
    heroImages.forEach(function (src) {
        var img = new Image();
        img.src = src;
    });

    // Thumbnail click handlers
    if (thumbRow) {
        thumbRow.querySelectorAll(".thumb").forEach(function (thumb) {
            thumb.addEventListener("click", function () {
                const index = parseInt(this.dataset.index, 10);
                updateHeroImage(index);
            });
        });
    }

    // Hero slide buttons
    var heroSlideLeft = document.getElementById("heroSlideLeft");
    var heroSlideRight = document.getElementById("heroSlideRight");

    if (heroSlideLeft) {
        heroSlideLeft.addEventListener("click", function () {
            updateHeroImage(currentHeroIndex - 1);
        });
    }

    if (heroSlideRight) {
        heroSlideRight.addEventListener("click", function () {
            updateHeroImage(currentHeroIndex + 1);
        });
    }

    // Hero image zoom on hover
    var heroImageWrap = document.getElementById("heroImageWrap");
    var zoomLens = document.getElementById("zoomLens");
    var zoomResult = document.getElementById("zoomResult");
    var zoomResultImg = document.getElementById("zoomResultImg");

    if (heroImageWrap && zoomLens && zoomResult && zoomResultImg && heroMainImage) {
        heroImageWrap.addEventListener("mouseenter", function () {
            zoomResult.style.display = "block";
            zoomResultImg.src = heroMainImage.src;
        });

        heroImageWrap.addEventListener("mouseleave", function () {
            zoomResult.style.display = "none";
            zoomLens.style.opacity = "0";
        });

        heroImageWrap.addEventListener("mousemove", function (e) {
            var rect = heroImageWrap.getBoundingClientRect();
            var x = ((e.clientX - rect.left) / rect.width) * 100;
            var y = ((e.clientY - rect.top) / rect.height) * 100;

            zoomLens.style.left = (e.clientX - rect.left - 70) + "px";
            zoomLens.style.top = (e.clientY - rect.top - 70) + "px";
            zoomLens.style.opacity = "1";

            zoomResultImg.style.transformOrigin = x + "% " + y + "%";
        });
    }



    // ==========================================
    // 4. CAROUSEL WITH ZOOM PREVIEW
    // ==========================================

    // Carousel scroll navigation
    if (carousel && carouselLeft && carouselRight) {
        var scrollAmount = 320;

        carouselLeft.addEventListener("click", function () {
            carousel.scrollBy({ left: -scrollAmount, behavior: "smooth" });
        });

        carouselRight.addEventListener("click", function () {
            carousel.scrollBy({ left: scrollAmount, behavior: "smooth" });
        });
    }

    // Carousel zoom preview on hover
    if (carousel) {
        var carouselCards = carousel.querySelectorAll(".carousel-card");

        carouselCards.forEach(function (card) {
            // Create zoom panel per card
            var panel = document.createElement("div");
            panel.className = "carousel-zoom-panel";
            var panelImg = document.createElement("img");
            panelImg.alt = "Zoomed preview";
            panel.appendChild(panelImg);
            card.appendChild(panel);

            card.addEventListener("mouseenter", function () {
                var img = card.querySelector("img:not(.carousel-zoom-panel img)");
                if (!img) return;
                var src = img.src.replace("w=250", "w=800").replace("h=320", "h=800");
                panelImg.src = src;
                panel.classList.add("active");
            });

            card.addEventListener("mousemove", function (e) {
                var rect = card.getBoundingClientRect();
                var x = ((e.clientX - rect.left) / rect.width) * 100;
                var y = ((e.clientY - rect.top) / rect.height) * 100;
                panelImg.style.transformOrigin = x + "% " + y + "%";
            });

            card.addEventListener("mouseleave", function () {
                panel.classList.remove("active");
            });
        });
    }



    // ==========================================
    // 5. FAQ ACCORDION
    // ==========================================
    var faqItems = document.querySelectorAll(".faq-item");

    faqItems.forEach(function (item) {
        item.addEventListener("click", function () {
            var panel = item.nextElementSibling;
            var isOpen = panel && panel.classList.contains("active");

            // Close all panels
            faqItems.forEach(function (el) {
                el.classList.remove("active");
                el.setAttribute("aria-expanded", "false");
            });
            document.querySelectorAll(".faq-panel").forEach(function (p) {
                p.classList.remove("active");
            });

            // Open clicked panel if it was closed
            if (panel && !isOpen) {
                panel.classList.add("active");
                item.classList.add("active");
                item.setAttribute("aria-expanded", "true");
            }
        });
    });

    // ==========================================
    // 6. PROCESS TABS
    // ==========================================
    var processTabs = document.querySelectorAll(".process-tabs button");

    processTabs.forEach(function (tab) {
        tab.addEventListener("click", function () {
            processTabs.forEach(function (t) {
                t.classList.remove("active");
                t.setAttribute("aria-selected", "false");
            });
            tab.classList.add("active");
            tab.setAttribute("aria-selected", "true");
        });
    });

    // ==========================================
    // 7. MODAL DIALOGS
    // ==========================================
    var openModalButtons = document.querySelectorAll("[data-open-modal]");
    var closeModalButtons = document.querySelectorAll("[data-close-modal]");
    var modalElements = document.querySelectorAll(".modal-backdrop");

    /**
     * Closes all open modals and restores body scroll
     */
    function closeAllModals() {
        modalElements.forEach(function (modal) {
            modal.classList.remove("show");
            modal.setAttribute("aria-hidden", "true");
        });
        document.body.style.overflow = "";
    }

    // Open modal buttons
    openModalButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            var modalId = button.dataset.openModal;
            var modal = document.getElementById(modalId);
            if (!modal) return;

            closeAllModals();
            modal.classList.add("show");
            modal.setAttribute("aria-hidden", "false");
            document.body.style.overflow = "hidden";

            // Focus first input in modal for accessibility
            var firstInput = modal.querySelector("input");
            if (firstInput) {
                setTimeout(function () { firstInput.focus(); }, 100);
            }
        });
    });

    // Close modal buttons
    closeModalButtons.forEach(function (button) {
        button.addEventListener("click", closeAllModals);
    });

    // Close on backdrop click
    modalElements.forEach(function (modal) {
        modal.addEventListener("click", function (e) {
            if (e.target === modal) closeAllModals();
        });
    });

    // Close on Escape key
    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") closeAllModals();
    });

    // ==========================================
    // 8. SMOOTH SCROLL FOR ANCHOR LINKS
    // ==========================================
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        anchor.addEventListener("click", function (e) {
            var targetId = this.getAttribute("href");
            if (targetId === "#") return;

            var target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: "smooth", block: "start" });
            }
        });
    });

})();

// ==========================================
// 9. SCROLL REVEAL (Intersection Observer)
// Animates sections and staggered cards on scroll
// ==========================================
(function () {
    "use strict";

    var revealElements = document.querySelectorAll(".reveal, .reveal-stagger");

    if (!revealElements.length) return;

    var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    });

    revealElements.forEach(function (el) {
        observer.observe(el);
    });
})();



// ==========================================
// 10. BACK TO TOP BUTTON
// ==========================================
(function () {
    "use strict";
    var btn = document.getElementById("backToTop");
    if (!btn) return;

    window.addEventListener("scroll", function () {
        if (window.scrollY > 600) {
            btn.classList.add("visible");
        } else {
            btn.classList.remove("visible");
        }
    });

    btn.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
})();

// ==========================================
// 11. SCROLL SPY - Active Nav Highlighting
// ==========================================
(function () {
    "use strict";
    var sections = document.querySelectorAll("section[id]");
    var navLinks = document.querySelectorAll(".desktop-nav a[href^='#']");

    if (!sections.length || !navLinks.length) return;

    var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                var id = entry.target.getAttribute("id");
                navLinks.forEach(function (link) {
                    link.classList.remove("active");
                    if (link.getAttribute("href") === "#" + id) {
                        link.classList.add("active");
                    }
                });
            }
        });
    }, { threshold: 0.3, rootMargin: "-72px 0px -50% 0px" });

    sections.forEach(function (section) {
        observer.observe(section);
    });
})();

// ==========================================
// 12. TOUCH SWIPE ON HERO IMAGE GALLERY
// ==========================================
(function () {
    "use strict";
    var heroWrap = document.getElementById("heroImageWrap");
    if (!heroWrap) return;

    var startX = 0;
    var threshold = 50;

    heroWrap.addEventListener("touchstart", function (e) {
        startX = e.touches[0].clientX;
    }, { passive: true });

    heroWrap.addEventListener("touchend", function (e) {
        var endX = e.changedTouches[0].clientX;
        var diff = startX - endX;

        if (Math.abs(diff) > threshold) {
            // Dispatch click on slide buttons
            if (diff > 0) {
                document.getElementById("heroSlideRight").click();
            } else {
                document.getElementById("heroSlideLeft").click();
            }
        }
    }, { passive: true });
})();
