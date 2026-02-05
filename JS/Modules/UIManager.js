/**
 * UIManager.js
 * Responsible for handling UI state transitions (Navigation switching)
 * and DOM manipulation logic.
 */

// Internal State to track the currently active section
let currentSectionId = 'introduction';

/**
 * Initializes the Navigation Event Listeners.
 * Uses Event Delegation: Attaches a single listener to the parent <nav> element
 * instead of attaching listeners to every single link.
 * Time Complexity: O(1) for attachment.
 */
export function initNavigation() {
    const navContainer = document.querySelector('.nav-menu');

    if (!navContainer) {
        console.error("Navigation menu not found in DOM.");
        return;
    }

    navContainer.addEventListener('click', (event) => {
        // Event Delegation: Check if the clicked element (or its parent) is a nav-link
        const targetLink = event.target.closest('.nav-link');

        // If a valid link was clicked
        if (targetLink) {
            const targetSectionId = targetLink.getAttribute('data-section');
            
            // Optimization: Only proceed if the clicked section is different from current
            if (targetSectionId && targetSectionId !== currentSectionId) {
                switchSection(targetSectionId);
            }
        }
    });
}

/**
 * Switches the active view by toggling classes.
 * @param {string} sectionId - The ID of the section to display.
 */
export function switchSection(sectionId) {
    // 1. Update Navigation Links State
    // We select all links and toggle classes. 
    // Although O(N), N is very small (7 items), so performance impact is negligible.
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        if (link.dataset.section === sectionId) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });

    // 2. Update Section Visibility
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        if (section.id === sectionId) {
            section.classList.add('active');
        } else {
            section.classList.remove('active');
        }
    });

    // 3. Update Internal State
    currentSectionId = sectionId;
}