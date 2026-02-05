export function renderProjects(data) {
    if (!data || data.length === 0) return '<p>No projects found.</p>';

    const projectsHTML = data.map(project => `
        <div class="project-card">
            <h3>${project.title}</h3>
            <p>${project.description}</p>
            <div class="tech-stack">
                <strong>Tech Stack:</strong> ${project.technologies.join(', ')}
            </div>
            <div class="project-links">
                <a href="${project.link}" target="_blank">View Project &rarr;</a>
            </div>
        </div>
    `).join('');

    return `<div class="projects-grid">${projectsHTML}</div>`;
}