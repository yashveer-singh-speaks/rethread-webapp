// navigation.js - Navigation Component (5 Main Items)

const SVGIcons = {
    home: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`,
    wardrobe: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.38 3.46 16 2a4 4 0 0 0-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z"/></svg>`,
    scan: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/></svg>`,
    exchange: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m16 3 4 4-4 4"/><path d="M20 7H4"/><path d="m8 21-4-4 4-4"/><path d="M4 17h16"/></svg>`,
    profile: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`
};

export const renderNavigation = (container) => {
    container.innerHTML = `
        <div class="nav-brand" style="margin-bottom: 36px; padding: 0 8px;">
            <div style="display: flex; align-items: center; gap: 8px;">
                <span style="font-size: 1.6rem; font-family: var(--font-serif); font-weight: 700; color: var(--color-accent-terracotta);">Re Thread</span>
            </div>
            <p style="font-size: 0.75rem; color: var(--color-text-muted); margin-top: 2px;">Circular Fashion Ecosystem</p>
        </div>
        
        <div class="nav-links" style="display: flex; flex-direction: inherit; width: 100%; justify-content: space-around;">
            <div class="nav-item active" data-route="dashboard" tabindex="0" role="button" aria-label="Home Dashboard">
                <span class="nav-icon">${SVGIcons.home}</span>
                <span class="nav-label">Home</span>
            </div>
            
            <div class="nav-item" data-route="wardrobe" tabindex="0" role="button" aria-label="My Wardrobe">
                <span class="nav-icon">${SVGIcons.wardrobe}</span>
                <span class="nav-label">Wardrobe</span>
            </div>
            
            <div class="nav-item nav-item-scan" data-route="scanner" tabindex="0" role="button" aria-label="Scan Garment">
                <span class="nav-icon scan-bubble">${SVGIcons.scan}</span>
                <span class="nav-label">Scan</span>
            </div>
            
            <div class="nav-item" data-route="exchange" tabindex="0" role="button" aria-label="Local Exchange">
                <span class="nav-icon">${SVGIcons.exchange}</span>
                <span class="nav-label">Exchange</span>
            </div>
            
            <div class="nav-item" data-route="profile" tabindex="0" role="button" aria-label="My Profile">
                <span class="nav-icon">${SVGIcons.profile}</span>
                <span class="nav-label">Profile</span>
            </div>
        </div>
    `;

    if (!document.getElementById('nav-style-overrides')) {
        const style = document.createElement('style');
        style.id = 'nav-style-overrides';
        style.textContent = `
            .nav-item {
                display: flex;
                align-items: center;
                gap: 12px;
                padding: 10px 14px;
                border-radius: var(--radius-sm);
                color: var(--color-text-muted);
                font-weight: 500;
                font-size: 0.95rem;
                cursor: pointer;
                transition: all var(--transition-fast);
                user-select: none;
                min-height: 44px;
            }

            .nav-item:hover {
                color: var(--color-text-near-black);
                background-color: rgba(237, 227, 217, 0.6);
            }

            .nav-item.active {
                color: var(--color-primary-green);
                background-color: rgba(70, 80, 61, 0.12);
                font-weight: 700;
            }

            .nav-item .nav-icon {
                display: inline-flex;
                align-items: center;
                justify-content: center;
            }

            .scan-bubble {
                background-color: var(--color-accent-terracotta);
                color: #FFFFFF;
                border-radius: 50%;
                width: 44px;
                height: 44px;
                box-shadow: var(--shadow-soft);
                transition: transform var(--transition-fast);
            }

            .nav-item-scan:hover .scan-bubble {
                transform: scale(1.08);
                background-color: var(--color-accent-terracotta-hover);
            }

            @media (min-width: 769px) {
                .nav-links {
                    flex-direction: column !important;
                    gap: 6px !important;
                }
                .nav-brand { display: block !important; }
            }

            @media (max-width: 768px) {
                .nav-brand { display: none !important; }
                .nav-item {
                    flex-direction: column;
                    gap: 2px;
                    padding: 4px 8px;
                    min-height: auto;
                    font-size: 0.7rem;
                }
                .nav-item .nav-label { font-size: 0.7rem; }
                .nav-item-scan {
                    position: relative;
                    top: -12px;
                }
                .scan-bubble {
                    width: 46px;
                    height: 46px;
                }
            }
        `;
        document.head.appendChild(style);
    }
};
