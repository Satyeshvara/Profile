export function renderIntroduction(data) {
    if (!data) return '<p>No data available.</p>';

    // Creating Social Links HTML (Array Mapping)
    const socialLinksHTML = data.socialLinks.map(link => `
        <a href="${link.url}" target="_blank" style="margin: 0 10px; text-decoration: none; color: #1e3a8a; font-weight: bold;">
            ${link.platform}
        </a>
    `).join('');

    return `
        <div id="introduction">
            <!-- Optional: <div class="profile-img-container"><img src="${data.profileImage}" alt="Profile"></div> -->
            <h1>${data.name}</h1>
            <p style="font-weight: 500; color: #444;">${data.title}</p>
            <p>${data.summary}</p>
            <div class="social-links" style="margin-top: 20px;">
                ${socialLinksHTML}
            </div>
        </div>
    `;
}