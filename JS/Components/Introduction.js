export function renderIntroduction(data) {
    if (!data) return '<p>No data available.</p>';

    const socialLinksHTML = data.socialLinks.map(link => `
        <a href="${link.url}" target="_blank" style="margin-right: 20px;">
            ${link.platform}
        </a>
    `).join('');

    return `
        <div id="introduction">
            <h1>${data.name}</h1>
            <p class="title-text">${data.title}</p>
            <p class="summary-text">${data.summary}</p>
            <div class="social-links">
                ${socialLinksHTML}
            </div>
        </div>
    `;
}