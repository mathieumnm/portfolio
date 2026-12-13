<<<<<<< HEAD
document.addEventListener("DOMContentLoaded", () => {
    const menuItems = document.querySelectorAll("nav .group");

    menuItems.forEach((item) => {
        const link = item.querySelector(":scope > a");
        const submenu = item.querySelector(":scope > ul");

        if (!link || !submenu) return;

        const submenuLinks = submenu.querySelectorAll("a");

        link.addEventListener("keydown", (event) => {
            if (event.key === "ArrowDown") {
                event.preventDefault();
                submenuLinks[0]?.focus();
            }

            if (event.key === "Escape") {
                event.preventDefault();
                link.focus();
            }
        });

        submenu.addEventListener("keydown", (event) => {
            const currentIndex = Array.from(submenuLinks).indexOf(
                document.activeElement
            );

            if (event.key === "ArrowDown") {
                event.preventDefault();
                submenuLinks[(currentIndex + 1) % submenuLinks.length]?.focus();
            }

            if (event.key === "ArrowUp") {
                event.preventDefault();

                if (currentIndex === 0) {
                    link.focus();
                } else {
                    submenuLinks[currentIndex - 1]?.focus();
                }
            }

            if (event.key === "Escape") {
                event.preventDefault();
                link.focus();
            }
        });
    });
=======
document.addEventListener("DOMContentLoaded", () => {
    const menuItems = document.querySelectorAll("nav .group");

    menuItems.forEach((item) => {
        const link = item.querySelector(":scope > a");
        const submenu = item.querySelector(":scope > ul");

        if (!link || !submenu) return;

        const submenuLinks = submenu.querySelectorAll("a");

        link.addEventListener("keydown", (event) => {
            if (event.key === "ArrowDown") {
                event.preventDefault();
                submenuLinks[0]?.focus();
            }

            if (event.key === "Escape") {
                event.preventDefault();
                link.focus();
            }
        });

        submenu.addEventListener("keydown", (event) => {
            const currentIndex = Array.from(submenuLinks).indexOf(
                document.activeElement
            );

            if (event.key === "ArrowDown") {
                event.preventDefault();
                submenuLinks[(currentIndex + 1) % submenuLinks.length]?.focus();
            }

            if (event.key === "ArrowUp") {
                event.preventDefault();

                if (currentIndex === 0) {
                    link.focus();
                } else {
                    submenuLinks[currentIndex - 1]?.focus();
                }
            }

            if (event.key === "Escape") {
                event.preventDefault();
                link.focus();
            }
        });
    });
>>>>>>> fdecbd1ef8d447db864e2ed5a91050891cf2a368
});