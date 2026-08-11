// app.js - Single Page Application Core & Navigation Handler
import { observeAuthState, logoutUser } from './auth.js';
import { state, updateState } from './state.js';
import { renderLogin } from './pages/login.js';
import { renderDashboard } from './pages/dashboard.js';
import { renderScanner } from './pages/scanner.js';
import { renderWardrobe } from './pages/wardrobe.js';
import { renderExchange } from './pages/exchange.js';
import { renderDesigners } from './pages/designers.js';
import { renderProfile } from './pages/profile.js';
import { renderNavigation } from './components/navigation.js';

const mainContent = document.getElementById('main-content');
const mainNav = document.getElementById('main-nav');
const appLoading = document.getElementById('app-loading');

export const navigateTo = (route) => {
    mainContent.innerHTML = '';
    
    // Update active nav highlights
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
        if (item.dataset.route === route) {
            item.classList.add('active');
        }
    });

    switch (route) {
        case 'login':
            renderLogin(mainContent);
            mainNav.classList.add('hidden');
            break;
        case 'dashboard':
            renderDashboard(mainContent);
            mainNav.classList.remove('hidden');
            break;
        case 'scanner':
            renderScanner(mainContent);
            mainNav.classList.remove('hidden');
            break;
        case 'wardrobe':
            renderWardrobe(mainContent);
            mainNav.classList.remove('hidden');
            break;
        case 'exchange':
            renderExchange(mainContent);
            mainNav.classList.remove('hidden');
            break;
        case 'designers':
            renderDesigners(mainContent);
            mainNav.classList.remove('hidden');
            break;
        case 'profile':
            renderProfile(mainContent);
            mainNav.classList.remove('hidden');
            break;
        default:
            renderDashboard(mainContent);
            mainNav.classList.remove('hidden');
            break;
    }
    
    // Smooth scroll to top on page switch
    window.scrollTo({ top: 0, behavior: 'smooth' });
};

// Expose globally for inline button handlers
window.appNavigateTo = navigateTo;

export const initApp = () => {
    // Render navigation component
    renderNavigation(mainNav);
    
    // Global click & keyboard navigation listener
    const handleNavTrigger = (e) => {
        const navItem = e.target.closest('.nav-item');
        if (navItem) {
            const route = navItem.dataset.route;
            if (route) navigateTo(route);
        }
    };

    mainNav.addEventListener('click', handleNavTrigger);
    mainNav.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleNavTrigger(e);
        }
    });

    // Listen to Firebase Auth state
    observeAuthState((user) => {
        if (appLoading) appLoading.style.display = 'none';
        updateState('currentUser', user);
        
        if (user) {
            navigateTo('dashboard');
        } else {
            navigateTo('login');
        }
    });
};

document.addEventListener('DOMContentLoaded', initApp);

window.appLogout = async () => {
    await logoutUser();
};
