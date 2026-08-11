// toast.js - Reusable Notification Feedback Toast System

export const showToast = (message, type = 'success') => {
    let container = document.getElementById('tm-toast-container');
    if (!container) {
        container = document.createElement('div');
        container.id = 'tm-toast-container';
        container.style.cssText = `
            position: fixed;
            bottom: 84px;
            right: 24px;
            z-index: 2000;
            display: flex;
            flex-direction: column;
            gap: 10px;
            pointer-events: none;
        `;
        document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = `tm-toast tm-toast-${type}`;
    
    const bgColor = type === 'success' ? '#46503D' : type === 'error' ? '#B95C32' : '#324A59';
    const icon = type === 'success' ? '✓' : type === 'error' ? '✕' : 'ℹ';

    toast.style.cssText = `
        background-color: ${bgColor};
        color: #FFFFFF;
        padding: 12px 20px;
        border-radius: 8px;
        font-family: var(--font-sans);
        font-size: 0.9rem;
        font-weight: 500;
        box-shadow: 0 4px 16px rgba(0,0,0,0.15);
        display: flex;
        align-items: center;
        gap: 10px;
        opacity: 0;
        transform: translateY(10px);
        transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
        pointer-events: auto;
    `;

    toast.innerHTML = `<span style="font-weight: 700; font-size: 1.1rem;">${icon}</span> <span>${message}</span>`;
    container.appendChild(toast);

    // Trigger animation
    requestAnimationFrame(() => {
        toast.style.opacity = '1';
        toast.style.transform = 'translateY(0)';
    });

    // Auto dismiss
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(-10px)';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
};
