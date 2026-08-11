// login.js
import { loginWithGoogle, loginWithEmail, registerWithEmail } from '../auth.js';

export const renderLogin = (container) => {
    container.innerHTML = `
        <div class="full-center">
            <div class="tm-card tm-stitched" style="max-width: 400px; width: 100%; text-align: center;">
                <h1 style="color: var(--color-accent-terracotta); margin-bottom: 8px;">Re Thread</h1>
                <p style="margin-bottom: 32px; font-size: 0.9rem; color: var(--color-text-muted);">Don't throw it away. Give it another life.</p>
                
                <button id="btn-google-login" class="tm-btn tm-btn-secondary" style="width: 100%; margin-bottom: 24px; display: flex; justify-content: center;">
                    <svg width="18" height="18" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" style="margin-right: 8px;"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>
                    Continue with Google
                </button>
                
                <div style="display: flex; align-items: center; margin-bottom: 24px;">
                    <hr style="flex: 1; border: none; border-top: 1px dashed var(--color-text-muted); opacity: 0.3;">
                    <span style="padding: 0 16px; font-size: 0.8rem; color: var(--color-text-muted);">or</span>
                    <hr style="flex: 1; border: none; border-top: 1px dashed var(--color-text-muted); opacity: 0.3;">
                </div>
                
                <form id="email-auth-form">
                    <input type="email" id="auth-email" class="tm-input" placeholder="Email address" required style="margin-bottom: 16px;">
                    <input type="password" id="auth-password" class="tm-input" placeholder="Password" required style="margin-bottom: 24px;">
                    
                    <button type="submit" id="btn-email-action" class="tm-btn tm-btn-primary" style="width: 100%;">Sign In</button>
                </form>
                
                <p style="margin-top: 24px; font-size: 0.85rem;">
                    <span id="auth-toggle-text">New to Re Thread?</span> 
                    <a href="#" id="auth-toggle-btn" style="color: var(--color-accent-terracotta); font-weight: 500;">Create an account</a>
                </p>
                <p id="auth-error" style="color: red; font-size: 0.8rem; margin-top: 16px; display: none;"></p>
            </div>
        </div>
    `;

    let isLogin = true;
    const form = document.getElementById('email-auth-form');
    const toggleBtn = document.getElementById('auth-toggle-btn');
    const toggleText = document.getElementById('auth-toggle-text');
    const actionBtn = document.getElementById('btn-email-action');
    const errorEl = document.getElementById('auth-error');
    const googleBtn = document.getElementById('btn-google-login');

    toggleBtn.addEventListener('click', (e) => {
        e.preventDefault();
        isLogin = !isLogin;
        if (isLogin) {
            toggleText.textContent = "New to Re Thread?";
            toggleBtn.textContent = "Create an account";
            actionBtn.textContent = "Sign In";
        } else {
            toggleText.textContent = "Already have an account?";
            toggleBtn.textContent = "Sign In";
            actionBtn.textContent = "Sign Up";
        }
        errorEl.style.display = 'none';
    });

    googleBtn.addEventListener('click', async () => {
        errorEl.style.display = 'none';
        const { error } = await loginWithGoogle();
        if (error) {
            errorEl.textContent = error;
            errorEl.style.display = 'block';
        }
    });

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        errorEl.style.display = 'none';
        const email = document.getElementById('auth-email').value;
        const password = document.getElementById('auth-password').value;
        
        actionBtn.disabled = true;
        actionBtn.textContent = "Please wait...";
        
        let result;
        if (isLogin) {
            result = await loginWithEmail(email, password);
        } else {
            result = await registerWithEmail(email, password);
        }
        
        if (result.error) {
            errorEl.textContent = result.error;
            errorEl.style.display = 'block';
            actionBtn.disabled = false;
            actionBtn.textContent = isLogin ? "Sign In" : "Sign Up";
        }
        // Success is handled by auth state observer in app.js
    });
};
