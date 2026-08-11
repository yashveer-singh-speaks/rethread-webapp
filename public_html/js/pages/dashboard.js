// dashboard.js - High Contrast Home Dashboard View
import { state } from '../state.js';
import { navigateTo } from '../app.js';
import { showToast } from '../components/toast.js';

export const renderDashboard = (container) => {
    const user = state.currentUser;
    const displayName = user?.displayName ? user.displayName.split(' ')[0] : 'Threader';

    container.innerHTML = `
        <div style="max-width: 1100px; margin: 0 auto; width: 100%;">
            <!-- Greeting Header -->
            <div style="margin-bottom: 28px; display: flex; justify-content: space-between; align-items: flex-end; flex-wrap: wrap; gap: 16px;">
                <div>
                    <h1 style="margin: 0; font-size: 2rem;">Hello, ${displayName} 👋</h1>
                    <p style="color: var(--color-text-muted); font-size: 0.9rem; margin-top: 4px;">Every thread you share creates a better tomorrow.</p>
                </div>
                <div style="display: flex; align-items: center; gap: 6px; background-color: #FFFFFF; border: 1px solid var(--color-border-subtle); padding: 8px 14px; border-radius: var(--radius-pill); font-size: 0.85rem; font-weight: 500;">
                    <span>📍</span> <span>${state.userLocation || 'Delhi, India'}</span>
                </div>
            </div>

            <div class="dashboard-grid">
                <!-- Primary AI Scan Hero CTA -->
                <div class="col-span-full">
                    <div class="tm-card primary" style="display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; padding: 48px 24px; cursor: pointer;" id="dash-scan-btn">
                        <div style="width: 72px; height: 72px; border-radius: 50%; background: rgba(255,255,255,0.15); display: flex; align-items: center; justify-content: center; margin-bottom: 16px; border: 1.5px dashed rgba(255,255,255,0.5);">
                            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/></svg>
                        </div>
                        <h2 style="font-size: 1.8rem; margin-bottom: 8px;">Scan a Clothing Item</h2>
                        <p style="opacity: 0.9; font-size: 0.95rem; max-width: 420px; line-height: 1.4;">Take a photo or upload an image to discover what your unused clothes can become next.</p>
                        <button class="tm-btn tm-btn-primary" style="margin-top: 20px; background-color: var(--color-accent-terracotta); padding: 10px 28px;">
                            Start AI Scan →
                        </button>
                    </div>
                </div>

                <!-- 4 Quick Impact Metric Cards -->
                <div class="col-span-full" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 16px;">
                    <div class="tm-card" style="text-align: center; padding: 16px;">
                        <div style="font-size: 1.4rem; color: var(--color-primary-green); margin-bottom: 4px;">👕</div>
                        <div style="font-size: 1.6rem; font-family: var(--font-serif); font-weight: 700;">${state.impact.scanned}</div>
                        <div style="font-size: 0.75rem; color: var(--color-text-muted); font-weight: 600;">Items Scanned</div>
                    </div>

                    <div class="tm-card" style="text-align: center; padding: 16px;">
                        <div style="font-size: 1.4rem; color: var(--color-accent-terracotta); margin-bottom: 4px;">🔄</div>
                        <div style="font-size: 1.6rem; font-family: var(--font-serif); font-weight: 700;">${state.impact.traded}</div>
                        <div style="font-size: 0.75rem; color: var(--color-text-muted); font-weight: 600;">Trades Completed</div>
                    </div>

                    <div class="tm-card" style="text-align: center; padding: 16px;">
                        <div style="font-size: 1.4rem; color: var(--color-accent-lavender); margin-bottom: 4px;">✂️</div>
                        <div style="font-size: 1.6rem; font-family: var(--font-serif); font-weight: 700;">${state.impact.upcycled}</div>
                        <div style="font-size: 0.75rem; color: var(--color-text-muted); font-weight: 600;">Upcycled</div>
                    </div>

                    <div class="tm-card" style="text-align: center; padding: 16px;">
                        <div style="font-size: 1.4rem; color: var(--color-accent-dusty-blue); margin-bottom: 4px;">♻️</div>
                        <div style="font-size: 1.6rem; font-family: var(--font-serif); font-weight: 700;">${state.impact.recycled}</div>
                        <div style="font-size: 0.75rem; color: var(--color-text-muted); font-weight: 600;">Recycled</div>
                    </div>
                </div>

                <!-- Points & Recent Wardrobe Columns -->
                <div class="col-span-4">
                    <div class="tm-card" style="height: 100%; display: flex; flex-direction: column; justify-content: space-between;">
                        <div>
                            <h3 style="margin-bottom: 12px; font-size: 1.1rem;">My Thread Points</h3>
                            <div style="display: flex; align-items: baseline; gap: 8px;">
                                <span style="font-size: 2.6rem; font-family: var(--font-serif); font-weight: 700; color: var(--color-accent-terracotta);">${state.impact.points.toLocaleString()}</span>
                                <span style="font-size: 1.2rem; font-weight: 600; color: var(--color-text-muted);">pts</span>
                            </div>
                            <p style="font-size: 0.85rem; color: var(--color-text-muted); margin-top: 8px;">Non-monetary circular reward points earned through garment reuse.</p>
                        </div>
                        <button class="tm-btn tm-btn-outline" style="width: 100%; margin-top: 16px;" onclick="window.appNavigateTo('profile')">View Impact Profile →</button>
                    </div>
                </div>

                <div class="col-span-8">
                    <div class="tm-card" style="height: 100%;">
                        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px;">
                            <h3 style="font-size: 1.1rem; margin: 0;">Digital Wardrobe Sneak Peek</h3>
                            <a href="#" id="view-wardrobe-link" style="font-size: 0.85rem; font-weight: 600; color: var(--color-accent-terracotta);">View All →</a>
                        </div>
                        <div style="display: flex; gap: 16px; overflow-x: auto; padding-bottom: 6px;">
                            ${state.wardrobe.map(item => `
                                <div class="tm-card-interactive" style="min-width: 130px; border-radius: var(--radius-sm); overflow: hidden; background: #FFFFFF; border: 1px solid var(--color-border-subtle); padding: 8px;">
                                    <div style="height: 120px; background-image: url('${item.image}'); background-size: cover; background-position: center; border-radius: 4px; margin-bottom: 8px;"></div>
                                    <p style="font-size: 0.8rem; font-weight: 600; margin: 0;">${item.color} ${item.category}</p>
                                    <span class="tm-tag ${item.status === 'In Wardrobe' ? 'green' : 'blue'}" style="font-size: 0.6rem; padding: 2px 6px; margin-top: 4px;">${item.status}</span>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;

    document.getElementById('dash-scan-btn').addEventListener('click', () => navigateTo('scanner'));
    document.getElementById('view-wardrobe-link').addEventListener('click', (e) => {
        e.preventDefault();
        navigateTo('wardrobe');
    });
};
