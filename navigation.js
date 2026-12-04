const button = document.querySelector(".menu-button");
const list = document.querySelector("#primary-nav");

// Only enhance the navigation if both required elements exist.
if (button && list) {
    // Mark the page as JavaScript-enhanced so CSS can safely
    // hide the collapsed menu only when JavaScript is working.
    document.documentElement.classList.add("js");

    // Start with the narrow navigation collapsed.
    list.dataset.open = "false";

    // Reveal the menu button now that its behavior is available.
    button.hidden = false;

    // Keep the accessible expanded state and visual menu state synchronized.
    function setMenuOpen(isOpen) {
        button.setAttribute("aria-expanded", String(isOpen));
        list.dataset.open = String(isOpen);
    }

    // Use the button's click behavior to open or close the menu.
    button.addEventListener("click", function () {
        const isOpen = button.getAttribute("aria-expanded") === "true";
        setMenuOpen(!isOpen);
    });

    //Close the menu after a nav link is selected.
    list.addEventListener("click", function (event) {
        if (event.target.closest("a")) {
            setMenuOpen(false);
        }
    });

    // Close an open menu with Escape and return keyboard focus to the button.
    document.addEventListener("keydown", function (event) {
        const isOpen = button.getAttribute("aria-expanded") === "true";

        if (event.key === "Escape" && isOpen) {
            setMenuOpen(false);
            button.focus();
        }
    });
}