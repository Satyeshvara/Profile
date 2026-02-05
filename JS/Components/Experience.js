export function renderExperience(data) {
    if (!data || data.length === 0) return '<p>No experience details found.</p>';

    return data.map(exp => `
        <div class="experience-card">
            <h3>${exp.company}</h3>
            <span class="role">${exp.role}</span>
            <p style="font-size: 0.9rem; color: #666; margin-bottom: 10px;">${exp.duration}</p>
            <ul>
                ${exp.description.map(point => `<li>${point}</li>`).join('')}
            </ul>
        </div>
    `).join('');
}