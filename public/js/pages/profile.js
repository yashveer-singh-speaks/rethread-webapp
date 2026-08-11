// profile.js - Profile View with Integrated Designer Hub Card
import { state } from '../state.js';
import { openEditProfileModal, openLocationModal, openNotificationsModal, openDesignerApplyModal } from '../components/modals.js';
import { navigateTo } from '../app.js';
import { showToast } from '../components/toast.js';

export const renderProfile = (container) => {
    const user = state.currentUser;
    const displayName = user?.displayName || 'Aisha Sharma';
    const email = user?.email || 'aisha.sharma@example.com';
    const location = state.userLocation || 'Delhi, India';
    const initialLetter = displayName.charAt(0).toUpperCase();

    const activityLog = state.activityLog || [
        { id: 1, action: 'Garment Scanned', item: 'Black Leather Jacket', time: '2 hours ago', icon: '📷', points: '+10' },
        { id: 2, action: 'Trade Accepted', item: 'Beige Hoodie with Arjun', time: '1 day ago', icon: '🔄', points: '+150' },
        { id: 3, action: 'Sent for Upcycling', item: 'Denim Jacket to Maya Studio', time: '3 days ago', icon: '✂️', points: '+50' }
    ];

    container.innerHTML = `
        <div style="max-width: 1000px; margin: 0 auto; width: 100%;">
            <!-- Header -->
            <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 28px;">
                <div>
                    <h1 style="margin: 0; font-size: 2rem;">My Profile</h1>
                    <p style="color: var(--color-text-muted); font-size: 0.9rem; margin-top: 4px;">Manage identity, circular impact metrics, designer connections, and account settings.</p>
                </div>
                <button id="btn-logout" class="tm-btn tm-btn-outline" aria-label="Log Out of Account">
                    <span>Log Out</span>
                </button>
            </div>

            <!-- Profile Identity Card -->
            <div class="tm-card" style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 20px; margin-bottom: 24px; background-color: #FFFFFF;">
                <div style="display: flex; align-items: center; gap: 20px;">
                    <div style="width: 76px; height: 76px; border-radius: 50%; background-color: var(--color-surface-beige); display: flex; align-items: center; justify-content: center; font-size: 2.2rem; font-family: var(--font-serif); font-weight: 700; color: var(--color-accent-terracotta); border: 2px solid var(--color-accent-terracotta);">
                        ${initialLetter}
                    </div>
                    <div>
                        <div style="display: flex; align-items: center; gap: 10px;">
                            <h2 style="margin: 0; font-size: 1.4rem;">${displayName}</h2>
                            <span class="tm-tag green" style="font-size: 0.65rem;">Circular Member</span>
                        </div>
                        <p style="color: var(--color-text-muted); font-size: 0.9rem; margin-top: 2px;">${email}</p>
                        <p style="color: var(--color-text-light); font-size: 0.8rem; margin-top: 4px; display: flex; align-items: center; gap: 4px;">
                            <span>📍</span> <span>${location}</span>
                        </p>
                    </div>
                </div>
                <button id="btn-edit-profile-top" class="tm-btn tm-btn-secondary" style="min-height: 40px;">
                    <span>Edit Profile</span>
                </button>
            </div>

            <!-- Designer Options Hub Card (Directly Below Profile Card) -->
            <div class="tm-card" style="background-color: var(--color-surface-beige); margin-bottom: 32px; border: 1.5px solid var(--color-border-subtle); padding: 24px;">
                <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 16px; margin-bottom: 16px;">
                    <div>
                        <h3 style="margin: 0; font-size: 1.2rem; font-family: var(--font-sans); font-weight: 700; color: var(--color-text-near-black);">Designer & Upcycling Hub</h3>
                        <p style="font-size: 0.85rem; color: var(--color-text-muted); margin-top: 2px;">Connect with local upcycling artisans or offer your own design services.</p>
                    </div>
                </div>

                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 16px;">
                    <!-- Option 1: Are you a designer? Apply -->
                    <div class="tm-card tm-card-interactive" style="background: #FFFFFF; padding: 20px; display: flex; flex-direction: column; justify-content: space-between; height: 100%;">
                        <div>
                            <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 8px;">
                                <span style="font-size: 1.4rem;">🧵</span>
                                <h4 style="margin: 0; font-size: 1.05rem; font-family: var(--font-sans);">Are you a designer?</h4>
                            </div>
                            <p style="font-size: 0.8rem; color: var(--color-text-muted); line-height: 1.4; margin-bottom: 16px;">
                                Offer upcycling and garment redesign services to your local community.
                            </p>
                        </div>
                        <button id="btn-designer-apply-option" class="tm-btn tm-btn-secondary" style="width: 100%;">
                            Apply as Designer
                        </button>
                    </div>

                    <!-- Option 2: Finding a designer? Find -->
                    <div class="tm-card tm-card-interactive" style="background: #FFFFFF; padding: 20px; display: flex; flex-direction: column; justify-content: space-between; height: 100%;">
                        <div>
                            <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 8px;">
                                <span style="font-size: 1.4rem;">🔍</span>
                                <h4 style="margin: 0; font-size: 1.05rem; font-family: var(--font-sans);">Finding a designer?</h4>
                            </div>
                            <p style="font-size: 0.8rem; color: var(--color-text-muted); line-height: 1.4; margin-bottom: 16px;">
                                Browse profiles of nearby designers to upcycle or transform your unused clothes.
                            </p>
                        </div>
                        <button id="btn-designer-find-option" class="tm-btn tm-btn-primary" style="width: 100%;">
                            Find a Designer →
                        </button>
                    </div>
                </div>
            </div>

            <!-- My Impact Summary Section -->
            <div style="margin-bottom: 36px;">
                <div style="display: flex; justify-content: space-between; align-items: flex-end; margin-bottom: 16px;">
                    <div>
                        <h2 style="font-size: 1.3rem; margin: 0;">My Impact Summary</h2>
                        <p style="font-size: 0.85rem; color: var(--color-text-muted); margin-top: 2px;">Your contribution to circular fashion and garment lifecycle extension.</p>
                    </div>
                </div>

                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); gap: 16px; margin-bottom: 16px;">
                    <div class="tm-card" style="text-align: center; padding: 20px 16px; border-top: 4px solid var(--color-accent-terracotta);">
                        <div style="font-size: 2rem; font-family: var(--font-serif); font-weight: 700; color: var(--color-accent-terracotta); line-height: 1;">${state.impact.points.toLocaleString()}</div>
                        <div style="font-size: 0.85rem; font-weight: 600; margin-top: 8px;">Thread Points</div>
                        <div style="font-size: 0.75rem; color: var(--color-text-muted); margin-top: 2px;">Reward points earned</div>
                    </div>

                    <div class="tm-card" style="text-align: center; padding: 20px 16px; border-top: 4px solid var(--color-primary-green);">
                        <div style="font-size: 2rem; font-family: var(--font-serif); font-weight: 700; color: var(--color-primary-green); line-height: 1;">${state.impact.scanned}</div>
                        <div style="font-size: 0.85rem; font-weight: 600; margin-top: 8px;">Items Kept Alive</div>
                        <div style="font-size: 0.75rem; color: var(--color-text-muted); margin-top: 2px;">Garments saved</div>
                    </div>

                    <div class="tm-card" style="text-align: center; padding: 20px 16px; border-top: 4px solid var(--color-accent-terracotta);">
                        <div style="font-size: 1.8rem; font-family: var(--font-serif); font-weight: 700; color: var(--color-text-near-black); line-height: 1;">${state.impact.traded}</div>
                        <div style="font-size: 0.85rem; font-weight: 600; margin-top: 8px;">Traded</div>
                        <div style="font-size: 0.75rem; color: var(--color-text-muted); margin-top: 2px;">Peer exchanges</div>
                    </div>

                    <div class="tm-card" style="text-align: center; padding: 20px 16px; border-top: 4px solid var(--color-accent-lavender);">
                        <div style="font-size: 1.8rem; font-family: var(--font-serif); font-weight: 700; color: var(--color-text-near-black); line-height: 1;">${state.impact.upcycled}</div>
                        <div style="font-size: 0.85rem; font-weight: 600; margin-top: 8px;">Upcycled</div>
                        <div style="font-size: 0.75rem; color: var(--color-text-muted); margin-top: 2px;">With designers</div>
                    </div>

                    <div class="tm-card" style="text-align: center; padding: 20px 16px; border-top: 4px solid var(--color-accent-dusty-blue);">
                        <div style="font-size: 1.8rem; font-family: var(--font-serif); font-weight: 700; color: var(--color-text-near-black); line-height: 1;">${state.impact.recycled}</div>
                        <div style="font-size: 0.85rem; font-weight: 600; margin-top: 8px;">Recycled</div>
                        <div style="font-size: 0.75rem; color: var(--color-text-muted); margin-top: 2px;">Textile materials</div>
                    </div>
                </div>

                <div class="tm-card" style="background-color: var(--color-surface-beige); border-left: 4px solid var(--color-primary-green); padding: 16px 20px;">
                    <div style="display: flex; gap: 12px; align-items: flex-start;">
                        <span style="font-size: 1.2rem;">💡</span>
                        <div style="font-size: 0.85rem; color: var(--color-text-near-black);">
                            <strong>Understanding Your Impact Metrics:</strong>
                            <p style="margin-top: 4px; color: var(--color-text-muted);">
                                <strong>Thread Points</strong> are Re Thread's internal non-monetary participation points earned whenever you trade, upcycle, or recycle unused clothing.<br>
                                <strong>Items Kept Alive</strong> represents the total count of your garments redirected from landfills into active community circulation.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Recent Activity Stream -->
            <div style="margin-bottom: 36px;">
                <h2 style="font-size: 1.3rem; margin-bottom: 16px;">Recent Activity</h2>
                <div class="tm-card" style="padding: 0; overflow: hidden;">
                    ${activityLog.map((act, index) => `
                        <div style="padding: 16px 20px; border-bottom: ${index === activityLog.length - 1 ? 'none' : '1px solid var(--color-border-subtle)'}; display: flex; align-items: center; justify-content: space-between;">
                            <div style="display: flex; align-items: center; gap: 16px;">
                                <div style="width: 40px; height: 40px; border-radius: 50%; background-color: var(--color-bg-oatmeal); display: flex; align-items: center; justify-content: center; font-size: 1.2rem;">${act.icon}</div>
                                <div>
                                    <div style="font-weight: 600; font-size: 0.95rem;">${act.action}</div>
                                    <div style="font-size: 0.8rem; color: var(--color-text-muted); margin-top: 2px;">${act.item}</div>
                                </div>
                            </div>
                            <div style="text-align: right;">
                                <div style="font-weight: 700; font-size: 0.85rem; color: var(--color-primary-green);">${act.points} pts</div>
                                <div style="font-size: 0.75rem; color: var(--color-text-light); margin-top: 2px;">${act.time}</div>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>

            <!-- Account Settings Section -->
            <div style="margin-bottom: 40px;">
                <h2 style="font-size: 1.3rem; margin-bottom: 16px;">Account Settings</h2>
                <div class="tm-card" style="padding: 0; overflow: hidden;">
                    <div id="row-setting-profile" class="setting-row" tabindex="0" role="button" aria-label="Edit Profile Details">
                        <div style="display: flex; align-items: center; gap: 16px;">
                            <div class="setting-icon">👤</div>
                            <div>
                                <div style="font-weight: 600; font-size: 0.95rem; color: var(--color-text-near-black);">Edit Profile</div>
                                <div style="font-size: 0.8rem; color: var(--color-text-muted); margin-top: 2px;">Update your display name, photo, and account details.</div>
                            </div>
                        </div>
                        <span class="setting-arrow">→</span>
                    </div>

                    <div id="row-setting-location" class="setting-row" tabindex="0" role="button" aria-label="Location Preferences">
                        <div style="display: flex; align-items: center; gap: 16px;">
                            <div class="setting-icon">📍</div>
                            <div>
                                <div style="font-weight: 600; font-size: 0.95rem; color: var(--color-text-near-black);">Location Preferences</div>
                                <div style="font-size: 0.8rem; color: var(--color-text-muted); margin-top: 2px;">Configure your exchange search radius and local neighborhood.</div>
                            </div>
                        </div>
                        <span class="setting-arrow">→</span>
                    </div>

                    <div id="row-setting-notif" class="setting-row" tabindex="0" role="button" aria-label="Notification Settings">
                        <div style="display: flex; align-items: center; gap: 16px;">
                            <div class="setting-icon">🔔</div>
                            <div>
                                <div style="font-weight: 600; font-size: 0.95rem; color: var(--color-text-near-black);">Notification Settings</div>
                                <div style="font-size: 0.8rem; color: var(--color-text-muted); margin-top: 2px;">Manage trade requests, upcycle alerts, and community messages.</div>
                            </div>
                        </div>
                        <span class="setting-arrow">→</span>
                    </div>
                </div>
            </div>
        </div>
    `;

    const attachRowAction = (id, handler) => {
        const row = document.getElementById(id);
        if (row) {
            row.addEventListener('click', handler);
            row.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handler();
                }
            });
        }
    };

    const reRender = () => renderProfile(container);

    attachRowAction('row-setting-profile', () => openEditProfileModal(reRender));
    attachRowAction('row-setting-location', () => openLocationModal(reRender));
    attachRowAction('row-setting-notif', () => openNotificationsModal(reRender));
    
    document.getElementById('btn-edit-profile-top').addEventListener('click', () => openEditProfileModal(reRender));

    // Designer Hub Options Handlers
    document.getElementById('btn-designer-apply-option').addEventListener('click', () => {
        openDesignerApplyModal();
    });

    document.getElementById('btn-designer-find-option').addEventListener('click', () => {
        navigateTo('designers');
    });

    // Reliable Logout Handler
    document.getElementById('btn-logout').addEventListener('click', () => {
        const btn = document.getElementById('btn-logout');
        btn.classList.add('loading');
        btn.textContent = 'Logging out...';

        setTimeout(() => {
            if (window.appLogout) {
                window.appLogout();
                showToast('Successfully logged out.', 'info');
            }
        }, 400);
    });
};
