/**
 * Script.js
 * Main Entry Point of the Application.
 * Coordinates Data Fetching, Component Rendering, and Event Initialization.
 */

// 1. Import Logic Module
import { initNavigation } from './Modules/UIManager.js';

// 2. Import Component Renderers
import { renderIntroduction } from './Components/Introduction.js';
import { renderEducation } from './Components/Education.js';
import { renderExperience } from './Components/Experience.js';
import { renderInternships } from './Components/Internships.js';
import { renderProjects } from './Components/Projects.js';
import { renderSkills } from './Components/Skills.js';
import { renderAdditionalInformation } from './Components/AdditionalInformation.js';

// 3. Configuration Object (The "Map" of our Application)
// Maps HTML IDs -> JSON Files -> Render Functions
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

/**
 * Main Initialization Function
 * Executed when the DOM is fully loaded.
 */
async function initApp() {
    console.log("Initializing App...");

    // A. Initialize Navigation Logic (Tabs switching)
    initNavigation();

    // B. Load Data for All Sections
    await loadAllSections();
}

/**
 * Fetches data for all sections and renders them into the DOM.
 * Uses Promise.all for parallel fetching (Optimization).
 */
async function loadAllSections() {
    // Get all entries from the config object
    const sections = Object.entries(SECTIONS_CONFIG);

    // Create an array of Promises
    // This allows browser to fetch all JSON files simultaneously (Parallelism)
    // improving load time compared to sequential await.
    const loadPromises = sections.map(async ([sectionId, config]) => {
        const container = document.getElementById(sectionId);
        
        if (!container) {
            console.warn(`DOM Element with ID '${sectionId}' not found.`);
            return;
        }

        try {
            // 1. Fetch JSON Data
            const response = await fetch(config.jsonPath);
            
            if (!response.ok) {
                throw new Error(`HTTP Error ${response.status} for ${config.jsonPath}`);
            }

            const data = await response.json();

            // 2. Render HTML using the specific Component Function
            const htmlContent = config.renderFn(data);

            // 3. Inject into DOM
            container.innerHTML = htmlContent;
            
        } catch (error) {
            console.error(`Error loading section '${sectionId}':`, error);
            container.innerHTML = `<p class="error">Failed to load content. Please try again later.</p>`;
        }
    });

    // Wait for all sections to load
    await Promise.all(loadPromises);
    console.log("All sections loaded successfully.");
}

// Start the application
document.addEventListener('DOMContentLoaded', initApp);