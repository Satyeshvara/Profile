export function renderInternships(data) {
    if (!data || data.length === 0) return '<p>No internship details found.</p>';

    return data.map(intern => `
        <div class="internship-card">
            <h3>${intern.role}</h3>
            <div class="company">${intern.company}</div>
            <p style="font-size: 0.9rem; color: #666; margin-bottom: 10px;">${intern.duration}</p>
            <ul>
                ${intern.description.map(point => `<li>${point}</li>`).join('')}
            </ul>
        </div>
    `).join('');
}