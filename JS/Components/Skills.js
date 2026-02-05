export function renderSkills(data) {
    if (!data) return '<p>No skills found.</p>';

    // Object.entries converts { Key: [v1, v2] } into [[Key, [v1, v2]], ...]
    return Object.entries(data).map(([category, skills]) => `
        <div class="skills-category">
            <h3>${category}</h3>
            <div class="skills-list">
                ${skills.map(skill => `<span class="skill-badge">${skill}</span>`).join('')}
            </div>
        </div>
    `).join('');
}