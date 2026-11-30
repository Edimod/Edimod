(function () {
    const MOBILE_MAX_WIDTH = 768;

    const EXTRA_LINKS = [
        { href: "terms.html", label: "Terms of Use" },
        { href: "credits.html", label: "credits" },
        { href: "register.html", label: "register" },
        { href: "legacy.html", label: "Próbowałem zrobi strone z 2000 lat" },
        { href: "ose.html", label: "ose pls" }
    ];

    let savedHeaderPadding = null;
    let savedBrandTextDisplay = null;
    let savedNavDisplay = null;
    let savedBadgeDisplay = null;
    let savedFooter = null;
    let savedFooterParent = null;
    let savedFooterNextSibling = null;
    let savedAboutSection = null;
    let savedAboutParent = null;
    let savedAboutNextSibling = null;

    function isPhoneViewport() {
        return window.innerWidth <= MOBILE_MAX_WIDTH;
    }

    function getBrandTextElement(header) {
        const logoLink = header.querySelector(".header-brand") || header.querySelector('a[href="index.html"]');
        if (!logoLink) return null;
        return logoLink.querySelector(".header-brand-title") || logoLink.querySelector("span");
    }

    function getAboutSection() {
        const headings = document.querySelectorAll("section h2");
        for (const h2 of headings) {
            if (h2.textContent && h2.textContent.trim().toLowerCase().includes("czym jest edimod")) {
                return h2.closest("section");
            }
        }
        return document.querySelector("section");
    }

    function addExtraLinksToDropdown(header) {
        const dropdownContent = header.querySelector(".dropdown-content");
        if (!dropdownContent) return;

        EXTRA_LINKS.forEach((item) => {
            if (dropdownContent.querySelector(`a[data-telefon-link="true"][href="${item.href}"]`)) {
                return;
            }
            const link = document.createElement("a");
            link.href = item.href;
            link.textContent = item.label;
            link.setAttribute("data-telefon-link", "true");
            dropdownContent.appendChild(link);
        });
    }

    function removeExtraLinksFromDropdown(header) {
        const dropdownContent = header.querySelector(".dropdown-content");
        if (!dropdownContent) return;

        dropdownContent.querySelectorAll('a[data-telefon-link="true"]').forEach((el) => el.remove());
    }

    function applyPhoneLayout() {
        const header = document.querySelector("header");
        if (!header) return;

        if (savedHeaderPadding === null) {
            savedHeaderPadding = header.style.padding;
        }
        header.style.setProperty("padding", "0 16px", "important");
        header.style.gap = "8px";

        const brandText = getBrandTextElement(header);
        if (brandText) {
            if (savedBrandTextDisplay === null) {
                savedBrandTextDisplay = brandText.style.display;
            }
            brandText.style.display = "none";
        }

        const nav = header.querySelector(".header-nav");
        if (nav) {
            if (savedNavDisplay === null) {
                savedNavDisplay = nav.style.display;
            }
            nav.style.display = "none";
        }

        const badge = header.querySelector(".status-badge");
        if (badge) {
            if (savedBadgeDisplay === null) {
                savedBadgeDisplay = badge.style.display;
            }
            badge.style.display = "none";
        }

        addExtraLinksToDropdown(header);

        const footer = document.querySelector("footer.site-footer");
        if (footer && !savedFooter) {
            savedFooter = footer;
            savedFooterParent = footer.parentNode;
            savedFooterNextSibling = footer.nextSibling;
            footer.remove();
        }

        const aboutSection = getAboutSection();
        if (aboutSection && !savedAboutSection) {
            savedAboutSection = aboutSection;
            savedAboutParent = aboutSection.parentNode;
            savedAboutNextSibling = aboutSection.nextSibling;
            aboutSection.remove();
        }
    }

    function restoreDesktopLayout() {
        const header = document.querySelector("header");
        if (header) {
            if (savedHeaderPadding !== null) {
                header.style.padding = savedHeaderPadding;
            } else {
                header.style.removeProperty("padding");
            }
            header.style.gap = "";
            removeExtraLinksFromDropdown(header);

            const nav = header.querySelector(".header-nav");
            if (nav) {
                nav.style.display = savedNavDisplay || "";
            }

            const badge = header.querySelector(".status-badge");
            if (badge) {
                badge.style.display = savedBadgeDisplay || "";
            }
        }

        const brandText = header ? getBrandTextElement(header) : null;
        if (brandText) {
            brandText.style.display = savedBrandTextDisplay || "";
        }

        if (savedFooter && savedFooterParent && !document.querySelector("footer.site-footer")) {
            savedFooterParent.insertBefore(savedFooter, savedFooterNextSibling);
        }

        if (savedAboutSection && savedAboutParent && !savedAboutSection.isConnected) {
            savedAboutParent.insertBefore(savedAboutSection, savedAboutNextSibling);
        }
    }

    function syncLayout() {
        if (isPhoneViewport()) {
            applyPhoneLayout();
        } else {
            restoreDesktopLayout();
        }
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", syncLayout);
    } else {
        syncLayout();
    }

    window.addEventListener("resize", syncLayout);
})();