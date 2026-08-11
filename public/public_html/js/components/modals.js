// modals.js - Interactive Modal Dialog Manager
import { state, updateState } from '../state.js';
import { showToast } from './toast.js';

export const openModal = (htmlContent) => {
    let backdrop = document.getElementById('tm-global-modal');
    if (!backdrop) {
        backdrop = document.createElement('div');
        backdrop.id = 'tm-global-modal';
        backdrop.className = 'tm-modal-backdrop';
        document.body.appendChild(backdrop);
    }

    backdrop.innerHTML = `<div class="tm-modal-content">${htmlContent}</div>`;
    
    // Show backdrop
    requestAnimationFrame(() => {
        backdrop.classList.add('active');
    });

    // Close logic on backdrop click
    backdrop.onclick = (e) => {
        if (e.target === backdrop) closeModal();
    };

    // ESC key support
    const handleKeyDown = (e) => {
        if (e.key === 'Escape') {
            closeModal();
            document.removeEventListener('keydown', handleKeyDown);
        }
    };
    document.addEventListener('keydown', handleKeyDown);
};

export const closeModal = () => {
    const backdrop = document.getElementById('tm-global-modal');
    if (backdrop) {
        backdrop.classList.remove('active');
        setTimeout(() => {
            backdrop.innerHTML = '';
        }, 250);
    }
};

// 1. Edit Profile Modal
export const openEditProfileModal = (onSuccess) => {
    const user = state.currentUser;
    const currentName = user?.displayName || 'Threader';
    const currentEmail = user?.email || 'user@example.com';
    const currentLocation = state.userLocation || 'Delhi, India';

    const html = `
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
            <h2 style="margin: 0; font-size: 1.4rem;">Edit Profile</h2>
            <button class="tm-modal-close" style="font-size: 1.5rem; color: var(--color-text-muted);" onclick="window.closeModal()">&times;</button>
        </div>
        <form id="edit-profile-form">
            <div style="margin-bottom: 16px;">
                <label style="display: block; font-size: 0.85rem; font-weight: 600; margin-bottom: 6px;">Display Name</label>
                <input type="text" id="edit-name" class="tm-input" value="${currentName}" required>
            </div>
            <div style="margin-bottom: 16px;">
                <label style="display: block; font-size: 0.85rem; font-weight: 600; margin-bottom: 6px;">Email Address <span style="font-weight: 400; color: var(--color-text-muted);">(Verified / Read-only)</span></label>
                <input type="email" class="tm-input" value="${currentEmail}" disabled style="background-color: var(--color-bg-oatmeal); cursor: not-allowed;">
            </div>
            <div style="margin-bottom: 24px;">
                <label style="display: block; font-size: 0.85rem; font-weight: 600; margin-bottom: 6px;">Location / Neighborhood</label>
                <input type="text" id="edit-location" class="tm-input" value="${currentLocation}" required>
            </div>
            <div style="display: flex; gap: 12px; justify-content: flex-end;">
                <button type="button" class="tm-btn tm-btn-outline" onclick="window.closeModal()">Cancel</button>
                <button type="submit" id="btn-save-profile" class="tm-btn tm-btn-primary">Save Changes</button>
            </div>
        </form>
    `;
    openModal(html);

    document.getElementById('edit-profile-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = document.getElementById('btn-save-profile');
        btn.classList.add('loading');
        btn.textContent = 'Saving...';

        setTimeout(() => {
            const newName = document.getElementById('edit-name').value;
            const newLoc = document.getElementById('edit-location').value;
            
            if (state.currentUser) {
                state.currentUser.displayName = newName;
            }
            updateState('userLocation', newLoc);

            showToast('Profile updated successfully!', 'success');
            closeModal();
            if (onSuccess) onSuccess();
        }, 500);
    });
};

// 2. Location Preferences Modal
export const openLocationModal = (onSuccess) => {
    const currentRadius = state.exchangeRadius || 5;
    const currentLocation = state.userLocation || 'Delhi, India';

    const html = `
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
            <h2 style="margin: 0; font-size: 1.4rem;">Location Preferences</h2>
            <button style="font-size: 1.5rem; color: var(--color-text-muted);" onclick="window.closeModal()">&times;</button>
        </div>
        <form id="location-pref-form">
            <div style="margin-bottom: 20px;">
                <label style="display: block; font-size: 0.85rem; font-weight: 600; margin-bottom: 6px;">Primary Neighborhood / City</label>
                <input type="text" id="loc-city" class="tm-input" value="${currentLocation}" required>
            </div>
            <div style="margin-bottom: 24px;">
                <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
                    <label style="font-size: 0.85rem; font-weight: 600;">Exchange Search Radius</label>
                    <span id="radius-val" style="font-weight: 700; color: var(--color-accent-terracotta);">${currentRadius} km</span>
                </div>
                <input type="range" id="loc-radius" min="1" max="25" value="${currentRadius}" style="width: 100%; accent-color: var(--color-accent-terracotta);">
                <p style="font-size: 0.75rem; color: var(--color-text-muted); margin-top: 6px;">Shows listings and local upcycling designers within this distance.</p>
            </div>
            <div style="display: flex; gap: 12px; justify-content: flex-end;">
                <button type="button" class="tm-btn tm-btn-outline" onclick="window.closeModal()">Cancel</button>
                <button type="submit" id="btn-save-loc" class="tm-btn tm-btn-primary">Save Preferences</button>
            </div>
        </form>
    `;
    openModal(html);

    const radiusInput = document.getElementById('loc-radius');
    const radiusVal = document.getElementById('radius-val');
    radiusInput.addEventListener('input', (e) => {
        radiusVal.textContent = `${e.target.value} km`;
    });

    document.getElementById('location-pref-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = document.getElementById('btn-save-loc');
        btn.classList.add('loading');

        setTimeout(() => {
            updateState('userLocation', document.getElementById('loc-city').value);
            updateState('exchangeRadius', parseInt(radiusInput.value, 10));
            
            showToast('Location preferences saved!', 'success');
            closeModal();
            if (onSuccess) onSuccess();
        }, 400);
    });
};

// 3. Notification Settings Modal
export const openNotificationsModal = (onSuccess) => {
    const prefs = state.notificationPrefs || { trades: true, designers: true, impact: true };

    const html = `
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
            <h2 style="margin: 0; font-size: 1.4rem;">Notification Settings</h2>
            <button style="font-size: 1.5rem; color: var(--color-text-muted);" onclick="window.closeModal()">&times;</button>
        </div>
        <form id="notif-form">
            <div style="display: flex; flex-direction: column; gap: 16px; margin-bottom: 24px;">
                <label style="display: flex; align-items: center; justify-content: space-between; cursor: pointer; padding: 12px; border-radius: var(--radius-sm); border: 1px solid var(--color-border-subtle);">
                    <div>
                        <div style="font-weight: 600; font-size: 0.9rem;">Exchange & Trade Requests</div>
                        <div style="font-size: 0.75rem; color: var(--color-text-muted);">Get notified when someone requests or accepts a garment trade.</div>
                    </div>
                    <input type="checkbox" id="notif-trades" ${prefs.trades ? 'checked' : ''} style="width: 20px; height: 20px; accent-color: var(--color-accent-terracotta);">
                </label>

                <label style="display: flex; align-items: center; justify-content: space-between; cursor: pointer; padding: 12px; border-radius: var(--radius-sm); border: 1px solid var(--color-border-subtle);">
                    <div>
                        <div style="font-weight: 600; font-size: 0.9rem;">Designer Upcycling Updates</div>
                        <div style="font-size: 0.75rem; color: var(--color-text-muted);">Notifications from local designers regarding upcycling requests.</div>
                    </div>
                    <input type="checkbox" id="notif-designers" ${prefs.designers ? 'checked' : ''} style="width: 20px; height: 20px; accent-color: var(--color-accent-terracotta);">
                </label>

                <label style="display: flex; align-items: center; justify-content: space-between; cursor: pointer; padding: 12px; border-radius: var(--radius-sm); border: 1px solid var(--color-border-subtle);">
                    <div>
                        <div style="font-weight: 600; font-size: 0.9rem;">Impact & Milestone Alerts</div>
                        <div style="font-size: 0.75rem; color: var(--color-text-muted);">Updates on Thread Points earned and garments kept alive.</div>
                    </div>
                    <input type="checkbox" id="notif-impact" ${prefs.impact ? 'checked' : ''} style="width: 20px; height: 20px; accent-color: var(--color-accent-terracotta);">
                </label>
            </div>

            <div style="display: flex; gap: 12px; justify-content: flex-end;">
                <button type="button" class="tm-btn tm-btn-outline" onclick="window.closeModal()">Cancel</button>
                <button type="submit" id="btn-save-notif" class="tm-btn tm-btn-primary">Save Settings</button>
            </div>
        </form>
    `;
    openModal(html);

    document.getElementById('notif-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = document.getElementById('btn-save-notif');
        btn.classList.add('loading');

        setTimeout(() => {
            updateState('notificationPrefs', {
                trades: document.getElementById('notif-trades').checked,
                designers: document.getElementById('notif-designers').checked,
                impact: document.getElementById('notif-impact').checked
            });
            showToast('Notification preferences updated!', 'success');
            closeModal();
            if (onSuccess) onSuccess();
        }, 400);
    });
};

// 4. Designer Application Modal
export const openDesignerApplyModal = (onSuccess) => {
    const html = `
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
            <div>
                <h2 style="margin: 0; font-size: 1.4rem;">Apply as a Verified Designer</h2>
                <p style="font-size: 0.8rem; color: var(--color-text-muted); margin-top: 2px;">Join Re Thread's circular upcycling network.</p>
            </div>
            <button style="font-size: 1.5rem; color: var(--color-text-muted);" onclick="window.closeModal()">&times;</button>
        </div>
        <form id="designer-apply-form">
            <div style="margin-bottom: 16px;">
                <label style="display: block; font-size: 0.85rem; font-weight: 600; margin-bottom: 6px;">Studio / Designer Name</label>
                <input type="text" id="des-name" class="tm-input" placeholder="e.g. Maya Upcycle Studio" required>
            </div>
            <div style="margin-bottom: 16px;">
                <label style="display: block; font-size: 0.85rem; font-weight: 600; margin-bottom: 6px;">Upcycling Specialities</label>
                <input type="text" id="des-spec" class="tm-input" placeholder="e.g. Denim Reconstruction, Patchwork, Embroidery" required>
            </div>
            <div style="margin-bottom: 20px;">
                <label style="display: block; font-size: 0.85rem; font-weight: 600; margin-bottom: 6px;">Portfolio or Instagram Link</label>
                <input type="url" id="des-portfolio" class="tm-input" placeholder="https://instagram.com/yourstudio" required>
            </div>
            <div style="display: flex; gap: 12px; justify-content: flex-end;">
                <button type="button" class="tm-btn tm-btn-outline" onclick="window.closeModal()">Cancel</button>
                <button type="submit" id="btn-submit-designer-app" class="tm-btn tm-btn-primary">Submit Application</button>
            </div>
        </form>
    `;
    openModal(html);

    document.getElementById('designer-apply-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = document.getElementById('btn-submit-designer-app');
        btn.classList.add('loading');
        btn.textContent = 'Submitting...';

        setTimeout(() => {
            showToast('Designer application submitted! Verification pending.', 'success');
            closeModal();
            if (onSuccess) onSuccess();
        }, 500);
    });
};

window.closeModal = closeModal;
