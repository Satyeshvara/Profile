export function renderProjects(data) {
    if (!data || data.length === 0) return '<p>No projects found.</p>';

    const projectsHTML = data.map(project => `
        <div class="project-card">
            <h3>${project.title}</h3>
            <p>${project.description}</p>
            <div style="margin: 15px 0;">
                <!-- Join technologies with a bullet point or comma -->
                <small style="color: #666;"><strong>Tech Stack:</strong> ${project.technologies.join(', ')}</small>
            </div>
            <div class="project-links">
                <a href="${project.link}" target="_blank">View Project &rarr;</a>
            </div>
        </div>
    `).join('');

    // Wrapping in the grid container defined in CSS
    return `<div class="projects-grid">${projectsHTML}</div>`;
}