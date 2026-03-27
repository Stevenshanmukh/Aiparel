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
// DESIGN STUDIO PAGE - Canva-Style Editor
// ============================================================================

var _dsUploadedImages = [];

async function loadDesignStudioPage(titleContent, metaContent) {
    localStorage.setItem('currentPage', 'design_studio');
    startOffAPage(titleContent, metaContent);
    const root = document.getElementById('centered_block');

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

    const fontOptions = [
        'Arial', 'Alfa Slab One', 'Amatic SC', 'Bebas Neue', 'Bungee', 'Cinzel',
        'Dancing Script', 'Indie Flower', 'Luckiest Guy', 'Monoton', 'Orbitron',
        'Permanent Marker', 'Press Start 2P', 'Roboto', 'Rock Salt', 'Sofia',
        'Tangerine', 'Ultra', 'Yellowtail'
    ];

    _dsUploadedImages = [];

    const wrapper = div(root, { class: 'ce-wrapper' });

    // ── THREE-COLUMN LAYOUT ──
    const workspace = div(wrapper, { class: 'ce-workspace' });

    // ═══════════════════════════════════════════════════
    // LEFT PANEL - Tabbed sidebar (collapsible)
    // ═══════════════════════════════════════════════════
    const leftPanel = div(workspace, { class: 'ce-left-panel', id: 'ce-left-panel' });

    var leftToggle = document.createElement('button');
    leftToggle.className = 'ce-panel-toggle ce-panel-toggle-left';
    leftToggle.id = 'ce-left-toggle';
    leftToggle.title = 'Collapse panel';
    leftToggle.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="15 18 9 12 15 6"/></svg>';
    leftToggle.addEventListener('click', function() {
        var panel = document.getElementById('ce-left-panel');
        panel.classList.toggle('collapsed');
        var isCollapsed = panel.classList.contains('collapsed');
        leftToggle.innerHTML = isCollapsed
            ? '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"/></svg>'
            : '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="15 18 9 12 15 6"/></svg>';
        leftToggle.title = isCollapsed ? 'Expand panel' : 'Collapse panel';
        setTimeout(function() { _ceResizeCanvasToContainer(); }, 300);
    });
    leftPanel.appendChild(leftToggle);

    const tabBar = div(leftPanel, { class: 'ce-tab-bar' });
    var tabData = [
        { id: 'elements', label: 'Elements', icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>' },
        { id: 'text', label: 'Text', icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="4 7 4 4 20 4 20 7"/><line x1="9" y1="20" x2="15" y2="20"/><line x1="12" y1="4" x2="12" y2="20"/></svg>' },
        { id: 'uploads', label: 'Uploads', icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>' }
    ];
    tabData.forEach(function(t, i) {
        var btn = document.createElement('button');
        btn.className = 'ce-tab-btn' + (i === 0 ? ' active' : '');
        btn.setAttribute('data-tab', t.id);
        btn.innerHTML = t.icon + ' ' + t.label;
        btn.addEventListener('click', function() {
            tabBar.querySelectorAll('.ce-tab-btn').forEach(function(b) { b.classList.remove('active'); });
            btn.classList.add('active');
            leftPanel.querySelectorAll('.ce-tab-panel').forEach(function(p) {
                p.style.display = p.getAttribute('data-panel') === t.id ? 'flex' : 'none';
            });
        });
        tabBar.appendChild(btn);
    });

    // ── Elements Panel ──
    var elementsPanel = div(leftPanel, { class: 'ce-tab-panel', 'data-panel': 'elements', style: 'display:flex;' });
    div(elementsPanel, { class: 'ce-panel-title', innerHTML: 'Image Library' });
    var elemGrid = div(elementsPanel, { class: 'ce-image-grid' });
    popularImages.forEach(function(src, idx) {
        var item = document.createElement('div');
        item.className = 'ce-grid-item';
        var imgEl = document.createElement('img');
        imgEl.src = src;
        imgEl.alt = 'Image ' + (idx + 1);
        item.appendChild(imgEl);
        item.addEventListener('click', function() { ceAddImage(src); });
        elemGrid.appendChild(item);
    });

    // ── Text Panel ──
    var textPanel = div(leftPanel, { class: 'ce-tab-panel', 'data-panel': 'text', style: 'display:none;' });
    div(textPanel, { class: 'ce-panel-title', innerHTML: 'Add Text' });

    var textPresets = [
        { label: 'Add a heading', fontSize: 36, fontWeight: 'bold' },
        { label: 'Add a subheading', fontSize: 24, fontWeight: '600' },
        { label: 'Add body text', fontSize: 16, fontWeight: 'normal' }
    ];
    textPresets.forEach(function(preset) {
        var presetBtn = document.createElement('button');
        presetBtn.className = 'ce-text-preset';
        presetBtn.innerHTML = preset.label;
        presetBtn.style.fontSize = Math.min(preset.fontSize, 20) + 'px';
        presetBtn.style.fontWeight = preset.fontWeight;
        presetBtn.addEventListener('click', function() {
            ceAddText(preset.label, { fontSize: preset.fontSize, fontWeight: preset.fontWeight });
        });
        textPanel.appendChild(presetBtn);
    });

    div(textPanel, { class: 'ce-panel-divider' });
    div(textPanel, { class: 'ce-panel-subtitle', innerHTML: 'Font Family' });
    var fontSelect = document.createElement('select');
    fontSelect.className = 'ce-select';
    fontSelect.id = 'ce-font-family';
    fontOptions.forEach(function(f) {
        var opt = document.createElement('option');
        opt.value = f;
        opt.textContent = f;
        fontSelect.appendChild(opt);
    });
    fontSelect.addEventListener('change', function() {
        if (!myCanvas) return;
        var active = myCanvas.getActiveObject();
        if (!active || active.type !== 'i-text') return;
        WebFont.load({
            google: { families: [fontSelect.value] },
            active: function() {
                active.set({ fontFamily: fontSelect.value });
                myCanvas.renderAll();
            }
        });
    });
    textPanel.appendChild(fontSelect);

    var textFormatRow = div(textPanel, { class: 'ce-format-row' });
    [
        { id: 'bold', label: 'B', prop: 'fontWeight', on: 'bold', off: 'normal', style: 'font-weight:bold;' },
        { id: 'italic', label: 'I', prop: 'fontStyle', on: 'italic', off: 'normal', style: 'font-style:italic;' },
        { id: 'underline', label: 'U', prop: 'underline', on: true, off: false, style: 'text-decoration:underline;' }
    ].forEach(function(fmt) {
        var btn = document.createElement('button');
        btn.className = 'ce-format-btn';
        btn.id = 'ce-fmt-' + fmt.id;
        btn.innerHTML = fmt.label;
        btn.setAttribute('style', fmt.style);
        btn.addEventListener('click', function() {
            if (!myCanvas) return;
            var active = myCanvas.getActiveObject();
            if (!active || active.type !== 'i-text') return;
            var current = active.get(fmt.prop);
            var isOn = current === fmt.on;
            active.set(fmt.prop, isOn ? fmt.off : fmt.on);
            btn.classList.toggle('active', !isOn);
            myCanvas.renderAll();
        });
        textFormatRow.appendChild(btn);
    });

    var alignRow = div(textPanel, { class: 'ce-format-row' });
    ['left', 'center', 'right'].forEach(function(al) {
        var icons = { left: '&#9776;', center: '&#9776;', right: '&#9776;' };
        var btn = document.createElement('button');
        btn.className = 'ce-format-btn';
        btn.innerHTML = al.charAt(0).toUpperCase() + al.slice(1);
        btn.style.fontSize = '0.7rem';
        btn.addEventListener('click', function() {
            if (!myCanvas) return;
            var active = myCanvas.getActiveObject();
            if (!active || active.type !== 'i-text') return;
            active.set({ textAlign: al });
            myCanvas.renderAll();
        });
        alignRow.appendChild(btn);
    });

    div(textPanel, { class: 'ce-panel-subtitle', innerHTML: 'Text Color' });
    var textColorInput = document.createElement('input');
    textColorInput.type = 'color';
    textColorInput.className = 'ce-color-input';
    textColorInput.value = '#000000';
    textColorInput.addEventListener('input', function() {
        if (!myCanvas) return;
        var active = myCanvas.getActiveObject();
        if (!active || active.type !== 'i-text') return;
        active.set({ fill: textColorInput.value });
        myCanvas.renderAll();
    });
    textPanel.appendChild(textColorInput);

    div(textPanel, { class: 'ce-panel-subtitle', innerHTML: 'Text Size' });
    var textSizeSlider = document.createElement('input');
    textSizeSlider.type = 'range';
    textSizeSlider.className = 'ce-slider';
    textSizeSlider.min = '8';
    textSizeSlider.max = '120';
    textSizeSlider.value = '28';
    var textSizeLabel = div(textPanel, { class: 'ce-slider-value', innerHTML: '28px' });
    textSizeSlider.addEventListener('input', function() {
        textSizeLabel.innerHTML = textSizeSlider.value + 'px';
        if (!myCanvas) return;
        var active = myCanvas.getActiveObject();
        if (!active || active.type !== 'i-text') return;
        active.set({ fontSize: parseInt(textSizeSlider.value) });
        myCanvas.renderAll();
    });
    textPanel.appendChild(textSizeSlider);

    // ── Uploads Panel ──
    var uploadsPanel = div(leftPanel, { class: 'ce-tab-panel', 'data-panel': 'uploads', style: 'display:none;' });
    div(uploadsPanel, { class: 'ce-panel-title', innerHTML: 'Upload Images' });

    var dropzone = div(uploadsPanel, { class: 'ce-dropzone', id: 'ce-dropzone' });
    div(dropzone, { class: 'ce-dropzone-icon', innerHTML: '<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#999" stroke-width="1.5"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>' });
    div(dropzone, { class: 'ce-dropzone-text', innerHTML: 'Drag & drop images here' });
    div(dropzone, { class: 'ce-dropzone-subtext', innerHTML: 'or click to browse' });

    var fileInput = document.createElement('input');
    fileInput.type = 'file';
    fileInput.accept = 'image/*';
    fileInput.multiple = true;
    fileInput.style.display = 'none';
    fileInput.id = 'ce-file-input';
    uploadsPanel.appendChild(fileInput);

    dropzone.addEventListener('click', function() { fileInput.click(); });
    dropzone.addEventListener('dragover', function(e) { e.preventDefault(); dropzone.classList.add('dragover'); });
    dropzone.addEventListener('dragleave', function() { dropzone.classList.remove('dragover'); });
    dropzone.addEventListener('drop', function(e) {
        e.preventDefault();
        dropzone.classList.remove('dragover');
        _dsHandleFiles(e.dataTransfer.files);
    });
    fileInput.addEventListener('change', function() {
        _dsHandleFiles(fileInput.files);
        fileInput.value = '';
    });

    var uploadGrid = div(uploadsPanel, { class: 'ce-image-grid', id: 'ce-upload-grid' });

    // ═══════════════════════════════════════════════════
    // CENTER - Canvas + Toolbar
    // ═══════════════════════════════════════════════════
    var centerPanel = div(workspace, { class: 'ce-center-panel' });

    // Top toolbar
    var toolbar = div(centerPanel, { class: 'ce-toolbar' });

    var tbLeft = div(toolbar, { class: 'ce-toolbar-group' });
    var undoBtn = document.createElement('button');
    undoBtn.className = 'ce-tb-btn';
    undoBtn.id = 'ce-undo-btn';
    undoBtn.title = 'Undo (Ctrl+Z)';
    undoBtn.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/></svg>';
    undoBtn.disabled = true;
    undoBtn.addEventListener('click', function() { ceUndo(); });
    tbLeft.appendChild(undoBtn);

    var redoBtn = document.createElement('button');
    redoBtn.className = 'ce-tb-btn';
    redoBtn.id = 'ce-redo-btn';
    redoBtn.title = 'Redo (Ctrl+Y)';
    redoBtn.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>';
    redoBtn.disabled = true;
    redoBtn.addEventListener('click', function() { ceRedo(); });
    tbLeft.appendChild(redoBtn);

    var tbCenter = div(toolbar, { class: 'ce-toolbar-group' });
    var zoomOutBtn = document.createElement('button');
    zoomOutBtn.className = 'ce-tb-btn';
    zoomOutBtn.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="8" y1="11" x2="14" y2="11"/></svg>';
    zoomOutBtn.addEventListener('click', function() {
        var z = Math.max(0.2, ceGetZoom() - 0.1);
        ceSetZoom(z);
    });
    tbCenter.appendChild(zoomOutBtn);

    var zoomLabel = document.createElement('span');
    zoomLabel.className = 'ce-zoom-label';
    zoomLabel.id = 'ce-zoom-label';
    zoomLabel.textContent = '100%';
    tbCenter.appendChild(zoomLabel);

    var zoomInBtn = document.createElement('button');
    zoomInBtn.className = 'ce-tb-btn';
    zoomInBtn.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>';
    zoomInBtn.addEventListener('click', function() {
        var z = Math.min(5, ceGetZoom() + 0.1);
        ceSetZoom(z);
    });
    tbCenter.appendChild(zoomInBtn);

    var fitBtn = document.createElement('button');
    fitBtn.className = 'ce-tb-btn';
    fitBtn.title = 'Reset view';
    fitBtn.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>';
    fitBtn.addEventListener('click', function() { ceResetView(); });
    tbCenter.appendChild(fitBtn);

    var tbRight = div(toolbar, { class: 'ce-toolbar-group' });

    var bgColorLabel = document.createElement('span');
    bgColorLabel.className = 'ce-tb-label';
    bgColorLabel.textContent = 'BG';
    tbRight.appendChild(bgColorLabel);

    var bgPicker = document.createElement('input');
    bgPicker.type = 'color';
    bgPicker.className = 'ce-tb-color';
    bgPicker.id = 'ce-bg-picker';
    bgPicker.value = '#ffffff';
    bgPicker.addEventListener('input', function() { ceSetBackground(bgPicker.value); });
    tbRight.appendChild(bgPicker);

    var clearBtn = document.createElement('button');
    clearBtn.className = 'ce-tb-btn ce-tb-btn-danger';
    clearBtn.title = 'Clear canvas';
    clearBtn.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>';
    clearBtn.addEventListener('click', function() {
        if (confirm('Clear all objects from the canvas?')) ceClearCanvas();
    });
    tbRight.appendChild(clearBtn);

    // Canvas container
    var canvasArea = div(centerPanel, { class: 'ce-canvas-area' });
    var canvasEl = document.createElement('canvas');
    canvasEl.id = 'c';
    canvasArea.appendChild(canvasEl);

    // Hidden compat fields
    var hiddenDiv = div(centerPanel, { style: 'display:none;' });
    input(hiddenDiv, { type: 'hidden', id: 'generatedImagesrc', value: '' });
    input(hiddenDiv, { type: 'hidden', id: 'dataUrlHidden', value: '' });
    input(hiddenDiv, { type: 'hidden', id: 'selected-shirt-style', value: 'centered-btn' });

    // ═══════════════════════════════════════════════════
    // RIGHT PANEL - Layers + Properties (collapsible)
    // ═══════════════════════════════════════════════════
    var rightPanel = div(workspace, { class: 'ce-right-panel', id: 'ce-right-panel' });

    var rightToggle = document.createElement('button');
    rightToggle.className = 'ce-panel-toggle ce-panel-toggle-right';
    rightToggle.id = 'ce-right-toggle';
    rightToggle.title = 'Collapse panel';
    rightToggle.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"/></svg>';
    rightToggle.addEventListener('click', function() {
        var panel = document.getElementById('ce-right-panel');
        panel.classList.toggle('collapsed');
        var isCollapsed = panel.classList.contains('collapsed');
        rightToggle.innerHTML = isCollapsed
            ? '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="15 18 9 12 15 6"/></svg>'
            : '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"/></svg>';
        rightToggle.title = isCollapsed ? 'Expand panel' : 'Collapse panel';
        setTimeout(function() { _ceResizeCanvasToContainer(); }, 300);
    });
    rightPanel.appendChild(rightToggle);

    // Layers section
    div(rightPanel, { class: 'ce-panel-title', innerHTML: 'Layers' });
    var layersList = div(rightPanel, { class: 'ce-layers-list', id: 'ce-layers-list' });
    div(layersList, { class: 'ce-layers-empty', innerHTML: 'No layers yet' });

    div(rightPanel, { class: 'ce-panel-divider' });

    // Properties section
    div(rightPanel, { class: 'ce-panel-title', innerHTML: 'Properties' });
    var propsContainer = div(rightPanel, { class: 'ce-props-container', id: 'ce-props-container' });
    div(propsContainer, { class: 'ce-props-empty', innerHTML: 'Select an object to edit its properties' });

    // ── INIT CANVAS ──
    build_canvas(null, null, null);

    // Wire change callback
    ceSetOnChange(function() {
        _dsRefreshLayers();
        _dsRefreshProps();
        _dsRefreshToolbar();
    });

    _dsRefreshLayers();
    _dsRefreshToolbar();
}

function _dsHandleFiles(fileList) {
    Array.from(fileList).forEach(function(file) {
        if (!file.type.startsWith('image/')) return;
        var reader = new FileReader();
        reader.onload = function(e) {
            var dataUrl = e.target.result;
            _dsUploadedImages.push(dataUrl);
            _dsAddUploadThumbnail(dataUrl);
            ceAddImage(dataUrl);
        };
        reader.readAsDataURL(file);
    });
}

function _dsAddUploadThumbnail(dataUrl) {
    var grid = document.getElementById('ce-upload-grid');
    if (!grid) return;
    var item = document.createElement('div');
    item.className = 'ce-grid-item ce-grid-item-upload';
    var imgEl = document.createElement('img');
    imgEl.src = dataUrl;
    imgEl.alt = 'Uploaded';
    item.appendChild(imgEl);
    imgEl.addEventListener('click', function() { ceAddImage(dataUrl); });

    var delBtn = document.createElement('button');
    delBtn.className = 'ce-upload-delete';
    delBtn.innerHTML = '&times;';
    delBtn.title = 'Remove';
    delBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        var idx = _dsUploadedImages.indexOf(dataUrl);
        if (idx !== -1) _dsUploadedImages.splice(idx, 1);
        item.remove();
    });
    item.appendChild(delBtn);

    grid.insertBefore(item, grid.firstChild);
}

function _dsRefreshLayers() {
    var container = document.getElementById('ce-layers-list');
    if (!container) return;
    var layers = ceGetLayers();
    container.innerHTML = '';

    if (layers.length === 0) {
        div(container, { class: 'ce-layers-empty', innerHTML: 'No layers yet' });
        return;
    }

    var active = myCanvas ? myCanvas.getActiveObject() : null;

    for (var i = layers.length - 1; i >= 0; i--) {
        (function(layer) {
            var row = document.createElement('div');
            row.className = 'ce-layer-row' + (active === layer.obj ? ' active' : '');

            var icon = document.createElement('span');
            icon.className = 'ce-layer-icon';
            if (layer.type === 'image') {
                icon.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>';
            } else {
                icon.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="4 7 4 4 20 4 20 7"/><line x1="9" y1="20" x2="15" y2="20"/><line x1="12" y1="4" x2="12" y2="20"/></svg>';
            }
            row.appendChild(icon);

            var nameSpan = document.createElement('span');
            nameSpan.className = 'ce-layer-name';
            nameSpan.textContent = layer.name;
            row.appendChild(nameSpan);

            nameSpan.addEventListener('click', function() { ceSelectLayer(layer.index); });
            icon.addEventListener('click', function() { ceSelectLayer(layer.index); });

            var controls = document.createElement('span');
            controls.className = 'ce-layer-controls';

            var upBtn = document.createElement('button');
            upBtn.className = 'ce-layer-btn';
            upBtn.innerHTML = '&#9650;';
            upBtn.title = 'Move up';
            upBtn.addEventListener('click', function(e) { e.stopPropagation(); ceMoveLayer(layer.index, 'up'); });
            controls.appendChild(upBtn);

            var downBtn = document.createElement('button');
            downBtn.className = 'ce-layer-btn';
            downBtn.innerHTML = '&#9660;';
            downBtn.title = 'Move down';
            downBtn.addEventListener('click', function(e) { e.stopPropagation(); ceMoveLayer(layer.index, 'down'); });
            controls.appendChild(downBtn);

            var visBtn = document.createElement('button');
            visBtn.className = 'ce-layer-btn' + (layer.visible ? '' : ' off');
            visBtn.innerHTML = layer.visible ? '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>' : '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><line x1="1" y1="1" x2="23" y2="23"/></svg>';
            visBtn.title = layer.visible ? 'Hide' : 'Show';
            visBtn.addEventListener('click', function(e) { e.stopPropagation(); ceToggleLayerVisibility(layer.index); });
            controls.appendChild(visBtn);

            var lockBtn = document.createElement('button');
            lockBtn.className = 'ce-layer-btn' + (layer.locked ? ' off' : '');
            lockBtn.innerHTML = layer.locked ? '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>' : '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/></svg>';
            lockBtn.title = layer.locked ? 'Unlock' : 'Lock';
            lockBtn.addEventListener('click', function(e) { e.stopPropagation(); ceToggleLayerLock(layer.index); });
            controls.appendChild(lockBtn);

            row.appendChild(controls);
            container.appendChild(row);
        })(layers[i]);
    }
}

function _dsRefreshProps() {
    var container = document.getElementById('ce-props-container');
    if (!container) return;
    container.innerHTML = '';

    if (!myCanvas) {
        div(container, { class: 'ce-props-empty', innerHTML: 'Select an object to edit its properties' });
        return;
    }

    var active = myCanvas.getActiveObject();
    if (!active) {
        div(container, { class: 'ce-props-empty', innerHTML: 'Select an object to edit its properties' });
        return;
    }

    // Common: position
    var posSection = div(container, { class: 'ce-prop-group' });
    div(posSection, { class: 'ce-prop-label', innerHTML: 'Position' });
    var posRow = div(posSection, { class: 'ce-prop-row' });

    var xLabel = document.createElement('label');
    xLabel.className = 'ce-prop-inline-label';
    xLabel.textContent = 'X';
    posRow.appendChild(xLabel);
    var xInput = document.createElement('input');
    xInput.type = 'number';
    xInput.className = 'ce-prop-number';
    xInput.value = Math.round(active.left || 0);
    xInput.addEventListener('change', function() { active.set({ left: parseInt(xInput.value) }); myCanvas.renderAll(); });
    posRow.appendChild(xInput);

    var yLabel = document.createElement('label');
    yLabel.className = 'ce-prop-inline-label';
    yLabel.textContent = 'Y';
    posRow.appendChild(yLabel);
    var yInput = document.createElement('input');
    yInput.type = 'number';
    yInput.className = 'ce-prop-number';
    yInput.value = Math.round(active.top || 0);
    yInput.addEventListener('change', function() { active.set({ top: parseInt(yInput.value) }); myCanvas.renderAll(); });
    posRow.appendChild(yInput);

    // Rotation
    var rotSection = div(container, { class: 'ce-prop-group' });
    div(rotSection, { class: 'ce-prop-label', innerHTML: 'Rotation' });
    var rotSlider = document.createElement('input');
    rotSlider.type = 'range';
    rotSlider.className = 'ce-slider';
    rotSlider.min = '0';
    rotSlider.max = '360';
    rotSlider.value = Math.round(active.angle || 0);
    var rotLabel = div(rotSection, { class: 'ce-slider-value', innerHTML: Math.round(active.angle || 0) + '\u00B0' });
    rotSlider.addEventListener('input', function() {
        rotLabel.innerHTML = rotSlider.value + '\u00B0';
        active.set({ angle: parseInt(rotSlider.value) });
        active.setCoords();
        myCanvas.renderAll();
    });
    rotSection.appendChild(rotSlider);

    // Opacity
    var opacSection = div(container, { class: 'ce-prop-group' });
    div(opacSection, { class: 'ce-prop-label', innerHTML: 'Opacity' });
    var opacSlider = document.createElement('input');
    opacSlider.type = 'range';
    opacSlider.className = 'ce-slider';
    opacSlider.min = '0';
    opacSlider.max = '100';
    opacSlider.value = Math.round((active.opacity || 1) * 100);
    var opacLabel = div(opacSection, { class: 'ce-slider-value', innerHTML: Math.round((active.opacity || 1) * 100) + '%' });
    opacSlider.addEventListener('input', function() {
        opacLabel.innerHTML = opacSlider.value + '%';
        active.set({ opacity: parseInt(opacSlider.value) / 100 });
        myCanvas.renderAll();
    });
    opacSection.appendChild(opacSlider);

    // Image-specific: flip
    if (active.type === 'image') {
        var flipSection = div(container, { class: 'ce-prop-group' });
        div(flipSection, { class: 'ce-prop-label', innerHTML: 'Flip' });
        var flipRow = div(flipSection, { class: 'ce-prop-row' });

        var flipH = document.createElement('button');
        flipH.className = 'ce-prop-btn';
        flipH.textContent = 'Flip H';
        flipH.addEventListener('click', function() {
            active.set({ flipX: !active.flipX });
            myCanvas.renderAll();
        });
        flipRow.appendChild(flipH);

        var flipV = document.createElement('button');
        flipV.className = 'ce-prop-btn';
        flipV.textContent = 'Flip V';
        flipV.addEventListener('click', function() {
            active.set({ flipY: !active.flipY });
            myCanvas.renderAll();
        });
        flipRow.appendChild(flipV);
    }

    // Text-specific
    if (active.type === 'i-text') {
        var textPropSection = div(container, { class: 'ce-prop-group' });
        div(textPropSection, { class: 'ce-prop-label', innerHTML: 'Text Style' });

        var fontRow = div(textPropSection, { class: 'ce-prop-row' });
        var fSelect = document.createElement('select');
        fSelect.className = 'ce-select';
        ['Arial', 'Alfa Slab One', 'Amatic SC', 'Bebas Neue', 'Bungee', 'Cinzel',
         'Dancing Script', 'Indie Flower', 'Luckiest Guy', 'Monoton', 'Orbitron',
         'Permanent Marker', 'Press Start 2P', 'Roboto', 'Rock Salt', 'Sofia',
         'Tangerine', 'Ultra', 'Yellowtail'].forEach(function(f) {
            var opt = document.createElement('option');
            opt.value = f;
            opt.textContent = f;
            if (f === active.fontFamily) opt.selected = true;
            fSelect.appendChild(opt);
        });
        fSelect.addEventListener('change', function() {
            WebFont.load({
                google: { families: [fSelect.value] },
                active: function() {
                    active.set({ fontFamily: fSelect.value });
                    myCanvas.renderAll();
                }
            });
        });
        fontRow.appendChild(fSelect);

        div(textPropSection, { class: 'ce-prop-label', innerHTML: 'Font Size' });
        var fSizeSlider = document.createElement('input');
        fSizeSlider.type = 'range';
        fSizeSlider.className = 'ce-slider';
        fSizeSlider.min = '8';
        fSizeSlider.max = '120';
        fSizeSlider.value = active.fontSize || 28;
        var fSizeLabel = div(textPropSection, { class: 'ce-slider-value', innerHTML: (active.fontSize || 28) + 'px' });
        fSizeSlider.addEventListener('input', function() {
            fSizeLabel.innerHTML = fSizeSlider.value + 'px';
            active.set({ fontSize: parseInt(fSizeSlider.value) });
            myCanvas.renderAll();
        });
        textPropSection.appendChild(fSizeSlider);

        div(textPropSection, { class: 'ce-prop-label', innerHTML: 'Color' });
        var tColorInput = document.createElement('input');
        tColorInput.type = 'color';
        tColorInput.className = 'ce-color-input';
        tColorInput.value = active.fill || '#000000';
        tColorInput.addEventListener('input', function() {
            active.set({ fill: tColorInput.value });
            myCanvas.renderAll();
        });
        textPropSection.appendChild(tColorInput);
    }

    // Delete button
    div(container, { class: 'ce-panel-divider' });
    var delBtn = document.createElement('button');
    delBtn.className = 'ce-prop-btn ce-prop-btn-danger';
    delBtn.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg> Delete';
    delBtn.addEventListener('click', function() { ceDeleteSelected(); });
    container.appendChild(delBtn);
}

function _dsRefreshToolbar() {
    var undoBtn = document.getElementById('ce-undo-btn');
    var redoBtn = document.getElementById('ce-redo-btn');
    var zoomLabel = document.getElementById('ce-zoom-label');
    var bgPicker = document.getElementById('ce-bg-picker');
    if (undoBtn) undoBtn.disabled = !ceCanUndo();
    if (redoBtn) redoBtn.disabled = !ceCanRedo();
    if (zoomLabel) zoomLabel.textContent = Math.round(ceGetZoom() * 100) + '%';
    if (bgPicker && typeof ceGetBackgroundColor === 'function') bgPicker.value = ceGetBackgroundColor();
}
