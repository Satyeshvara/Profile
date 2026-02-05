export function renderAdditionalInformation(data) {
    if (!data || data.length === 0) return '<p>No additional info found.</p>';

    const listItems = data.map(item => `
        <li class="info-item">
            <span class="info-label">${item.label}:</span>
            <span class="info-value">${item.value}</span>
        </li>
    `).join('');

    return `<ul class="info-list">${listItems}</ul>`;
}