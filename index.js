const container = document.getElementById("container");
const refreshBtn = document.getElementById("refresh-btn");

const maxPaletteBoxes = 20;

const generatePalette = () => {
    container.innerHTML = ""; // Clear existing colors
    
    // Pick a random base hue for this palette
    const baseHue = Math.floor(Math.random() * 360);

    for (let i = 0; i < maxPaletteBoxes; i++) {
        // Analogous Harmony: Vary hue significantly (15 degrees) to distinguish boxes
        // We offset by `i * 15` to create distinct steps across the grid
        const hue = (baseHue + (i * 15)) % 360;
        
        // Ensure lightness is high enough to not be too dark
        const saturation = Math.floor(Math.random() * 20) + 70; // 70-90%
        const lightness = Math.floor(Math.random() * 30) + 50;  // 50-80% (Increased min lightness)

        const colorHex = hslToHex(hue, saturation, lightness);
        
        // Creating the color card
        const colorCard = document.createElement("div");
        colorCard.classList.add("color-card");
        // Stagger animation delay
        colorCard.style.animationDelay = `${i * 0.05}s`;
        
        colorCard.innerHTML = `
            <div class="color-visual" style="background: ${colorHex}" onclick="copyColor('${colorHex}', this.nextElementSibling.querySelector('.copy-btn'))"></div>
            <div class="color-details">
                <span class="color-code">${colorHex}</span>
                <button class="copy-btn" onclick="copyColor('${colorHex}', this)">${getCopyIcon()}</button>
            </div>
        `;
        
        container.appendChild(colorCard);
    }
}

// Helper to convert HSL to Hex
const hslToHex = (h, s, l) => {
    l /= 100;
    const a = s * Math.min(l, 1 - l) / 100;
    const f = n => {
        const k = (n + h / 30) % 12;
        const color = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
        return Math.round(255 * color).toString(16).padStart(2, '0');
    };
    return `#${f(0)}${f(8)}${f(4)}`;
}

const copyColor = (text, btn) => {
    navigator.clipboard.writeText(text).then(() => {
        btn.innerHTML = getCheckIcon();
        btn.classList.add("copied");
        setTimeout(() => {
            btn.innerHTML = getCopyIcon();
            btn.classList.remove("copied");
        }, 1500);
    }).catch(err => {
        console.error("Failed to copy text: ", err);
    });
}

const getCopyIcon = () => {
    return `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>`;
}

const getCheckIcon = () => {
    return `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>`;
}

refreshBtn.addEventListener("click", generatePalette);

// Allow spacebar to refresh
document.addEventListener('keydown', (event) => {
    if (event.code === 'Space') {
        event.preventDefault(); // Prevent scrolling
        generatePalette();
    }
});

// Initial generation
generatePalette();