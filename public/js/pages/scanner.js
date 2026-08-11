// scanner.js - AI Scanner Experience View using NVIDIA API
import { navigateTo } from '../app.js';
import { state } from '../state.js';
import { showToast } from '../components/toast.js';

export const renderScanner = (container) => {
    container.innerHTML = `
        <div style="max-width: 840px; margin: 0 auto; width: 100%;">
            <!-- Step 1: Upload Dropzone -->
            <div id="scan-step-1" class="full-center" style="flex-direction: column; height: auto; min-height: 500px;">
                <div class="tm-card tm-dashed" style="max-width: 540px; width: 100%; text-align: center; padding: 48px 28px;">
                    <div style="width: 72px; height: 72px; border-radius: 50%; background-color: var(--color-bg-oatmeal); display: flex; align-items: center; justify-content: center; margin: 0 auto 20px auto; color: var(--color-primary-green);">
                        <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/></svg>
                    </div>

                    <h1 style="margin-bottom: 8px; font-size: 1.8rem;">Scan Clothing Garment</h1>
                    <p style="color: var(--color-text-muted); margin-bottom: 28px; font-size: 0.9rem; line-height: 1.4;">
                        Upload or photograph your unused garment. Our AI scanner (powered by NVIDIA Nemotron VL) will identify its category, material, and condition to recommend its best circular path.
                    </p>
                    
                    <input type="file" id="scan-upload" accept="image/*" style="display: none;">
                    <button id="btn-trigger-upload" class="tm-btn tm-btn-primary" style="padding: 12px 28px;">
                        Choose Image File
                    </button>
                </div>
            </div>

            <!-- Step 2: Thread Loader Animation -->
            <div id="scan-step-2" class="full-center hidden" style="flex-direction: column; height: auto; min-height: 500px;">
                <div class="thread-loader" style="margin-bottom: 24px; transform: scale(1.5);"></div>
                <h2 style="font-family: var(--font-serif); color: var(--color-primary-green); font-size: 1.6rem;">Analysing Garment Profile...</h2>
                <p style="color: var(--color-text-muted); margin-top: 8px; font-size: 0.9rem;">Extracting category, weave material, and visible wear indicators.</p>
            </div>

            <!-- Step 3: AI Analysis Result -->
            <div id="scan-step-3" class="hidden">
                <div style="display: flex; align-items: center; margin-bottom: 24px; cursor: pointer; color: var(--color-text-muted);" id="scan-back-btn">
                    <span style="margin-right: 8px;">←</span> <span>Scan Another Item</span>
                </div>
                
                <h1 style="margin-bottom: 20px; font-size: 1.8rem;">AI Garment Analysis</h1>
                
                <div class="dashboard-grid">
                    <div class="col-span-6">
                        <div class="tm-card" style="padding: 16px; display: flex; align-items: center; justify-content: center; background: #FFFFFF; height: 380px;">
                            <img id="scanned-image-preview" src="" style="max-height: 340px; border-radius: var(--radius-sm); object-fit: contain;" alt="Scanned item">
                        </div>
                    </div>
                    
                    <div class="col-span-6">
                        <div class="tm-card" style="height: 380px; display: flex; flex-direction: column; justify-content: space-between;">
                            <div id="ai-result-content">
                                <!-- Dynamic Content goes here -->
                            </div>
                            
                            <div style="background-color: var(--color-bg-oatmeal); border-left: 3px solid var(--color-primary-green); padding: 12px 14px; border-radius: 4px;">
                                <p id="ai-explanation" style="font-size: 0.85rem; font-style: italic; color: var(--color-primary-green); margin: 0;">
                                    Loading explanation...
                                </p>
                            </div>
                        </div>
                    </div>

                    <!-- Recommended Lifecycle Action Options -->
                    <div class="col-span-full" style="margin-top: 12px;">
                        <h2 style="font-size: 1.3rem; margin-bottom: 16px;">Choose What To Do Next</h2>
                        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 20px;">
                            <!-- Trade -->
                            <div class="tm-card tm-card-interactive" style="border: 2px solid var(--color-accent-terracotta); text-align: center; padding: 24px 16px;" id="card-action-trade">
                                <div style="font-size: 2.2rem; margin-bottom: 8px;">🤝</div>
                                <h3 style="margin-bottom: 4px; font-size: 1.1rem;">Trade It</h3>
                                <p style="font-size: 0.75rem; color: var(--color-text-muted);">Pass to a local member who will wear it</p>
                                <button class="tm-btn tm-btn-primary" style="margin-top: 16px; width: 100%; min-height: 38px;" id="btn-select-trade">Select Trade Path</button>
                            </div>
                            
                            <!-- Upcycle -->
                            <div class="tm-card tm-card-interactive" style="border: 2px solid var(--color-accent-lavender); text-align: center; padding: 24px 16px;" id="card-action-upcycle">
                                <div style="font-size: 2.2rem; margin-bottom: 8px;">✂️</div>
                                <h3 style="margin-bottom: 4px; font-size: 1.1rem;">Upcycle It</h3>
                                <p style="font-size: 0.75rem; color: var(--color-text-muted);">Redesign with a local fashion designer</p>
                                <button class="tm-btn tm-btn-secondary" style="margin-top: 16px; width: 100%; min-height: 38px;" id="btn-select-upcycle">Select Upcycle</button>
                            </div>

                            <!-- Recycle -->
                            <div class="tm-card tm-card-interactive" style="border: 2px solid var(--color-accent-dusty-blue); text-align: center; padding: 24px 16px;" id="card-action-recycle">
                                <div style="font-size: 2.2rem; margin-bottom: 8px;">♻️</div>
                                <h3 style="margin-bottom: 4px; font-size: 1.1rem;">Recycle It</h3>
                                <p style="font-size: 0.75rem; color: var(--color-text-muted);">Return to textile recycling stream</p>
                                <button class="tm-btn tm-btn-secondary" style="margin-top: 16px; width: 100%; min-height: 38px;" id="btn-select-recycle">Select Recycle</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;

    const step1 = document.getElementById('scan-step-1');
    const step2 = document.getElementById('scan-step-2');
    const step3 = document.getElementById('scan-step-3');
    const fileInput = document.getElementById('scan-upload');

    document.getElementById('btn-trigger-upload').addEventListener('click', () => fileInput.click());

    fileInput.addEventListener('change', (e) => {
        if (e.target.files.length > 0) {
            step1.classList.add('hidden');
            step2.classList.remove('hidden');

            const file = e.target.files[0];
            const reader = new FileReader();
            
            reader.onload = async (event) => {
                const base64Image = event.target.result;
                document.getElementById('scanned-image-preview').src = base64Image;

                try {
                    // Call our Node.js Backend API
                    const response = await fetch('/api/analyze-image', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify({ image: base64Image })
                    });

                    if (!response.ok) throw new Error('API Error');
                    const aiData = await response.json();

                    // Dynamically populate the AI Result
                    document.getElementById('ai-result-content').innerHTML = `
                        <div style="display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 16px;">
                            <span class="tm-tag">${aiData.category.toUpperCase()}</span>
                            <span class="tm-tag">${aiData.colour.toUpperCase()}</span>
                            <span class="tm-tag green">${aiData.condition.toUpperCase()}</span>
                            <span class="tm-tag blue">${aiData.material.toUpperCase()}</span>
                        </div>
                        <h2 style="margin-bottom: 8px; font-size: 1.4rem;">${aiData.colour} ${aiData.category}</h2>
                        <p style="font-size: 0.85rem; color: var(--color-text-muted); margin-bottom: 16px; line-height: 1.5;">
                            <strong>Visible Wear:</strong> ${aiData.visibleWear}<br>
                            <strong>Material Composition:</strong> ${aiData.material}<br>
                            <strong>Estimated Usability:</strong> ${aiData.usability}<br>
                            <strong>Style:</strong> ${aiData.style}
                        </p>
                    `;
                    document.getElementById('ai-explanation').innerHTML = `"${aiData.explanation}"`;

                    // Handle Recommended Action highlighting
                    const recAction = aiData.recommendedAction.toLowerCase();
                    const actionCards = ['trade', 'upcycle', 'recycle'];
                    actionCards.forEach(act => {
                        const card = document.getElementById(`card-action-${act}`);
                        if (act === recAction) {
                            card.style.boxShadow = '0 0 0 4px rgba(185, 92, 50, 0.2)';
                            card.style.backgroundColor = '#FFFFFF';
                        }
                    });

                    step2.classList.add('hidden');
                    step3.classList.remove('hidden');
                    showToast('Garment analysis complete!', 'success');

                } catch (error) {
                    console.error("AI Scan Error:", error);
                    step2.classList.add('hidden');
                    step1.classList.remove('hidden');
                    showToast('Failed to analyze image. Please try again.', 'error');
                }
            };
            
            reader.readAsDataURL(file);
        }
    });

    document.getElementById('scan-back-btn').addEventListener('click', () => {
        step3.classList.add('hidden');
        step1.classList.remove('hidden');
        fileInput.value = '';
    });

    document.getElementById('btn-select-trade').addEventListener('click', () => {
        showToast('Item saved to Wardrobe & added to Trade options!', 'success');
        navigateTo('exchange');
    });

    document.getElementById('btn-select-upcycle').addEventListener('click', () => {
        showToast('Item profile sent to designer match!', 'success');
        navigateTo('designers');
    });

    document.getElementById('btn-select-recycle').addEventListener('click', () => {
        showToast('Local textile collection point located!', 'info');
        navigateTo('wardrobe');
    });
};
