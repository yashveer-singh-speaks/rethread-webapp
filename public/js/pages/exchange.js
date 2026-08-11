// exchange.js - Refined Local Exchange Marketplace View
import { state } from '../state.js';
import { showToast } from '../components/toast.js';

export const renderExchange = (container) => {
    const location = state.userLocation || 'Delhi, India';
    const radius = state.exchangeRadius || 5;

    container.innerHTML = `
        <div style="max-width: 1100px; margin: 0 auto; width: 100%;">
            <!-- Header -->
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px; flex-wrap: wrap; gap: 16px;">
                <div>
                    <h1 style="margin: 0; font-size: 2rem;">Local Exchange</h1>
                    <p style="font-size: 0.85rem; color: var(--color-text-muted); display: flex; align-items: center; gap: 6px; margin-top: 4px;">
                        <span>📍</span> <span>Within ${radius} km of ${location}</span>
                    </p>
                </div>
                
                <button id="btn-add-listing" class="tm-btn tm-btn-primary">+ Create Listing</button>
            </div>

            <!-- Categories Bar -->
            <div style="display: flex; gap: 10px; overflow-x: auto; padding-bottom: 12px; margin-bottom: 20px;">
                <button class="tm-btn tm-btn-primary" style="padding: 6px 16px; border-radius: var(--radius-pill); font-size: 0.85rem;">All Items</button>
                <button class="tm-btn tm-btn-secondary" style="padding: 6px 16px; border-radius: var(--radius-pill); font-size: 0.85rem;">T-Shirts</button>
                <button class="tm-btn tm-btn-secondary" style="padding: 6px 16px; border-radius: var(--radius-pill); font-size: 0.85rem;">Jackets</button>
                <button class="tm-btn tm-btn-secondary" style="padding: 6px 16px; border-radius: var(--radius-pill); font-size: 0.85rem;">Jeans</button>
                <button class="tm-btn tm-btn-secondary" style="padding: 6px 16px; border-radius: var(--radius-pill); font-size: 0.85rem;">Dresses</button>
            </div>

            <!-- Exchange Listings Grid -->
            <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 24px;" id="exchange-grid">
                ${state.localExchange.map(item => `
                    <div class="tm-card tm-card-tilt tm-card-interactive" style="display: flex; flex-direction: column; justify-content: space-between; padding: 16px; height: 100%;">
                        <div>
                            <!-- Image Container with Aspect Ratio to avoid layout shift -->
                            <div style="width: 100%; height: 220px; border-radius: var(--radius-sm); overflow: hidden; background-color: var(--color-bg-oatmeal); margin-bottom: 12px; position: relative;">
                                <img src="${item.image}" 
                                     alt="${item.item}" 
                                     style="width: 100%; height: 100%; object-fit: cover;" 
                                     onerror="this.onerror=null; this.src='assets/images/black_leather_jacket.jpg';">
                                
                                <button class="btn-favorite" 
                                        data-id="${item.id}" 
                                        aria-label="Favorite item" 
                                        style="position: absolute; top: 10px; right: 10px; background: rgba(255,255,255,0.85); backdrop-filter: blur(4px); border: none; border-radius: 50%; width: 36px; height: 36px; display: flex; align-items: center; justify-content: center; cursor: pointer; transition: transform var(--transition-fast);">
                                    <span class="fav-icon" style="font-size: 1.2rem; color: ${item.isFavorite ? '#B95C32' : '#4A4A46'};">${item.isFavorite ? '♥' : '♡'}</span>
                                </button>

                                <span class="tm-tag green" style="position: absolute; bottom: 10px; left: 10px; font-size: 0.65rem;">${item.condition}</span>
                            </div>

                            <h3 style="font-size: 1.1rem; margin-bottom: 4px; line-height: 1.3;">${item.item}</h3>
                            <p style="font-size: 0.8rem; color: var(--color-text-muted);">${item.material} • ${item.distance} away</p>
                        </div>

                        <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 16px; padding-top: 12px; border-top: 1px solid var(--color-border-subtle);">
                            <div>
                                <span style="font-size: 1.2rem; font-family: var(--font-serif); font-weight: 700; color: var(--color-accent-terracotta);">${item.points}</span>
                                <span style="font-size: 0.75rem; color: var(--color-text-muted);"> Threads</span>
                            </div>
                            
                            <button class="tm-btn tm-btn-primary btn-request-trade" data-id="${item.id}" style="padding: 6px 14px; font-size: 0.85rem;">
                                Request Exchange
                            </button>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>

        <!-- Create Listing Modal -->
        <div id="listing-modal" class="tm-modal-backdrop">
            <div class="tm-modal-content">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
                    <h2 style="margin: 0; font-size: 1.4rem;">Create Trading Listing</h2>
                    <button id="close-modal" style="font-size: 1.5rem; color: var(--color-text-muted); background: none; border: none; cursor: pointer;">&times;</button>
                </div>
                <form id="listing-form">
                    <div style="margin-bottom: 16px;">
                        <label style="display: block; font-size: 0.85rem; font-weight: 600; margin-bottom: 6px;">Garment Image URL</label>
                        <input type="url" id="list-image" class="tm-input" placeholder="https://images.unsplash.com/photo-..." required>
                        <p style="font-size: 0.75rem; color: var(--color-text-muted); margin-top: 4px;">Host your image on services like ImageKit or ImgBB and paste the direct link.</p>
                    </div>
                    <div style="margin-bottom: 16px;">
                        <label style="display: block; font-size: 0.85rem; font-weight: 600; margin-bottom: 6px;">Garment Title</label>
                        <input type="text" id="list-title" class="tm-input" placeholder="e.g. Vintage Denim Jacket" required>
                    </div>
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 16px;">
                        <div>
                            <label style="display: block; font-size: 0.85rem; font-weight: 600; margin-bottom: 6px;">Condition</label>
                            <input type="text" id="list-condition" class="tm-input" placeholder="e.g. Like New, Good" required>
                        </div>
                        <div>
                            <label style="display: block; font-size: 0.85rem; font-weight: 600; margin-bottom: 6px;">Material</label>
                            <input type="text" id="list-material" class="tm-input" placeholder="e.g. Cotton, Denim" required>
                        </div>
                    </div>
                    <div style="margin-bottom: 24px;">
                        <label style="display: block; font-size: 0.85rem; font-weight: 600; margin-bottom: 6px;">Thread Points Value</label>
                        <input type="number" id="list-points" class="tm-input" placeholder="150" min="10" max="1000" required>
                    </div>
                    <div style="display: flex; gap: 12px; justify-content: flex-end;">
                        <button type="button" id="cancel-modal" class="tm-btn tm-btn-outline">Cancel</button>
                        <button type="submit" id="btn-post-listing" class="tm-btn tm-btn-primary">Post Listing</button>
                    </div>
                </form>
            </div>
        </div>
    `;

    // Optimistic UI for Favorites Toggle
    document.querySelectorAll('.btn-favorite').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const id = parseInt(btn.dataset.id, 10);
            const icon = btn.querySelector('.fav-icon');
            const targetItem = state.localExchange.find(i => i.id === id);

            if (targetItem) {
                targetItem.isFavorite = !targetItem.isFavorite;
                icon.textContent = targetItem.isFavorite ? '♥' : '♡';
                icon.style.color = targetItem.isFavorite ? '#B95C32' : '#4A4A46';
                btn.style.transform = 'scale(1.2)';
                setTimeout(() => btn.style.transform = 'scale(1)', 150);
                showToast(targetItem.isFavorite ? 'Added to favorites' : 'Removed from favorites', 'info');
            }
        });
    });

    // Instant Button Feedback: Request Exchange (Default -> Pressed -> Sending... -> Request Sent)
    document.querySelectorAll('.btn-request-trade').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            if (btn.classList.contains('success') || btn.classList.contains('loading')) return;

            btn.classList.add('loading');
            btn.textContent = 'Sending...';

            setTimeout(() => {
                btn.classList.remove('loading');
                btn.classList.add('success');
                btn.textContent = 'Request Sent ✓';
                showToast('Exchange request sent to owner!', 'success');
            }, 600);
        });
    });

    // Modal Handlers
    const modal = document.getElementById('listing-modal');
    const openBtn = document.getElementById('btn-add-listing');
    const closeBtn = document.getElementById('close-modal');
    const cancelBtn = document.getElementById('cancel-modal');

    const openM = () => modal.classList.add('active');
    const closeM = () => modal.classList.remove('active');

    openBtn.addEventListener('click', openM);
    closeBtn.addEventListener('click', closeM);
    cancelBtn.addEventListener('click', closeM);

    document.getElementById('listing-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const postBtn = document.getElementById('btn-post-listing');
        postBtn.classList.add('loading');
        postBtn.textContent = 'Posting...';

        setTimeout(() => {
            const newItem = {
                id: Date.now(),
                item: document.getElementById('list-title').value,
                user: state.currentUser?.displayName ? state.currentUser.displayName.split(' ')[0] : 'You',
                distance: '0.4 km',
                condition: document.getElementById('list-condition').value,
                material: document.getElementById('list-material').value,
                points: parseInt(document.getElementById('list-points').value, 10),
                image: document.getElementById('list-image').value,
                isFavorite: false
            };

            state.localExchange.unshift(newItem);
            closeM();
            showToast('Garment listing posted successfully!', 'success');
            renderExchange(container); // Re-render marketplace
        }, 500);
    });
};
