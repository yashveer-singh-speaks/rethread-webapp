// designers.js - Local Designer Upcycling Match View
import { state } from '../state.js';
import { showToast } from '../components/toast.js';

export const renderDesigners = (container) => {
    const location = state.userLocation || 'Delhi, India';
    const radius = state.exchangeRadius || 5;

    container.innerHTML = `
        <div style="max-width: 1100px; margin: 0 auto; width: 100%;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px; flex-wrap: wrap; gap: 16px;">
                <div>
                    <h1 style="margin: 0; font-size: 2rem;">Designer Connection</h1>
                    <p style="font-size: 0.85rem; color: var(--color-text-muted); display: flex; align-items: center; gap: 6px; margin-top: 4px;">
                        <span>📍</span> <span>Within ${radius} km of ${location}</span>
                    </p>
                </div>
            </div>

            <p style="margin-bottom: 28px; color: var(--color-text-muted); font-size: 0.95rem; max-width: 600px;">
                Connect with local textile artisans and designers who can upcycle, redesign, or repair your unused clothing into custom pieces.
            </p>

            <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 24px;">
                ${state.designers.map(designer => `
                    <div class="tm-card tm-card-tilt tm-card-interactive" style="padding: 24px; display: flex; flex-direction: column; justify-content: space-between; height: 100%;">
                        <div>
                            <div style="display: flex; gap: 16px; margin-bottom: 20px; align-items: center;">
                                <img src="${designer.image}" style="width: 64px; height: 64px; border-radius: 50%; object-fit: cover; border: 2px solid var(--color-surface-beige);" alt="${designer.name}">
                                <div>
                                    <h2 style="font-size: 1.3rem; margin-bottom: 2px;">${designer.name}</h2>
                                    <p style="font-size: 0.85rem; color: var(--color-accent-terracotta); font-weight: 600; margin: 0;">⭐ ${designer.rating}</p>
                                    <p style="font-size: 0.75rem; color: var(--color-text-muted); margin-top: 2px;">${designer.distance} away</p>
                                </div>
                            </div>
                            
                            <div style="margin-bottom: 20px;">
                                <h3 style="font-size: 0.75rem; margin-bottom: 10px; color: var(--color-text-muted); text-transform: uppercase; letter-spacing: 0.05em; font-weight: 700;">Specialities</h3>
                                <div style="display: flex; gap: 8px; flex-wrap: wrap;">
                                    ${designer.specialities.map(spec => `<span class="tm-tag lavender">${spec}</span>`).join('')}
                                </div>
                            </div>

                            <div style="background-color: var(--color-bg-oatmeal); padding: 12px; border-radius: var(--radius-sm); border: 1px solid var(--color-border-subtle); margin-bottom: 20px;">
                                <p style="font-size: 0.8rem; margin: 0; color: var(--color-text-near-black);">
                                    <strong>Status:</strong> Accepting 3 upcycling projects
                                </p>
                            </div>
                        </div>
                        
                        <button class="tm-btn tm-btn-primary btn-request-upcycle" data-id="${designer.id}" style="width: 100%;">
                            Send Upcycling Request
                        </button>
                    </div>
                `).join('')}
                
                <!-- Designer Signup CTA Tile -->
                <div class="tm-card tm-dashed full-center" style="height: 100%; flex-direction: column; text-align: center; padding: 32px 24px; min-height: 320px;">
                    <div style="font-size: 2.2rem; margin-bottom: 12px;">🧵</div>
                    <h3 style="font-size: 1.2rem; margin-bottom: 4px;">Are you a Designer?</h3>
                    <p style="color: var(--color-text-muted); font-size: 0.85rem; margin-bottom: 20px; max-width: 240px;">Join the Re Thread circular network and transform community clothing.</p>
                    <button class="tm-btn tm-btn-secondary" id="btn-apply-designer">Apply for Profile</button>
                </div>
            </div>
        </div>
    `;

    document.querySelectorAll('.btn-request-upcycle').forEach(btn => {
        btn.addEventListener('click', () => {
            if (btn.classList.contains('success') || btn.classList.contains('loading')) return;

            btn.classList.add('loading');
            btn.textContent = 'Sending...';

            setTimeout(() => {
                btn.classList.remove('loading');
                btn.classList.add('success');
                btn.textContent = 'Request Sent ✓';
                showToast('Upcycling request sent to designer!', 'success');
            }, 600);
        });
    });

    const applyBtn = document.getElementById('btn-apply-designer');
    if (applyBtn) {
        applyBtn.addEventListener('click', () => {
            showToast('Designer application form requested.', 'info');
        });
    }
};
