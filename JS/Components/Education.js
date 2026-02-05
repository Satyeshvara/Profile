export function renderEducation(data) {
    if (!data || data.length === 0) return '<p>No education details found.</p>';

    // Using .map() to transform Data Object -> HTML String
    return data.map(edu => `
        <div class="education-card">
            <h3>${edu.degree}</h3>
            <div class="institution">${edu.institution}</div>
            <div class="meta">
                <span>${edu.duration}</span> | <span>${edu.score}</span>
            </div>
        </div>
    `).join('');
}