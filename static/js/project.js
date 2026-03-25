// =============================================================================
// SANDBOX_PROJECT.JS - Minimal page loader for sandbox environment
// Stripped version of project.js with only what's needed for product catalog
// =============================================================================

const web_url = 'http://localhost:5001'

// main function on page loading everytime
document.addEventListener('DOMContentLoaded', function() {
    const page = getPageFromUrl();
    loadPage(page);
});

function getPageFromUrl() {
    const params = new URLSearchParams(window.location.search);
    return params.get("page") || document.body.getAttribute('data-page') || "home";
}

// Navigation and State Handling
function navigate(page) {
    console.log('Navigating to:', page);
    history.pushState({ page }, "", "?page=" + page);
    loadPage(page);
}

window.addEventListener('popstate', function(event) {
    const page = event.state ? event.state.page : getPageFromUrl();
    loadPage(page);
});

function updatePageState(page) {
    localStorage.setItem('currentPage', page);
    document.body.setAttribute('data-page', page);
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    hideLoader();
}

// $$$$$ DON'T EDIT ANYTHING ABOVE THIS LINE $$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$
// $$$$$ DON'T EDIT ANYTHING ABOVE THIS LINE $$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$
// $$$$$ DON'T EDIT ANYTHING ABOVE THIS LINE $$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$

// $$$$$ Add new cases, titleContents, metaContents, and load functions for each page you create   $$$$$$$$
function loadPage(page) {

    let titleContent = '';
    let metaContent = '';

    switch (page) {

        case 'home':
            titleContent = 'Sandbox - Mockup Development';
            metaContent = 'Sandbox environment for mockup creation development';
            loadSandboxHome(titleContent, metaContent);
            break;

        case 'recipe_builder':
            titleContent = 'Recipe Builder';
            metaContent = 'Build overlay recipes for product SKUs';
            loadRecipeBuilder(titleContent, metaContent);
            break;

        case 'design_studio':
            titleContent = 'Design Studio';
            metaContent = 'Canvas editor for designing with image libraries';
            loadDesignStudioPage(titleContent, metaContent);
            break;

        default:
            titleContent = 'Sandbox - Mockup Development';
            metaContent = 'Sandbox environment for mockup creation development';
            loadSandboxHome(titleContent, metaContent);
            break;
    }
}

function startOffAPage(titleContent, metaContent) {
    updatePageState(getPageFromUrl());
    const centeredBlock = document.getElementById('centered_block');
    centeredBlock.innerHTML = '';
}

// ============================================================================
// SANDBOX HOME PAGE
// ============================================================================
function loadSandboxHome(titleContent, metaContent) {
    startOffAPage(titleContent, metaContent);

    const centeredBlock = document.getElementById('centered_block');

    // Hero Section
    const heroSection = div(centeredBlock, { class: "hero-section" });
    h1(heroSection, { innerHTML: "Sandbox - Mockup Development", id: 'mainTitle' });
    p(heroSection, { innerHTML: "Use this sandbox to develop and test the mockup creation system." });

    // Main content wrapper
    const mainWrapper = div(centeredBlock, { style: 'padding: 20px; max-width: 800px; margin: 0 auto;' });

    // Open Product Catalog Button
    const catalogSection = div(mainWrapper, { style: 'text-align: center; margin: 40px 0;' });

    // Test image URL input (for testing without canvas)
    const inputGroup = div(catalogSection, { style: 'margin-bottom: 20px;' });
    label(inputGroup, { innerHTML: 'Test Design Image URL (optional):', style: 'display: block; margin-bottom: 8px; font-weight: 500;' });
    input(inputGroup, {
        type: 'text',
        id: 'testImageUrl',
        placeholder: 'https://example.com/design.png',
        style: 'width: 100%; padding: 10px; border: 2px solid #e0e0e0; border-radius: 8px; font-size: 1rem; box-sizing: border-box;'
    });

    button(catalogSection, {
        class: 'action-button-leaf',
        innerHTML: 'Open Product Catalog',
        style: 'padding: 15px 30px; font-size: 1.1em; background: #17a2b8; color: white; border: none; border-radius: 8px; cursor: pointer; margin-top: 15px;',
        onclick: function() {
            const testUrl = document.getElementById('testImageUrl').value.trim();
            if (testUrl) {
                openProductSelectionModal(testUrl);
            } else {
                openProductSelectionModal();
            }
        }
    });

    // Recipe Builder shortcut
    const builderSection = div(mainWrapper, { style: 'text-align: center; margin: 20px 0;' });
    button(builderSection, {
        class: 'action-button-leaf',
        innerHTML: 'Open Recipe Builder',
        style: 'padding: 15px 30px; font-size: 1.1em; background: #28a745; color: white; border: none; border-radius: 8px; cursor: pointer;',
        onclick: function() { navigate('recipe_builder'); }
    });

    // Design Studio shortcut
    const designSection = div(mainWrapper, { style: 'text-align: center; margin: 20px 0;' });
    button(designSection, {
        class: 'action-button-leaf',
        innerHTML: 'Open Design Studio',
        style: 'padding: 15px 30px; font-size: 1.1em; background: #6f42c1; color: white; border: none; border-radius: 8px; cursor: pointer;',
        onclick: function() { navigate('design_studio'); }
    });

    // Info section
    const infoSection = div(mainWrapper, { style: 'margin-top: 40px; padding: 20px; background: #f8f9fa; border-radius: 8px; border: 1px solid #e0e0e0;' });
    h3(infoSection, { innerHTML: 'How it works' });
    const infoList = ul(infoSection, { style: 'line-height: 2;' });
    li(infoList, { innerHTML: 'Click "Open Product Catalog" to browse products' });
    li(infoList, { innerHTML: 'Select a country, then browse categories to find a product' });
    li(infoList, { innerHTML: 'Select color/size options and see the design overlay on the product' });
    li(infoList, { innerHTML: 'The overlay system uses per-SKU positioning defined in <code>align_unique_image_on_shirt()</code> and <code>getAlignmentStylesForSku()</code>' });
    li(infoList, { innerHTML: 'Your task: Create a more robust mockup system to replace the current overlay approach' });

    // Hidden input for shirt style (needed by addSelectedProductToCart)
    input(centeredBlock, {
        type: 'hidden',
        id: 'selected-shirt-style',
        value: 'centered-btn'
    });
}


function updateCartBadge() {
    const badge = document.getElementById('cartBadge');
    if (!badge) return;

    const cart = getUserSession2('shopping_cart');
    const count = Array.isArray(cart) ? cart.length : 0;

    if (count > 0) {
        badge.textContent = count > 99 ? '99+' : count;
        badge.style.display = 'flex';
    } else {
        badge.style.display = 'none';
    }
}


// ============================================================================
// RECIPE BUILDER PAGE
// ============================================================================

// State for the recipe builder
let rb_pendingSkus = [];
let rb_doneSkus = [];
let rb_currentSku = null;      // full sku object being worked on
let rb_quad = null;             // [[x,y],[x,y],[x,y],[x,y]]
let rb_extraQuads = [];         // additional saved manual quads
let rb_quadMode = 'none';       // 'none' | 'auto' | 'manual'
let rb_previewImg = null;       // HTMLImageElement of the product image
let rb_canvas = null;           // canvas element for quad drawing
let rb_dragging = null;         // index of point being dragged (0-3) or null
let rb_lastPipelineResult = null; // { mockup_data_url, mask_data_url, shading_data_url }
let rb_zoomEscHandler = null;   // keydown handler for preview zoom modal
let rb_zoom = 1.0;              // viewport zoom multiplier
let rb_baseDisplayW = 0;        // image display width at 1x zoom
let rb_baseDisplayH = 0;        // image display height at 1x zoom
let rb_manualMaskCanvas = null; // offscreen natural-size painted mask
let rb_savedMaskPaintDataUrls = []; // per-saved-quad painted mask data urls
let rb_activeSavedMaskIndex = -1;   // -1 = draft, >=0 = editing saved slot
let rb_maskPaintMode = false;   // true = brush paints mask instead of editing quad points
let rb_maskPainting = false;    // drag state for paint mode
let rb_maskBrushPx = 24;        // brush radius in source image pixels
let rb_maskErase = false;       // true while erasing

function loadRecipeBuilder(titleContent, metaContent) {
    startOffAPage(titleContent, metaContent);
    const cb = document.getElementById('centered_block');

    // Header row
    const header = div(cb, { style: 'display:flex; align-items:center; gap:16px; padding:20px; border-bottom:1px solid #e0e0e0; margin-bottom:20px;' });
    button(header, {
        innerHTML: '← Back',
        style: 'background:none; border:1px solid #aaa; border-radius:6px; padding:6px 14px; cursor:pointer; font-size:0.9em;',
        onclick: () => navigate('home')
    });
    h2(header, { innerHTML: 'Recipe Builder', style: 'margin:0;' });

    // Two-column layout: left = SKU list, right = editor
    const layout = div(cb, { style: 'display:flex; gap:20px; padding:0 20px 20px; min-height:80vh;' });

    // --- LEFT: SKU list panel ---
    const leftPanel = div(layout, { id: 'rb_left', style: 'width:280px; flex-shrink:0; border:1px solid #e0e0e0; border-radius:8px; overflow:hidden;' });
    const listHeader = div(leftPanel, { style: 'background:#f8f9fa; padding:12px 16px; border-bottom:1px solid #e0e0e0;' });
    h4(listHeader, { innerHTML: 'Products', style: 'margin:0 0 4px;' });
    const statsEl = span(listHeader, { id: 'rb_stats', style: 'font-size:0.8em; color:#666;', innerHTML: 'Loading...' });
    const listBody = div(leftPanel, { id: 'rb_list_body', style: 'overflow-y:auto; max-height:75vh;' });
    p(listBody, { innerHTML: 'Loading SKUs...', style: 'padding:16px; color:#999;' });

    // --- RIGHT: Editor panel ---
    const rightPanel = div(layout, { id: 'rb_right', style: 'flex:1; border:1px solid #e0e0e0; border-radius:8px; padding:20px;' });
    p(rightPanel, { id: 'rb_placeholder', innerHTML: 'Select a product from the list to begin.', style: 'color:#999; margin:0;' });

    // Load SKUs from backend
    rb_loadSkuList(listBody, statsEl);
}

function rb_applyZoom() {
    if (!rb_previewImg || !rb_canvas || !rb_baseDisplayW || !rb_baseDisplayH) return;
    const zoomedW = Math.max(1, Math.round(rb_baseDisplayW * rb_zoom));
    const zoomedH = Math.max(1, Math.round(rb_baseDisplayH * rb_zoom));

    rb_previewImg.style.width = `${zoomedW}px`;
    rb_previewImg.style.height = `${zoomedH}px`;
    rb_canvas.style.width = `${zoomedW}px`;
    rb_canvas.style.height = `${zoomedH}px`;
    rb_canvas.width = zoomedW;
    rb_canvas.height = zoomedH;
    rb_drawQuad();
}

function rb_initManualMaskCanvas() {
    if (!rb_previewImg || !rb_previewImg.naturalWidth || !rb_previewImg.naturalHeight) return;
    rb_manualMaskCanvas = document.createElement('canvas');
    rb_manualMaskCanvas.width = rb_previewImg.naturalWidth;
    rb_manualMaskCanvas.height = rb_previewImg.naturalHeight;
    const mctx = rb_manualMaskCanvas.getContext('2d');
    mctx.clearRect(0, 0, rb_manualMaskCanvas.width, rb_manualMaskCanvas.height);
}

function rb_hasManualMaskPaint() {
    if (!rb_manualMaskCanvas) return false;
    const mctx = rb_manualMaskCanvas.getContext('2d');
    const imgData = mctx.getImageData(0, 0, rb_manualMaskCanvas.width, rb_manualMaskCanvas.height).data;
    for (let i = 3; i < imgData.length; i += 4) {
        if (imgData[i] > 10) return true;
    }
    return false;
}

function rb_clearManualMaskPaint() {
    if (!rb_manualMaskCanvas) return;
    const mctx = rb_manualMaskCanvas.getContext('2d');
    mctx.clearRect(0, 0, rb_manualMaskCanvas.width, rb_manualMaskCanvas.height);
    rb_drawQuad();
}

function rb_paintMaskAtCanvasPoint(x, y) {
    if (!rb_manualMaskCanvas || !rb_canvas || !rb_previewImg) return;
    const imgScaleX = rb_previewImg.naturalWidth / rb_canvas.width;
    const imgScaleY = rb_previewImg.naturalHeight / rb_canvas.height;
    const sx = x * imgScaleX;
    const sy = y * imgScaleY;
    const r = Math.max(1, rb_maskBrushPx);
    const mctx = rb_manualMaskCanvas.getContext('2d');
    mctx.save();
    if (rb_maskErase) {
        mctx.globalCompositeOperation = 'destination-out';
        mctx.fillStyle = 'rgba(0,0,0,1)';
    } else {
        mctx.globalCompositeOperation = 'source-over';
        mctx.fillStyle = 'rgba(255,80,80,0.95)';
    }
    mctx.beginPath();
    mctx.arc(sx, sy, r, 0, Math.PI * 2);
    mctx.fill();
    mctx.restore();
}

function rb_captureManualMaskDataUrl() {
    return rb_hasManualMaskPaint() && rb_manualMaskCanvas ? rb_manualMaskCanvas.toDataURL('image/png') : null;
}

function rb_setManualMaskFromDataUrl(dataUrl) {
    if (!rb_manualMaskCanvas) return;
    const mctx = rb_manualMaskCanvas.getContext('2d');
    mctx.clearRect(0, 0, rb_manualMaskCanvas.width, rb_manualMaskCanvas.height);
    if (!dataUrl) {
        rb_drawQuad();
        rb_updateQuadDisplay();
        return;
    }
    const im = new Image();
    im.onload = function() {
        const mctx2 = rb_manualMaskCanvas.getContext('2d');
        mctx2.clearRect(0, 0, rb_manualMaskCanvas.width, rb_manualMaskCanvas.height);
        mctx2.drawImage(im, 0, 0, rb_manualMaskCanvas.width, rb_manualMaskCanvas.height);
        rb_drawQuad();
        rb_updateQuadDisplay();
    };
    im.onerror = function() {
        rb_drawQuad();
        rb_updateQuadDisplay();
    };
    im.src = dataUrl;
}

function rb_refreshMaskSelector() {
    const sel = document.getElementById('rb_mask_selector');
    if (!sel) return;
    const previous = rb_activeSavedMaskIndex;
    sel.innerHTML = '';
    const draftOpt = document.createElement('option');
    draftOpt.value = '-1';
    draftOpt.textContent = 'Draft (new mask)';
    sel.appendChild(draftOpt);
    rb_extraQuads.forEach((_, idx) => {
        const opt = document.createElement('option');
        opt.value = String(idx);
        opt.textContent = `Mask ${idx + 1}`;
        sel.appendChild(opt);
    });
    const maxIdx = rb_extraQuads.length - 1;
    rb_activeSavedMaskIndex = previous > maxIdx ? -1 : previous;
    sel.value = String(rb_activeSavedMaskIndex);
}

function rb_saveOrUpdateCurrentMaskSlot() {
    if (!rb_quad || rb_quad.length !== 4) {
        alert('Create a full 4-point quad before saving this mask slot.');
        return false;
    }
    const quadCopy = rb_quad.map(p => [p[0], p[1]]);
    const paintData = rb_captureManualMaskDataUrl();
    if (rb_activeSavedMaskIndex >= 0 && rb_activeSavedMaskIndex < rb_extraQuads.length) {
        rb_extraQuads[rb_activeSavedMaskIndex] = quadCopy;
        rb_savedMaskPaintDataUrls[rb_activeSavedMaskIndex] = paintData;
    } else {
        rb_extraQuads.push(quadCopy);
        rb_savedMaskPaintDataUrls.push(paintData);
        rb_activeSavedMaskIndex = rb_extraQuads.length - 1;
    }
    rb_refreshMaskSelector();
    rb_updateQuadDisplay();
    return true;
}

async function rb_loadSkuList(listBody, statsEl) {
    try {
        const resp = await ajax_request({ backend_flag: 'json_only', job: 'get_pending_skus' }, 'json');
        rb_pendingSkus = resp.pending || [];
        rb_doneSkus = resp.done || [];
        statsEl.innerHTML = `${rb_doneSkus.length} done &nbsp;|&nbsp; <strong>${rb_pendingSkus.length} pending</strong>`;
        listBody.innerHTML = '';

        if (rb_pendingSkus.length === 0 && rb_doneSkus.length === 0) {
            p(listBody, { innerHTML: 'No SKUs found.', style: 'padding:16px; color:#999;' });
            return;
        }

        // Section: Pending
        if (rb_pendingSkus.length > 0) {
            div(listBody, { innerHTML: 'NEEDS RECIPE', style: 'padding:8px 16px; font-size:0.75em; font-weight:700; color:#dc3545; background:#fff5f5; border-bottom:1px solid #f5c6cb; letter-spacing:.05em;' });
            rb_pendingSkus.forEach(sku => rb_renderSkuRow(listBody, sku, false));
        }

        // Section: Done
        if (rb_doneSkus.length > 0) {
            div(listBody, { innerHTML: 'DONE', style: 'padding:8px 16px; font-size:0.75em; font-weight:700; color:#28a745; background:#f0fff4; border-top:1px solid #c3e6cb; border-bottom:1px solid #c3e6cb; letter-spacing:.05em;' });
            rb_doneSkus.forEach(sku => rb_renderSkuRow(listBody, sku, true));
        }
    } catch {
        listBody.innerHTML = '';
        p(listBody, { innerHTML: 'Failed to load SKUs.', style: 'padding:16px; color:#dc3545;' });
    }
}

function rb_renderSkuRow(container, skuObj, isDone) {
    const row = div(container, {
        style: `display:flex; align-items:center; gap:10px; padding:10px 14px; cursor:pointer; border-bottom:1px solid #f0f0f0; transition:background 0.1s; ${isDone ? 'opacity:0.6;' : ''}`,
        onclick: function() { rb_selectSku(skuObj); }
    });
    row.addEventListener('mouseenter', () => row.style.background = '#f0f7ff');
    row.addEventListener('mouseleave', () => row.style.background = '');

    // Thumbnail
    const thumb = img(row, {
        src: skuObj.image_url,
        style: 'width:40px; height:40px; object-fit:cover; border-radius:4px; flex-shrink:0; background:#eee;'
    });
    thumb.onerror = () => { thumb.style.background = '#ddd'; thumb.src = ''; };

    // Text
    const textWrap = div(row, { style: 'min-width:0;' });
    p(textWrap, { innerHTML: skuObj.sku, style: 'margin:0; font-size:0.85em; font-weight:600; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;' });
    p(textWrap, { innerHTML: `${skuObj.category} › ${skuObj.subcategory}`, style: 'margin:0; font-size:0.75em; color:#888; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;' });

    if (isDone) {
        span(row, { innerHTML: '✓', style: 'color:#28a745; font-weight:700; flex-shrink:0;' });
    }
}

function rb_selectSku(skuObj) {
    rb_currentSku = skuObj;
    rb_quad = null;
    rb_extraQuads = [];
    rb_quadMode = 'none';
    rb_lastPipelineResult = null;
    rb_zoom = 1.0;
    rb_baseDisplayW = 0;
    rb_baseDisplayH = 0;
    rb_manualMaskCanvas = null;
    rb_savedMaskPaintDataUrls = [];
    rb_activeSavedMaskIndex = -1;
    rb_maskPaintMode = false;
    rb_maskPainting = false;
    rb_maskBrushPx = 24;
    rb_maskErase = false;

    const rightPanel = document.getElementById('rb_right');
    rightPanel.innerHTML = '';

    // SKU title
    const titleRow = div(rightPanel, { style: 'display:flex; align-items:center; gap:12px; margin-bottom:8px;' });
    h3(titleRow, { innerHTML: skuObj.sku, style: 'margin:0;' });
    span(titleRow, { innerHTML: `${skuObj.category} › ${skuObj.subcategory} › ${skuObj.product_type}`, style: 'color:#888; font-size:0.85em;' });

    p(rightPanel, { innerHTML: skuObj.description, style: 'color:#555; margin-bottom:14px; font-size:0.9em;' });

    // ---- AUTO-DETECTION PARAMS ----
    const paramsBox = div(rightPanel, { style: 'background:#f0f4ff; border:1px solid #c9d8ff; border-radius:8px; padding:14px 16px; margin-bottom:16px;' });
    div(paramsBox, { innerHTML: 'Auto-detection parameters', style: 'font-weight:700; font-size:0.85em; margin-bottom:10px; color:#334;' });

    const paramGrid = div(paramsBox, { style: 'display:grid; grid-template-columns:1fr 1fr; gap:10px 20px;' });

    function makeSlider(container, id, label, min, max, step, defaultVal, helpText = '') {
        const wrap = div(container, {});
        const labelEl = div(wrap, { style: 'font-size:0.8em; color:#555; margin-bottom:3px;' });
        const valSpan = span(labelEl, { innerHTML: defaultVal });
        labelEl.prepend(document.createTextNode(label + ': '));
        const sl = document.createElement('input');
        sl.type = 'range'; sl.id = id; sl.min = min; sl.max = max;
        sl.step = step; sl.value = defaultVal;
        sl.style.cssText = 'width:100%;';
        sl.addEventListener('input', () => { valSpan.innerHTML = sl.value; });
        wrap.appendChild(sl);
        if (helpText) {
            div(wrap, { innerHTML: helpText, style: 'font-size:0.72em; color:#6c7a95; margin-top:4px; line-height:1.35;' });
        }
        return sl;
    }

    makeSlider(paramGrid, 'rb_k', 'K clusters', 2, 8, 1, 4, 'More clusters separate more color regions; higher values can isolate tricky print panels.');
    makeSlider(paramGrid, 'rb_morph', 'Morph kernel', 3, 61, 2, 31, 'Smooths the auto-mask. Larger values fill gaps but can overgrow into non-print areas.');
    makeSlider(paramGrid, 'rb_shading_blur', 'Shading blur σ', 5, 80, 1, 25, 'Controls how broad lighting gradients are estimated from the base photo.');
    makeSlider(paramGrid, 'rb_shading_strength', 'Shading strength %', 0, 100, 1, 45, 'How strongly panel texture/lighting affects the overlay. Lower = cleaner replacement.');
    makeSlider(paramGrid, 'rb_shading_detail', 'Shading detail blur', 0, 30, 1, 12, 'Blurs fine shading details to suppress old logos/text bleed-through.');
    makeSlider(paramGrid, 'rb_mask_expand', 'Mask grow/shrink px', -15, 15, 1, 0, 'Positive grows coverage, negative shrinks it. Useful to catch missed edges or avoid spill.');
    makeSlider(paramGrid, 'rb_mask_feather', 'Mask feather', 0, 12, 1, 0, 'Softens mask edges for smoother transitions on curved/satin surfaces.');
    makeSlider(paramGrid, 'rb_print_opacity', 'Print opacity %', 0, 100, 1, 100, 'Overall overlay opacity. Keep near 100% for hard overprint replacement.');

    // Cluster selector dropdown (spans both columns)
    const selectorWrap = div(paramsBox, { style: 'margin-top:8px;' });
    div(selectorWrap, { innerHTML: 'Cluster selector:', style: 'font-size:0.8em; color:#555; margin-bottom:3px;' });
    const selEl = document.createElement('select');
    selEl.id = 'rb_cluster_selector';
    selEl.style.cssText = 'padding:5px 8px; border:1px solid #ccc; border-radius:5px; font-size:0.85em;';
    [['darkest', 'Darkest region'],
     ['lightest', 'Lightest region'],
     ['most_saturated', 'Most saturated region'],
     ['largest', 'Largest region']
    ].forEach(([val, label]) => {
        const opt = document.createElement('option');
        opt.value = val; opt.textContent = label;
        selEl.appendChild(opt);
    });
    selectorWrap.appendChild(selEl);
    div(selectorWrap, { innerHTML: 'Chooses which color region becomes the initial auto-mask target before cleanup.', style: 'font-size:0.72em; color:#6c7a95; margin-top:4px; line-height:1.35;' });

    const alphaWrap = div(paramsBox, { style: 'margin-top:10px; padding-top:10px; border-top:1px dashed #c9d8ff;' });
    const alphaLabel = document.createElement('label');
    alphaLabel.style.cssText = 'display:flex; align-items:center; gap:8px; font-size:0.82em; color:#334; cursor:pointer;';
    const alphaCb = document.createElement('input');
    alphaCb.type = 'checkbox';
    alphaCb.id = 'rb_use_design_alpha';
    alphaCb.checked = false; // default: full overprint for better logo/text replacement
    alphaLabel.appendChild(alphaCb);
    alphaLabel.appendChild(document.createTextNode('Respect design transparency (unchecked = full overprint replacement)'));
    alphaWrap.appendChild(alphaLabel);
    div(alphaWrap, { innerHTML: 'If checked, transparent pixels reveal base artwork. Leave unchecked to force full surface replacement.', style: 'font-size:0.72em; color:#6c7a95; margin-top:4px; line-height:1.35;' });

    const shapeWrap = div(paramsBox, { style: 'margin-top:10px; padding-top:10px; border-top:1px dashed #c9d8ff;' });
    div(shapeWrap, { innerHTML: 'Manual mask mode:', style: 'font-size:0.8em; color:#555; margin-bottom:3px;' });
    const shapeSel = document.createElement('select');
    shapeSel.id = 'rb_manual_mask_mode';
    shapeSel.style.cssText = 'padding:5px 8px; border:1px solid #ccc; border-radius:5px; font-size:0.85em;';
    [
        ['default', 'Default (current behavior)'],
        ['circle_assist', 'Circle assist (pendants/buttons)'],
        ['full_quad', 'Full quad fill (force manual area)']
    ].forEach(([val, label]) => {
        const opt = document.createElement('option');
        opt.value = val;
        opt.textContent = label;
        shapeSel.appendChild(opt);
    });
    shapeWrap.appendChild(shapeSel);
    div(shapeWrap, { innerHTML: 'Default keeps current masking. Circle assist tries circular fits. Full quad fill uses your manual quad exactly.', style: 'font-size:0.72em; color:#6c7a95; margin-top:4px; line-height:1.35;' });

    const paintWrap = div(paramsBox, { style: 'margin-top:10px; padding-top:10px; border-top:1px dashed #c9d8ff;' });
    div(paintWrap, { innerHTML: 'Painted mask fallback:', style: 'font-size:0.8em; color:#555; margin-bottom:5px;' });
    const paintRow = div(paintWrap, { style: 'display:flex; align-items:center; gap:8px; flex-wrap:wrap;' });
    button(paintRow, {
        id: 'rb_paint_toggle',
        innerHTML: 'Enable Paint Mask',
        style: 'background:#495057; color:#fff; border:none; border-radius:6px; padding:6px 10px; cursor:pointer; font-size:0.8em;',
        onclick: function() {
            rb_maskPaintMode = !rb_maskPaintMode;
            const btn = document.getElementById('rb_paint_toggle');
            if (btn) btn.innerHTML = rb_maskPaintMode ? 'Disable Paint Mask' : 'Enable Paint Mask';
            rb_drawQuad();
        }
    });
    button(paintRow, {
        innerHTML: 'Clear Painted Mask',
        style: 'background:#6c757d; color:#fff; border:none; border-radius:6px; padding:6px 10px; cursor:pointer; font-size:0.8em;',
        onclick: function() { rb_clearManualMaskPaint(); }
    });
    span(paintRow, { innerHTML: 'Brush', style: 'font-size:0.78em; color:#444; margin-left:4px;' });
    const brushSlider = document.createElement('input');
    brushSlider.type = 'range';
    brushSlider.min = '2';
    brushSlider.max = '120';
    brushSlider.step = '1';
    brushSlider.value = String(rb_maskBrushPx);
    brushSlider.id = 'rb_mask_brush';
    brushSlider.style.cssText = 'width:140px;';
    paintRow.appendChild(brushSlider);
    const brushVal = span(paintRow, { innerHTML: `${rb_maskBrushPx}px`, style: 'font-size:0.78em; color:#555; min-width:44px;' });
    brushSlider.addEventListener('input', function() {
        rb_maskBrushPx = parseInt(brushSlider.value || '24');
        brushVal.innerHTML = `${rb_maskBrushPx}px`;
    });
    span(paintRow, { innerHTML: 'Shift+drag to erase', style: 'font-size:0.74em; color:#6c7a95;' });

    div(paramsBox, { innerHTML: 'Leave quad empty to auto-detect, or click the image to set it manually. After running, dragging any point switches to manual override.', style: 'font-size:0.78em; color:#778; margin-top:10px;' });

    // ---- ZOOM CONTROLS ----
    const zoomWrap = div(rightPanel, { style: 'display:flex; align-items:center; gap:10px; flex-wrap:wrap; margin-bottom:8px;' });
    div(zoomWrap, { innerHTML: 'Zoom', style: 'font-size:0.82em; font-weight:600; color:#444;' });
    const zoomSlider = document.createElement('input');
    zoomSlider.type = 'range';
    zoomSlider.min = '1';
    zoomSlider.max = '6';
    zoomSlider.step = '0.1';
    zoomSlider.value = '1';
    zoomSlider.id = 'rb_zoom_slider';
    zoomSlider.style.cssText = 'width:240px;';
    zoomWrap.appendChild(zoomSlider);
    const zoomValue = span(zoomWrap, { innerHTML: '100%', style: 'font-size:0.8em; color:#666; min-width:46px;' });
    button(zoomWrap, {
        innerHTML: 'Reset',
        style: 'background:#e9ecef; border:1px solid #ced4da; border-radius:6px; padding:4px 10px; font-size:0.78em; cursor:pointer;',
        onclick: function() {
            rb_zoom = 1.0;
            zoomSlider.value = '1';
            zoomValue.innerHTML = '100%';
            rb_applyZoom();
        }
    });
    div(rightPanel, { innerHTML: 'Use zoom + scroll to place quad points precisely. Coordinates stay tied to original image pixels.', style: 'font-size:0.74em; color:#6c7a95; margin-bottom:8px;' });

    // ---- IMAGE + CANVAS ----
    const viewportWrap = div(rightPanel, { style: 'border:2px solid #dee2e6; border-radius:6px; overflow:auto; max-width:640px; max-height:520px; margin-bottom:12px; background:#f8f9fa;' });
    const canvasWrap = div(viewportWrap, { id: 'rb_canvas_wrap', style: 'position:relative; display:inline-block; cursor:crosshair;' });

    const productImg = document.createElement('img');
    productImg.id = 'rb_product_img';
    productImg.src = skuObj.image_url;
    productImg.style.cssText = 'display:block; width:auto; height:auto;';
    productImg.crossOrigin = 'anonymous';
    canvasWrap.appendChild(productImg);

    const overlayCanvas = document.createElement('canvas');
    overlayCanvas.id = 'rb_overlay_canvas';
    overlayCanvas.style.cssText = 'position:absolute; top:0; left:0; cursor:crosshair;';
    canvasWrap.appendChild(overlayCanvas);

    rb_canvas = overlayCanvas;
    rb_previewImg = productImg;

    productImg.onload = function() {
        const maxW = 600;
        const maxH = 480;
        const nw = productImg.naturalWidth || maxW;
        const nh = productImg.naturalHeight || maxH;
        const fitScale = Math.min(maxW / nw, maxH / nh, 1);
        rb_baseDisplayW = Math.max(1, Math.round(nw * fitScale));
        rb_baseDisplayH = Math.max(1, Math.round(nh * fitScale));
        rb_initManualMaskCanvas();
        rb_applyZoom();
        rb_drawQuad();
    };
    if (productImg.complete && productImg.naturalWidth) {
        setTimeout(() => {
            const maxW = 600;
            const maxH = 480;
            const nw = productImg.naturalWidth || maxW;
            const nh = productImg.naturalHeight || maxH;
            const fitScale = Math.min(maxW / nw, maxH / nh, 1);
            rb_baseDisplayW = Math.max(1, Math.round(nw * fitScale));
            rb_baseDisplayH = Math.max(1, Math.round(nh * fitScale));
            rb_initManualMaskCanvas();
            rb_applyZoom();
            rb_drawQuad();
        }, 50);
    }

    zoomSlider.addEventListener('input', function() {
        rb_zoom = parseFloat(zoomSlider.value || '1');
        zoomValue.innerHTML = `${Math.round(rb_zoom * 100)}%`;
        rb_applyZoom();
    });

    overlayCanvas.addEventListener('contextmenu', function(e) { if (rb_maskPaintMode) e.preventDefault(); });
    overlayCanvas.addEventListener('mousedown', rb_canvasMouseDown);
    overlayCanvas.addEventListener('mousemove', rb_canvasMouseMove);
    overlayCanvas.addEventListener('mouseup', rb_canvasMouseUp);
    overlayCanvas.addEventListener('mouseleave', rb_canvasMouseUp);

    // Quad display
    div(rightPanel, { id: 'rb_quad_display', style: 'font-size:0.8em; color:#666; margin-bottom:12px;' });
    rb_updateQuadDisplay();

    // Buttons
    const btnRow = div(rightPanel, { style: 'display:flex; gap:10px; flex-wrap:wrap; margin-bottom:20px;' });
    const maskSel = document.createElement('select');
    maskSel.id = 'rb_mask_selector';
    maskSel.style.cssText = 'padding:8px 10px; border:1px solid #ced4da; border-radius:6px; font-size:0.85em; background:#fff;';
    maskSel.addEventListener('change', function() {
        const idx = parseInt(maskSel.value || '-1', 10);
        if (Number.isNaN(idx) || idx < 0) {
            rb_activeSavedMaskIndex = -1;
            rb_quad = null;
            rb_quadMode = 'manual';
            rb_clearManualMaskPaint();
            rb_drawQuad();
            rb_updateQuadDisplay();
            return;
        }
        if (idx >= rb_extraQuads.length) return;
        rb_activeSavedMaskIndex = idx;
        rb_quad = rb_extraQuads[idx].map(p => [p[0], p[1]]);
        rb_quadMode = 'manual';
        rb_setManualMaskFromDataUrl(rb_savedMaskPaintDataUrls[idx] || null);
        rb_drawQuad();
        rb_updateQuadDisplay();
    });
    btnRow.appendChild(maskSel);

    button(btnRow, {
        innerHTML: 'Clear Active',
        style: 'background:#6c757d; color:white; border:none; border-radius:6px; padding:8px 16px; cursor:pointer; font-size:0.9em;',
        onclick: function() {
            rb_quad = null;
            rb_quadMode = 'none';
            rb_activeSavedMaskIndex = -1;
            rb_clearManualMaskPaint();
            rb_refreshMaskSelector();
            rb_drawQuad();
            rb_updateQuadDisplay();
        }
    });

    button(btnRow, {
        id: 'rb_run_btn',
        innerHTML: '▶ Run Pipeline',
        style: 'background:#007bff; color:white; border:none; border-radius:6px; padding:8px 20px; cursor:pointer; font-size:0.9em; font-weight:600;',
        onclick: function() { rb_runPipeline(); }
    });

    button(btnRow, {
        innerHTML: 'Save/Update Mask',
        style: 'background:#17a2b8; color:white; border:none; border-radius:6px; padding:8px 16px; cursor:pointer; font-size:0.9em; font-weight:600;',
        onclick: function() {
            rb_saveOrUpdateCurrentMaskSlot();
        }
    });

    button(btnRow, {
        innerHTML: 'New Mask',
        style: 'background:#6f42c1; color:white; border:none; border-radius:6px; padding:8px 16px; cursor:pointer; font-size:0.9em; font-weight:600;',
        onclick: function() {
            rb_activeSavedMaskIndex = -1;
            rb_quad = null;
            rb_quadMode = 'manual';
            rb_clearManualMaskPaint();
            rb_refreshMaskSelector();
            rb_drawQuad();
            rb_updateQuadDisplay();
        }
    });

    button(btnRow, {
        innerHTML: 'Delete Mask',
        style: 'background:#c82333; color:white; border:none; border-radius:6px; padding:8px 16px; cursor:pointer; font-size:0.9em; font-weight:600;',
        onclick: function() {
            if (rb_activeSavedMaskIndex < 0 || rb_activeSavedMaskIndex >= rb_extraQuads.length) return;
            rb_extraQuads.splice(rb_activeSavedMaskIndex, 1);
            rb_savedMaskPaintDataUrls.splice(rb_activeSavedMaskIndex, 1);
            rb_activeSavedMaskIndex = -1;
            rb_quad = null;
            rb_clearManualMaskPaint();
            rb_refreshMaskSelector();
            rb_drawQuad();
            rb_updateQuadDisplay();
        }
    });

    rb_refreshMaskSelector();

    // Preview section
    div(rightPanel, { id: 'rb_preview_section' });
}

function rb_canvasMouseDown(e) {
    const rect = rb_canvas.getBoundingClientRect();
    const scaleX = rb_canvas.width / rect.width;
    const scaleY = rb_canvas.height / rect.height;
    const x = (e.clientX - rect.left) * scaleX;
    const y = (e.clientY - rect.top) * scaleY;

    if (rb_maskPaintMode) {
        rb_maskErase = !!e.shiftKey || e.button === 2;
        rb_maskPainting = true;
        rb_paintMaskAtCanvasPoint(x, y);
        rb_drawQuad();
        return;
    }

    // Check if clicking near an existing point (drag)
    if (rb_quad) {
        const imgScaleX = rb_previewImg.naturalWidth / rb_canvas.width;
        const imgScaleY = rb_previewImg.naturalHeight / rb_canvas.height;
        for (let i = 0; i < rb_quad.length; i++) {
            const px = rb_quad[i][0] / imgScaleX;
            const py = rb_quad[i][1] / imgScaleY;
            if (Math.hypot(x - px, y - py) < 10) {
                rb_dragging = i;
                rb_quadMode = 'manual';
                return;
            }
        }
    }

    // Otherwise add/replace points. Any direct point edit means manual mode.
    if (!rb_quad || rb_quadMode !== 'manual') rb_quad = [];
    if (rb_quad.length >= 4) rb_quad = [];
    rb_quadMode = 'manual';

    const imgScaleX = rb_previewImg.naturalWidth / rb_canvas.width;
    const imgScaleY = rb_previewImg.naturalHeight / rb_canvas.height;
    rb_quad.push([Math.round(x * imgScaleX), Math.round(y * imgScaleY)]);
    rb_drawQuad();
    rb_updateQuadDisplay();
}

function rb_canvasMouseMove(e) {
    if (rb_maskPaintMode && rb_maskPainting) {
        const rect = rb_canvas.getBoundingClientRect();
        const scaleX = rb_canvas.width / rect.width;
        const scaleY = rb_canvas.height / rect.height;
        const x = (e.clientX - rect.left) * scaleX;
        const y = (e.clientY - rect.top) * scaleY;
        rb_maskErase = !!e.shiftKey;
        rb_paintMaskAtCanvasPoint(x, y);
        rb_drawQuad();
        return;
    }
    if (rb_dragging === null) return;
    const rect = rb_canvas.getBoundingClientRect();
    const scaleX = rb_canvas.width / rect.width;
    const scaleY = rb_canvas.height / rect.height;
    const x = (e.clientX - rect.left) * scaleX;
    const y = (e.clientY - rect.top) * scaleY;
    const imgScaleX = rb_previewImg.naturalWidth / rb_canvas.width;
    const imgScaleY = rb_previewImg.naturalHeight / rb_canvas.height;
    rb_quadMode = 'manual';
    rb_quad[rb_dragging] = [Math.round(x * imgScaleX), Math.round(y * imgScaleY)];
    rb_drawQuad();
    rb_updateQuadDisplay();
}

function rb_canvasMouseUp() {
    rb_dragging = null;
    rb_maskPainting = false;
    rb_maskErase = false;
}

function rb_drawQuad() {
    if (!rb_canvas) return;
    const ctx = rb_canvas.getContext('2d');
    ctx.clearRect(0, 0, rb_canvas.width, rb_canvas.height);
    const hasQuadData = (rb_quad && rb_quad.length > 0) || (rb_extraQuads && rb_extraQuads.length > 0);

    const imgScaleX = rb_previewImg.naturalWidth / rb_canvas.width;
    const imgScaleY = rb_previewImg.naturalHeight / rb_canvas.height;

    if (rb_manualMaskCanvas) {
        ctx.save();
        ctx.drawImage(rb_manualMaskCanvas, 0, 0, rb_canvas.width, rb_canvas.height);
        ctx.globalCompositeOperation = 'source-in';
        ctx.fillStyle = 'rgba(255, 0, 0, 0.30)';
        ctx.fillRect(0, 0, rb_canvas.width, rb_canvas.height);
        ctx.restore();
    }

    if (!hasQuadData) return;

    function drawOneQuad(quad, opts = {}) {
        if (!quad || quad.length === 0) return;
        const pts = quad.map(p => [p[0] / imgScaleX, p[1] / imgScaleY]);
        const labels = ['TL', 'TR', 'BR', 'BL'];
        const colors = ['#00e676', '#2196f3', '#ff5722', '#ffc107'];

        if (pts.length >= 2) {
            ctx.beginPath();
            ctx.moveTo(pts[0][0], pts[0][1]);
            for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
            if (pts.length === 4) ctx.closePath();
            ctx.strokeStyle = opts.strokeStyle || 'rgba(255,255,255,0.8)';
            ctx.lineWidth = opts.lineWidth || 2;
            ctx.setLineDash(opts.lineDash || [5, 4]);
            ctx.stroke();
            ctx.setLineDash([]);
        }

        pts.forEach((p, i) => {
            ctx.beginPath();
            ctx.arc(p[0], p[1], opts.radius || 8, 0, Math.PI * 2);
            ctx.fillStyle = opts.pointFill || colors[i];
            ctx.fill();
            ctx.strokeStyle = opts.pointStroke || 'white';
            ctx.lineWidth = opts.pointStrokeWidth || 2;
            ctx.stroke();
            if (opts.showLabels) {
                ctx.fillStyle = 'white';
                ctx.font = 'bold 11px sans-serif';
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillText(labels[i], p[0], p[1]);
            }
        });
    }

    // Draw saved masks first (muted style)
    rb_extraQuads.forEach((q, idx) => {
        if (idx === rb_activeSavedMaskIndex) return;
        drawOneQuad(q, {
            strokeStyle: 'rgba(122, 92, 255, 0.9)',
            lineWidth: 2,
            lineDash: [4, 4],
            radius: 5,
            pointFill: 'rgba(122, 92, 255, 0.95)',
            pointStroke: 'rgba(255,255,255,0.95)',
            pointStrokeWidth: 1.5,
            showLabels: false
        });
    });

    // Draw active quad on top (interactive style)
    if (rb_quad && rb_quad.length > 0) {
        drawOneQuad(rb_quad, { showLabels: true });
    }
}

function rb_updateQuadDisplay() {
    const el = document.getElementById('rb_quad_display');
    if (!el) return;
    const painted = rb_hasManualMaskPaint();
    if ((!rb_quad || rb_quad.length === 0) && rb_extraQuads.length === 0) {
        el.innerHTML = 'No mask defined yet. Click image to place quad points (TL → TR → BR → BL).'
            + `<span style="display:inline-block; margin-left:10px; font-size:0.9em; color:${painted ? '#b10000' : '#777'}; font-weight:600;">Painted mask: ${painted ? 'yes' : 'no'}</span>`;
        return;
    }
    const labels = ['TL', 'TR', 'BR', 'BL'];
    const modeBadge = rb_quadMode === 'manual'
        ? '<span style="display:inline-block; margin-left:8px; padding:2px 7px; border-radius:999px; background:#fff3cd; color:#7a5a00; font-size:0.72em; font-weight:700;">MANUAL OVERRIDE</span>'
        : '<span style="display:inline-block; margin-left:8px; padding:2px 7px; border-radius:999px; background:#e8f5ff; color:#155a8a; font-size:0.72em; font-weight:700;">AUTO QUAD</span>';
    const activePart = (rb_quad && rb_quad.length > 0)
        ? rb_quad.map((p, i) => `<strong>${labels[i]}:</strong> (${p[0]}, ${p[1]})`).join(' &nbsp;|&nbsp; ')
            + (rb_quad.length < 4 ? ` &nbsp; <em style="color:#999;">${4 - rb_quad.length} more point(s) needed</em>` : '')
            + ` ${modeBadge}`
        : '<em style="color:#777;">No active quad in edit mode.</em>';
    const activeSlotText = rb_activeSavedMaskIndex >= 0 ? `Mask ${rb_activeSavedMaskIndex + 1}` : 'Draft';
    const countPart = `<span style="display:inline-block; margin-left:10px; font-size:0.9em; color:#555; font-weight:600;">Saved masks: ${rb_extraQuads.length} | Active: ${activeSlotText}</span>`;
    const paintPart = `<span style="display:inline-block; margin-left:10px; font-size:0.9em; color:${painted ? '#b10000' : '#777'}; font-weight:600;">Painted mask: ${painted ? 'yes' : 'no'}</span>`;
    el.innerHTML = `${activePart} ${countPart} ${paintPart}`;
}

function rb_runPipeline() {
    const previewSection = document.getElementById('rb_preview_section');
    previewSection.innerHTML = '<p style="color:#666; padding:12px 0;">Running pipeline...</p>';

    const runBtn = document.getElementById('rb_run_btn');
    if (runBtn) { runBtn.disabled = true; runBtn.innerHTML = '⏳ Running...'; }

    const hasManualQuad = rb_quadMode === 'manual' && rb_quad && rb_quad.length === 4;
    const manualQuads = rb_extraQuads.map(q => q.map(p => [p[0], p[1]]));
    const manualMaskDataUrls = rb_savedMaskPaintDataUrls.map(v => v || null);
    if (hasManualQuad) {
        const activePaint = rb_captureManualMaskDataUrl();
        if (rb_activeSavedMaskIndex >= 0 && rb_activeSavedMaskIndex < manualQuads.length) {
            manualQuads[rb_activeSavedMaskIndex] = rb_quad.map(p => [p[0], p[1]]);
            manualMaskDataUrls[rb_activeSavedMaskIndex] = activePaint;
        } else {
            manualQuads.push(rb_quad.map(p => [p[0], p[1]]));
            manualMaskDataUrls.push(activePaint);
        }
    }
    const hasAnyManualQuads = manualQuads.length > 0;
    const manualMaskShapeMode = document.getElementById('rb_manual_mask_mode')?.value || 'default';
    const manualMaskDataUrl = rb_captureManualMaskDataUrl();
    const payload = {
        sku: rb_currentSku.sku,
        image_url: rb_currentSku.image_url,
        // Manual override only when user explicitly edits points.
        quad: hasManualQuad ? rb_quad : null,
        quads: hasAnyManualQuads ? manualQuads : null,
        manual_mask_shape_mode: manualMaskShapeMode,
        manual_mask_data_url: manualMaskDataUrl,
        manual_mask_data_urls: hasAnyManualQuads ? manualMaskDataUrls : null,
        k_clusters: parseInt(document.getElementById('rb_k')?.value || 4),
        morph_kernel: parseInt(document.getElementById('rb_morph')?.value || 31),
        shading_blur: parseFloat(document.getElementById('rb_shading_blur')?.value || 25),
        shading_strength: (parseFloat(document.getElementById('rb_shading_strength')?.value || 45) / 100.0),
        shading_detail_blur: parseFloat(document.getElementById('rb_shading_detail')?.value || 12),
        mask_expand_px: parseInt(document.getElementById('rb_mask_expand')?.value || 0),
        mask_feather_px: parseFloat(document.getElementById('rb_mask_feather')?.value || 0),
        print_opacity: (parseFloat(document.getElementById('rb_print_opacity')?.value || 100) / 100.0),
        use_design_alpha: !!document.getElementById('rb_use_design_alpha')?.checked,
        cluster_selector: document.getElementById('rb_cluster_selector')?.value || 'darkest',
    };

    ajax_request(Object.assign({ backend_flag: 'json_only', job: 'run_overlay_pipeline' }, payload), 'json')
        .then(resp => {
            rb_lastPipelineResult = resp;
            // Keep auto runs in auto mode; only preserve manual mode when a full manual quad was sent.
            if (resp.auto_quad && resp.auto_quad.length === 4 && !hasAnyManualQuads) {
                rb_quad = resp.auto_quad;
                rb_quadMode = 'auto';
                rb_drawQuad();
                rb_updateQuadDisplay();
            }
            rb_showPreview(previewSection, resp);
        })
        .catch(() => {
            previewSection.innerHTML = '<p style="color:#dc3545;">Pipeline failed — check server logs.</p>';
        })
        .finally(() => {
            if (runBtn) { runBtn.disabled = false; runBtn.innerHTML = '▶ Run Pipeline'; }
        });
}

function rb_closePreviewZoom() {
    const existing = document.getElementById('rb_preview_zoom_overlay');
    if (existing) existing.remove();
    const keyHandler = rb_zoomEscHandler;
    if (keyHandler) {
        document.removeEventListener('keydown', keyHandler);
        rb_zoomEscHandler = null;
    }
}

function rb_openPreviewZoom(src, label) {
    rb_closePreviewZoom();

    const overlay = document.createElement('div');
    overlay.id = 'rb_preview_zoom_overlay';
    overlay.className = 'modal-overlay';
    overlay.style.zIndex = '12000';
    overlay.style.padding = '20px';

    const frame = document.createElement('div');
    frame.style.cssText = 'position:relative; background:#111; border-radius:12px; padding:16px; max-width:95vw; max-height:95vh; box-shadow:0 18px 56px rgba(0,0,0,0.45); display:flex; flex-direction:column; gap:10px;';
    overlay.appendChild(frame);

    const head = document.createElement('div');
    head.style.cssText = 'display:flex; align-items:center; justify-content:space-between; gap:12px;';
    frame.appendChild(head);

    const title = document.createElement('div');
    title.textContent = `${label} Inspection`;
    title.style.cssText = 'color:#f4f6f9; font-size:0.95em; font-weight:600;';
    head.appendChild(title);

    const closeBtn = document.createElement('button');
    closeBtn.innerHTML = '✕';
    closeBtn.style.cssText = 'width:32px; height:32px; border:none; border-radius:8px; cursor:pointer; background:#2f3338; color:white; font-size:1rem;';
    closeBtn.addEventListener('click', rb_closePreviewZoom);
    head.appendChild(closeBtn);

    const image = document.createElement('img');
    image.src = src;
    image.alt = `${label} full size`;
    image.style.cssText = 'display:block; max-width:90vw; max-height:82vh; width:auto; height:auto; object-fit:contain; border-radius:8px; background:#f7f7f7;';
    frame.appendChild(image);

    const hint = document.createElement('div');
    hint.textContent = 'Press Esc or click outside to close.';
    hint.style.cssText = 'color:#b5bdc9; font-size:0.78em;';
    frame.appendChild(hint);

    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) rb_closePreviewZoom();
    });

    const escHandler = (e) => {
        if (e.key === 'Escape') rb_closePreviewZoom();
    };
    rb_zoomEscHandler = escHandler;
    document.addEventListener('keydown', escHandler);

    document.body.appendChild(overlay);
}

function rb_showPreview(container, resp) {
    container.innerHTML = '';

    div(container, { innerHTML: 'Preview', style: 'font-weight:700; font-size:1em; margin-bottom:12px; border-top:1px solid #e0e0e0; padding-top:16px;' });

    const previewRow = div(container, { style: 'display:flex; gap:16px; flex-wrap:wrap; margin-bottom:20px;' });

    const previews = [
        { label: 'Mockup', key: 'mockup_data_url' },
        { label: 'Mask', key: 'mask_data_url' },
        { label: 'Shading', key: 'shading_data_url' },
    ];

    previews.forEach(({ label, key }) => {
        const card = div(previewRow, { style: 'text-align:center;' });
        p(card, { innerHTML: label, style: 'margin:0 0 6px; font-size:0.85em; font-weight:600; color:#555;' });
        const im = document.createElement('img');
        im.src = resp[key];
        im.alt = `${label} preview`;
        im.title = 'Click to inspect';
        im.style.cssText = 'max-width:220px; max-height:220px; border:1px solid #dee2e6; border-radius:6px; background:#eee; cursor:zoom-in;';
        im.addEventListener('click', () => rb_openPreviewZoom(resp[key], label));
        card.appendChild(im);
        div(card, { innerHTML: 'Click to zoom', style: 'margin-top:6px; font-size:0.72em; color:#7a7a7a;' });
    });

    // Save button
    const saveBtn = button(container, {
        innerHTML: 'Looks good — Save Recipe',
        style: 'background:#28a745; color:white; border:none; border-radius:6px; padding:10px 24px; cursor:pointer; font-size:1em; font-weight:600;',
        onclick: function() { rb_saveRecipe(saveBtn); }
    });
}

function rb_saveRecipe(saveBtn) {
    if (!rb_lastPipelineResult || !rb_currentSku) return;
    saveBtn.disabled = true;
    saveBtn.innerHTML = 'Saving...';

    const paramsFromRun = rb_lastPipelineResult.params || {};
    const hasManualQuad = rb_quadMode === 'manual' && rb_quad && rb_quad.length === 4;
    const manualQuads = rb_extraQuads.map(q => q.map(p => [p[0], p[1]]));
    const manualMaskDataUrls = rb_savedMaskPaintDataUrls.map(v => v || null);
    if (hasManualQuad) {
        const activePaint = rb_captureManualMaskDataUrl();
        if (rb_activeSavedMaskIndex >= 0 && rb_activeSavedMaskIndex < manualQuads.length) {
            manualQuads[rb_activeSavedMaskIndex] = rb_quad.map(p => [p[0], p[1]]);
            manualMaskDataUrls[rb_activeSavedMaskIndex] = activePaint;
        } else {
            manualQuads.push(rb_quad.map(p => [p[0], p[1]]));
            manualMaskDataUrls.push(activePaint);
        }
    }
    const fallbackQuad = (rb_quad && rb_quad.length === 4) ? rb_quad : (rb_lastPipelineResult.auto_quad || null);
    const manualMaskShapeMode = paramsFromRun.manual_mask_shape_mode
        ?? (document.getElementById('rb_manual_mask_mode')?.value || 'default');
    const manualMaskDataUrl = rb_captureManualMaskDataUrl();
    const payload = {
        sku: rb_currentSku.sku,
        image_url: rb_currentSku.image_url,
        quad: fallbackQuad,
        quads: manualQuads.length ? manualQuads : null,
        manual_mask_shape_mode: manualMaskShapeMode,
        manual_mask_data_url: manualMaskDataUrl,
        manual_mask_data_urls: manualQuads.length ? manualMaskDataUrls : null,
        mask_data_url: rb_lastPipelineResult.mask_data_url,
        shading_data_url: rb_lastPipelineResult.shading_data_url,
        mockup_data_url: rb_lastPipelineResult.mockup_data_url,
        k_clusters: paramsFromRun.k_clusters ?? parseInt(document.getElementById('rb_k')?.value || 4),
        cluster_selector: paramsFromRun.cluster_selector ?? (document.getElementById('rb_cluster_selector')?.value || 'darkest'),
        morph_kernel: paramsFromRun.morph_kernel ?? parseInt(document.getElementById('rb_morph')?.value || 31),
        shading_blur: paramsFromRun.shading_blur ?? parseFloat(document.getElementById('rb_shading_blur')?.value || 25),
        shading_strength: paramsFromRun.shading_strength ?? (parseFloat(document.getElementById('rb_shading_strength')?.value || 45) / 100.0),
        shading_detail_blur: paramsFromRun.shading_detail_blur ?? parseFloat(document.getElementById('rb_shading_detail')?.value || 12),
        mask_expand_px: paramsFromRun.mask_expand_px ?? parseInt(document.getElementById('rb_mask_expand')?.value || 0),
        mask_feather_px: paramsFromRun.mask_feather_px ?? parseFloat(document.getElementById('rb_mask_feather')?.value || 0),
        print_opacity: paramsFromRun.print_opacity ?? (parseFloat(document.getElementById('rb_print_opacity')?.value || 100) / 100.0),
        use_design_alpha: paramsFromRun.use_design_alpha ?? !!document.getElementById('rb_use_design_alpha')?.checked,
    };

    ajax_request(Object.assign({ backend_flag: 'json_only', job: 'save_recipe' }, payload), 'json')
        .then(() => {
            saveBtn.innerHTML = '✓ Saved!';
            saveBtn.style.background = '#6c757d';
            const listBody = document.getElementById('rb_list_body');
            const statsEl = document.getElementById('rb_stats');
            if (listBody && statsEl) rb_loadSkuList(listBody, statsEl);
        })
        .catch(() => {
            saveBtn.disabled = false;
            saveBtn.innerHTML = 'Looks good — Save Recipe';
            alert('Save failed.');
        });
}


// ============================================================================
// DESIGN STUDIO PAGE
// ============================================================================

async function loadDesignStudioPage(titleContent, metaContent) {
    localStorage.setItem('currentPage', 'design_studio');
    startOffAPage(titleContent, metaContent);
    const centeredBlockMain = document.getElementById('centered_block');

    const wrapper = div(centeredBlockMain, { class: 'design-studio-wrapper' });

    const headerSection = div(wrapper, { class: 'main-header-card' });
    h1(headerSection, { innerHTML: 'Design Studio', class: 'main-header-title' });
    p(headerSection, { innerHTML: 'Create designs using the image library and canvas editor', class: 'main-header-subtitle' });

    // Hardcoded image lists (no image gen or upload needed)
    const popularImages = [
        '/static/images/websiteImages/boat.png',
        '/static/images/websiteImages/hippy.png',
        '/static/images/websiteImages/vr.png',
        '/static/images/websiteImages/plane.png',
        '/static/images/websiteImages/kayak.png',
        '/static/images/websiteImages/empoweredWoman.png',
        '/static/images/websiteImages/synthwave.png',
        '/static/images/websiteImages/vintage.png',
        '/static/images/websiteImages/ramen.png',
        '/static/images/websiteImages/cuppa.png',
        '/static/images/websiteImages/island.png',
        '/static/images/websiteImages/aiparel_logo.png'
    ];

    const centeredBlock = div(wrapper, { id: 'generate_section' });

    // DESIGN CONTAINER - three-column editor layout
    const designContainer = div(centeredBlock, { class: 'editor-workspace' });

    // LEFT SIDEBAR - Image Library
    const productContainer = div(designContainer, { class: 'editor-sidebar-left', id: 'products-container' });
    const sidebarLibrary = div(productContainer, { class: 'image-library-sidebar' });
    const sidebarTabs = div(sidebarLibrary, { class: 'image-library-tabs' });
    button(sidebarTabs, { class: 'image-library-tab active', 'data-tab': 'popular', innerHTML: 'Popular' });

    const sidebarPopPanel = div(sidebarLibrary, { class: 'image-library-panel active', id: 'popular-panel-sidebar', 'data-tab': 'popular' });
    const sidebarPopGrid = div(sidebarPopPanel, { class: 'image-library-sidebar-grid', id: 'popular-image-grid-sidebar' });
    popularImages.forEach((src, index) => {
        const gridItem = div(sidebarPopGrid, { class: 'image-library-item', 'data-src': src });
        const imgEl = document.createElement('img');
        imgEl.src = src;
        imgEl.alt = `Popular ${index + 1}`;
        gridItem.appendChild(imgEl);
    });

    // CENTER - Canvas Area
    const canvasContainerMain = div(designContainer, { class: 'editor-canvas-area', id: 'canvas-container-main' });
    const canvasToolbar = div(canvasContainerMain, { class: 'editor-canvas-toolbar' });
    p(canvasToolbar, {
        class: 'editor-canvas-description',
        id: 'designStudioDescription',
        innerHTML: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg> Drag, resize and customize your design',
        style: 'color:white; margin:0; font-size:0.85rem;'
    });

    const canvasContainer = div(canvasContainerMain, { class: 'editor-canvas-wrapper' });

    // Hidden inputs for product selection compatibility
    const createProductForm = form(canvasContainerMain, { name: 'createItemForm', id: 'createItemForm', style: 'display:none;' });
    div(createProductForm, { id: 'productSelectionContainer', class: 'editor-product-selection' });
    div(createProductForm, { id: 'dynamicDropdownsContainer', class: 'editor-attributes' });
    div(createProductForm, { id: 'productMessage', class: 'createItemMessages' });

    // RIGHT SIDEBAR - Tools & Properties
    const toolsContainer = div(designContainer, { class: 'editor-sidebar-right' });
    const toolsHeader = div(toolsContainer, { class: 'editor-sidebar-header' });
    h3(toolsHeader, { innerHTML: 'Properties', class: 'editor-sidebar-title' });

    const toolsPanel = div(toolsContainer, { class: 'editor-tools-panel' });

    // Background Section
    const backgroundSection = div(toolsPanel, { class: 'editor-tool-section' });
    div(backgroundSection, { class: 'editor-tool-section-title', innerHTML: 'BACKGROUND COLOR' });
    const backgroundTool = div(backgroundSection, { class: 'editor-tool-control', id: 'backgroundTool' });
    input(backgroundTool, { type: 'color', id: 'bg-color-picker', class: 'editor-color-picker', value: '#f0f0f0', title: 'Change Background Color' });
    const resetBgDiv = div(backgroundSection, { class: 'editor-tool-control' });
    button(resetBgDiv, { class: 'editor-tool-btn editor-tool-btn-full', id: 'reset-bg-btn', title: 'Reset Background', innerHTML: 'Transparent' });

    // Text Section
    const textSection = div(toolsPanel, { class: 'editor-tool-section' });
    div(textSection, { class: 'editor-tool-section-title', innerHTML: 'TEXT' });
    const addTextButton = div(textSection, { class: 'editor-tool-control', id: 'addTextButton' });
    button(addTextButton, { class: 'editor-tool-btn editor-tool-btn-full', id: 'add-text-btn', title: 'Add Text', innerHTML: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="4 7 4 4 20 4 20 7"></polyline><line x1="9" y1="20" x2="15" y2="20"></line><line x1="12" y1="4" x2="12" y2="20"></line></svg> Add Text' });

    const fontOptions = {
        "Alfa Slab One": "Alfa Slab One", "Amatic SC": "Amatic SC", "Bebas Neue": "Bebas Neue",
        "Bungee": "Bungee", "Cinzel": "Cinzel", "Dancing Script": "Dancing Script",
        "Indie Flower": "Indie Flower", "Luckiest Guy": "Luckiest Guy", "Monoton": "Monoton",
        "Orbitron": "Orbitron", "Permanent Marker": "Permanent Marker", "Press Start 2P": "Press Start 2P",
        "Roboto": "Roboto", "Rock Salt": "Rock Salt", "Sofia": "Sofia",
        "Tangerine": "Tangerine", "Ultra": "Ultra", "Yellowtail": "Yellowtail"
    };

    const fontFamilyDiv = div(textSection, { class: 'editor-tool-control', id: 'fontFamilyDiv' });
    createSelectWithOptions(fontFamilyDiv, { id: 'font-family', name: 'font-family' }, fontOptions, 'Font', 'Choose', 'fonts');

    const textColorPickerDiv = div(textSection, { class: 'editor-tool-control', id: 'textColorPickerDiv' });
    div(textColorPickerDiv, { class: 'editor-tool-label', innerHTML: 'TEXT COLOR' });
    input(textColorPickerDiv, { type: 'color', id: 'text-color-picker', class: 'editor-color-picker', value: '#000000' });

    const textFontSizeDiv = div(textSection, { class: 'editor-tool-control', id: 'textFontSizeDiv' });
    div(textFontSizeDiv, { class: 'editor-tool-label', innerHTML: 'TEXT SIZE' });
    input(textFontSizeDiv, { type: 'range', id: 'text-font-size', class: 'editor-slider', min: '10', max: '100', value: '20', style: 'width: 100%;' });
    div(textFontSizeDiv, { id: 'text-size-value-label', class: 'editor-slider-value', innerHTML: '20' });

    // Image Zoom Section
    const zoomSection = div(toolsPanel, { class: 'editor-tool-section' });
    div(zoomSection, { class: 'editor-tool-section-title', innerHTML: 'IMAGE ZOOM' });
    const imageZoomDiv = div(zoomSection, { class: 'editor-tool-control', id: 'imageZoomDiv' });
    const zoomSlider = input(imageZoomDiv, { type: 'range', id: 'image-zoom-slider', class: 'editor-slider', min: '50', max: '200', value: '100', step: '5' });
    div(imageZoomDiv, { id: 'zoom-value-label', class: 'editor-slider-value', innerHTML: '100%' });
    const zoomResetDiv = div(zoomSection, { class: 'editor-tool-control', id: 'zoomResetDiv' });
    const resetZoomBtn = button(zoomResetDiv, { class: 'editor-tool-btn editor-tool-btn-full', id: 'reset-zoom-btn', innerHTML: 'Reset Zoom' });
    zoomSlider.addEventListener('input', function(e) {
        const zoomPercent = parseInt(e.target.value);
        document.getElementById('zoom-value-label').innerHTML = zoomPercent + '%';
        applyImageZoom(zoomPercent);
    });
    resetZoomBtn.addEventListener('click', function() {
        document.getElementById('image-zoom-slider').value = 100;
        document.getElementById('zoom-value-label').innerHTML = '100%';
        applyImageZoom(100);
    });

    // Delete Section
    const deleteSection = div(toolsPanel, { class: 'editor-tool-section' });
    const deleteObjectDiv = div(deleteSection, { class: 'editor-tool-control', id: 'deleteObjectDiv' });
    button(deleteObjectDiv, { class: 'editor-tool-btn editor-tool-btn-full editor-tool-btn-danger', id: 'delete-btn', title: 'Delete Selected Object', innerHTML: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg> Delete' });

    // Hidden fields for canvas data
    const compiledOrderDataDiv = div(canvasContainerMain, { id: 'generatedImagesrcDiv' });
    input(compiledOrderDataDiv, { type: 'text', name: 'generatedImagesrc', id: 'generatedImagesrc', style: 'display: none;', value: '' });
    input(compiledOrderDataDiv, { type: 'text', name: 'dataUrlHidden', id: 'dataUrlHidden', style: 'display: none;', value: '' });
    input(canvasContainerMain, { type: 'hidden', id: 'selected-shirt-style', name: 'selectedShirtStyle', value: 'centered-btn' });

    // CANVAS ELEMENT
    canvas(canvasContainer, { id: 'c' });
    build_canvas([512, 512], 'transparent', popularImages[0]);

    // Initialize sidebar image selection
    initImageLibrarySidebar();
}
