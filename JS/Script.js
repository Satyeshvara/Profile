import { initNavigation } from './Modules/UIManager.js';

import { renderIntroduction } from './Components/Introduction.js';
import { renderEducation } from './Components/Education.js';
import { renderExperience } from './Components/Experience.js';
import { renderInternships } from './Components/Internships.js';
import { renderProjects } from './Components/Projects.js';
import { renderSkills } from './Components/Skills.js';
import { renderAdditionalInformation } from './Components/AdditionalInformation.js';

const SECTIONS_CONFIG = {
    'introduction': {
        jsonPath: 'Database/Introduction.json',
        renderFn: renderIntroduction
    },
    'education': {
        jsonPath: 'Database/Education.json',
        renderFn: renderEducation
    },
    'experience': {
        jsonPath: 'Database/Experience.json',
        renderFn: renderExperience
    },
    'internships': {
        jsonPath: 'Database/Internships.json',
        renderFn: renderInternships
    },
    'projects': {
        jsonPath: 'Database/Projects.json',
        renderFn: renderProjects
    },
    'skills': {
        jsonPath: 'Database/Skills.json',
        renderFn: renderSkills
    },
    'additional_information': {
        jsonPath: 'Database/AdditionalInformation.json',
        renderFn: renderAdditionalInformation
    }
};

async function initApp() {
    initNavigation();
    await loadAllSections();
}

async function loadAllSections() {
    const sections = Object.entries(SECTIONS_CONFIG);

    const loadPromises = sections.map(async ([sectionId, config]) => {
        const container = document.getElementById(sectionId);
        
        if (!container) {
            return;
        }

        try {
            const response = await fetch(config.jsonPath);
            
            if (!response.ok) {
                throw new Error(`HTTP Error ${response.status} for ${config.jsonPath}`);
            }

            const data = await response.json();
            const htmlContent = config.renderFn(data);

            container.innerHTML = htmlContent;
            
        } catch (error) {
            container.innerHTML = `<p class="error">Failed to load content. Please try again later.</p>`;
        }
    });

    await Promise.all(loadPromises);
}

document.addEventListener('DOMContentLoaded', initApp);