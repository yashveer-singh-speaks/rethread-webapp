// wardrobe.js - Digital Wardrobe View
import { state } from '../state.js';
import { navigateTo } from '../app.js';
import { showToast } from '../components/toast.js';

export const renderWardrobe = (container) => {
    container.innerHTML = `
        <div style="max-width: 1100px; margin: 0 auto; width: 100%;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px; flex-wrap: wrap; gap: 16px;">
                <div>
                    <h1 style="margin: 0; font-size: 2rem;">Digital Wardrobe</h1>
                    <p style="font-size: 0.85rem; color: var(--color-text-muted); margin-top: 4px;">Your scanned clothing items saved in Re Thread's circular inventory.</p>
                </div>
                <button id="btn-wardrobe-scan" class="tm-btn tm-btn-primary">+ Scan Garment</button>
            </div>

            <!-- Filter Pills -->
            <div style="display: flex; gap: 10px; overflow-x: auto; padding-bottom: 12px; margin-bottom: 20px;">
                <button class="tm-btn tm-btn-primary" style="padding: 6px 16px; border-radius: var(--radius-pill); font-size: 0.85rem;">All (${state.wardrobe.length})</button>
                <button class="tm-btn tm-btn-secondary" style="padding: 6px 16px; border-radius: var(--radius-pill); font-size: 0.85rem;">In Wardrobe</button>
                <button class="tm-btn tm-btn-secondary" style="padding: 6px 16px; border-radius: var(--radius-pill); font-size: 0.85rem;">For Trade</button>
                <button class="tm-btn tm-btn-secondary" style="padding: 6px 16px; border-radius: var(--radius-pill); font-size: 0.85rem;">Upcycling</button>
                <button class="tm-btn tm-btn-secondary" style="padding: 6px 16px; border-radius: var(--radius-pill); font-size: 0.85rem;">Traded</button>
            </div>

            ${state.wardrobe.length === 0 ? `
                <div class="tm-card full-center" style="height: 320px; flex-direction: column; text-align: center;">
                    <div style="font-size: 3rem; margin-bottom: 12px;">👕</div>
                    <h3 style="font-size: 1.2rem; margin-bottom: 4px;">Your Wardrobe is Empty</h3>
                    <p style="color: var(--color-text-muted); font-size: 0.9rem; max-width: 320px; margin-bottom: 20px;">Scan your first unused piece of clothing to analyze its next life options.</p>
                    <button class="tm-btn tm-btn-primary" onclick="window.appNavigateTo('scanner')">Scan First Item</button>
                </div>
            ` : `
                <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 24px;">
                    ${state.wardrobe.map(item => `
                        <div class="tm-card tm-card-tilt tm-card-interactive" style="padding: 16px; display: flex; flex-direction: column; justify-content: space-between;">
                            <div>
                                <div style="height: 200px; background-color: var(--color-bg-oatmeal); border-radius: var(--radius-sm); overflow: hidden; margin-bottom: 12px; position: relative;">
                                    <img src="${item.image}" alt="${item.category}" style="width: 100%; height: 100%; object-fit: cover;" onerror="this.onerror=null; this.src='assets/images/black_leather_jacket.jpg';">
                                    <span class="tm-tag ${item.status === 'In Wardrobe' ? 'green' : 'blue'}" style="position: absolute; bottom: 8px; left: 8px; font-size: 0.65rem;">
                                        ${item.status}
                                    </span>
                                </div>
                                <h3 style="font-size: 1.05rem; margin-bottom: 4px; line-height: 1.3;">${item.color} ${item.category}</h3>
                                <p style="font-size: 0.8rem; color: var(--color-text-muted);">${item.condition} • ${item.material}</p>
                            </div>
                            
                            <div style="margin-top: 16px; padding-top: 12px; border-top: 1px solid var(--color-border-subtle); display: flex; justify-content: space-between; align-items: center;">
                                <button class="tm-btn tm-btn-outline btn-item-action" data-id="${item.id}" style="padding: 4px 10px; font-size: 0.75rem; min-height: 32px;">
                                    Actions ▾
                                </button>
                            </div>
                        </div>
                    `).join('')}

                    <!-- Scan CTA Tile -->
                    <div class="tm-card tm-dashed" style="padding: 24px; display: flex; flex-direction: column; justify-content: center; align-items: center; text-align: center; cursor: pointer; min-height: 280px;" id="tile-scan-new">
                        <div style="width: 52px; height: 52px; border-radius: 50%; background-color: var(--color-accent-terracotta); color: #FFFFFF; display: flex; align-items: center; justify-content: center; font-size: 1.6rem; margin-bottom: 12px; box-shadow: var(--shadow-soft);">+</div>
                        <h3 style="font-size: 1.1rem; color: var(--color-accent-terracotta);">Scan New Garment</h3>
                        <p style="font-size: 0.8rem; color: var(--color-text-muted); margin-top: 4px;">Analyze another piece of clothing</p>
                    </div>
                </div>
            `}
        </div>
    `;

    document.getElementById('btn-wardrobe-scan').addEventListener('click', () => navigateTo('scanner'));
    const scanTile = document.getElementById('tile-scan-new');
    if (scanTile) scanTile.addEventListener('click', () => navigateTo('scanner'));

    document.querySelectorAll('.btn-item-action').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            showToast('Garment options: Trade, Upcycle, or Archive', 'info');
        });
    });
};
