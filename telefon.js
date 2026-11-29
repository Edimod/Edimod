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
    let savedFooter = null;
    let savedFooterParent = null;
    let savedFooterNextSibling = null;

    function isPhoneViewport() {
        return window.innerWidth <= MOBILE_MAX_WIDTH;
    }

    function getBrandTextElement(header) {
        const logoLink = header.querySelector('a[href="index.html"]');
        if (!logoLink) return null;
        return logoLink.querySelector("span");
    }

    function ensureMobileNavContainer(header) {
        let mobileNav = document.getElementById("telefon-extra-links");
        if (mobileNav) return mobileNav;

        mobileNav = document.createElement("nav");
        mobileNav.id = "telefon-extra-links";
        mobileNav.setAttribute("aria-label", "Dodatkowe opcje");

        mobileNav.style.display = "flex";
        mobileNav.style.alignItems = "center";
        mobileNav.style.gap = "8px";
        mobileNav.style.overflowX = "auto";
        mobileNav.style.maxWidth = "calc(100% - 115px)";
        mobileNav.style.whiteSpace = "nowrap";
        mobileNav.style.scrollbarWidth = "none";

        EXTRA_LINKS.forEach((item) => {
            const link = document.createElement("a");
            link.href = item.href;
            link.textContent = item.label;
            link.style.color = "#ffffff";
            link.style.fontSize = "12px";
            link.style.fontFamily = "Arial, sans-serif";
            link.style.textDecoration = "none";
            link.style.padding = "4px 8px";
            link.style.border = "1px solid rgba(255, 255, 255, 0.25)";
            link.style.borderRadius = "4px";
            link.style.flexShrink = "0";
            mobileNav.appendChild(link);
        });

        const dropdown = header.querySelector(".dropdown");
        if (dropdown) {
            header.insertBefore(mobileNav, dropdown);
        } else {
            header.appendChild(mobileNav);
        }

        return mobileNav;
    }

    function applyPhoneLayout() {
        const header = document.querySelector("header");
        if (!header) return;

        if (savedHeaderPadding === null) {
            savedHeaderPadding = header.style.padding;
        }
        header.style.padding = "0 12px";
        header.style.gap = "8px";

        const brandText = getBrandTextElement(header);
        if (brandText) {
            if (savedBrandTextDisplay === null) {
                savedBrandTextDisplay = brandText.style.display;
            }
            brandText.style.display = "none";
        }

        ensureMobileNavContainer(header);

        const footer = document.querySelector("footer.site-footer");
        if (footer && !savedFooter) {
            savedFooter = footer;
            savedFooterParent = footer.parentNode;
            savedFooterNextSibling = footer.nextSibling;
            footer.remove();
        }
    }

    function restoreDesktopLayout() {
        const header = document.querySelector("header");
        if (header) {
            if (savedHeaderPadding !== null) {
                header.style.padding = savedHeaderPadding;
            }
            header.style.gap = "";
        }

        const brandText = header ? getBrandTextElement(header) : null;
        if (brandText && savedBrandTextDisplay !== null) {
            brandText.style.display = savedBrandTextDisplay;
        }

        const mobileNav = document.getElementById("telefon-extra-links");
        if (mobileNav) {
            mobileNav.remove();
        }

        if (savedFooter && savedFooterParent && !document.querySelector("footer.site-footer")) {
            savedFooterParent.insertBefore(savedFooter, savedFooterNextSibling);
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
