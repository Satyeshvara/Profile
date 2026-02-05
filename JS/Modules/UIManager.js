export function initNavigation() {
    const navContainer = document.querySelector('.nav-menu');

    if (!navContainer) {
        console.error("Navigation menu not found in DOM.");
        return;
    }

    navContainer.addEventListener('click', (event) => {
        const targetLink = event.target.closest('.nav-link');

        if (targetLink) {
            const targetSectionId = targetLink.getAttribute('data-section');
            
            if (targetSectionId && targetSectionId !== currentSectionId) {
                switchSection(targetSectionId);
            }
        }
    });
}

export function switchSection(sectionId) {
    const navLinks = document.querySelectorAll('.nav-link');

    navLinks.forEach(link => {
        if (link.dataset.section === sectionId) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });

    const sections = document.querySelectorAll('section');

    sections.forEach(section => {
        if (section.id === sectionId) {
            section.classList.add('active');
        } else {
            section.classList.remove('active');
        }
    });

    currentSectionId = sectionId;
}

let currentSectionId = 'introduction';