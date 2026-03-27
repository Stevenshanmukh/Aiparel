// =============================================================================
// SANDBOX.JS - Stripped version of summit.js for intern sandbox development
// Contains: Product catalog, overlay/mockup system, and supporting functions
// =============================================================================


// $$$$$ GLOBAL FUNCTIONS   $$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$
// $$$$$ GLOBAL FUNCTIONS   $$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$
// $$$$$ GLOBAL FUNCTIONS   $$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$

var myCanvas;

// Create an object to store selected files globally
const fileSelections = {};
// Validate email format using regex
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
var colorDict = {
    // Existing colors
    'apple': '#3bae48', 'asphalt': '#575956', 'black': '#101010', 'butter': '#fde8b0', 'charcoal': '#4d4b4c', 'fuschia': '#e71865', 'heathergrey': '#8e8e92', 'lightblue': '#b1d1ed', 'lightpink': '#fbc3d2', 'navy': '#121a2c', 'pink': '#f3bfc4', 'red': '#ce1d32', 'royalblue': '#2a54a2', 'white': '#f5f4f8', 'babyblue': '#a5c1da', 'hotpink': '#d1006c', 'kelly': '#02765a', 'orange': '#fa6d28', 'arcticwhite': '#f8f8fa', 'bottlegreen': '#245a3a', 'burgundy': '#5b0d3f', 'firered': '#bf0c19', 'jetblack': '#111111', 'kellygreen': '#02775a', 'oxfordnavy': '#20283a', 'royal': '#1c448e', 'skyblue': '#afd6ff', 'sunyellow': '#fdc929', 'ash': '#dadada', 'azalea': '#fd79b3', 'cardinal': '#a00b34', 'cornsilk': '#eeeb70', 'daisy': '#fcd75f', 'darkchocolate': '#221e1b', 'darkheather': '#3f424b', 'irishgreen': '#26a659', 'maroon': '#452127', 'purple': '#5d426d', 'silver': '#d2d1cd', 'sportgrey': '#a6a4aa', 'darkheathergrey': '#3d3b3c', 'darkgrey': '#272729', 'darkgreyheather': '#454344', 'gold': '#fdaf2c', 'militarygreen': '#515640', 'natural': '#fdf4de', 'trueroyal': '#1c448f', 'vintageroyal': '#1d448f', 'denimheather': '#4c5366', 'athleticheather': '#a6a4aa', 'charcoalheather': '#464445', 'army': '#534424', 'brown': '#46332a', 'chocolate': '#302b28', 'heatherpurple': '#665582', 'jade': '#195d5c', 'sand': '#ddcfb7', 'turquoisesurf': '#48d3e8', 'stargazer': '#275865', 'oceandepth': '#005e70', 'canyonpink': '#f0ada8', 'spectrayellow': '#fab500', 'berry': '#7f2952', 'sage': '#c1ba9c', 'caribbeanblue': '#add6d3', 'anthracite': '#4f5354', 'frenchnavy': '#1d2f3c', 'midheatherblue': '#7d9dc1', 'lavagrey': '#8c8b98', 'cottonpink': '#f7c0cf', 'vintagewhite': '#f2ebe6', 'ochre': '#cd9a38', 'britishkhaki': '#625a3f', 'majorelleblue': '#004d88', 'airforceblue': '#4f758b', 'redhotchili': '#7f0019', 'orangecrush': '#e16c06', 'limegreen': '#79c753', 'hawaiianblue': '#00a9e0', 'sapphireblue': '#006cb7', 'newfrenchnavy': '#20284e', 'plum': '#612c51', 'sunsetorange': '#e03c31', 'ashheather': '#e8edee', 'athleticnavy': '#1b2849', 'slate': '#5b7a93', 'safetypink': '#fe63aa', 'mushroom': '#d6956c', 'indiainkg rey': '#434f5b', 'brightblue': '#567baa', 'desertdust': '#d1bca3', 'brightred': '#e41f17', 'glazedgreen': '#214847', 'midheathergreen': '#87b1a8', 'keylime': '#b7dd79', 'mandarinorange': '#ff8f1c', 'greenapple': '#509e2f', 'charitypink': '#f8a3bc', 'stormgrey': '#898d8d', 'lake': '#4f758b', 'independencered': '#862633', 'citygreen': '#3f4729', 'kiwi': '#90a94c', 'sapphire': '#0079b8', 'heliconia': '#db3e79', 'cherryred': '#ac2b37', 'lime': '#92bf55', 'moss': '#00594c', 'camel': '#ac8669', 'softcream': '#d6bea6', 'creamheathergrey': '#dedede', 'offwhite': '#f5f1ed', 'varsitygreen': '#00744a', 'khaki': '#57564a', 'midheathergrey': '#898888', 'darkheatherindigo': '#5b6770', 'heathermint': '#a6dbbf', 'heathericeblue': '#dbebeb', 'teampurple': '#4d2d80', 'softpink': '#fae5ec', 'forest': '#214c30', 'whiteblue': '#2865a3', 'whiteevergreen': '#3c553c', 'whiteneonpink': '#ed6995', 'oatmealheather': '#e7e4de', 'freshgreen': '#009841', 'goldenyellow': '#ffd700', 'transparent': '#FF000000',

    // Newly added colors (69 colors)
    'athleticgreyheather': '#b0b0b0', 'ballerina': '#f7d5e5', 'bay': '#6b8e8f', 'blackheather': '#2d2d2d', 'blossom': '#ffb3d9', 'blue': '#0066cc', 'bluejean': '#5d8aa8', 'bluespruce': '#0f4c5c', 'blush': '#de6fa1', 'brick': '#9a3324', 'brightorange': '#ff6600', 'brightsalmon': '#ff91a4', 'cactus': '#5a7247', 'caramellatte': '#c09875', 'cardinalred': '#c41e3a', 'chalkymint': '#c4f1be', 'chambray': '#5c8aa5', 'chili': '#c21807', 'chinablue': '#5b92c5', 'coal': '#3b3b3b', 'cobalt': '#0047ab', 'coolgreyheather': '#9b9b9b', 'cream': '#fffdd0', 'crimson': '#dc143c', 'crunchberry': '#ef3340', 'cumin': '#b8956a', 'dusk': '#6e7f94', 'dustyrose': '#c9a0a0', 'ecru': '#c2b280', 'floblue': '#00bfff', 'forestgreen': '#228b22', 'garnet': '#733635', 'grass': '#7cb342', 'green': '#008000', 'grey': '#808080', 'heather': '#b8b8b8', 'hotchocolate': '#3d1c02', 'iceblue': '#d6f5f5', 'irishgreenheather': '#45a564', 'islandgreen': '#2bae66', 'islandreef': '#00ced1', 'ivory': '#fffff0', 'lagoon': '#00a0b0', 'lightgreen': '#90ee90', 'melon': '#febaad', 'mintgreen': '#98ff98', 'mossgreen': '#8a9a5b', 'mustard': '#ffdb58', 'naturalraw': '#f5f0e8', 'navyblue': '#000080', 'navyblueheather': '#2e3d52', 'navymist': '#394d5c', 'orchid': '#da70d6', 'oxbloodblack': '#4a0404', 'pebbleblue': '#8fa3ad', 'pepper': '#3c3c3c', 'pinkjoy': '#ff69b4', 'redmist': '#c65d57', 'royalcaribe': '#006994', 'royalmist': '#5a7fa3', 'sandduneheather': '#d4bfa1', 'steelgrey': '#71797e', 'stone': '#8d8374', 'taupe': '#b38b6d', 'turquoise': '#40e0d0', 'vanillamilkshake': '#f3e5ab', 'yam': '#d4725a', 'yellow': '#ffff00', 'yellowgold': '#ffd700'
}

/**
 * Get hex color code for a color name
 * Normalizes the color name by removing spaces, hyphens, and slashes
 * Returns the hex code if found, or null if not found
 * For two-tone baseball tee colors, returns an object with both colors
 */
function getColorHex(colorName) {
    if (!colorName) return null;

    // List of two-tone baseball tee color patterns (body color + sleeve color)
    const twoTonePatterns = [
        'white asphalt', 'white black', 'white blue', 'white evergreen',
        'white green', 'white navy', 'white red', 'white royal',
        'black white'
    ];

    // Check if it's a two-tone color
    const lowerColorName = colorName.toLowerCase();
    if (twoTonePatterns.includes(lowerColorName)) {
        const parts = lowerColorName.split(' ');
        if (parts.length === 2) {
            const color1 = colorDict[parts[0]] || '#ccc';
            const color2 = colorDict[parts[1]] || '#ccc';
            return { twoTone: true, color1: color1, color2: color2, name: colorName };
        }
    }

    // Normalize the color name: lowercase, remove spaces, hyphens, and slashes
    const normalized = colorName.toLowerCase().replace(/[\s\-\/]/g, '');

    // Check colorDict for the hex code
    return colorDict[normalized] || null;
}

function buildCountryList(uneditedCountries) {
    // Complete country data: [name, code]
    const completeCountryData = [
        ['Afghanistan', 'AF'], ['Åland Islands', 'AX'], ['Albania', 'AL'], ['Algeria', 'DZ'],
        ['Andorra', 'AD'], ['Angola', 'AO'], ['Anguilla', 'AI'], ['Antigua and Barbuda', 'AG'],
        ['Argentina', 'AR'], ['Armenia', 'AM'], ['Aruba', 'AW'], ['Australia', 'AU'],
        ['Austria', 'AT'], ['Azerbaijan', 'AZ'], ['Bahamas (the)', 'BS'], ['Bahrain', 'BH'],
        ['Bangladesh', 'BD'], ['Barbados', 'BB'], ['Belarus', 'BY'], ['Belgium', 'BE'],
        ['Belize', 'BZ'], ['Benin', 'BJ'], ['Bermuda', 'BM'], ['Bhutan', 'BT'],
        ['Bolivia', 'BO'], ['Bosnia and Herzegovina', 'BA'], ['Botswana', 'BW'],
        ['Bouvet Island', 'BV'], ['Brazil', 'BR'], ['British Indian Ocean Territory', 'IO'],
        ['British Virgin Islands', 'VG'], ['Brunei Darussalam', 'BN'], ['Bulgaria', 'BG'],
        ['Burkina Faso', 'BF'], ['Burundi', 'BI'], ['Cambodia', 'KH'], ['Cameroon', 'CM'],
        ['Canada', 'CA'], ['Cape Verde', 'CV'], ['Cayman Islands', 'KY'],
        ['Central African Republic', 'CF'], ['Chad', 'TD'], ['Chile', 'CL'], ['China', 'CN'],
        ['Colombia', 'CO'], ['Comoros', 'KM'], ['Congo - Brazzaville', 'CG'],
        ['Congo - Kinshasa', 'CD'], ['Cook Islands', 'CK'], ['Costa Rica', 'CR'],
        ["Côte d'Ivoire", 'CI'], ['Croatia', 'HR'], ['Cyprus', 'CY'], ['Czechia', 'CZ'],
        ['Denmark', 'DK'], ['Djibouti', 'DJ'], ['Dominica', 'DM'], ['Dominican Republic', 'DO'],
        ['Ecuador', 'EC'], ['Egypt', 'EG'], ['El Salvador', 'SV'], ['Equatorial Guinea', 'GQ'],
        ['Eritrea', 'ER'], ['Estonia', 'EE'], ['Eswatini', 'SZ'], ['Ethiopia', 'ET'],
        ['Falkland Islands', 'FK'], ['Faroe Islands', 'FO'], ['Fiji', 'FJ'], ['Finland', 'FI'],
        ['France', 'FR'], ['French Guiana', 'GF'], ['French Polynesia', 'PF'],
        ['French Southern Territories', 'TF'], ['Gabon', 'GA'], ['Gambia', 'GM'],
        ['Georgia', 'GE'], ['Germany', 'DE'], ['Ghana', 'GH'], ['Gibraltar', 'GI'],
        ['Greece', 'GR'], ['Greenland', 'GL'], ['Grenada', 'GD'], ['Guadeloupe', 'GP'],
        ['Guam', 'GU'], ['Guatemala', 'GT'], ['Guernsey', 'GG'], ['Guinea', 'GN'],
        ['Guinea-Bissau', 'GW'], ['Guyana', 'GY'], ['Haiti', 'HT'], ['Honduras', 'HN'],
        ['Hong Kong SAR China', 'HK'], ['Hungary', 'HU'], ['Iceland', 'IS'], ['India', 'IN'],
        ['Indonesia', 'ID'], ['Iraq', 'IQ'], ['Ireland', 'IE'], ['Isle of Man', 'IM'],
        ['Israel', 'IL'], ['Italy', 'IT'], ['Jamaica', 'JM'], ['Japan', 'JP'], ['Jersey', 'JE'],
        ['Jordan', 'JO'], ['Kazakhstan', 'KZ'], ['Kenya', 'KE'], ['Kiribati', 'KI'],
        ['Kuwait', 'KW'], ['Kyrgyzstan', 'KG'], ['Laos', 'LA'], ['Latvia', 'LV'],
        ['Lebanon', 'LB'], ['Lesotho', 'LS'], ['Liberia', 'LR'], ['Libya', 'LY'],
        ['Liechtenstein', 'LI'], ['Lithuania', 'LT'], ['Luxembourg', 'LU'],
        ['Macao SAR China', 'MO'], ['Madagascar', 'MG'], ['Malawi', 'MW'], ['Malaysia', 'MY'],
        ['Maldives', 'MV'], ['Mali', 'ML'], ['Malta', 'MT'], ['Martinique', 'MQ'],
        ['Mauritania', 'MR'], ['Mauritius', 'MU'], ['Mayotte', 'YT'], ['Mexico', 'MX'],
        ['Moldova', 'MD'], ['Monaco', 'MC'], ['Mongolia', 'MN'], ['Montenegro', 'ME'],
        ['Montserrat', 'MS'], ['Morocco', 'MA'], ['Mozambique', 'MZ'], ['Myanmar (Burma)', 'MM'],
        ['Namibia', 'NA'], ['Nauru', 'NR'], ['Nepal', 'NP'], ['Netherlands', 'NL'],
        ['New Caledonia', 'NC'], ['New Zealand', 'NZ'], ['Nicaragua', 'NI'], ['Niger', 'NE'],
        ['Nigeria', 'NG'], ['Niue', 'NU'], ['North Macedonia', 'MK'], ['Norway', 'NO'],
        ['Oman', 'OM'], ['Pakistan', 'PK'], ['Palestine', 'PS'], ['Panama', 'PA'],
        ['Papua New Guinea', 'PG'], ['Paraguay', 'PY'], ['Peru', 'PE'], ['Philippines', 'PH'],
        ['Pitcairn Islands', 'PN'], ['Poland', 'PL'], ['Portugal', 'PT'], ['Puerto Rico', 'PR'],
        ['Qatar', 'QA'], ['Réunion', 'RE'], ['Romania', 'RO'], ['Russia', 'RU'],
        ['Rwanda', 'RW'], ['Samoa', 'WS'], ['San Marino', 'SM'], ['Sao Tome and Principe', 'ST'],
        ['Saudi Arabia', 'SA'], ['Senegal', 'SN'], ['Serbia', 'RS'], ['Seychelles', 'SC'],
        ['Singapore', 'SG'], ['Sint Maarten', 'SX'], ['Slovakia', 'SK'], ['Slovenia', 'SI'],
        ['Solomon Islands', 'SB'], ['Somalia', 'SO'], ['South Africa', 'ZA'],
        ['South Georgia and the South Sandwich Islands', 'GS'], ['South Korea', 'KR'],
        ['Spain', 'ES'], ['Sri Lanka', 'LK'], ['St. Barthélemy', 'BL'], ['St. Helena', 'SH'],
        ['St. Kitts and Nevis', 'KN'], ['St. Lucia', 'LC'], ['St. Martin', 'MF'],
        ['St. Pierre and Miquelon', 'PM'], ['St. Vincent and the Grenadines', 'VC'],
        ['Suriname', 'SR'], ['Svalbard and Jan Mayen', 'SJ'], ['Sweden', 'SE'],
        ['Switzerland', 'CH'], ['Taiwan', 'TW'], ['Tajikistan', 'TJ'], ['Tanzania', 'TZ'],
        ['Thailand', 'TH'], ['Timor-Leste', 'TL'], ['Togo', 'TG'], ['Tokelau', 'TK'],
        ['Tonga', 'TO'], ['Trinidad and Tobago', 'TT'], ['Tunisia', 'TN'], ['Turkey', 'TR'],
        ['Turkmenistan', 'TM'], ['Turks and Caicos Islands', 'TC'], ['Tuvalu', 'TV'],
        ['Uganda', 'UG'], ['Ukraine', 'UA'], ['United Arab Emirates', 'AE'],
        ['United Kingdom', 'GB'], ['United States of America', 'US'], ['Uruguay', 'UY'],
        ['Uzbekistan', 'UZ'], ['Vanuatu', 'VU'], ['Vatican City', 'VA'], ['Vietnam', 'VN'],
        ['Wallis and Futuna', 'WF'], ['Western Sahara', 'EH'], ['Yemen', 'YE'],
        ['Zambia', 'ZM'], ['Zimbabwe', 'ZW']
    ];

    const sortedCountryList = [];

    // Match country codes from uneditedCountries with full country data
    for (let i = 0; i < completeCountryData.length; i++) {
        for (let j = 0; j < uneditedCountries.length; j++) {
            if (uneditedCountries[j] === completeCountryData[i][1]) {
                sortedCountryList.push({
                    name: completeCountryData[i][0],
                    code: completeCountryData[i][1]
                });
                break;
            }
        }
    }

    return sortedCountryList;
}


function standardTopOfPage(wrapper) {

    // Hero Section
    const heroSection = div(wrapper, { class: "hero-section" });
    img(heroSection, {
      src: "/static/images/websiteImages/aiparel_logo.png",
      alt: "Aiparel Logo",
      class: "hero-logo"
    });
    h1(heroSection, { innerHTML: "Aiparel", id: 'mainTitle'});

}

function standardTopOfPage2(wrapper, html1, html2) {
    const heroSection2 = div(wrapper, { class: "hero-section2" });
    h1(heroSection2, { innerHTML: html1, id: 'mainTitle'});
    p(heroSection2, { innerHTML: html2 });
}

function showLoader() {
    // If it already exists, remove it first to allow re-insertion
    const existing = document.getElementById("global_overlay");
    if (existing) existing.remove();

    const overlay = document.createElement("div");
    overlay.id = "global_overlay";

    const spinner = document.createElement("div");
    spinner.className = "loader";

    overlay.appendChild(spinner);
    document.body.appendChild(overlay);
}

function hideLoader() {
    const overlay = document.getElementById("global_overlay");
    if (overlay) {
        overlay.remove();
    }
}

function createAndAppendElement(type, attributes, parentElement) {
    const element = document.createElement(type);
    for (const key in attributes) {
        if (key === 'innerHTML') {
            element.innerHTML = attributes[key];
        } else if (key === 'dataSiteKey') {
            element.setAttribute('data-sitekey', attributes[key]);
        } else if (key.startsWith('on') && typeof attributes[key] === 'function') {
            // Handle event listeners (onclick, onchange, etc.) as properties
            element[key] = attributes[key];
        } else if (key === 'selected' || key === 'disabled' || key === 'checked') {
            // Handle boolean properties
            element[key] = attributes[key];
        } else {
            // Handle regular attributes
            element.setAttribute(key, attributes[key]);
        }
    }
    parentElement.appendChild(element);
    return element;
}

function applyShirtStyles(shirtImage1Style, shirtImage2Style) {
    console.log('APPP: ', shirtImage1Style);
    console.log('APPP2: ', shirtImage2Style);

    // Check if elements exist (they won't exist when product showcase is hidden)
    var shirtImage1StyleSource = document.getElementById('shirtImage1Style');
    if (shirtImage1StyleSource) {
    shirtImage1StyleSource.setAttribute('value', shirtImage1Style);
    } else {
        console.log('shirtImage1Style element not found (product showcase hidden)');
    }

    var shirtImage2StyleSource = document.getElementById('shirtImage2Style');
    if (shirtImage2StyleSource) {
    shirtImage2StyleSource.setAttribute('value', shirtImage2Style);
    } else {
        console.log('shirtImage2Style element not found (product showcase hidden)');
    }
}

// ==============================================================================
// TOAST NOTIFICATION
// ==============================================================================
function showToast(message, type = 'success', duration = 3000) {
    // Remove any existing toast
    const existingToast = document.getElementById('aiparel-toast');
    if (existingToast) {
        existingToast.remove();
    }

    // Define colors based on type
    const colors = {
        success: { bg: '#4CAF50', icon: '✓' },
        error: { bg: '#f44336', icon: '✕' },
        info: { bg: '#17a2b8', icon: 'ℹ' }
    };

    const color = colors[type] || colors.success;

    // Create toast element
    const toast = document.createElement('div');
    toast.id = 'aiparel-toast';
    toast.innerHTML = `
        <div style="display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 1.4em; font-weight: bold;">${color.icon}</span>
            <span style="font-size: 1em;">${message}</span>
        </div>
    `;

    // Apply styles
    Object.assign(toast.style, {
        position: 'fixed',
        top: '200px',
        left: '50%',
        transform: 'translateX(-50%) translateY(-100px)',
        backgroundColor: color.bg,
        color: 'white',
        padding: '16px 28px',
        borderRadius: '12px',
        boxShadow: '0 6px 20px rgba(0, 0, 0, 0.25)',
        zIndex: '99999',
        fontFamily: 'system-ui, -apple-system, sans-serif',
        fontSize: '16px',
        fontWeight: '500',
        transition: 'transform 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55), opacity 0.4s ease',
        opacity: '0'
    });

    // Add to document
    document.body.appendChild(toast);

    // Trigger animation (slide down and fade in)
    requestAnimationFrame(() => {
        toast.style.transform = 'translateX(-50%) translateY(0)';
        toast.style.opacity = '1';
    });

    // Remove after duration
    // Remove after duration
    setTimeout(() => {
        toast.style.transform = 'translateX(-50%) translateY(-100px)';
        toast.style.opacity = '0';
        setTimeout(() => {
            if (toast.parentNode) {
                toast.remove();
            }
        }, 400);
    }, duration);
}

// ==============================================================================
// SESSION / CART UTILITIES
// ==============================================================================
function setUserSessionWithExpiry(key, value) {
    //const now = new Date();
    const item = {
        value: value,
        //expiry: now.getTime() + daysValid * 24 * 60 * 60 * 1000
    };
    localStorage.setItem(key, JSON.stringify(item));
}

function getUserSession() {

    const sessionKeys = [
        "a", "s", "fname", "lname", "credits", "storeName", "country", "yourLink", "storeBio", "stripe_verified"
    ];

    const sessionData = {};
    sessionKeys.forEach(key => {
        sessionData[key] = localStorage.getItem(key);
    });

    // socialLinks is stored as JSON string
    try {
        sessionData.socialLinks = JSON.parse(localStorage.getItem('socialLinks')) || {};
    } catch (e) {
        sessionData.socialLinks = {};
    }

    return sessionData;
}

function getUserSession2(key) {
    const itemStr = localStorage.getItem(key);
    if (!itemStr) return null;

    try {
        const item = JSON.parse(itemStr);
        const now = Date.now();

        if (!item.value || !Array.isArray(item.value)) return [];

        // Filter out expired items
        const validItems = item.value.filter(entry => !entry.expiry || now < entry.expiry);

        // Save cleaned-up version back to localStorage
        localStorage.setItem(key, JSON.stringify({ value: validItems }));

        return validItems;
    } catch (e) {
        console.error("Invalid session JSON for key:", key, e);
        return null;
    }
}

function addToShoppingCartFromResponse(response) {
    console.log('📦 addToShoppingCartFromResponse called with:', response);

    const cart = getUserSession2("shopping_cart") || [];

    const item = {
        category: response.category,
        subcategory: response.subcategory,
        item: response.item,
        prodigiAttributes: response.prodigiAttributes,
        printAreas: response.printAreas,
        printAreaSizes: response.printAreaSizes,
        quantity: response.quantity,
        country: response.country,
        price: response.price,
        shirtStyle: response.shirtStyle,
        shirtImage1Style: response.shirtImage1Style,
        shirtImage2Style: response.shirtImage2Style,
        image_url: response.image_url,
        // Per-item store payout info (replaces global partner_store)
        designOwnerStore: response.partner || 'main',
        designOwnerCountry: response.designOwnerCountry || '',
        // Add SKU fields if they exist (from product catalog)
        sku: response.sku || null,
        skuFamily: response.skuFamily || null,
        variantSku: response.variantSku || null,
        // Design category from storefront metadata (for related items in cart)
        designCategory: response.designCategory || '',
        added: Date.now(),
        expiry: Date.now() + 3 * 24 * 60 * 60 * 1000  // 3-day expiry
    };

    console.log('📦 Cart item created:', item);
    cart.push(item);
    setUserSessionWithExpiry("shopping_cart", cart);
    updateCartBadge();
    hideLoader();
}

// ============================================================
// ============================================================
// NEW PRODUCT SELECTION MODAL SYSTEM
// Using analysis_json.json as product catalogue with lightspeed logic
// ============================================================

// -------------------------------------------
// GLOBAL JSON CACHE (loads only once)
// -------------------------------------------
let _GLOBAL_PRODUCT_DATA = null;

/**
 * Load and cache the product JSON only once
 * @param {string} jsonPath - Path to the JSON file
 * @returns {Promise<Object>} - The loaded JSON data
 */
async function loadGlobalJson(jsonPath) {
    if (_GLOBAL_PRODUCT_DATA === null) {
        try {
            const response = await fetch(jsonPath);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            _GLOBAL_PRODUCT_DATA = await response.json();
            console.log('✓ Product data loaded successfully');
        } catch (error) {
            console.error('Error loading product JSON:', error);
            throw error;
        }
    }
    return _GLOBAL_PRODUCT_DATA;
}


// Global state for the new product selection modal
let productCatalogState = {
    analysisJsonData: null,          // Full catalogue
    filteredByCountry: null,         // After country filter
    selectedCountry: null,
    selectedCategory1: null,
    selectedCategory2: null,
    selectedCategory3: null,
    selectedSkuFamily: null,
    lightspeedData: null,            // Data from lightspeed function
    selectedAttributes: {},          // Track attribute selections
    selectedDimension: null,         // Track dimension selection
    currentSku: null,                // The final SKU based on attributes
    currentVariantSku: null,         // The specific variant SKU
    availableCountries: [],
    estimatedPrice: null,            // Price from Prodigi API
    storefrontImageUrl: null         // Image URL when opening from storefront (not canvas)
};

/**
 * Extract all unique countries from the analysis JSON
 * @param {Object} analysisData - The full analysis JSON data
 * @returns {Array} - Sorted array of unique country codes
 */
function extractAvailableCountries(analysisData) {
    const countries = new Set();

    function walkTree(node) {
        if (typeof node !== 'object' || node === null) {
            return;
        }

        for (const value of Object.values(node)) {
            if (typeof value === 'object' && value !== null) {
                if ('shipsTo' in value && Array.isArray(value.shipsTo)) {
                    value.shipsTo.forEach(country => countries.add(country));
                } else {
                    walkTree(value);
                }
            }
        }
    }

    walkTree(analysisData);
    return Array.from(countries).sort();
}




/**
 * JavaScript version of Python's lightspeed function
 * Returns structured info for a SKU family including:
 * - unique_dimensions
 * - variant_attribute_variations
 * - compatibility_map
 * @param {string} cat1 - Category level 1
 * @param {string} cat2 - Category level 2
 * @param {string} cat3 - Category level 3
 * @param {string} skuFamily - SKU family name
 * @returns {Object} - Structured product info
 */
function lightspeed(cat1, cat2, cat3, skuFamily) {
    const data = _GLOBAL_PRODUCT_DATA;

    if (!data) {
        return {
            family_dict: "DNE",
            unique_dimensions: "DNE",
            variant_attribute_variations: "DNE",
            compatibility_map: "DNE",
            image_url: "DNE",
            prodigi_description: "DNE",
            api_description: "DNE"
        };
    }

    // Validate existence of path
    if (!data[cat1] || !data[cat1][cat2] || !data[cat1][cat2][cat3] || !data[cat1][cat2][cat3][skuFamily]) {
        return {
            family_dict: "DNE",
            unique_dimensions: "DNE",
            variant_attribute_variations: "DNE",
            compatibility_map: "DNE",
            image_url: "DNE",
            prodigi_description: "DNE",
            api_description: "DNE"
        };
    }

    // Extract family block
    const famBlock = data[cat1][cat2][cat3][skuFamily];
    const subSkus = famBlock.sub_skus || {};

    const result = {
        family_dict: famBlock,
        unique_dimensions: [],
        variant_attribute_variations: {},
        compatibility_map: {},
        image_url: famBlock.image_url || "",
        prodigi_description: famBlock.prodigi_description || "",
        api_description: famBlock.api_description || ""
    };

    // ================================================================
    // PART 1 — UNIQUE DIMENSIONS
    // ================================================================
    if (famBlock.list_dimensions === true) {
        const dimSet = new Set();

        for (const [skuId, skuData] of Object.entries(subSkus)) {
            const dims = skuData.productDimensions || {};

            try {
                const cm = dims.cm || {};
                const inch = dims.in || {};

                const cmW = cm.width;
                const cmH = cm.height;
                const inW = inch.width;
                const inH = inch.height;

                if (cmW != null && cmH != null && inW != null && inH != null) {
                    const dimStr = `${inW}x${inH} in (${cmW}x${cmH} cm)`;
                    dimSet.add(dimStr);
                }
            } catch (e) {
                continue;
            }
        }

        result.unique_dimensions = Array.from(dimSet).sort();
    }

    // ================================================================
    // PART 2 — VARIANT ATTRIBUTE VARIATIONS
    // ================================================================
    const attrValuesMap = {};

    for (const [skuId, skuData] of Object.entries(subSkus)) {
        const variants = skuData.variants || [];

        for (const variant of variants) {
            const attrs = variant.attributes || {};
            for (const [key, val] of Object.entries(attrs)) {
                if (!attrValuesMap[key]) {
                    attrValuesMap[key] = [];
                }
                attrValuesMap[key].push(val);
            }
        }
    }

    const varyingAttributes = {};
    for (const [key, vals] of Object.entries(attrValuesMap)) {
        const uniq = [...new Set(vals)].sort();
        // Only record attributes that actually vary
        if (uniq.length > 1) {
            varyingAttributes[key] = uniq;
        }
    }

    result.variant_attribute_variations = varyingAttributes;

    // ================================================================
    // PART 3 — COMPATIBILITY MAP (FULL COMBOS)
    // ================================================================
    const uniqueDimensions = result.unique_dimensions;
    const variantAttributeVariations = result.variant_attribute_variations;

    let compatibilityMap = {};

    // Build the map if there are varying attributes
    // (dimension count doesn't matter - we need lockout logic even for single-dimension products)
    if (Object.keys(variantAttributeVariations).length > 0) {
        const varyingKeys = Object.keys(variantAttributeVariations);
        const combosSeen = new Set();
        const combos = [];

        for (const [skuId, skuData] of Object.entries(subSkus)) {
            const dims = skuData.productDimensions || {};
            let dimStr = null;

            try {
                const cm = dims.cm || {};
                const inch = dims.in || {};

                const cmW = cm.width;
                const cmH = cm.height;
                const inW = inch.width;
                const inH = inch.height;

                // Only set dimStr if we have valid dimensions
                if (cmW != null && cmH != null && inW != null && inH != null) {
                    dimStr = `${inW}x${inH} in (${cmW}x${cmH} cm)`;
                }

                const variants = skuData.variants || [];
                for (const variant of variants) {
                    const attrs = variant.attributes || {};

                    // Only build combos where we have a value for *all* varyingKeys
                    if (!varyingKeys.every(k => k in attrs)) {
                        continue;
                    }

                    // Build combo key - include dimension if available
                    const comboKeyParts = dimStr ? [dimStr, ...varyingKeys.map(k => attrs[k])] : varyingKeys.map(k => attrs[k]);
                    const comboKey = comboKeyParts.join('|||');

                    if (combosSeen.has(comboKey)) {
                        continue;
                    }
                    combosSeen.add(comboKey);

                    // Build combo object - include dimension if available
                    const comboObj = {};
                    if (dimStr) {
                        comboObj.dimension = dimStr;
                    }
                    for (const k of varyingKeys) {
                        comboObj[k] = attrs[k];
                    }
                    combos.push(comboObj);
                }
            } catch (e) {
                continue;
            }
        }

        // Only set compatibility_map if we actually found combos
        if (combos.length > 0) {
            compatibilityMap = {
                attributes: varyingKeys,
                combos: combos
            };
        }
    }

    result.compatibility_map = compatibilityMap;

    return result;
}



/**
 * Generate attribute selection content using lightspeed data
 * Implements rules from rules.txt:
 * - If variant_attribute_variations exist, show selection controls
 * - Use compatibility_map to filter valid combinations
 * - Handle unique_dimensions (display if 1, dropdown if > 1)
 * @param {HTMLElement} container - Container to append attribute selection to
 * @param {Object} lightspeedData - Data from lightspeed function
 */
function generateLightspeedAttributeSelectionContent(container, lightspeedData) {
    const uniqueDimensions = lightspeedData.unique_dimensions;
    const variantAttrVariations = lightspeedData.variant_attribute_variations;
    const compatibilityMap = lightspeedData.compatibility_map;
    const familyData = lightspeedData.family_dict;

    let hasContent = false;

    // RULE: If unique_dimensions > 1, show dimension dropdown
    if (uniqueDimensions.length > 1) {
        const dimensionGroup = div(container, { class: 'attribute-group' });
        label(dimensionGroup, { innerHTML: 'Size' });

        const dimensionSelect = select(dimensionGroup, {
            class: 'attribute-select',
            'data-attribute': 'dimension',
            onchange: function() { handleDimensionChange(this.value); }
        });

        uniqueDimensions.forEach((dim, idx) => {
            option(dimensionSelect, {
                value: dim,
                innerHTML: dim,
                selected: idx === 0
            });
        });

        hasContent = true;
    }

    // RULE: If variant_attribute_variations exist, show selection controls
    if (Object.keys(variantAttrVariations).length > 0) {
        // Check if we have a compatibility map
        const hasCompatibilityMap = compatibilityMap.attributes && compatibilityMap.combos && compatibilityMap.combos.length > 0;

        for (const [attrName, attrValues] of Object.entries(variantAttrVariations)) {
            // Use buttons for color, dropdowns for other attributes
            const useButtons = attrName.toLowerCase() === 'color';

            if (useButtons) {
                const colorGroup = div(container, { class: 'attribute-group' });
                label(colorGroup, { innerHTML: formatAttributeName(attrName) });

                const buttonGroup = div(colorGroup, {
                    class: 'color-button-group',
                    id: `attr-${attrName}`
                });

                attrValues.forEach((val, idx) => {
                    const colorResult = getColorHex(val);

                    // Handle two-tone colors (baseball tees)
                    if (colorResult && colorResult.twoTone) {
                        button(buttonGroup, {
                            class: `color-button two-tone${idx === 0 ? ' selected' : ''}`,
                            'data-attribute': attrName,
                            'data-value': val,
                            title: val,
                            style: `background: linear-gradient(135deg, ${colorResult.color1} 50%, ${colorResult.color2} 50%);`,
                            onclick: function() { handleAttributeButtonClick(attrName, val, this); }
                        });
                    } else {
                        // Handle single-tone colors
                        const hexColor = colorResult || '#ccc';
                        const btn = button(buttonGroup, {
                            class: `color-button${idx === 0 ? ' selected' : ''}`,
                            'data-attribute': attrName,
                            'data-value': val,
                            title: val,
                            style: `background-color: ${hexColor};`,
                            onclick: function() { handleAttributeButtonClick(attrName, val, this); }
                        });

                        // Add initials for unknown colors
                        if (hexColor === '#ccc') {
                            span(btn, {
                                innerHTML: val.substring(0, 2),
                                style: 'font-size: 10px; color: #666;'
                            });
                        }
                    }
                });
            } else {
                const attrGroup = div(container, { class: 'attribute-group' });
                label(attrGroup, { innerHTML: formatAttributeName(attrName) });

                const attrSelect = select(attrGroup, {
                    class: 'attribute-select',
                    'data-attribute': attrName,
                    id: `attr-${attrName}`,
                    onchange: function() { handleAttributeDropdownChange(attrName, this.value); }
                });

                attrValues.forEach((val, idx) => {
                    option(attrSelect, {
                        value: val,
                        innerHTML: val,
                        selected: idx === 0
                    });
                });
            }

            hasContent = true;
        }
    }

    if (!hasContent) {
        p(container, {
            class: 'no-options-text',
            innerHTML: 'No additional options available'
        });
    }
}


/**
 * Close the product selection modal
 */
function closeProductSelectionModal() {
    const modal = document.getElementById('productSelectionModal');
    if (modal) {
        modal.remove();
    }
}

/**
 * Universal back button - goes back one step in the catalog hierarchy
 */
function goBackInCatalog() {
    // If we're viewing a product (SKU family selected), go back to category3
    if (productCatalogState.selectedSkuFamily) {
        productCatalogState.selectedSkuFamily = null;
        productCatalogState.preventAutoSelect = true;  // Prevent auto-selecting "Other"
        showCategorySelectionModal();
    }
    // If we're at category3, go back to category2
    else if (productCatalogState.selectedCategory3) {
        productCatalogState.selectedCategory3 = null;
        showCategorySelectionModal();
    }
    // If we're at category2, go back to category1
    else if (productCatalogState.selectedCategory2) {
        productCatalogState.selectedCategory2 = null;
        showCategorySelectionModal();
    }
    // If we're at category1, go back to country selection
    else if (productCatalogState.selectedCategory1) {
        productCatalogState.selectedCategory1 = null;
        showCategorySelectionModal();
    }
    // If we're at country selection, just close
    else {
        closeProductSelectionModal();
    }
}

/**
 * Open the product selection modal - starts with country selection
 * Uses loadGlobalJson to cache product data
 * @param {string|null} imageUrl - Optional image URL (for storefront). If null, uses canvas.
 */
async function openProductSelectionModal(imageUrl = null, designCategory = null, designOwnerStore = null, designOwnerCountry = null) {
    // Reset state
    productCatalogState.selectedCountry = null;
    productCatalogState.filteredByCountry = null;
    productCatalogState.selectedCategory1 = null;
    productCatalogState.selectedCategory2 = null;
    productCatalogState.selectedCategory3 = null;
    productCatalogState.selectedSkuFamily = null;
    productCatalogState.lightspeedData = null;
    productCatalogState.selectedAttributes = {};
    productCatalogState.selectedDimension = null;
    productCatalogState.currentSku = null;
    productCatalogState.currentVariantSku = null;
    productCatalogState.estimatedPrice = null;
    productCatalogState.storefrontImageUrl = imageUrl;  // Set storefront image if provided
    productCatalogState.designCategory = designCategory || null;  // Store design category from storefront
    productCatalogState.designOwnerStore = designOwnerStore || null;  // Store that owns this design
    productCatalogState.designOwnerCountry = designOwnerCountry || null;  // Country of the design owner

    // Load data if not already loaded using loadGlobalJson
    if (!_GLOBAL_PRODUCT_DATA) {
        showLoader();
        try {
            // Update this path to match your actual JSON file location
            await loadGlobalJson('/static/data/analysis_json.json');
            productCatalogState.analysisJsonData = _GLOBAL_PRODUCT_DATA;
            productCatalogState.availableCountries = extractAvailableCountries(_GLOBAL_PRODUCT_DATA);
        } catch (error) {
            hideLoader();
            alert('Failed to load product catalogue. Please try again.');
            console.error('Load error:', error);
            return;
        }
        hideLoader();
    } else {
        // Use cached data
        productCatalogState.analysisJsonData = _GLOBAL_PRODUCT_DATA;
        if (productCatalogState.availableCountries.length === 0) {
            productCatalogState.availableCountries = extractAvailableCountries(_GLOBAL_PRODUCT_DATA);
        }
    }

    // Show country selection step
    showCountrySelectionModal();
}

/**
 * Display the country selection modal
 */
function showCountrySelectionModal() {
    const modalHtml = `
        <div id="productSelectionModal" class="modal-overlay">
            <div class="modal-content">
                <div class="modal-header">
                    <button class="modal-close app-modal-close" onclick="closeProductSelectionModal()" type="button">&times;</button>
                </div>
                <div class="modal-body">
                    <p style="margin-bottom: 15px;">Please select your country to see products that ship to your location:</p>
                    <div class="country-dropdown-container" id="countryDropdownContainer">
                        ${generateCountryDropdown()}
                    </div>
                    <button id="countryConfirmBtn" class="btn-primary" style="display: block; margin-top: 20px; padding: 12px 24px; width: 100%; min-width: 100%; background: #17a2b8; border: none; color: white; border-radius: 4px; font-size: 16px; cursor: pointer; box-sizing: border-box;">Continue</button>
                </div>
            </div>
        </div>
    `;

    // Remove existing modal if present
    const existingModal = document.getElementById('productSelectionModal');
    if (existingModal) {
        existingModal.remove();
    }

    // Add to body
    document.body.insertAdjacentHTML('beforeend', modalHtml);

    // Add event listener for dropdown change
    const countrySelect = document.getElementById('countrySelectDropdown');
    const confirmBtn = document.getElementById('countryConfirmBtn');

    if (countrySelect && confirmBtn) {
        countrySelect.addEventListener('change', function() {
            if (this.value) {
                confirmBtn.disabled = false;
                confirmBtn.onclick = function() {
                    selectCountry(countrySelect.value);
                };
            } else {
                confirmBtn.disabled = true;
            }
        });
    }
}

/**
 * Generate the country selection dropdown HTML
 * @returns {string} - HTML for country dropdown
 */
function generateCountryDropdown() {
    // Get available country codes and remove canceled countries
    const cleanedCountryCodes = removeCanceledCountries(productCatalogState.availableCountries);

    // Build sorted country list with full names
    const countries = buildCountryList(cleanedCountryCodes);

    console.log("Countries List", countries);

    // Generate dropdown HTML
    let dropdownHtml = `
        <select id="countrySelectDropdown" class="form-control" style="padding: 12px; font-size: 1rem; border-radius: 8px; border: 2px solid #e0e0e0; width: 100%; height: 50px; line-height: 1.5;">
            <option value="">Select a Country</option>
    `;

    countries.forEach(country => {
        dropdownHtml += `<option value="${country.code}">${country.name}</option>`;
    });

    dropdownHtml += `</select>`;

    return dropdownHtml;
}

// Remove canceled countries from list
function removeCanceledCountries(countries) {
    const canceledCountries = new Set(['AC', 'AQ', 'BQ', 'CU', 'CW', 'IR', 'KP', 'SL', 'SS', 'SY', 'TA', 'VE', 'XK', 'ZZ']);
    const countriesSet = new Set(countries);

    // Remove canceled countries from the set
    canceledCountries.forEach(canceled => countriesSet.delete(canceled));

    return Array.from(countriesSet);
}

/**
 * Handle country selection
 * @param {string} countryCode - Selected country code
 */
function selectCountry(countryCode) {
    showLoader();

    productCatalogState.selectedCountry = countryCode;
    productCatalogState.filteredByCountry = filterJsonByCountry(
        productCatalogState.analysisJsonData,
        countryCode
    );

    hideLoader();

    // Show category selection
    showCategorySelectionModal();
}


/**
 * JavaScript version of filter_json_by_country from analysis_helper.py
 * Filters the analysis_json data to only include products that ship to the given country
 * @param {Object} analysisData - The full analysis JSON data
 * @param {string} countryCode - Two-letter country code (e.g., "US", "GB")
 * @returns {Object} - Filtered JSON with only products shipping to that country
 */
function filterJsonByCountry(analysisData, countryCode) {
    // Deep copy to avoid mutating original
    const data = JSON.parse(JSON.stringify(analysisData));

    function filterCategoryTree(node) {
        if (typeof node !== 'object' || node === null) {
            return node;
        }

        const filtered = {};

        for (const [key, value] of Object.entries(node)) {
            // CASE 1: We're at the sku_family level (has shipsTo array)
            if (typeof value === 'object' && value !== null && 'shipsTo' in value) {
                if (Array.isArray(value.shipsTo) && value.shipsTo.includes(countryCode)) {
                    filtered[key] = value;
                }
                // If country not in shipsTo, skip this family entirely
                continue;
            }

            // CASE 2: We're at a category level (nested object)
            const child = filterCategoryTree(value);

            // Only keep non-empty objects
            if (typeof child === 'object' && child !== null && Object.keys(child).length > 0) {
                filtered[key] = child;
            }
        }

        return filtered;
    }

    return filterCategoryTree(data);
}


/**
 * Display the category hierarchy selection modal
 */
function showCategorySelectionModal() {
    const categories = Object.keys(productCatalogState.filteredByCountry).sort();

    const modalHtml = `
        <div id="productSelectionModal" class="modal-overlay">
            <div class="modal-content modal-large">
                <div class="modal-header">
                    <button class="back-button" onclick="goBackInCatalog()" style="background: #17a2b8; color: white; border: none; width: 36px; height: 36px; border-radius: 4px; cursor: pointer; font-size: 20px; display: flex; align-items: center; justify-content: center; position: absolute; left: 20px; top: 20px;">←</button>
                    <button class="modal-close app-modal-close app-modal-close--right" onclick="closeProductSelectionModal()" type="button">&times;</button>
                </div>
                <div class="modal-body">
                    <div class="breadcrumb" style="margin-bottom: 20px;">
                        <span class="breadcrumb-item" onclick="openProductSelectionModal()" style="cursor: pointer; color: #17a2b8; text-decoration: underline;">Country: ${productCatalogState.selectedCountry}</span>
                        ${productCatalogState.selectedCategory1 ? `<span class="breadcrumb-separator">›</span><span class="breadcrumb-item" onclick="selectCategory1('${productCatalogState.selectedCategory1.replace(/'/g, "\\'")}');" style="cursor: pointer; color: #17a2b8; text-decoration: underline;">${productCatalogState.selectedCategory1}</span>` : ''}
                        ${productCatalogState.selectedCategory2 ? `<span class="breadcrumb-separator">›</span><span class="breadcrumb-item" onclick="selectCategory2('${productCatalogState.selectedCategory2.replace(/'/g, "\\'")}');" style="cursor: pointer; color: #17a2b8; text-decoration: underline;">${productCatalogState.selectedCategory2}</span>` : ''}
                        ${productCatalogState.selectedCategory3 ? `<span class="breadcrumb-separator">›</span><span class="breadcrumb-item">${productCatalogState.selectedCategory3}</span>` : ''}
                    </div>
                    <div class="category-selection" id="categorySelection">
                        ${generateCategoryHtml()}
                    </div>
                </div>
            </div>
        </div>
    `;

    // Update modal
    const existingModal = document.getElementById('productSelectionModal');
    if (existingModal) {
        existingModal.remove();
    }
    document.body.insertAdjacentHTML('beforeend', modalHtml);
}

/**
 * Helper function to get the first SKU family from a nested category structure
 * Used to find representative images for category buttons
 */
function getFirstSkuFamily(categoryData) {
    if (!categoryData || typeof categoryData !== 'object') {
        return null;
    }

    // Check if this level contains SKU families (has prodigi_description)
    const firstKey = Object.keys(categoryData)[0];
    if (categoryData[firstKey]?.prodigi_description) {
        return firstKey;
    }

    // Otherwise, drill down recursively
    for (const key of Object.keys(categoryData)) {
        const result = getFirstSkuFamily(categoryData[key]);
        if (result) return result;
    }

    return null;
}

/**
 * Generate the category selection HTML based on current state
 * @returns {string} - HTML for category selection
 */
function generateCategoryHtml() {
    const data = productCatalogState.filteredByCountry;

    // Category Level 1
    if (!productCatalogState.selectedCategory1) {
        const categories = Object.keys(data).sort();
        return `
            <h3>Select Category</h3>
            <div class="category-grid">
                ${categories.map(cat => {
                    const escapedCat = cat.replace(/'/g, "\\'");
                    const firstSku = getFirstSkuFamily(data[cat]);
                    const imagePath = firstSku ? `https://nublings.com/public-images/${firstSku}.png` : '/static/images/placeholder.png';
                    return `
                    <div class="product-card" onclick="selectCategory1('${escapedCat}')">
                        <img src="${imagePath}" alt="${cat}" onerror="this.src='/static/images/placeholder.png'">
                        <h4>${cat}</h4>
                    </div>
                    `;
                }).join('')}
            </div>
        `;
    }

    // Category Level 2
    if (!productCatalogState.selectedCategory2) {
        const categories = Object.keys(data[productCatalogState.selectedCategory1]).sort();
        return `
            <h3>Select Subcategory</h3>
            <div class="category-grid">
                ${categories.map(cat => {
                    const escapedCat = cat.replace(/'/g, "\\'");
                    const firstSku = getFirstSkuFamily(data[productCatalogState.selectedCategory1][cat]);
                    const imagePath = firstSku ? `https://nublings.com/public-images/${firstSku}.png` : '/static/images/placeholder.png';
                    return `
                    <div class="product-card" onclick="selectCategory2('${escapedCat}')">
                        <img src="${imagePath}" alt="${cat}" onerror="this.src='/static/images/placeholder.png'">
                        <h4>${cat}</h4>
                    </div>
                    `;
                }).join('')}
            </div>
        `;
    }

    // Category Level 3
    if (!productCatalogState.selectedCategory3) {
        const categories = Object.keys(
            data[productCatalogState.selectedCategory1][productCatalogState.selectedCategory2]
        ).sort();

        // Auto-select and skip if only "Other" is available (but not if we're navigating back)
        if (categories.length === 1 && categories[0] === 'Other' && !productCatalogState.preventAutoSelect) {
            console.log('Auto-selecting "Other" at Product Type level');
            // Use setTimeout to avoid timing issues
            setTimeout(() => {
                selectCategory3('Other');
            }, 100);
        }

        // Clear the preventAutoSelect flag after rendering
        if (productCatalogState.preventAutoSelect) {
            productCatalogState.preventAutoSelect = false;
        }

        return `
            <h3>Select Product Type</h3>
            <div class="category-grid">
                ${categories.map(cat => {
                    const escapedCat = cat.replace(/'/g, "\\'");
                    const firstSku = getFirstSkuFamily(data[productCatalogState.selectedCategory1][productCatalogState.selectedCategory2][cat]);
                    const imagePath = firstSku ? `https://nublings.com/public-images/${firstSku}.png` : '/static/images/placeholder.png';
                    return `
                    <div class="product-card" onclick="selectCategory3('${escapedCat}')">
                        <img src="${imagePath}" alt="${cat}" onerror="this.src='/static/images/placeholder.png'">
                        <h4>${cat}</h4>
                    </div>
                    `;
                }).join('')}
            </div>
        `;
    }

    // SKU Family Selection
    const families = Object.keys(
        data[productCatalogState.selectedCategory1][productCatalogState.selectedCategory2][productCatalogState.selectedCategory3]
    ).sort();

    return `
        <h3>Select Product</h3>
        <div class="product-grid">
            ${families.map(family => {
                const familyData = data[productCatalogState.selectedCategory1][productCatalogState.selectedCategory2][productCatalogState.selectedCategory3][family];
                // Use MinIO hosted images
                const imagePath = `https://nublings.com/public-images/${family}.png`;
                return `
                    <div class="product-card" onclick="selectSkuFamily('${family}')">
                        <img src="${imagePath}" alt="${family}" onerror="this.src='/static/images/placeholder.png'">
                        <h4>${family}</h4>
                        <p>${familyData.api_description && familyData.api_description.length > 0 ? familyData.api_description[0] : ''}</p>
                    </div>
                `;
            }).join('')}
        </div>
    `;
}

/**
 * Category selection handlers
 */
function selectCategory1(category) {
    console.log('selectCategory1 called with:', category);
    productCatalogState.selectedCategory1 = category;
    // Clear downstream selections
    productCatalogState.selectedCategory2 = null;
    productCatalogState.selectedCategory3 = null;
    productCatalogState.selectedSkuFamily = null;
    showCategorySelectionModal();
}

function selectCategory2(category) {
    console.log('selectCategory2 called with:', category);
    productCatalogState.selectedCategory2 = category;
    // Clear downstream selections
    productCatalogState.selectedCategory3 = null;
    productCatalogState.selectedSkuFamily = null;
    showCategorySelectionModal();
}

function selectCategory3(category) {
    console.log('selectCategory3 called with:', category);
    productCatalogState.selectedCategory3 = category;
    // Clear downstream selection
    productCatalogState.selectedSkuFamily = null;
    showCategorySelectionModal();
}

function backToCategory1() {
    productCatalogState.selectedCategory1 = null;
    productCatalogState.selectedCategory2 = null;
    productCatalogState.selectedCategory3 = null;
    showCategorySelectionModal();
}

function backToCategory2() {
    productCatalogState.selectedCategory2 = null;
    productCatalogState.selectedCategory3 = null;
    showCategorySelectionModal();
}

function backToCategory3() {
    productCatalogState.selectedCategory3 = null;
    showCategorySelectionModal();
}

/**
 * Handle SKU family selection and show attribute/variant selection
 * Uses lightspeed function to get structured product data
 * @param {string} familyName - The selected SKU family
 */
function selectSkuFamily(familyName) {
    productCatalogState.selectedSkuFamily = familyName;
    productCatalogState.selectedAttributes = {};
    productCatalogState.selectedDimension = null;
    productCatalogState.currentSku = null;
    productCatalogState.currentVariantSku = null;
    productCatalogState.estimatedPrice = null;

    // Use lightspeed to get structured data
    const lightspeedData = lightspeed(
        productCatalogState.selectedCategory1,
        productCatalogState.selectedCategory2,
        productCatalogState.selectedCategory3,
        familyName
    );

    productCatalogState.lightspeedData = lightspeedData;

    // Show the attribute selection modal
    showSkuAttributeSelection(lightspeedData);
}



/**
 * Show the attribute/variant selection interface using lightspeed data
 * Implements the rules:
 * 1. If variant_attribute_variations exist, show selection controls
 * 2. Use compatibility_map to filter valid combinations
 * 3. Handle unique_dimensions (display if 1, dropdown if > 1)
 * 4. Track SKU for pricing
 * @param {Object} lightspeedData - Data from lightspeed function
 */
function showSkuAttributeSelection(lightspeedData) {
    const familyData = lightspeedData.family_dict;
    const uniqueDimensions = lightspeedData.unique_dimensions;
    const variantAttrVariations = lightspeedData.variant_attribute_variations;
    const compatibilityMap = lightspeedData.compatibility_map;

    // Get description text
    const apiDesc = Array.isArray(lightspeedData.api_description) && lightspeedData.api_description.length > 0
        ? lightspeedData.api_description[0]
        : productCatalogState.selectedSkuFamily;

    const prodigiDesc = Array.isArray(lightspeedData.prodigi_description) && lightspeedData.prodigi_description.length > 0
        ? lightspeedData.prodigi_description[0]
        : '';

    // Set dimension if only 1
    if (uniqueDimensions.length === 1) {
        productCatalogState.selectedDimension = uniqueDimensions[0];
    }

    // Remove existing modal if present
    const existingModal = document.getElementById('productSelectionModal');
    if (existingModal) {
        existingModal.remove();
    }

    // Create modal structure
    const modalOverlay = div(document.body, { id: 'productSelectionModal', class: 'modal-overlay' });
    const modalContent = div(modalOverlay, { class: 'modal-content modal-large' });

    // Modal header with back and close buttons
    const modalHeader = div(modalContent, { class: 'modal-header' });
    button(modalHeader, {
        class: 'back-button',
        innerHTML: '←',
        style: 'background: #17a2b8; color: white; border: none; width: 36px; height: 36px; border-radius: 4px; cursor: pointer; font-size: 20px; display: flex; align-items: center; justify-content: center; position: absolute; left: 20px; top: 20px;',
        onclick: goBackInCatalog
    });
    button(modalHeader, {
        class: 'modal-close app-modal-close app-modal-close--right',
        innerHTML: '&times;',
        type: 'button',
        onclick: closeProductSelectionModal
    });

    // Modal body
    const modalBody = div(modalContent, { class: 'modal-body' });

    // Breadcrumb navigation
    const breadcrumb = div(modalBody, { class: 'breadcrumb', style: 'margin-bottom: 20px;' });
    span(breadcrumb, {
        class: 'breadcrumb-item',
        innerHTML: `Country: ${productCatalogState.selectedCountry}`,
        style: 'cursor: pointer; color: #17a2b8; text-decoration: underline;',
        onclick: openProductSelectionModal
    });
    span(breadcrumb, { class: 'breadcrumb-separator', innerHTML: '›' });
    span(breadcrumb, {
        class: 'breadcrumb-item',
        innerHTML: productCatalogState.selectedCategory1,
        style: 'cursor: pointer; color: #17a2b8; text-decoration: underline;',
        onclick: () => selectCategory1(productCatalogState.selectedCategory1)
    });
    span(breadcrumb, { class: 'breadcrumb-separator', innerHTML: '›' });
    span(breadcrumb, {
        class: 'breadcrumb-item',
        innerHTML: productCatalogState.selectedCategory2,
        style: 'cursor: pointer; color: #17a2b8; text-decoration: underline;',
        onclick: () => selectCategory2(productCatalogState.selectedCategory2)
    });
    span(breadcrumb, { class: 'breadcrumb-separator', innerHTML: '›' });
    span(breadcrumb, {
        class: 'breadcrumb-item',
        innerHTML: productCatalogState.selectedCategory3,
        style: 'cursor: pointer; color: #17a2b8; text-decoration: underline;',
        onclick: () => selectCategory3(productCatalogState.selectedCategory3)
    });

    // Product detail section
    const productDetail = div(modalBody, { class: 'product-detail' });

    // Product image section
    const productImageSection = div(productDetail, { class: 'product-image' });
    const imageContainer = div(productImageSection, { style: 'position: relative; display: inline-block;' });

    const mainImage = img(imageContainer, {
        id: 'modalProductImage',
        src: `https://nublings.com/public-images/${productCatalogState.selectedSkuFamily}.png`,
        alt: productCatalogState.selectedSkuFamily,
        style: 'width: 100%; height: auto; display: block;'
    });
    mainImage.onerror = function() { this.src = '/static/images/placeholder.png'; };

    img(imageContainer, {
        id: 'modalShirtImage',
        class: 'art',
        src: '',
        alt: 'Design overlay',
        style: 'position: absolute; display: none; z-index: 2; border: none; border-radius: 0; image-rendering: -webkit-optimize-contrast;'
    });

    img(imageContainer, {
        id: 'modalShirtImage2',
        class: 'art',
        src: '',
        alt: 'Design overlay 2',
        style: 'position: absolute; display: none; z-index: 2; border: none; border-radius: 0; image-rendering: -webkit-optimize-contrast;'
    });

    // Design preview section
    const designPreviewDiv = div(productImageSection, {
        class: 'design-preview',
        id: 'designPreview',
        style: 'margin-top: 10px; display: none;'
    });
    div(designPreviewDiv, {
        innerHTML: 'Your Design:',
        style: 'font-size: 12px; color: #666; margin-bottom: 5px;'
    });
    img(designPreviewDiv, {
        id: 'designPreviewImg',
        src: '',
        alt: 'Design Preview',
        style: 'max-width: 100%; height: auto; border: 1px solid #ddd; border-radius: 4px;'
    });

    // Product info section
    const productInfo = div(productDetail, { class: 'product-info' });
    h3(productInfo, { innerHTML: apiDesc });
    p(productInfo, { innerHTML: prodigiDesc });

    // Dimension info (if single dimension)
    if (uniqueDimensions.length === 1) {
        p(productInfo, {
            class: 'dimension-info',
            innerHTML: `Size: ${uniqueDimensions[0]}`
        });
    }

    // Attribute selection container
    const attributeSelection = div(productInfo, { class: 'attribute-selection', id: 'attributeSelection' });
    generateLightspeedAttributeSelectionContent(attributeSelection, lightspeedData);

    // Quantity input
    const quantityGroup = div(productInfo, { class: 'attribute-group' });
    label(quantityGroup, { innerHTML: 'Quantity' });
    input(quantityGroup, {
        type: 'number',
        id: 'productQuantity',
        class: 'quantity-input',
        value: '1',
        min: '1',
        
    });

    // Calculate price button
    button(productInfo, {
        class: 'action-button-leaf calculate-price-button',
        id: 'calculatePriceBtn',
        innerHTML: 'Calculate Price',
        
        onclick: calculateProductPrice
    });

    // Price display
    const priceDisplay = div(productInfo, {
        class: 'action-button-leaf price-display',
        id: 'priceDisplay',
        style: 'display: none; margin: 20px 0; font-size: 1.2em; font-weight: bold;'
    });
    span(priceDisplay, { innerHTML: 'Price: ' });// Estimated
    span(priceDisplay, { id: 'priceValue', innerHTML: '--' });

    // Add to cart button
    button(productInfo, {
        class: 'action-button-leaf add-to-cart-button',
        id: 'addToCartBtn',
        innerHTML: 'Add to Cart',
        disabled: true,
        onclick: addSelectedProductToCart
    });

    // Check if there's a canvas to show as design preview
    try {
        const canvas = document.getElementById('c');

        if (canvas) {
            const designPreview = document.getElementById('designPreview');
            const designPreviewImg = document.getElementById('designPreviewImg');

            if (designPreview && designPreviewImg) {
                designPreviewImg.src = canvas.toDataURL('image/png');
                designPreview.style.display = 'block';
                console.log('Loaded design preview from canvas');
            }
        }
    } catch (error) {
        console.log('No canvas found for design preview:', error);
    }

    // Initialize selections and determine initial SKU
    initializeProductSelections(lightspeedData);

    // Apply design overlay to product image (for apparel only)
    setTimeout(() => {
        updateProductModalOverlay();
    }, 100); // Small delay to ensure images are loaded
}

/**
 * Format attribute name for display
 * @param {string} name - Attribute name
 * @returns {string} - Formatted name
 */
function formatAttributeName(name) {
    return name
        .replace(/([A-Z])/g, ' $1')
        .replace(/^./, str => str.toUpperCase())
        .trim();
}



/**
 * Initialize product selections and determine initial SKU
 * @param {Object} lightspeedData - Data from lightspeed function
 */
function initializeProductSelections(lightspeedData) {
    const uniqueDimensions = lightspeedData.unique_dimensions;
    const variantAttrVariations = lightspeedData.variant_attribute_variations;
    const compatibilityMap = lightspeedData.compatibility_map;

    // Set default dimension
    if (uniqueDimensions.length > 1) {
        productCatalogState.selectedDimension = uniqueDimensions[0];
    } else if (uniqueDimensions.length === 1) {
        productCatalogState.selectedDimension = uniqueDimensions[0];
    }

    // Set default attributes
    for (const [attrName, attrValues] of Object.entries(variantAttrVariations)) {
        productCatalogState.selectedAttributes[attrName] = attrValues[0];
    }

    // Update available options if compatibility map exists
    if (compatibilityMap.attributes && compatibilityMap.combos && compatibilityMap.combos.length > 0) {
        updateAvailableOptionsWithCompatibility();
    }

    // Determine SKU
    determineCurrentSku();

    // Don't fetch price automatically anymore
}


/**
 * Handle dimension dropdown change
 * @param {string} dimension - Selected dimension
 */
function handleDimensionChange(dimension) {
    productCatalogState.selectedDimension = dimension;

    console.log('🔄 Dimension changed to:', dimension);
    console.log('   Current selected attributes before clearing:', productCatalogState.selectedAttributes);

    // Clear selected attributes when dimension changes
    // This is important for products where dimension determines which sub-SKUs are available
    // (e.g., Apple Watch Bands where each dimension has different color/size options)
    productCatalogState.selectedAttributes = {};
    console.log('   Cleared selected attributes');

    // If compatibility map exists, update available options
    const compatibilityMap = productCatalogState.lightspeedData.compatibility_map;
    if (compatibilityMap.attributes && compatibilityMap.combos && compatibilityMap.combos.length > 0) {
        updateAvailableOptionsWithCompatibility();
    }

    determineCurrentSku();
    // Reset price calculation when dimension changes
    resetPriceDisplay();
}



/**
 * Handle attribute button click (for color buttons)
 * @param {string} attrName - Attribute name
 * @param {string} value - Selected value
 * @param {HTMLElement} button - The clicked button
 */
function handleAttributeButtonClick(attrName, value, button) {
    // Update visual selection
    const group = button.parentElement;
    group.querySelectorAll('.color-button').forEach(btn => btn.classList.remove('selected'));
    button.classList.add('selected');

    // Update state
    productCatalogState.selectedAttributes[attrName] = value;

    // If color changed, update product image
    if (attrName.toLowerCase() === 'color') {
        updateProductModalImage(value);
    }

    // If compatibility map exists, update available options
    const compatibilityMap = productCatalogState.lightspeedData.compatibility_map;
    if (compatibilityMap.attributes && compatibilityMap.combos && compatibilityMap.combos.length > 0) {
        updateAvailableOptionsWithCompatibility();
    }

    determineCurrentSku();
    // Reset price calculation when attributes change
    resetPriceDisplay();
}


/**
 * Determine the current SKU and variant SKU based on selections
 */
function determineCurrentSku() {
    const lightspeedData = productCatalogState.lightspeedData;
    const familyData = lightspeedData.family_dict;
    const subSkus = familyData.sub_skus;
    const selectedDimension = productCatalogState.selectedDimension;
    const selectedAttributes = productCatalogState.selectedAttributes;

    // Find matching SKU based on attributes first, then dimension
    let matchingSku = null;

    // FIRST: Try to match based on selected attributes
    // Some products have different sub_skus for different attributes (e.g., H-TOW-BATH vs H-TOW-SHWR)
    if (Object.keys(selectedAttributes).length > 0) {
        console.log('Searching for sub_sku matching attributes:', selectedAttributes);

        for (const [skuId, skuData] of Object.entries(subSkus)) {
            const variants = skuData.variants || [];
            const sharedData = skuData.shared_variant_data;

            // Check if any variant in this sub_sku matches our selected attributes
            for (const variant of variants) {
                const variantAttrs = { ...(sharedData?.attributes || {}), ...(variant.attributes || {}) };
                const matches = Object.entries(selectedAttributes).every(([key, val]) => variantAttrs[key] === val);

                if (matches) {
                    matchingSku = skuId;
                    console.log('Found sub_sku matching attributes:', skuId, 'with variant attrs:', variantAttrs);
                    break;
                }
            }

            if (matchingSku) break;
        }
    }

    // SECOND: If no match by attributes, try matching by dimension
    if (!matchingSku && selectedDimension) {
        console.log('No attribute match, trying dimension match:', selectedDimension);

        for (const [skuId, skuData] of Object.entries(subSkus)) {
            const dims = skuData.productDimensions || {};
            const cm = dims.cm || {};
            const inch = dims.in || {};

            if (cm.width != null && cm.height != null && inch.width != null && inch.height != null) {
                const dimStr = `${inch.width}x${inch.height} in (${cm.width}x${cm.height} cm)`;
                if (dimStr === selectedDimension) {
                    matchingSku = skuId;
                    console.log('Found sub_sku matching dimension:', skuId);
                    break;
                }
            }
        }
    }

    // THIRD: If still no match, default to first SKU
    if (!matchingSku) {
        matchingSku = Object.keys(subSkus)[0];
        console.log('No matches, defaulting to first sub_sku:', matchingSku);
    }

    productCatalogState.currentSku = matchingSku;

    // The variant SKU for Prodigi is the sub_sku key (matchingSku)
    // We just need to verify that the selected attributes match a valid variant
    if (matchingSku && subSkus[matchingSku]) {
        const variants = subSkus[matchingSku].variants || [];
        const sharedData = subSkus[matchingSku].shared_variant_data;

        console.log('Matching variant from', variants.length, 'variants for SKU:', matchingSku);

        // If only one variant, use the matchingSku as the variant SKU
        if (variants.length === 1) {
            productCatalogState.currentVariantSku = matchingSku;
            console.log('Single variant - using sub_sku:', matchingSku);
        } else {
            let foundMatch = false;

            // Find variant that matches all selected attributes
            for (const variant of variants) {
                const variantAttrs = { ...(sharedData?.attributes || {}), ...(variant.attributes || {}) };

                // Check if all selected attributes match
                const matches = Object.entries(selectedAttributes).every(([key, val]) => variantAttrs[key] === val);

                if (matches) {
                    // The variant SKU is the sub_sku key (matchingSku)
                    productCatalogState.currentVariantSku = matchingSku;
                    foundMatch = true;
                    console.log('Found matching variant with attributes:', variantAttrs);
                    break;
                }
            }

            // If no match found and no attributes selected, default to first variant
            if (!foundMatch && Object.keys(selectedAttributes).length === 0 && variants.length > 0) {
                console.log('No attributes selected, defaulting to first variant');
                productCatalogState.currentVariantSku = matchingSku;
            } else if (!foundMatch && Object.keys(selectedAttributes).length > 0) {
                console.warn('No variant found matching selected attributes:', selectedAttributes);
                console.warn('Available variants:', variants.map(v => ({ attrs: { ...(sharedData?.attributes || {}), ...(v.attributes || {}) } })));
            }
        }
    }

    console.log('Current SKU:', productCatalogState.currentSku);
    console.log('Current Variant SKU:', productCatalogState.currentVariantSku);
    console.log('Selected Attributes:', selectedAttributes);
}

/**
 * Calculate product price - triggered by Calculate Price button
 */
async function calculateProductPrice() {
    const priceDisplay = document.getElementById('priceDisplay');
    const priceValue = document.getElementById('priceValue');
    const addToCartBtn = document.getElementById('addToCartBtn');
    const calculatePriceBtn = document.getElementById('calculatePriceBtn');
    const quantityInput = document.getElementById('productQuantity');

    // Re-determine SKU in case it wasn't set
    determineCurrentSku();

    if (!productCatalogState.currentVariantSku) {
        console.error('No variant SKU found');
        console.error('Current state:', {
            currentSku: productCatalogState.currentSku,
            currentVariantSku: productCatalogState.currentVariantSku,
            selectedAttributes: productCatalogState.selectedAttributes,
            selectedDimension: productCatalogState.selectedDimension
        });
        alert('Please select all product options first. Check console for details.');
        return;
    }

    // Get quantity
    const quantity = quantityInput ? parseInt(quantityInput.value) || 1 : 1;

    // Disable button during calculation
    if (calculatePriceBtn) {
        calculatePriceBtn.disabled = true;
        calculatePriceBtn.textContent = 'Calculating...';
    }

    if (priceDisplay && priceValue) {
        priceDisplay.style.display = 'block';
        priceValue.textContent = 'Calculating...';
    }

    try {
        // Get the print areas and print area sizes from the current SKU
        const lightspeedData = productCatalogState.lightspeedData;
        const familyData = lightspeedData.family_dict;
        const subSkus = familyData.sub_skus;
        const currentSkuData = subSkus[productCatalogState.currentSku];
        const printAreas = currentSkuData?.printAreas || {};

        // Get print area sizes from the matching variant
        let printAreaSizes = {};
        if (currentSkuData?.variants && Array.isArray(currentSkuData.variants)) {
            // Find the variant that matches our selected attributes
            const matchingVariant = currentSkuData.variants.find(variant => {
                const variantAttrs = variant.attributes || {};
                const selectedAttrs = productCatalogState.selectedAttributes;

                // Check if all selected attributes match this variant
                return Object.keys(selectedAttrs).every(key => {
                    return variantAttrs[key] === selectedAttrs[key];
                });
            });

            if (matchingVariant && matchingVariant.printAreaSizes) {
                printAreaSizes = matchingVariant.printAreaSizes;
            }
        }

        console.log('CART SKU DATA:', currentSkuData);
        console.log('Selected Attributes:', productCatalogState.selectedAttributes);
        console.log('Print Area Sizes from variant:', printAreaSizes);

        // Call backend API to get Prodigi price using ajax_request
        const requestData = {
            backend_flag: 'json_only',
            job: 'calculate_product_price_v2',
            variantSku: productCatalogState.currentVariantSku,
            country: productCatalogState.selectedCountry || 'US',
            quantity: quantity,
            attributes: productCatalogState.selectedAttributes,
            printAreas: printAreas,  // Send print areas to backend
            printAreaSizes: printAreaSizes,  // Send print area sizes to backend
            theStore: productCatalogState.designOwnerStore || 'main'
        };

        console.log('Sending price request:', requestData);

        const response = await ajax_request(requestData, 'json');

        console.log('Price response:', response);

        // Check if response is empty, null, or doesn't have required data
        if (!response || !response.quote || response.quote.length === 0 || !response.quote[0]) {
            if (priceValue) {
                priceValue.textContent = 'Not Available';
                priceValue.style.color = 'red';
            }

            // Keep Add to Cart button disabled
            if (addToCartBtn) {
                addToCartBtn.disabled = true;
                addToCartBtn.style.opacity = '0.5';
                addToCartBtn.style.cursor = 'not-allowed';
            }

            // Hide price display
            if (priceDisplay) {
                priceDisplay.style.display = 'none';
            }

            // Clear estimated price so they can't add to cart
            productCatalogState.estimatedPrice = null;

            alert('This product is not currently available.\n\nPlease try another selection (different size / color combination).');
            return;
        }

        if (response.success && response.quote) {
            const quote = response.quote;
            // quote is [price, currency] format
            const price = quote[0];
            const currency = quote[1];

            console.log('Price value from quote:', price, 'Type:', typeof price, 'Currency:', currency);

            // Validate that price is a valid number and not 0, 'O', 'n', null, undefined, etc.
            const priceNum = parseFloat(price);
            const priceStr = String(price).trim().toLowerCase();
            const isInvalidPrice = !price ||
                                   price === 0 ||
                                   price === '0' ||
                                   priceStr === 'o' ||
                                   priceStr === 'n' ||
                                   priceStr === 'null' ||
                                   priceStr === 'undefined' ||
                                   isNaN(priceNum) ||
                                   priceNum <= 0;

            if (isInvalidPrice) {
                if (priceValue) {
                    priceValue.textContent = 'Not Available';
                    priceValue.style.color = 'red';
                }

                // Keep Add to Cart button disabled
                if (addToCartBtn) {
                    addToCartBtn.disabled = true;
                    addToCartBtn.style.opacity = '0.5';
                    addToCartBtn.style.cursor = 'not-allowed';
                }

                // Hide price display
                if (priceDisplay) {
                    priceDisplay.style.display = 'none';
                }

                // Clear estimated price so they can't add to cart
                productCatalogState.estimatedPrice = null;

                alert('This product is not currently available.\n\nPlease try another selection (different size / color combination).');
                return;
            }

            const displayPrice =
                currency === "USD"
                    ? Number(price).toFixed(2)
                    : price;

            const formattedPrice = `${displayPrice} (${currency})`;

            if (priceValue) {
                priceValue.textContent = formattedPrice;
                priceValue.style.color = ''; // Reset color to default
            }

            productCatalogState.estimatedPrice = formattedPrice;

            // Enable Add to Cart button after successful price calculation
            if (addToCartBtn) {
                addToCartBtn.disabled = false;
                addToCartBtn.style.opacity = '1';
                addToCartBtn.style.cursor = 'pointer';
            }
        } else if (response.message === 'not_available') {
            if (priceValue) {
                priceValue.textContent = 'Not Available';
                priceValue.style.color = 'red';
            }

            // Keep Add to Cart button disabled
            if (addToCartBtn) {
                addToCartBtn.disabled = true;
                addToCartBtn.style.opacity = '0.5';
                addToCartBtn.style.cursor = 'not-allowed';
            }

            // Hide price display
            if (priceDisplay) {
                priceDisplay.style.display = 'none';
            }

            // Clear estimated price so they can't add to cart
            productCatalogState.estimatedPrice = null;

            alert('This product is not currently available.\n\nPlease try another selection (different size / color combination).');
        } else if (!response.success) {
            throw new Error(response.message || 'Failed to get price');
        }
    } catch (error) {
        console.error('Error calculating price:', error);
        if (priceValue) {
            priceValue.textContent = 'Error calculating price';
            priceValue.style.color = 'red';
        }

        // Keep Add to Cart button disabled on error
        if (addToCartBtn) {
            addToCartBtn.disabled = true;
            addToCartBtn.style.opacity = '0.5';
            addToCartBtn.style.cursor = 'not-allowed';
        }

        // Clear estimated price so they can't add to cart
        productCatalogState.estimatedPrice = null;

        alert('Failed to calculate price. Please try again.');
    } finally {
        // Re-enable calculate button
        if (calculatePriceBtn) {
            calculatePriceBtn.disabled = false;
            calculatePriceBtn.textContent = 'Calculate Price';
        }
    }
}

/**
 * Handle attribute dropdown change
 * @param {string} attrName - Attribute name
 * @param {string} value - Selected value
 */
function handleAttributeDropdownChange(attrName, value) {
    productCatalogState.selectedAttributes[attrName] = value;

    // If compatibility map exists, update available options
    const compatibilityMap = productCatalogState.lightspeedData.compatibility_map;
    if (compatibilityMap.attributes && compatibilityMap.combos && compatibilityMap.combos.length > 0) {
        updateAvailableOptionsWithCompatibility();
    }

    determineCurrentSku();
    // Reset price calculation when attributes change
    resetPriceDisplay();
}

/**
 * Update available options based on compatibility map
 * Disables/enables buttons and dropdown options based on valid combinations
 * Auto-selects valid options when current selection is invalid
 */
function updateAvailableOptionsWithCompatibility() {
    const compatibilityMap = productCatalogState.lightspeedData.compatibility_map;
    const selectedDimension = productCatalogState.selectedDimension;
    const selectedAttributes = productCatalogState.selectedAttributes;

    console.log('🔍 updateAvailableOptionsWithCompatibility called');
    console.log('   compatibilityMap:', compatibilityMap);
    console.log('   selectedDimension:', selectedDimension);
    console.log('   selectedAttributes:', selectedAttributes);

    if (!compatibilityMap.combos || compatibilityMap.combos.length === 0) {
        console.log('⚠️  No combos found in compatibility_map - skipping lockout logic');
        return;
    }

    // Filter valid combos for current dimension (if applicable)
    let validCombos = compatibilityMap.combos;
    console.log('   Total combos before dimension filter:', validCombos.length);

    if (selectedDimension) {
        validCombos = validCombos.filter(combo => combo.dimension === selectedDimension);
        console.log('   Valid combos after dimension filter:', validCombos.length);
    }

    // For each attribute, determine which values are valid
    for (const attrName of compatibilityMap.attributes) {
        // Get all other selected attributes (excluding current one and dimension)
        const otherSelections = {};
        for (const [key, val] of Object.entries(selectedAttributes)) {
            if (key !== attrName && compatibilityMap.attributes.includes(key)) {
                otherSelections[key] = val;
            }
        }

        console.log(`   Checking attribute: ${attrName}`);
        console.log(`   Other selections:`, otherSelections);

        // Find valid values for this attribute given other selections
        const validValues = new Set();
        for (const combo of validCombos) {
            // Check if this combo matches all other selections
            // Only compare attributes that are in otherSelections
            const matches = Object.entries(otherSelections).every(([key, val]) => {
                const comboValue = combo[key];
                const isMatch = comboValue === val;
                if (!isMatch) {
                    console.log(`      Combo mismatch for ${key}: combo="${comboValue}" vs selected="${val}"`);
                }
                return isMatch;
            });
            if (matches) {
                validValues.add(combo[attrName]);
            }
        }

        console.log(`   Valid values for ${attrName}:`, Array.from(validValues));

        // Auto-select logic: if current value is invalid OR if there's only one valid option
        const currentValue = selectedAttributes[attrName];
        const needsAutoSelect = (currentValue && !validValues.has(currentValue)) || (validValues.size === 1 && validValues.size > 0);

        if (needsAutoSelect && validValues.size > 0) {
            const firstValid = Array.from(validValues)[0];

            if (!validValues.has(currentValue)) {
                console.log(`   ⚠️  Current value "${currentValue}" is invalid for ${attrName}, auto-selecting "${firstValid}"`);
            } else if (validValues.size === 1) {
                console.log(`   ℹ️  Only one valid option for ${attrName}, auto-selecting "${firstValid}"`);
            }

            productCatalogState.selectedAttributes[attrName] = firstValid;

            // Update the UI element to reflect the new selection
            const element = document.getElementById(`attr-${attrName}`);
            if (element) {
                if (element.tagName === 'SELECT') {
                    // Dropdown - update value
                    element.value = firstValid;
                } else if (element.classList.contains('color-button-group')) {
                    // Color buttons - update active state
                    const buttons = element.querySelectorAll('.color-button');
                    buttons.forEach(btn => {
                        if (btn.getAttribute('data-value') === firstValid) {
                            btn.classList.add('selected');
                        } else {
                            btn.classList.remove('selected');
                        }
                    });

                    // If color changed, update product image
                    if (attrName.toLowerCase() === 'color') {
                        updateProductModalImage(firstValid);
                    }
                }
            }
        }

        // Update UI based on valid values
        const element = document.getElementById(`attr-${attrName}`);
        if (element) {
            if (element.classList.contains('color-button-group')) {
                // Handle color buttons
                const buttons = element.querySelectorAll('.color-button');
                buttons.forEach(btn => {
                    const value = btn.getAttribute('data-value');
                    if (validValues.has(value)) {
                        btn.disabled = false;
                        btn.classList.remove('disabled');
                    } else {
                        btn.disabled = true;
                        btn.classList.add('disabled');
                    }
                });
            } else {
                // Handle dropdown
                const options = element.querySelectorAll('option');
                options.forEach(opt => {
                    const value = opt.value;
                    if (validValues.has(value)) {
                        opt.disabled = false;
                    } else {
                        opt.disabled = true;
                    }
                });
            }
        }
    }

    // After updating all attributes, recalculate SKU
    determineCurrentSku();
}


/**
 * Reset price display when product attributes change
 */
function resetPriceDisplay() {
    const priceDisplay = document.getElementById('priceDisplay');
    const addToCartBtn = document.getElementById('addToCartBtn');

    // Hide price display
    if (priceDisplay) {
        priceDisplay.style.display = 'none';
    }

    // Disable Add to Cart button
    if (addToCartBtn) {
        addToCartBtn.disabled = true;
        addToCartBtn.style.opacity = '0.5';
        addToCartBtn.style.cursor = 'not-allowed';
    }

    // Clear stored price
    productCatalogState.estimatedPrice = null;
}



/**
 * Check if a product category is apparel (not accessory)
 * @param {string} category1 - First category level
 * @returns {boolean} True if apparel, false if accessory
 */
function isApparelCategory(category1) {
    console.log('isApparelCategory checking:', category1);

    const apparelCategories = ['Apparel', 'Clothing', 'Mens Clothing', 'Womens Clothing', 'Kids Clothing'];
    // Check if category contains apparel-related keywords or doesn't contain accessory keywords
    if (!category1) {
        console.log('No category provided, returning false');
        return false;
    }

    // Explicit apparel check
    if (apparelCategories.some(cat => category1.toLowerCase().includes(cat.toLowerCase()))) {
        console.log('✓ Matched apparel category');
        return true;
    }

    // Check for common accessory keywords to exclude
    const accessoryKeywords = ['sock', 'hat', 'cap', 'bag', 'accessory', 'accessories'];
    if (accessoryKeywords.some(keyword => category1.toLowerCase().includes(keyword))) {
        console.log('❌ Matched accessory keyword, returning false');
        return false;
    }

    // Default to true for now (you can refine this logic later)
    console.log('✓ No exclusions, defaulting to true (apparel)');
    return true;

}

function updateProductModalImage(color) {
    const modalImg = document.querySelector('.product-image img');
    if (!modalImg) {
        console.log('Modal image element not found');
        return;
    }

    const sku = productCatalogState.selectedSkuFamily;
    const normalizedColor = color.toLowerCase().replace(/[\s\-\/]/g, '');

    console.log('Updating modal image - SKU:', sku, 'Color:', color, 'Normalized:', normalizedColor);

    // Use Minio for all images
    const coloredPath = `https://nublings.com/public-images/${sku}_${normalizedColor}.png`;
    const basePath = `https://nublings.com/public-images/${sku}.png`;

    console.log('Trying Minio colored image:', coloredPath);

    // Try colored image from Minio
    modalImg.src = coloredPath;
    modalImg.onerror = function() {
        console.log('✗ Colored image not found, trying base image');
        // Fallback to base SKU image
        this.src = basePath;
        this.onerror = function() {
            console.log('✗ Base image not found, using placeholder');
            // Final fallback to placeholder
            this.src = '/static/images/placeholder.png';
        };
    };
    console.log('✓ Set image source to:', coloredPath);

    // After image loads, apply design overlay for apparel products
    modalImg.onload = function() {
        updateProductModalOverlay();
    };
}



/**
 * Update the design overlay on the product modal image (for apparel only)
 */
function updateProductModalOverlay() {
    console.log('=== updateProductModalOverlay called ===');
    console.log('Current category1:', productCatalogState.selectedCategory1);
    console.log('Current SKU family:', productCatalogState.selectedSkuFamily);

    // Check if this is an apparel product
    if (!isApparelCategory(productCatalogState.selectedCategory1)) {
        console.log('❌ Not an apparel product, skipping overlay');
        // Hide overlay images
        const overlay1 = document.getElementById('modalShirtImage');
        const overlay2 = document.getElementById('modalShirtImage2');
        if (overlay1) overlay1.style.display = 'none';
        if (overlay2) overlay2.style.display = 'none';
        return;
    }

    console.log('✓Is apparel category');

    const sku = productCatalogState.selectedSkuFamily;
    console.log('SKU to align:', sku);

    // Check if overlay elements exist
    const overlay1 = document.getElementById('modalShirtImage');
    const overlay2 = document.getElementById('modalShirtImage2');
    console.log('Overlay1 element exists:', !!overlay1);
    console.log('Overlay2 element exists:', !!overlay2);
    if (overlay1) {
        console.log('Overlay1 current style:', overlay1.style.cssText);
        console.log('Overlay1 current src:', overlay1.src);
    }

    // Call the align function with modal-specific image IDs
    console.log('Calling align_unique_image_on_shirt with:', {
        sku: sku,
        imageId: 'modalProductImage',
        overlay1: 'modalShirtImage',
        overlay2: 'modalShirtImage2'
    });
    align_unique_image_on_shirt(sku, 'modalProductImage', 'modalShirtImage', 'modalShirtImage2');

    console.log('After align - Overlay1 style:', overlay1 ? overlay1.style.cssText : 'not found');
    console.log('After align - Overlay2 style:', overlay2 ? overlay2.style.cssText : 'not found');

    // Get the selected design image and apply it to the overlays
    console.log('Calling applyDesignToModalOverlay...');
    applyDesignToModalOverlay();
}

/**
 * Apply the selected design image to the modal overlay
 */
function applyDesignToModalOverlay() {
    console.log('=== applyDesignToModalOverlay called ===');

    // Check if this product is apparel (not accessory like socks)
    const category1 = productCatalogState.selectedCategory1;
    if (!isApparelCategory(category1)) {
        console.log('❌ Product is not apparel, skipping overlay');
        // Hide overlays for non-apparel items
        const overlay1 = document.getElementById('modalShirtImage');
        const overlay2 = document.getElementById('modalShirtImage2');
        if (overlay1) overlay1.style.display = 'none';
        if (overlay2) overlay2.style.display = 'none';
        return;
    }

    let designSrc;

    // Check if we have a storefront image URL (from storefront page)
    if (productCatalogState.storefrontImageUrl) {
        designSrc = productCatalogState.storefrontImageUrl;
        console.log('✓ Using storefront image URL:', designSrc);
    } else {
        // Get the canvas image with all user modifications (text, backgrounds, etc.)
        const canvas = document.getElementById('c');

        console.log('Canvas element:', canvas);

        if (!canvas) {
            console.log('❌ No canvas found');
            return;
        }

        // Convert canvas to data URL
        designSrc = canvas.toDataURL('image/png');
        console.log('✓ Design source captured from canvas');
    }

    // Set both overlay images to the design
    const overlay1 = document.getElementById('modalShirtImage');
    const overlay2 = document.getElementById('modalShirtImage2');

    console.log('Setting overlay sources...');
    if (overlay1) {
        overlay1.src = designSrc;
        console.log('✓ Overlay1 src set to:', overlay1.src);
        console.log('Overlay1 display:', overlay1.style.display);
    } else {
        console.log('❌ Overlay1 not found');
    }

    if (overlay2) {
        overlay2.src = designSrc;
        console.log('✓ Overlay2 src set to:', overlay2.src);
        console.log('Overlay2 display:', overlay2.style.display);
    } else {
        console.log('❌ Overlay2 not found');
    }

    console.log('=== applyDesignToModalOverlay complete ===');

    // TEMPORARY: Enable drag mode for positioning
    // setTimeout(() => {
    //     enableOverlayDragging();
    // }, 200);
}

// Helper functions to avoid repetition
function row(container, attributes = {}) {
    attributes.class = `row ${attributes.class || ''}`;
    return createAndAppendElement('div', attributes, container);
}
function col(parent, attributes = {}) {
    attributes.class = `col ${attributes.class || ''}`;
    return createAndAppendElement('div', attributes, parent);
}
function h1(parent, attributes = {}) {
    return createAndAppendElement('h1', attributes, parent)
}
function h2(parent, attributes = {}) {
    return createAndAppendElement('h2', attributes, parent)
}
function h3(parent, attributes = {}) {
    return createAndAppendElement('h3', attributes, parent)
}
function h4(parent, attributes = {}) {
    return createAndAppendElement('h4', attributes, parent)
}
function h5(parent, attributes = {}) {
    return createAndAppendElement('h5', attributes, parent)
}
function h6(parent, attributes = {}) {
    return createAndAppendElement('h6', attributes, parent)
}
function a(parent, attributes = {}) {
    return createAndAppendElement('a', attributes, parent)
}
function section(parent, attributes = {}) {
    return createAndAppendElement('section', attributes, parent)
}
function img(parent, attributes = {}) {
    return createAndAppendElement('img', attributes, parent);
}
function p(parent, attributes = {}) {
    return createAndAppendElement('p', attributes, parent);
}
function form(parent, attributes = {}) {
    return createAndAppendElement('form', attributes, parent);
}
function div(parent, attributes = {}) {
    return createAndAppendElement('div', attributes, parent);
}
function input(parent, attributes = {}) {
    return createAndAppendElement('input', attributes, parent);
}
function label(parent, attributes = {}) {
    return createAndAppendElement('label', attributes, parent);
}
function canvas(parent, attributes = {}) {
    return createAndAppendElement('canvas', attributes, parent);
}
function button(parent, attributes = {}) {
    return createAndAppendElement('button', attributes, parent);
}
function audio(parent, attributes = {}) {
    return createAndAppendElement('audio', attributes, parent)
}
function source(parent, attributes = {}) {
    return createAndAppendElement('source', attributes, parent)
}
function ul(parent, attributes = {}) {
    return createAndAppendElement('ul', attributes, parent);
}
function ol(parent, attributes = {}) {
    return createAndAppendElement('ol', attributes, parent);
}
function li(parent, attributes = {}) {
    return createAndAppendElement('li', attributes, parent);
}
function table(parent, attributes = {}) {
    return createAndAppendElement('table', attributes, parent);
}
function tr(parent, attributes = {}) {
    return createAndAppendElement('tr', attributes, parent);
}
function td(parent, attributes = {}) {
    return createAndAppendElement('td', attributes, parent);
}
function th(parent, attributes = {}) {
    return createAndAppendElement('th', attributes, parent);
}
function tbody(parent, attributes = {}) {
    return createAndAppendElement('tbody', attributes, parent);
}
function thead(parent, attributes = {}) {
    return createAndAppendElement('thead', attributes, parent);
}
function tfoot(parent, attributes = {}) {
    return createAndAppendElement('tfoot', attributes, parent);
}
function span(parent, attributes = {}) {
    return createAndAppendElement('span', attributes, parent);
}
function nav(parent, attributes = {}) {
    return createAndAppendElement('nav', attributes, parent);
}
function header(parent, attributes = {}) {
    return createAndAppendElement('header', attributes, parent);
}
function footer(parent, attributes = {}) {
    return createAndAppendElement('footer', attributes, parent);
}
function article(parent, attributes = {}) {
    return createAndAppendElement('article', attributes, parent);
}
function aside(parent, attributes = {}) {
    return createAndAppendElement('aside', attributes, parent);
}
function iframe(parent, attributes = {}) {
    return createAndAppendElement('iframe', attributes, parent);
}
function video(parent, attributes = {}) {
    return createAndAppendElement('video', attributes, parent);
}
function svg(parent, attributes = {}) {
    return createAndAppendElement('svg', attributes, parent);
}
function path(parent, attributes = {}) {
    return createAndAppendElement('path', attributes, parent);
}
function textarea(parent, attributes = {}) {
    return createAndAppendElement('textarea', attributes, parent);
}
function select(parent, attributes = {}) {
    return createAndAppendElement('select', attributes, parent);
}
function option(parent, attributes = {}) {
    return createAndAppendElement('option', attributes, parent);
}
function strong(parent, attributes = {}) {
    return createAndAppendElement('strong', attributes, parent);
}
function em(parent, attributes = {}) {
    return createAndAppendElement('em', attributes, parent);
}
function br(parent) {
    return createAndAppendElement('br', {}, parent);
}
function hr(parent, attributes = {}) {
    return createAndAppendElement('hr', attributes, parent);
}
function map(parent, attributes = {}) {
    return createAndAppendElement('map', attributes, parent);
}
function area(parent, attributes = {}) {
    return createAndAppendElement('area', attributes, parent);
}
function link(parent, attributes = {}) {
    return createAndAppendElement('link', attributes, parent);
}
function meta(parent, attributes = {}) {
    return createAndAppendElement('meta', attributes, parent);
}
function title(parent, attributes = {}) {
    return createAndAppendElement('title', attributes, parent);
}
function style(parent, attributes = {}) {
    return createAndAppendElement('style', attributes, parent);
}
function base(parent, attributes = {}) {
    return createAndAppendElement('base', attributes, parent);
}
function head(parent, attributes = {}) {
    return createAndAppendElement('head', attributes, parent);
}
function body(parent, attributes = {}) {
    return createAndAppendElement('body', attributes, parent);
}
function main(parent, attributes = {}) {
    return createAndAppendElement('main', attributes, parent);
}
function b(parent, attributes = {}) {
    return createAndAppendElement('b', attributes, parent);
}
function i(parent, attributes = {}) {
    return createAndAppendElement('i', attributes, parent);
}
function small(parent, attributes = {}) {
    return createAndAppendElement('small', attributes, parent);
}
function cite(parent, attributes = {}) {
    return createAndAppendElement('cite', attributes, parent);
}
function q(parent, attributes = {}) {
    return createAndAppendElement('q', attributes, parent);
}
function code(parent, attributes = {}) {
    return createAndAppendElement('code', attributes, parent);
}
function pre(parent, attributes = {}) {
    return createAndAppendElement('pre', attributes, parent);
}
function blockquote(parent, attributes = {}) {
    return createAndAppendElement('blockquote', attributes, parent);
}
function address(parent, attributes = {}) {
    return createAndAppendElement('address', attributes, parent);
}
function figure(parent, attributes = {}) {
    return createAndAppendElement('figure', attributes, parent);
}
function figcaption(parent, attributes = {}) {
    return createAndAppendElement('figcaption', attributes, parent);
}
function mark(parent, attributes = {}) {
    return createAndAppendElement('mark', attributes, parent);
}
function time(parent, attributes = {}) {
    return createAndAppendElement('time', attributes, parent);
}
function ins(parent, attributes = {}) {
    return createAndAppendElement('ins', attributes, parent);
}
function del(parent, attributes = {}) {
    return createAndAppendElement('del', attributes, parent);
}
function kbd(parent, attributes = {}) {
    return createAndAppendElement('kbd', attributes, parent);
}
function samp(parent, attributes = {}) {
    return createAndAppendElement('samp', attributes, parent);
}
function varElement(parent, attributes = {}) {
    return createAndAppendElement('var', attributes, parent);
}
function sup(parent, attributes = {}) {
    return createAndAppendElement('sup', attributes, parent);
}
function sub(parent, attributes = {}) {
    return createAndAppendElement('sub', attributes, parent);
}
function progress(parent, attributes = {}) {
    return createAndAppendElement('progress', attributes, parent);
}
function meter(parent, attributes = {}) {
    return createAndAppendElement('meter', attributes, parent);
}
function output(parent, attributes = {}) {
    return createAndAppendElement('output', attributes, parent);
}
function details(parent, attributes = {}) {
    return createAndAppendElement('details', attributes, parent);
}
function summary(parent, attributes = {}) {
    return createAndAppendElement('summary', attributes, parent);
}
function datalist(parent, attributes = {}) {
    return createAndAppendElement('datalist', attributes, parent);
}
function fieldset(parent, attributes = {}) {
    return createAndAppendElement('fieldset', attributes, parent);
}
function legend(parent, attributes = {}) {
    return createAndAppendElement('legend', attributes, parent);
}


// SET ALL DIMENSIONS FOR IMAGE PLACEMENTS ON CLOTHING
function align_unique_image_on_shirt(sku, the_image_id='productShowcaseImage', imageStyle1= 'shirtImage', imageStyle2='shirtImage2') {
    console.log('=== align_unique_image_on_shirt called ===');
    console.log('Input parameters:', { sku, the_image_id, imageStyle1, imageStyle2 });

    // Select the image element by its ID
    var imageElement = document.getElementById(the_image_id);
    console.log('Image element found:', !!imageElement, 'ID:', the_image_id);

    if (!imageElement) {
        console.log('❌ Image element not found with ID:', the_image_id);
        return;
    }

    // Get the 'src' attribute from the image element
    var imagePath = imageElement.src;
    console.log('Image path:', imagePath);

    // Extract the filename without the extension from the path
    var wholeSku = imagePath.substring(imagePath.lastIndexOf('/') + 1, imagePath.lastIndexOf('.png'));
    console.log('Extracted wholeSku:', wholeSku);

    // Check if an underscore exists in the filename
    var mainFilename;
    if (wholeSku.indexOf('_') !== -1) {
        // If an underscore is found, split at the first underscore and take the first part
        sku = wholeSku.split('_')[0];
    } else {
        // If no underscore is found, use the entire filename
        sku = wholeSku;
    }
    if (imageStyle1 !== 'shirtImage' && imageStyle2 !== 'shirtImage2') {
        var selectedShirtStyle = ''
    } else{
        var selectedShirtStyle = document.getElementById('selected-shirt-style').value
    }
    
    console.log('Final sku: ', sku);
    console.log('selectedShirtStyle: ', selectedShirtStyle);
    console.log('Overlay image IDs to modify:', imageStyle1, imageStyle2);

    
    if (selectedShirtStyle === 'wholeShirt-btn') {
        if (sku == 'Item') {
            console.log('200');
            $($(`#${imageStyle1}`)).css('display', '');
            $($(`#${imageStyle1}`)).css('transform', 'rotate(-14deg)');
            $($(`#${imageStyle1}`)).css('top', '16.99%');
            $($(`#${imageStyle1}`)).css('left', '14.72%');
            $($(`#${imageStyle1}`)).css('height', '15.86%');
            $($(`#${imageStyle1}`)).css('width', '15.86%');
            $($(`#${imageStyle2}`)).css('display', '');
            $($(`#${imageStyle2}`)).css('top', '16.99%');
            $($(`#${imageStyle2}`)).css('left', '43.04%');
            $($(`#${imageStyle2}`)).css('height', '15.86%');
            $($(`#${imageStyle2}`)).css('width', '15.86%');
            let shirtImage1Style = "transform: rotate(-14deg); top: 16.99%; left: 14.72%; height: 15.86%; width: 15.86%;"
            let shirtImage2Style = "transform: initial; top: 16.99%; left: 43.04%; height: 15.86%; width: 15.86%;"
            applyShirtStyles(shirtImage1Style, shirtImage2Style)
        }
        else if (sku == 'GLOBAL-TEE-BC-3001'){
            $($(`#${imageStyle1}`)).css('display', '');
            $($(`#${imageStyle1}`)).css('transform', 'rotate(-14deg)');
            $($(`#${imageStyle1}`)).css('top', '16.99%');
            $($(`#${imageStyle1}`)).css('left', '14.72%');
            $($(`#${imageStyle1}`)).css('height', '15.86%');
            $($(`#${imageStyle1}`)).css('width', '15.86%');
            $($(`#${imageStyle2}`)).css('display', '');
            $($(`#${imageStyle2}`)).css('top', '16.99%');
            $($(`#${imageStyle2}`)).css('left', '43.04%');
            $($(`#${imageStyle2}`)).css('height', '15.86%');
            $($(`#${imageStyle2}`)).css('width', '15.86%');
            let shirtImage1Style = "transform: rotate(-14deg); top: 16.99%; left: 14.72%; height: 15.86%; width: 15.86%;"
            let shirtImage2Style = "transform: initial; top: 16.99%; left: 43.04%; height: 15.86%; width: 15.86%;"
            applyShirtStyles(shirtImage1Style, shirtImage2Style)
        }
        else if (sku == 'TEE-DT-11730'){
            $($(`#${imageStyle1}`)).css('display', '');
            $($(`#${imageStyle1}`)).css('transform', 'initial');
            $($(`#${imageStyle1}`)).css('top', '36.24%');
            $($(`#${imageStyle1}`)).css('left', '19.25%');
            $($(`#${imageStyle1}`)).css('height', '15.86%');
            $($(`#${imageStyle1}`)).css('width', '15.86%');
            $($(`#${imageStyle2}`)).css('display', '');
            $($(`#${imageStyle2}`)).css('top', '24.46%');
            $($(`#${imageStyle2}`)).css('left', '44.17%');
            $($(`#${imageStyle2}`)).css('height', '15.86%');
            $($(`#${imageStyle2}`)).css('width', '15.86%');
            let shirtImage1Style = "transform: initial; top: 36.24%; left: 19.25%; height: 15.86%; width: 15.86%;"
            let shirtImage2Style = "transform: initial; top: 24.46%; left: 44.17%; height: 15.86%; width: 15.86%;"
            applyShirtStyles(shirtImage1Style, shirtImage2Style)
        }
        // SWEATER
        else if (sku == "GLOBAL-SWEAT-AWD-JH030"){
            $($(`#${imageStyle1}`)).css('display', '');
            $($(`#${imageStyle1}`)).css('transform', 'initial');
            $($(`#${imageStyle2}`)).css('transform', 'initial');
            $($(`#${imageStyle1}`)).css('top', '20.39%');
            $($(`#${imageStyle1}`)).css('left', '26.73%');
            $($(`#${imageStyle1}`)).css('height', '16.99%');
            $($(`#${imageStyle1}`)).css('width', '16.99%');
            $($(`#${imageStyle2}`)).css('display', '');
            $($(`#${imageStyle2}`)).css('top', '20.39%');
            $($(`#${imageStyle2}`)).css('left', '26.73%');
            $($(`#${imageStyle2}`)).css('height', '16.99%');
            $($(`#${imageStyle2}`)).css('width', '16.99%');
            let shirtImage1Style = "transform: initial; top: 20.39%; left: 26.73%; height: 16.99%; width: 16.99%;"
            let shirtImage2Style = "transform: initial; top: 20.39%; left: 26.73%; height: 16.99%; width: 16.99%;"
            applyShirtStyles(shirtImage1Style, shirtImage2Style)
        }
        else if (sku == "GLOBAL-SWEAT-DT-97100"){
            $($(`#${imageStyle1}`)).css('display', '');
            $($(`#${imageStyle1}`)).css('transform', 'initial');
            $($(`#${imageStyle2}`)).css('transform', 'initial');
            $($(`#${imageStyle1}`)).css('top', '16.99%');
            $($(`#${imageStyle1}`)).css('left', '26.05%');
            $($(`#${imageStyle1}`)).css('height', '15.86%');
            $($(`#${imageStyle1}`)).css('width', '15.86%');
            $($(`#${imageStyle2}`)).css('display', '');
            $($(`#${imageStyle2}`)).css('top', '16.99%');
            $($(`#${imageStyle2}`)).css('left', '26.05%');
            $($(`#${imageStyle2}`)).css('height', '15.86%');
            $($(`#${imageStyle2}`)).css('width', '15.86%');
            let shirtImage1Style = "transform: initial; top: 16.99%; left: 26.05%; height: 15.86%; width: 15.86%;"
            let shirtImage2Style = "transform: initial; top: 16.99%; left: 26.05%; height: 15.86%; width: 15.86%;"
            applyShirtStyles(shirtImage1Style, shirtImage2Style)
        }
        
        else if (sku == "GLOBAL-SWEAT-DT-99100"){
            $($(`#${imageStyle1}`)).css('display', '');
            $($(`#${imageStyle1}`)).css('transform', 'initial');
            $($(`#${imageStyle2}`)).css('transform', 'initial');
            $($(`#${imageStyle1}`)).css('top', '15.86%');
            $($(`#${imageStyle1}`)).css('left', '26.73%');
            $($(`#${imageStyle1}`)).css('height', '15.86%');
            $($(`#${imageStyle1}`)).css('width', '15.86%');
            $($(`#${imageStyle2}`)).css('display', '');
            $($(`#${imageStyle2}`)).css('top', '15.86%');
            $($(`#${imageStyle2}`)).css('left', '26.73%');
            $($(`#${imageStyle2}`)).css('height', '15.86%');
            $($(`#${imageStyle2}`)).css('width', '15.86%');
            let shirtImage1Style = "transform: initial; top: 15.86%; left: 26.73%; height: 15.86%; width: 15.86%;"
            let shirtImage2Style = "transform: initial; top: 15.86%; left: 26.73%; height: 15.86%; width: 15.86%;"
            applyShirtStyles(shirtImage1Style, shirtImage2Style)
        }
        else if (sku == "GLOBAL-HOOD-AWD-JH001"){
            $($(`#${imageStyle1}`)).css('display', '');
            $($(`#${imageStyle1}`)).css('transform', 'initial');
            $($(`#${imageStyle1}`)).css('top', '19.25%');
            $($(`#${imageStyle1}`)).css('left', '14.72%');
            $($(`#${imageStyle1}`)).css('height', '13.59%');
            $($(`#${imageStyle1}`)).css('width', '13.59%');
            $($(`#${imageStyle2}`)).css('display', '');
            $($(`#${imageStyle2}`)).css('top', '31.71%');
            $($(`#${imageStyle2}`)).css('left', '41.9%');
            $($(`#${imageStyle2}`)).css('height', '13.59%');
            $($(`#${imageStyle2}`)).css('width', '13.59%');
            let shirtImage1Style = "transform: initial; top: 19.25%; left: 14.72%; height: 13.59%; width: 13.59%;"
            let shirtImage2Style = "transform: initial; top: 31.71%; left: 41.9%; height: 13.59%; width: 13.59%;"
            applyShirtStyles(shirtImage1Style, shirtImage2Style)
        }
        else if (sku == "GLOBAL-HOOD-AWD-JH050"){
            $($(`#${imageStyle1}`)).css('display', 'none');
            $($(`#${imageStyle2}`)).css('display', 'none');
            let shirtImage1Style = "display: none;"
            let shirtImage2Style = "display: none;"
            applyShirtStyles(shirtImage1Style, shirtImage2Style)
        }
        else if (sku == "GLOBAL-HOOD-DT-99200"){
            $($(`#${imageStyle1}`)).css('display', '');
            $($(`#${imageStyle1}`)).css('transform', 'initial');
            $($(`#${imageStyle2}`)).css('transform', 'initial');
            $($(`#${imageStyle1}`)).css('top', '26.05%');
            $($(`#${imageStyle1}`)).css('left', '28.31%');
            $($(`#${imageStyle1}`)).css('height', '13.59%');
            $($(`#${imageStyle1}`)).css('width', '13.59%');
            $($(`#${imageStyle2}`)).css('display', '');
            $($(`#${imageStyle2}`)).css('top', '26.05%');
            $($(`#${imageStyle2}`)).css('left', '28.31%');
            $($(`#${imageStyle2}`)).css('height', '13.59%');
            $($(`#${imageStyle2}`)).css('width', '13.59%');
            let shirtImage1Style = "transform: initial; top: 26.05%; left: 28.31%; height: 13.59%; width: 13.59%;"
            let shirtImage2Style = "transform: initial; top: 26.05%; left: 28.31%; height: 13.59%; width: 13.59%;"
            applyShirtStyles(shirtImage1Style, shirtImage2Style)
        }
        else if (sku == "GLOBAL-LS-TEE-BC-3501"){
            $($(`#${imageStyle1}`)).css('display', '');
            $($(`#${imageStyle1}`)).css('transform', 'initial');
            $($(`#${imageStyle2}`)).css('transform', 'initial');
            $($(`#${imageStyle1}`)).css('top', '16.99%');
            $($(`#${imageStyle1}`)).css('left', '25.37%');
            $($(`#${imageStyle1}`)).css('height', '13.59%');
            $($(`#${imageStyle1}`)).css('width', '13.59%');
            $($(`#${imageStyle2}`)).css('display', '');
            $($(`#${imageStyle2}`)).css('top', '16.99%');
            $($(`#${imageStyle2}`)).css('left', '25.37%');
            $($(`#${imageStyle2}`)).css('height', '13.59%');
            $($(`#${imageStyle2}`)).css('width', '13.59%');
            let shirtImage1Style = "transform: initial; top: 16.99%; left: 25.37%; height: 13.59%; width: 13.59%;"
            let shirtImage2Style = "transform: initial; top: 16.99%; left: 25.37%; height: 13.59%; width: 13.59%;"
            applyShirtStyles(shirtImage1Style, shirtImage2Style)
        }
        else if (sku == "GLOBAL-LS-TEE-GIL-2400"){
            $($(`#${imageStyle1}`)).css('display', '');
            $($(`#${imageStyle1}`)).css('transform', 'initial');
            $($(`#${imageStyle2}`)).css('transform', 'initial');
            $($(`#${imageStyle1}`)).css('top', '18.12%');
            $($(`#${imageStyle1}`)).css('left', '27.18%');
            $($(`#${imageStyle1}`)).css('height', '15.86%');
            $($(`#${imageStyle1}`)).css('width', '15.86%');
            $($(`#${imageStyle2}`)).css('display', '');
            $($(`#${imageStyle2}`)).css('top', '18.12%');
            $($(`#${imageStyle2}`)).css('left', '27.18%');
            $($(`#${imageStyle2}`)).css('height', '15.86%');
            $($(`#${imageStyle2}`)).css('width', '15.86%');
            let shirtImage1Style = "transform: initial; top: 18.12%; left: 27.18%; height: 15.86%; width: 15.86%;"
            let shirtImage2Style = "transform: initial; top: 18.12%; left: 27.18%; height: 15.86%; width: 15.86%;"
            applyShirtStyles(shirtImage1Style, shirtImage2Style)
        }
        // MENS TSHIRT ONE
        else if (sku == "GLOBAL-TEE-GIL-64000"){
            $($(`#${imageStyle1}`)).css('display', '');
            $($(`#${imageStyle1}`)).css('transform', 'initial');
            $($(`#${imageStyle2}`)).css('transform', 'initial');
            $($(`#${imageStyle1}`)).css('top', '16.31%');
            $($(`#${imageStyle1}`)).css('left', '24.24%');
            $($(`#${imageStyle1}`)).css('height', '15.86%');
            $($(`#${imageStyle1}`)).css('width', '15.86%');
            $($(`#${imageStyle2}`)).css('display', '');
            $($(`#${imageStyle2}`)).css('top', '16.31%');
            $($(`#${imageStyle2}`)).css('left', '24.24%');
            $($(`#${imageStyle2}`)).css('height', '15.86%');
            $($(`#${imageStyle2}`)).css('width', '15.86%');
            let shirtImage1Style = "transform: initial; top: 16.31%; left: 24.24%; height: 15.86%; width: 15.86%;"
            let shirtImage2Style = "transform: initial; top: 16.31%; left: 24.24%; height: 15.86%; width: 15.86%;"
            applyShirtStyles(shirtImage1Style, shirtImage2Style)
        }
        else if (sku == "GLOBAL-TEE-BC-3005"){
            $($(`#${imageStyle1}`)).css('display', '');
            $($(`#${imageStyle1}`)).css('transform', 'initial');
            $($(`#${imageStyle2}`)).css('transform', 'initial');
            $($(`#${imageStyle1}`)).css('top', '21.97%');
            $($(`#${imageStyle1}`)).css('left', '24.92%');
            $($(`#${imageStyle1}`)).css('height', '15.86%');
            $($(`#${imageStyle1}`)).css('width', '15.86%');
            $($(`#${imageStyle2}`)).css('display', '');
            $($(`#${imageStyle2}`)).css('top', '21.97%');
            $($(`#${imageStyle2}`)).css('left', '24.92%');
            $($(`#${imageStyle2}`)).css('height', '15.86%');
            $($(`#${imageStyle2}`)).css('width', '15.86%');
            let shirtImage1Style = "transform: initial; top: 21.97%; left: 24.92%; height: 15.86%; width: 15.86%;"
            let shirtImage2Style = "transform: initial; top: 21.97%; left: 24.92%; height: 15.86%; width: 15.86%;"
            applyShirtStyles(shirtImage1Style, shirtImage2Style)
        }
        else if (sku == "GLOBAL-TEE-GIL-64V00"){
            $($(`#${imageStyle1}`)).css('display', '');
            $($(`#${imageStyle1}`)).css('transform', 'initial');
            $($(`#${imageStyle2}`)).css('transform', 'initial');
            $($(`#${imageStyle1}`)).css('top', '18.12%');
            $($(`#${imageStyle1}`)).css('left', '27.18%');
            $($(`#${imageStyle1}`)).css('height', '15.86%');
            $($(`#${imageStyle1}`)).css('width', '15.86%');
            $($(`#${imageStyle2}`)).css('display', '');
            $($(`#${imageStyle2}`)).css('top', '18.12%');
            $($(`#${imageStyle2}`)).css('left', '27.18%');
            $($(`#${imageStyle2}`)).css('height', '15.86%');
            $($(`#${imageStyle2}`)).css('width', '15.86%');
            let shirtImage1Style = "transform: initial; top: 18.12%; left: 27.18%; height: 15.86%; width: 15.86%;"
            let shirtImage2Style = "transform: initial; top: 18.12%; left: 27.18%; height: 15.86%; width: 15.86%;"
            applyShirtStyles(shirtImage1Style, shirtImage2Style)
        }
        else if (sku == "TEE-BC-3006"){
            $($(`#${imageStyle1}`)).css('display', '');
            $($(`#${imageStyle1}`)).css('transform', 'initial');
            $($(`#${imageStyle2}`)).css('transform', 'initial');
            $($(`#${imageStyle1}`)).css('top', '16.99%');
            $($(`#${imageStyle1}`)).css('left', '26.05%');
            $($(`#${imageStyle1}`)).css('height', '15.86%');
            $($(`#${imageStyle1}`)).css('width', '15.86%');
            $($(`#${imageStyle2}`)).css('display', '');
            $($(`#${imageStyle2}`)).css('top', '16.99%');
            $($(`#${imageStyle2}`)).css('left', '26.05%');
            $($(`#${imageStyle2}`)).css('height', '15.86%');
            $($(`#${imageStyle2}`)).css('width', '15.86%');
            let shirtImage1Style = "transform: initial; top: 16.99%; left: 26.05%; height: 15.86%; width: 15.86%;"
            let shirtImage2Style = "transform: initial; top: 16.99%; left: 26.05%; height: 15.86%; width: 15.86%;"
            applyShirtStyles(shirtImage1Style, shirtImage2Style)
        }
        else if (sku == "TEE-AS-5001"){
            $($(`#${imageStyle1}`)).css('display', '');
            $($(`#${imageStyle1}`)).css('transform', 'initial');
            $($(`#${imageStyle2}`)).css('transform', 'initial');
            $($(`#${imageStyle1}`)).css('top', '19.25%');
            $($(`#${imageStyle1}`)).css('left', '26.73%');
            $($(`#${imageStyle1}`)).css('height', '16.99%');
            $($(`#${imageStyle1}`)).css('width', '16.99%');
            $($(`#${imageStyle2}`)).css('display', '');
            $($(`#${imageStyle2}`)).css('top', '19.25%');
            $($(`#${imageStyle2}`)).css('left', '26.73%');
            $($(`#${imageStyle2}`)).css('height', '16.99%');
            $($(`#${imageStyle2}`)).css('width', '16.99%');
            let shirtImage1Style = "transform: initial; top: 19.25%; left: 26.73%; height: 16.99%; width: 16.99%;"
            let shirtImage2Style = "transform: initial; top: 19.25%; left: 26.73%; height: 16.99%; width: 16.99%;"
            applyShirtStyles(shirtImage1Style, shirtImage2Style)
        }
        // MENS TANKTOP
        else if (sku == "TT-GIL-64200"){
            $($(`#${imageStyle1}`)).css('display', '');
            $($(`#${imageStyle1}`)).css('transform', 'initial');
            $($(`#${imageStyle2}`)).css('transform', 'initial');
            $($(`#${imageStyle1}`)).css('top', '20.39%');
            $($(`#${imageStyle1}`)).css('left', '26.05%');
            $($(`#${imageStyle1}`)).css('height', '16.99%');
            $($(`#${imageStyle1}`)).css('width', '16.99%');
            $($(`#${imageStyle2}`)).css('display', '');
            $($(`#${imageStyle2}`)).css('top', '20.39%');
            $($(`#${imageStyle2}`)).css('left', '26.05%');
            $($(`#${imageStyle2}`)).css('height', '16.99%');
            $($(`#${imageStyle2}`)).css('width', '16.99%');
            let shirtImage1Style = "transform: initial; top: 20.39%; left: 26.05%; height: 16.99%; width: 16.99%;"
            let shirtImage2Style = "transform: initial; top: 20.39%; left: 26.05%; height: 16.99%; width: 16.99%;"
            applyShirtStyles(shirtImage1Style, shirtImage2Style)
        }
        // WOMENS T-Shirts FIRST ONE
        else if (sku == "GLOBAL-TEE-GIL-64000L"){
            $($(`#${imageStyle1}`)).css('display', '');
            $($(`#${imageStyle1}`)).css('transform', 'initial');
            $($(`#${imageStyle2}`)).css('transform', 'initial');
            $($(`#${imageStyle1}`)).css('top', '19.25%');
            $($(`#${imageStyle1}`)).css('left', '27.18%');
            $($(`#${imageStyle1}`)).css('height', '15.86%');
            $($(`#${imageStyle1}`)).css('width', '15.86%');
            $($(`#${imageStyle2}`)).css('display', '');
            $($(`#${imageStyle2}`)).css('top', '19.25%');
            $($(`#${imageStyle2}`)).css('left', '27.18%');
            $($(`#${imageStyle2}`)).css('height', '15.86%');
            $($(`#${imageStyle2}`)).css('width', '15.86%');
            let shirtImage1Style = "transform: initial; top: 19.25%; left: 27.18%; height: 15.86%; width: 15.86%;"
            let shirtImage2Style = "transform: initial; top: 19.25%; left: 27.18%; height: 15.86%; width: 15.86%;"
            applyShirtStyles(shirtImage1Style, shirtImage2Style)
        }
        else if (sku == "GLOBAL-TEE-BC-6004"){
            $($(`#${imageStyle1}`)).css('display', '');
            $($(`#${imageStyle1}`)).css('transform', 'initial');
            $($(`#${imageStyle2}`)).css('transform', 'initial');
            $($(`#${imageStyle1}`)).css('top', '18.12%');
            $($(`#${imageStyle1}`)).css('left', '25.37%');
            $($(`#${imageStyle1}`)).css('height', '15.86%');
            $($(`#${imageStyle1}`)).css('width', '15.86%');
            $($(`#${imageStyle2}`)).css('display', '');
            $($(`#${imageStyle2}`)).css('top', '18.12%');
            $($(`#${imageStyle2}`)).css('left', '25.37%');
            $($(`#${imageStyle2}`)).css('height', '15.86%');
            $($(`#${imageStyle2}`)).css('width', '15.86%');
            let shirtImage1Style = "transform: initial; top: 18.12%; left: 25.37%; height: 15.86%; width: 15.86%;"
            let shirtImage2Style = "transform: initial; top: 18.12%; left: 25.37%; height: 15.86%; width: 15.86%;"
            applyShirtStyles(shirtImage1Style, shirtImage2Style)
        }
        else if (sku == "GLOBAL-TEE-BC-6035"){
            $($(`#${imageStyle1}`)).css('display', '');
            $($(`#${imageStyle1}`)).css('transform', 'initial');
            $($(`#${imageStyle2}`)).css('transform', 'initial');
            $($(`#${imageStyle1}`)).css('top', '26.05%');
            $($(`#${imageStyle1}`)).css('left', '24.92%');
            $($(`#${imageStyle1}`)).css('height', '15.86%');
            $($(`#${imageStyle1}`)).css('width', '15.86%');
            $($(`#${imageStyle2}`)).css('display', '');
            $($(`#${imageStyle2}`)).css('top', '26.05%');
            $($(`#${imageStyle2}`)).css('left', '24.92%');
            $($(`#${imageStyle2}`)).css('height', '15.86%');
            $($(`#${imageStyle2}`)).css('width', '15.86%');
            let shirtImage1Style = "transform: initial; top: 26.05%; left: 24.92%; height: 15.86%; width: 15.86%;"
            let shirtImage2Style = "transform: initial; top: 26.05%; left: 24.92%; height: 15.86%; width: 15.86%;"
            applyShirtStyles(shirtImage1Style, shirtImage2Style)
        }
        else if (sku == "TEE-AS-4008"){
            $($(`#${imageStyle1}`)).css('display', '');
            $($(`#${imageStyle1}`)).css('transform', 'initial');
            $($(`#${imageStyle2}`)).css('transform', 'initial');
            $($(`#${imageStyle1}`)).css('top', '20.39%');
            $($(`#${imageStyle1}`)).css('left', '27.18%');
            $($(`#${imageStyle1}`)).css('height', '15.86%');
            $($(`#${imageStyle1}`)).css('width', '15.86%');
            $($(`#${imageStyle2}`)).css('display', '');
            $($(`#${imageStyle2}`)).css('top', '20.39%');
            $($(`#${imageStyle2}`)).css('left', '27.18%');
            $($(`#${imageStyle2}`)).css('height', '15.86%');
            $($(`#${imageStyle2}`)).css('width', '15.86%');
            let shirtImage1Style = "transform: initial; top: 20.39%; left: 27.18%; height: 15.86%; width: 15.86%;"
            let shirtImage2Style = "transform: initial; top: 20.39%; left: 27.18%; height: 15.86%; width: 15.86%;"
            applyShirtStyles(shirtImage1Style, shirtImage2Style)
        }
        // Stella Jazzer
        else if (sku == "TEE-SS-STTW039"){
            $($(`#${imageStyle1}`)).css('display', '');
            $($(`#${imageStyle1}`)).css('transform', 'initial');
            $($(`#${imageStyle2}`)).css('transform', 'initial');
            $($(`#${imageStyle1}`)).css('top', '22.65%');
            $($(`#${imageStyle1}`)).css('left', '26.73%');
            $($(`#${imageStyle1}`)).css('height', '15.86%');
            $($(`#${imageStyle1}`)).css('width', '15.86%');
            $($(`#${imageStyle2}`)).css('display', '');
            $($(`#${imageStyle2}`)).css('top', '22.65%');
            $($(`#${imageStyle2}`)).css('left', '26.73%');
            $($(`#${imageStyle2}`)).css('height', '15.86%');
            $($(`#${imageStyle2}`)).css('width', '15.86%');
            let shirtImage1Style = "transform: initial; top: 22.65%; left: 26.73%; height: 15.86%; width: 15.86%;"
            let shirtImage2Style = "transform: initial; top: 22.65%; left: 26.73%; height: 15.86%; width: 15.86%;"
            applyShirtStyles(shirtImage1Style, shirtImage2Style)
        }
        else if (sku == "TEE-SS-STTW023"){
            $($(`#${imageStyle1}`)).css('display', '');
            $($(`#${imageStyle1}`)).css('transform', 'initial');
            $($(`#${imageStyle2}`)).css('transform', 'initial');
            $($(`#${imageStyle1}`)).css('top', '33.98%');
            $($(`#${imageStyle1}`)).css('left', '26.05%');
            $($(`#${imageStyle1}`)).css('height', '15.86%');
            $($(`#${imageStyle1}`)).css('width', '15.86%');
            $($(`#${imageStyle2}`)).css('display', '');
            $($(`#${imageStyle2}`)).css('top', '33.98%');
            $($(`#${imageStyle2}`)).css('left', '26.05%');
            $($(`#${imageStyle2}`)).css('height', '15.86%');
            $($(`#${imageStyle2}`)).css('width', '15.86%');
            let shirtImage1Style = "transform: initial; top: 33.98%; left: 26.05%; height: 15.86%; width: 15.86%;"
            let shirtImage2Style = "transform: initial; top: 33.98%; left: 26.05%; height: 15.86%; width: 15.86%;"
            applyShirtStyles(shirtImage1Style, shirtImage2Style)
        }
        else if (sku == "TEE-SS-STTW036"){
            $($(`#${imageStyle1}`)).css('display', '');
            $($(`#${imageStyle1}`)).css('transform', 'initial');
            $($(`#${imageStyle2}`)).css('transform', 'initial');
            $($(`#${imageStyle1}`)).css('top', '35.11%');
            $($(`#${imageStyle1}`)).css('left', '27.18%');
            $($(`#${imageStyle1}`)).css('height', '15.86%');
            $($(`#${imageStyle1}`)).css('width', '15.86%');
            $($(`#${imageStyle2}`)).css('display', '');
            $($(`#${imageStyle2}`)).css('top', '35.11%');
            $($(`#${imageStyle2}`)).css('left', '27.18%');
            $($(`#${imageStyle2}`)).css('height', '15.86%');
            $($(`#${imageStyle2}`)).css('width', '15.86%');
            let shirtImage1Style = "transform: initial; top: 35.11%; left: 27.18%; height: 15.86%; width: 15.86%;"
            let shirtImage2Style = "transform: initial; top: 35.11%; left: 27.18%; height: 15.86%; width: 15.86%;"
            applyShirtStyles(shirtImage1Style, shirtImage2Style)
        }
        // FITTED
        else if (sku == "TEE-SS-STTW032"){
            $($(`#${imageStyle1}`)).css('display', '');
            $($(`#${imageStyle1}`)).css('transform', 'initial');
            $($(`#${imageStyle2}`)).css('transform', 'initial');
            $($(`#${imageStyle1}`)).css('top', '28.31%');
            $($(`#${imageStyle1}`)).css('left', '26.73%');
            $($(`#${imageStyle1}`)).css('height', '13.59%');
            $($(`#${imageStyle1}`)).css('width', '13.59%');
            $($(`#${imageStyle2}`)).css('display', '');
            $($(`#${imageStyle2}`)).css('top', '28.31%');
            $($(`#${imageStyle2}`)).css('left', '26.73%');
            $($(`#${imageStyle2}`)).css('height', '13.59%');
            $($(`#${imageStyle2}`)).css('width', '13.59%');
            let shirtImage1Style = "transform: initial; top: 28.31%; left: 26.73%; height: 13.59%; width: 13.59%;"
            let shirtImage2Style = "transform: initial; top: 28.31%; left: 26.73%; height: 13.59%; width: 13.59%;"
            applyShirtStyles(shirtImage1Style, shirtImage2Style)
        }
        else if (sku == "TEE-SS-STTW112"){
            $($(`#${imageStyle1}`)).css('display', '');
            $($(`#${imageStyle1}`)).css('transform', 'initial');
            $($(`#${imageStyle2}`)).css('transform', 'initial');
            $($(`#${imageStyle1}`)).css('top', '38.51%');
            $($(`#${imageStyle1}`)).css('left', '28.99%');
            $($(`#${imageStyle1}`)).css('height', '15.86%');
            $($(`#${imageStyle1}`)).css('width', '15.86%');
            $($(`#${imageStyle2}`)).css('display', '');
            $($(`#${imageStyle2}`)).css('top', '38.51%');
            $($(`#${imageStyle2}`)).css('left', '28.99%');
            $($(`#${imageStyle2}`)).css('height', '15.86%');
            $($(`#${imageStyle2}`)).css('width', '15.86%');
            let shirtImage1Style = "transform: initial; top: 38.51%; left: 28.99%; height: 15.86%; width: 15.86%;"
            let shirtImage2Style = "transform: initial; top: 38.51%; left: 28.99%; height: 15.86%; width: 15.86%;"
            applyShirtStyles(shirtImage1Style, shirtImage2Style)
        }
        // WOMENS TANKTOP
        else if (sku == "TT-SS-STTW038"){
            $($(`#${imageStyle1}`)).css('display', '');
            $($(`#${imageStyle1}`)).css('transform', 'initial');
            $($(`#${imageStyle2}`)).css('transform', 'initial');
            $($(`#${imageStyle1}`)).css('top', '20.39%');
            $($(`#${imageStyle1}`)).css('left', '27.41%');
            $($(`#${imageStyle1}`)).css('height', '11.33%');
            $($(`#${imageStyle1}`)).css('width', '11.33%');
            $($(`#${imageStyle2}`)).css('display', '');
            $($(`#${imageStyle2}`)).css('top', '20.39%');
            $($(`#${imageStyle2}`)).css('left', '27.41%');
            $($(`#${imageStyle2}`)).css('height', '11.33%');
            $($(`#${imageStyle2}`)).css('width', '11.33%');
            let shirtImage1Style = "transform: initial; top: 20.39%; left: 27.41%; height: 11.33%; width: 11.33%;"
            let shirtImage2Style = "transform: initial; top: 20.39%; left: 27.41%; height: 11.33%; width: 11.33%;"
            applyShirtStyles(shirtImage1Style, shirtImage2Style)
        }
        else if (sku == "HOOD-AWD-JH001F"){
            $($(`#${imageStyle1}`)).css('display', '');
            $($(`#${imageStyle1}`)).css('transform', 'initial');
            $($(`#${imageStyle2}`)).css('transform', 'initial');
            $($(`#${imageStyle1}`)).css('top', '19.25%');
            $($(`#${imageStyle1}`)).css('left', '26.73%');
            $($(`#${imageStyle1}`)).css('height', '16.99%');
            $($(`#${imageStyle1}`)).css('width', '16.99%');
            $($(`#${imageStyle2}`)).css('display', '');
            $($(`#${imageStyle2}`)).css('top', '19.25%');
            $($(`#${imageStyle2}`)).css('left', '26.73%');
            $($(`#${imageStyle2}`)).css('height', '16.99%');
            $($(`#${imageStyle2}`)).css('width', '16.99%');
            let shirtImage1Style = "transform: initial; top: 19.25%; left: 26.73%; height: 16.99%; width: 16.99%;"
            let shirtImage2Style = "transform: initial; top: 19.25%; left: 26.73%; height: 16.99%; width: 16.99%;"
            applyShirtStyles(shirtImage1Style, shirtImage2Style)
        }
        // Kids Sweatshirt
        else if (sku == "A-KS-JH030B"){
            $($(`#${imageStyle1}`)).css('display', '');
            $($(`#${imageStyle1}`)).css('transform', 'initial');
            $($(`#${imageStyle2}`)).css('transform', 'initial');
            $($(`#${imageStyle1}`)).css('top', '19.25%');
            $($(`#${imageStyle1}`)).css('left', '23.78%');
            $($(`#${imageStyle1}`)).css('height', '20.39%');
            $($(`#${imageStyle1}`)).css('width', '20.39%');
            $($(`#${imageStyle2}`)).css('display', '');
            $($(`#${imageStyle2}`)).css('top', '19.25%');
            $($(`#${imageStyle2}`)).css('left', '23.78%');
            $($(`#${imageStyle2}`)).css('height', '20.39%');
            $($(`#${imageStyle2}`)).css('width', '20.39%');
            let shirtImage1Style = "transform: initial; top: 19.25%; left: 23.78%; height: 20.39%; width: 20.39%;"
            let shirtImage2Style = "transform: initial; top: 19.25%; left: 23.78%; height: 20.39%; width: 20.39%;"
            applyShirtStyles(shirtImage1Style, shirtImage2Style)
        }
        else if (sku == "A-KH-JH001B"){
            $($(`#${imageStyle1}`)).css('display', '');
            $($(`#${imageStyle1}`)).css('transform', 'initial');
            $($(`#${imageStyle2}`)).css('transform', 'initial');
            $($(`#${imageStyle1}`)).css('top', '19.25%');
            $($(`#${imageStyle1}`)).css('left', '24.46%');
            $($(`#${imageStyle1}`)).css('height', '20.39%');
            $($(`#${imageStyle1}`)).css('width', '20.39%');
            $($(`#${imageStyle2}`)).css('display', '');
            $($(`#${imageStyle2}`)).css('top', '19.25%');
            $($(`#${imageStyle2}`)).css('left', '24.46%');
            $($(`#${imageStyle2}`)).css('height', '20.39%');
            $($(`#${imageStyle2}`)).css('width', '20.39%');
            let shirtImage1Style = "transform: initial; top: 19.25%; left: 24.46%; height: 20.39%; width: 20.39%;"
            let shirtImage2Style = "transform: initial; top: 19.25%; left: 24.46%; height: 20.39%; width: 20.39%;"
            applyShirtStyles(shirtImage1Style, shirtImage2Style)
        }
        /*
        // Kids T-Shirts
        else if (sku == "GLOBAL-TEE-RS-3321"){
            $($(`#${imageStyle1}`)).css('display', '');
            $($(`#${imageStyle1}`)).css('transform', 'initial');
            $($(`#${imageStyle2}`)).css('transform', 'initial');
            $($(`#${imageStyle1}`)).css('top', '31.71%');
            $($(`#${imageStyle1}`)).css('left', '24.46%');
            $($(`#${imageStyle1}`)).css('height', '18.12%');
            $($(`#${imageStyle1}`)).css('width', '18.12%');
            $($(`#${imageStyle2}`)).css('display', 'none');
            $($(`#${imageStyle2}`)).css('top', '31.71%');
            $($(`#${imageStyle2}`)).css('left', '24.46%');
            $($(`#${imageStyle2}`)).css('height', '18.12%');
            $($(`#${imageStyle2}`)).css('width', '18.12%');
            let shirtImage1Style = "transform: initial; top: 31.71%; left: 24.46%; height: 18.12%; width: 18.12%;"
            let shirtImage2Style = "transform: initial; top: 31.71%; left: 24.46%; height: 18.12%; width: 18.12%;"
            applyShirtStyles(shirtImage1Style, shirtImage2Style)
        }
        else if (sku == "GLOBAL-TEE-LAT-6101"){
            $($(`#${imageStyle1}`)).css('display', '');
            $($(`#${imageStyle1}`)).css('transform', 'initial');
            $($(`#${imageStyle2}`)).css('transform', 'initial');
            $($(`#${imageStyle1}`)).css('top', '20.39%');
            $($(`#${imageStyle1}`)).css('left', '23.33%');
            $($(`#${imageStyle1}`)).css('height', '21.52%');
            $($(`#${imageStyle1}`)).css('width', '21.52%');
            $($(`#${imageStyle2}`)).css('display', '');
            $($(`#${imageStyle2}`)).css('top', '20.39%');
            $($(`#${imageStyle2}`)).css('left', '23.33%');
            $($(`#${imageStyle2}`)).css('height', '21.52%');
            $($(`#${imageStyle2}`)).css('width', '21.52%');
            let shirtImage1Style = "transform: initial; top: 20.39%; left: 23.33%; height: 21.52%; width: 21.52%;"
            let shirtImage2Style = "transform: initial; top: 20.39%; left: 23.33%; height: 21.52%; width: 21.52%;"
            applyShirtStyles(shirtImage1Style, shirtImage2Style)
        }
        */
        else if (sku == "TEE-GIL-64000B"){
            $($(`#${imageStyle1}`)).css('display', '');
            $($(`#${imageStyle1}`)).css('transform', 'initial');
            $($(`#${imageStyle2}`)).css('transform', 'initial');
            $($(`#${imageStyle1}`)).css('top', '16.99%');
            $($(`#${imageStyle1}`)).css('left', '24.24%');
            $($(`#${imageStyle1}`)).css('height', '19.25%');
            $($(`#${imageStyle1}`)).css('width', '19.25%');
            $($(`#${imageStyle2}`)).css('display', '');
            $($(`#${imageStyle2}`)).css('top', '16.99%');
            $($(`#${imageStyle2}`)).css('left', '24.24%');
            $($(`#${imageStyle2}`)).css('height', '19.25%');
            $($(`#${imageStyle2}`)).css('width', '19.25%');
            let shirtImage1Style = "transform: initial; top: 16.99%; left: 24.24%; height: 19.25%; width: 19.25%;"
            let shirtImage2Style = "transform: initial; top: 16.99%; left: 24.24%; height: 19.25%; width: 19.25%;"
            applyShirtStyles(shirtImage1Style, shirtImage2Style)
        }
        // BABY BODYSUITS
        else if (sku == "GLOBAL-BB-RS-4424"){
            $($(`#${imageStyle1}`)).css('display', '');
            $($(`#${imageStyle1}`)).css('transform', 'initial');
            $($(`#${imageStyle2}`)).css('transform', 'initial');
            $($(`#${imageStyle1}`)).css('top', '15.86%');
            $($(`#${imageStyle1}`)).css('left', '21.52%');
            $($(`#${imageStyle1}`)).css('height', '24.92%');
            $($(`#${imageStyle1}`)).css('width', '24.92%');
            $($(`#${imageStyle2}`)).css('display', '');
            $($(`#${imageStyle2}`)).css('top', '15.86%');
            $($(`#${imageStyle2}`)).css('left', '21.52%');
            $($(`#${imageStyle2}`)).css('height', '24.92%');
            $($(`#${imageStyle2}`)).css('width', '24.92%');
            let shirtImage1Style = "transform: initial; top: 15.86%; left: 21.52%; height: 24.92%; width: 24.92%;"
            let shirtImage2Style = "transform: initial; top: 15.86%; left: 21.52%; height: 24.92%; width: 24.92%;"
            applyShirtStyles(shirtImage1Style, shirtImage2Style)
        }
        else if (sku == "GLOBAL-BB-RS-4411"){
            $($(`#${imageStyle1}`)).css('display', '');
            $($(`#${imageStyle1}`)).css('transform', 'initial');
            $($(`#${imageStyle2}`)).css('transform', 'initial');
            $($(`#${imageStyle1}`)).css('top', '16.99%');
            $($(`#${imageStyle1}`)).css('left', '23.78%');
            $($(`#${imageStyle1}`)).css('height', '21.52%');
            $($(`#${imageStyle1}`)).css('width', '21.52%');
            $($(`#${imageStyle2}`)).css('display', '');
            $($(`#${imageStyle2}`)).css('top', '16.99%');
            $($(`#${imageStyle2}`)).css('left', '23.78%');
            $($(`#${imageStyle2}`)).css('height', '21.52%');
            $($(`#${imageStyle2}`)).css('width', '21.52%');
            let shirtImage1Style = "transform: initial; top: 16.99%; left: 23.78%; height: 21.52%; width: 21.52%;"
            let shirtImage2Style = "transform: initial; top: 16.99%; left: 23.78%; height: 21.52%; width: 21.52%;"
            applyShirtStyles(shirtImage1Style, shirtImage2Style)
        }
        else if (sku == "GLOBAL-TEE-RS-3322"){
            $($(`#${imageStyle1}`)).css('display', '');
            $($(`#${imageStyle1}`)).css('transform', 'initial');
            $($(`#${imageStyle2}`)).css('transform', 'initial');
            $($(`#${imageStyle1}`)).css('top', '21.52%');
            $($(`#${imageStyle1}`)).css('left', '21.52%');
            $($(`#${imageStyle1}`)).css('height', '23.78%');
            $($(`#${imageStyle1}`)).css('width', '23.78%');
            $($(`#${imageStyle2}`)).css('display', '');
            $($(`#${imageStyle2}`)).css('top', '21.52%');
            $($(`#${imageStyle2}`)).css('left', '21.52%');
            $($(`#${imageStyle2}`)).css('height', '23.78%');
            $($(`#${imageStyle2}`)).css('width', '23.78%');
            let shirtImage1Style = "transform: initial; top: 21.52%; left: 21.52%; height: 23.78%; width: 23.78%;"
            let shirtImage2Style = "transform: initial; top: 21.52%; left: 21.52%; height: 23.78%; width: 23.78%;"
            applyShirtStyles(shirtImage1Style, shirtImage2Style)
        }
    } else {
        if (sku == 'Item') {
            $($(`#${imageStyle1}`)).css('display', '');
            $($(`#${imageStyle1}`)).css('transform', 'rotate(-14deg)');
            $($(`#${imageStyle1}`)).css('top', '16.99%');
            $($(`#${imageStyle1}`)).css('left', '16.99%');
            $($(`#${imageStyle1}`)).css('height', '11.33%');
            $($(`#${imageStyle1}`)).css('width', '11.33%');
            $($(`#${imageStyle2}`)).css('display', '');
            $($(`#${imageStyle2}`)).css('top', '16.99%');
            $($(`#${imageStyle2}`)).css('left', '45.3%');
            $($(`#${imageStyle2}`)).css('height', '11.33%');
            $($(`#${imageStyle2}`)).css('width', '11.33%');
            let shirtImage1Style = "transform: rotate(-14deg); top: 16.99%; left: 16.99%; height: 11.33%; width: 11.33%;"
            let shirtImage2Style = "transform: initial; top: 16.99%; left: 45.3%; height: 11.33%; width: 11.33%;"
            applyShirtStyles(shirtImage1Style, shirtImage2Style)
        }
        
        //Baby Clothing
        else if (sku == "GLOBAL-BB-RS-4411"){
            $($(`#${imageStyle1}`)).css('display', '');
            $($(`#${imageStyle1}`)).css('transform', 'initial');
            $($(`#${imageStyle2}`)).css('transform', 'initial');
            $($(`#${imageStyle1}`)).css('top', '29.9%');
            $($(`#${imageStyle1}`)).css('left', '39.41%');
            $($(`#${imageStyle1}`)).css('height', '18.35%');
            $($(`#${imageStyle1}`)).css('width', '18.35%');
            $($(`#${imageStyle2}`)).css('display', '');
            $($(`#${imageStyle2}`)).css('top', '29.9%');
            $($(`#${imageStyle2}`)).css('left', '39.41%');
            $($(`#${imageStyle2}`)).css('height', '18.35%');
            $($(`#${imageStyle2}`)).css('width', '18.35%');
            let shirtImage1Style = "transform: initial; top: 29.9%; left: 39.41%; height: 18.35%; width: 18.35%;"
            let shirtImage2Style = "transform: initial; top: 29.9%; left: 39.41%; height: 18.35%; width: 18.35%;"
            applyShirtStyles(shirtImage1Style, shirtImage2Style)
        }
        else if (sku == "GLOBAL-TEE-RS-3322"){
            $($(`#${imageStyle1}`)).css('display', '');
            $($(`#${imageStyle1}`)).css('transform', 'rotate(-1deg)');
            $($(`#${imageStyle2}`)).css('transform', 'rotate(-1deg)');
            $($(`#${imageStyle1}`)).css('top', '31.71%');
            $($(`#${imageStyle1}`)).css('left', '41%');
            $($(`#${imageStyle1}`)).css('height', '23.78%');
            $($(`#${imageStyle1}`)).css('width', '23.78%');
            $($(`#${imageStyle2}`)).css('display', '');
            $($(`#${imageStyle2}`)).css('top', '31.71%');
            $($(`#${imageStyle2}`)).css('left', '41%');
            $($(`#${imageStyle2}`)).css('height', '23.78%');
            $($(`#${imageStyle2}`)).css('width', '23.78%');
            let shirtImage1Style = "transform: rotate(-1deg); top: 31.71%; left: 41%; height: 23.78%; width: 23.78%;"
            let shirtImage2Style = "transform: rotate(-1deg); top: 31.71%; left: 41%; height: 23.78%; width: 23.78%;"
            applyShirtStyles(shirtImage1Style, shirtImage2Style)
        }
        //Kid's Clothing
        else if (sku == "GLOBAL-HOOD-GIL-18500B"){
            $($(`#${imageStyle1}`)).css('display', '');
            $($(`#${imageStyle1}`)).css('transform', 'rotate(-1deg)');
            $($(`#${imageStyle2}`)).css('transform', 'rotate(-1deg)');
            $($(`#${imageStyle1}`)).css('top', '27.18%');
            $($(`#${imageStyle1}`)).css('left', '40.54%');
            $($(`#${imageStyle1}`)).css('height', '17.89%');
            $($(`#${imageStyle1}`)).css('width', '17.89%');
            $($(`#${imageStyle2}`)).css('display', '');
            $($(`#${imageStyle2}`)).css('top', '27.18%');
            $($(`#${imageStyle2}`)).css('left', '40.54%');
            $($(`#${imageStyle2}`)).css('height', '17.89%');
            $($(`#${imageStyle2}`)).css('width', '17.89%');
            let shirtImage1Style = "transform: rotate(-1deg); top: 27.18%; left: 40.54%; height: 17.89%; width: 17.89%;"
            let shirtImage2Style = "transform: rotate(-1deg); top: 27.18%; left: 40.54%; height: 17.89%; width: 17.89%;"
            applyShirtStyles(shirtImage1Style, shirtImage2Style)
        }
        else if (sku == "GLOBAL-HOOD-GIL-18600B"){
            $($(`#${imageStyle1}`)).css('display', '');
            $($(`#${imageStyle1}`)).css('transform', 'rotate(-3deg)');
            $($(`#${imageStyle2}`)).css('transform', 'rotate(-3deg)');
            $($(`#${imageStyle1}`)).css('top', '33.52%');
            $($(`#${imageStyle1}`)).css('left', '37.37%');
            $($(`#${imageStyle1}`)).css('height', '18.12%');
            $($(`#${imageStyle1}`)).css('width', '18.12%');
            $($(`#${imageStyle2}`)).css('display', '');
            $($(`#${imageStyle2}`)).css('top', '33.52%');
            $($(`#${imageStyle2}`)).css('left', '37.37%');
            $($(`#${imageStyle2}`)).css('height', '18.12%');
            $($(`#${imageStyle2}`)).css('width', '18.12%');
            let shirtImage1Style = "transform: rotate(-3deg); top: 33.52%; left: 37.37%; height: 18.12%; width: 18.12%;"
            let shirtImage2Style = "transform: rotate(-3deg); top: 33.52%; left: 37.37%; height: 18.12%; width: 18.12%;"
            applyShirtStyles(shirtImage1Style, shirtImage2Style)
        }
        else if (sku == "HOOD-AWD-JH001B"){
            $($(`#${imageStyle1}`)).css('display', '');
            $($(`#${imageStyle1}`)).css('transform', 'rotate(-2deg)');
            $($(`#${imageStyle2}`)).css('transform', 'rotate(-2deg)');
            $($(`#${imageStyle1}`)).css('top', '26.05%');
            $($(`#${imageStyle1}`)).css('left', '41.68%');
            $($(`#${imageStyle1}`)).css('height', '18.57%');
            $($(`#${imageStyle1}`)).css('width', '18.57%');
            $($(`#${imageStyle2}`)).css('display', '');
            $($(`#${imageStyle2}`)).css('top', '26.05%');
            $($(`#${imageStyle2}`)).css('left', '41.68%');
            $($(`#${imageStyle2}`)).css('height', '18.57%');
            $($(`#${imageStyle2}`)).css('width', '18.57%');
            let shirtImage1Style = "transform: rotate(-2deg); top: 26.05%; left: 41.68%; height: 18.57%; width: 18.57%;"
            let shirtImage2Style = "transform: rotate(-2deg); top: 26.05%; left: 41.68%; height: 18.57%; width: 18.57%;"
            applyShirtStyles(shirtImage1Style, shirtImage2Style)
        }
        else if (sku == "HOOD-SS-STSK911"){
            $($(`#${imageStyle1}`)).css('display', '');
            $($(`#${imageStyle1}`)).css('transform', 'initial');
            $($(`#${imageStyle2}`)).css('transform', 'initial');
            $($(`#${imageStyle1}`)).css('top', '29.45%');
            $($(`#${imageStyle1}`)).css('left', '37.15%');
            $($(`#${imageStyle1}`)).css('height', '19.25%');
            $($(`#${imageStyle1}`)).css('width', '19.25%');
            $($(`#${imageStyle2}`)).css('display', '');
            $($(`#${imageStyle2}`)).css('top', '29.45%');
            $($(`#${imageStyle2}`)).css('left', '37.15%');
            $($(`#${imageStyle2}`)).css('height', '19.25%');
            $($(`#${imageStyle2}`)).css('width', '19.25%');
            let shirtImage1Style = "transform: initial; top: 29.45%; left: 37.15%; height: 19.25%; width: 19.25%;"
            let shirtImage2Style = "transform: initial; top: 29.45%; left: 37.15%; height: 19.25%; width: 19.25%;"
            applyShirtStyles(shirtImage1Style, shirtImage2Style)
        }
        else if (sku == "GLOBAL-SWEAT-GIL-18000B"){
            $($(`#${imageStyle1}`)).css('display', '');
            $($(`#${imageStyle1}`)).css('transform', 'initial');
            $($(`#${imageStyle2}`)).css('transform', 'initial');
            $($(`#${imageStyle1}`)).css('top', '43.49%');
            $($(`#${imageStyle1}`)).css('left', '40.77%');
            $($(`#${imageStyle1}`)).css('height', '14.04%');
            $($(`#${imageStyle1}`)).css('width', '14.04%');
            $($(`#${imageStyle2}`)).css('display', '');
            $($(`#${imageStyle2}`)).css('top', '43.49%');
            $($(`#${imageStyle2}`)).css('left', '40.77%');
            $($(`#${imageStyle2}`)).css('height', '14.04%');
            $($(`#${imageStyle2}`)).css('width', '14.04%');
            let shirtImage1Style = "transform: initial; top: 43.49%; left: 40.77%; height: 14.04%; width: 14.04%;"
            let shirtImage2Style = "transform: initial; top: 43.49%; left: 40.77%; height: 14.04%; width: 14.04%;"
            applyShirtStyles(shirtImage1Style, shirtImage2Style)
        }
        else if (sku == "SWEAT-AWD-JH030B"){
            $($(`#${imageStyle1}`)).css('display', '');
            $($(`#${imageStyle1}`)).css('transform', 'initial');
            $($(`#${imageStyle2}`)).css('transform', 'initial');
            $($(`#${imageStyle1}`)).css('top', '28.99%');
            $($(`#${imageStyle1}`)).css('left', '40.09%');
            $($(`#${imageStyle1}`)).css('height', '20.16%');
            $($(`#${imageStyle1}`)).css('width', '20.16%');
            $($(`#${imageStyle2}`)).css('display', '');
            $($(`#${imageStyle2}`)).css('top', '28.99%');
            $($(`#${imageStyle2}`)).css('left', '40.09%');
            $($(`#${imageStyle2}`)).css('height', '20.16%');
            $($(`#${imageStyle2}`)).css('width', '20.16%');
            let shirtImage1Style = "transform: initial; top: 28.99%; left: 40.09%; height: 20.16%; width: 20.16%;"
            let shirtImage2Style = "transform: initial; top: 28.99%; left: 40.09%; height: 20.16%; width: 20.16%;"
            applyShirtStyles(shirtImage1Style, shirtImage2Style)
        }
        else if (sku == "GLOBAL-TEE-GIL-64000B"){
            $($(`#${imageStyle1}`)).css('display', '');
            $($(`#${imageStyle1}`)).css('transform', 'rotate(-2deg)');
            $($(`#${imageStyle2}`)).css('transform', 'rotate(-2deg)');
            $($(`#${imageStyle1}`)).css('top', '29.9%');
            $($(`#${imageStyle1}`)).css('left', '38.73%');
            $($(`#${imageStyle1}`)).css('height', '19.48%');
            $($(`#${imageStyle1}`)).css('width', '19.48%');
            $($(`#${imageStyle2}`)).css('display', '');
            $($(`#${imageStyle2}`)).css('top', '29.9%');
            $($(`#${imageStyle2}`)).css('left', '38.73%');
            $($(`#${imageStyle2}`)).css('height', '19.48%');
            $($(`#${imageStyle2}`)).css('width', '19.48%');
            let shirtImage1Style = "transform: rotate(-2deg); top: 29.9%; left: 38.73%; height: 19.48%; width: 19.48%;"
            let shirtImage2Style = "transform: rotate(-2deg); top: 29.9%; left: 38.73%; height: 19.48%; width: 19.48%;"
            applyShirtStyles(shirtImage1Style, shirtImage2Style)
        }
        else if (sku == "GLOBAL-TEE-GIL-67000B"){
            $($(`#${imageStyle1}`)).css('display', '');
            $($(`#${imageStyle1}`)).css('transform', 'rotate(-2deg)');
            $($(`#${imageStyle2}`)).css('transform', 'rotate(-2deg)');
            $($(`#${imageStyle1}`)).css('top', '24.24%');
            $($(`#${imageStyle1}`)).css('left', '42.13%');
            $($(`#${imageStyle1}`)).css('height', '16.53%');
            $($(`#${imageStyle1}`)).css('width', '16.53%');
            $($(`#${imageStyle2}`)).css('display', '');
            $($(`#${imageStyle2}`)).css('top', '24.24%');
            $($(`#${imageStyle2}`)).css('left', '42.13%');
            $($(`#${imageStyle2}`)).css('height', '16.53%');
            $($(`#${imageStyle2}`)).css('width', '16.53%');
            let shirtImage1Style = "transform: rotate(-2deg); top: 24.24%; left: 42.13%; height: 16.53%; width: 16.53%;"
            let shirtImage2Style = "transform: rotate(-2deg); top: 24.24%; left: 42.13%; height: 16.53%; width: 16.53%;"
            applyShirtStyles(shirtImage1Style, shirtImage2Style)
        }
        else if (sku == "GLOBAL-TEE-GIL-8000B"){
            $($(`#${imageStyle1}`)).css('display', '');
            $($(`#${imageStyle1}`)).css('transform', 'initial');
            $($(`#${imageStyle2}`)).css('transform', 'initial');
            $($(`#${imageStyle1}`)).css('top', '43.04%');
            $($(`#${imageStyle1}`)).css('left', '42.58%');
            $($(`#${imageStyle1}`)).css('height', '13.59%');
            $($(`#${imageStyle1}`)).css('width', '13.59%');
            $($(`#${imageStyle2}`)).css('display', '');
            $($(`#${imageStyle2}`)).css('top', '43.04%');
            $($(`#${imageStyle2}`)).css('left', '42.58%');
            $($(`#${imageStyle2}`)).css('height', '13.59%');
            $($(`#${imageStyle2}`)).css('width', '13.59%');
            let shirtImage1Style = "transform: initial; top: 43.04%; left: 42.58%; height: 13.59%; width: 13.59%;"
            let shirtImage2Style = "transform: initial; top: 43.04%; left: 42.58%; height: 13.59%; width: 13.59%;"
            applyShirtStyles(shirtImage1Style, shirtImage2Style)
        }
        else if (sku == "GLOBAL-TEE-LAT-6101"){
            $($(`#${imageStyle1}`)).css('display', '');
            $($(`#${imageStyle1}`)).css('transform', 'rotate(11deg)');
            $($(`#${imageStyle2}`)).css('transform', 'rotate(11deg)');
            $($(`#${imageStyle1}`)).css('top', '39.64%');
            $($(`#${imageStyle1}`)).css('left', '41.45%');
            $($(`#${imageStyle1}`)).css('height', '20.39%');
            $($(`#${imageStyle1}`)).css('width', '20.39%');
            $($(`#${imageStyle2}`)).css('display', '');
            $($(`#${imageStyle2}`)).css('top', '39.64%');
            $($(`#${imageStyle2}`)).css('left', '41.45%');
            $($(`#${imageStyle2}`)).css('height', '20.39%');
            $($(`#${imageStyle2}`)).css('width', '20.39%');
            let shirtImage1Style = "transform: rotate(11deg); top: 39.64%; left: 41.45%; height: 20.39%; width: 20.39%;"
            let shirtImage2Style = "transform: rotate(11deg); top: 39.64%; left: 41.45%; height: 20.39%; width: 20.39%;"
            applyShirtStyles(shirtImage1Style, shirtImage2Style)
        }
        else if (sku == "GLOBAL-TEE-RS-3321"){
            $($(`#${imageStyle1}`)).css('display', '');
            $($(`#${imageStyle1}`)).css('transform', 'rotate(3deg)');
            $($(`#${imageStyle2}`)).css('transform', 'rotate(3deg)');
            $($(`#${imageStyle1}`)).css('top', '47.11%');
            $($(`#${imageStyle1}`)).css('left', '40.09%');
            $($(`#${imageStyle1}`)).css('height', '16.76%');
            $($(`#${imageStyle1}`)).css('width', '16.76%');
            $($(`#${imageStyle2}`)).css('display', '');
            $($(`#${imageStyle2}`)).css('top', '47.11%');
            $($(`#${imageStyle2}`)).css('left', '40.09%');
            $($(`#${imageStyle2}`)).css('height', '16.76%');
            $($(`#${imageStyle2}`)).css('width', '16.76%');
            let shirtImage1Style = "transform: rotate(3deg); top: 47.11%; left: 40.09%; height: 16.76%; width: 16.76%;"
            let shirtImage2Style = "transform: rotate(3deg); top: 47.11%; left: 40.09%; height: 16.76%; width: 16.76%;"
            applyShirtStyles(shirtImage1Style, shirtImage2Style)
        }
        else if (sku == "TEE-SS-STTK909"){
            $($(`#${imageStyle1}`)).css('display', '');
            $($(`#${imageStyle1}`)).css('transform', 'initial');
            $($(`#${imageStyle2}`)).css('transform', 'initial');
            $($(`#${imageStyle1}`)).css('top', '25.59%');
            $($(`#${imageStyle1}`)).css('left', '38.73%');
            $($(`#${imageStyle1}`)).css('height', '19.25%');
            $($(`#${imageStyle1}`)).css('width', '19.25%');
            $($(`#${imageStyle2}`)).css('display', '');
            $($(`#${imageStyle2}`)).css('top', '25.59%');
            $($(`#${imageStyle2}`)).css('left', '38.73%');
            $($(`#${imageStyle2}`)).css('height', '19.25%');
            $($(`#${imageStyle2}`)).css('width', '19.25%');
            let shirtImage1Style = "transform: initial; top: 25.59%; left: 38.73%; height: 19.25%; width: 19.25%;"
            let shirtImage2Style = "transform: initial; top: 25.59%; left: 38.73%; height: 19.25%; width: 19.25%;"
            applyShirtStyles(shirtImage1Style, shirtImage2Style)
        }
        //Men's Clothing
        else if (sku == "GLOBAL-3-4-TEE-BC-3200"){
            $($(`#${imageStyle1}`)).css('display', '');
            $($(`#${imageStyle1}`)).css('transform', 'rotateY(-22deg)');
            $($(`#${imageStyle2}`)).css('transform', 'rotateY(-22deg)');
            $($(`#${imageStyle1}`)).css('top', '26.5%');
            $($(`#${imageStyle1}`)).css('left', '42.58%');
            $($(`#${imageStyle1}`)).css('height', '14.5%');
            $($(`#${imageStyle1}`)).css('width', '14.5%');
            $($(`#${imageStyle2}`)).css('display', '');
            $($(`#${imageStyle2}`)).css('top', '26.5%');
            $($(`#${imageStyle2}`)).css('left', '42.58%');
            $($(`#${imageStyle2}`)).css('height', '14.5%');
            $($(`#${imageStyle2}`)).css('width', '14.5%');
            let shirtImage1Style = "transform: rotateY(-22deg); top: 26.5%; left: 42.58%; height: 14.5%; width: 14.5%;"
            let shirtImage2Style = "transform: rotateY(-22deg); top: 26.5%; left: 42.58%; height: 14.5%; width: 14.5%;"
            applyShirtStyles(shirtImage1Style, shirtImage2Style)
        }
        else if (sku == "GLOBAL-TEE-BC-3003"){
            $($(`#${imageStyle1}`)).css('display', '');
            $($(`#${imageStyle1}`)).css('transform', 'rotateY(-29deg)');
            $($(`#${imageStyle2}`)).css('transform', 'rotateY(-29deg)');
            $($(`#${imageStyle1}`)).css('top', '26.05%');
            $($(`#${imageStyle1}`)).css('left', '37.6%');
            $($(`#${imageStyle1}`)).css('height', '16.76%');
            $($(`#${imageStyle1}`)).css('width', '16.76%');
            $($(`#${imageStyle2}`)).css('display', '');
            $($(`#${imageStyle2}`)).css('top', '26.05%');
            $($(`#${imageStyle2}`)).css('left', '37.6%');
            $($(`#${imageStyle2}`)).css('height', '16.76%');
            $($(`#${imageStyle2}`)).css('width', '16.76%');
            let shirtImage1Style = "transform: rotateY(-29deg); top: 26.05%; left: 37.6%; height: 16.76%; width: 16.76%;"
            let shirtImage2Style = "transform: rotateY(-29deg); top: 26.05%; left: 37.6%; height: 16.76%; width: 16.76%;"
            applyShirtStyles(shirtImage1Style, shirtImage2Style)
        }
        else if (sku == "TEE-AA-2001"){
            $($(`#${imageStyle1}`)).css('display', '');
            $($(`#${imageStyle1}`)).css('transform', 'rotateY(-3deg) rotate(-3deg)');
            $($(`#${imageStyle2}`)).css('transform', 'rotateY(-3deg) rotate(-3deg)');
            $($(`#${imageStyle1}`)).css('top', '26.27%');
            $($(`#${imageStyle1}`)).css('left', '37.6%');
            $($(`#${imageStyle1}`)).css('height', '15.18%');
            $($(`#${imageStyle1}`)).css('width', '15.18%');
            $($(`#${imageStyle2}`)).css('display', '');
            $($(`#${imageStyle2}`)).css('top', '26.27%');
            $($(`#${imageStyle2}`)).css('left', '37.6%');
            $($(`#${imageStyle2}`)).css('height', '15.18%');
            $($(`#${imageStyle2}`)).css('width', '15.18%');
            let shirtImage1Style = "transform: rotateY(-3deg) rotate(-3deg); top: 26.27%; left: 37.6%; height: 15.18%; width: 15.18%;"
            let shirtImage2Style = "transform: rotateY(-3deg) rotate(-3deg); top: 26.27%; left: 37.6%; height: 15.18%; width: 15.18%;"
            applyShirtStyles(shirtImage1Style, shirtImage2Style)
        }
        else if (sku == "TEE-AS-5001"){
            $($(`#${imageStyle1}`)).css('display', '');
            $($(`#${imageStyle1}`)).css('transform', 'rotate(-1deg)');
            $($(`#${imageStyle2}`)).css('transform', 'rotate(-1deg)');
            $($(`#${imageStyle1}`)).css('top', '26.05%');
            $($(`#${imageStyle1}`)).css('left', '41.22%');
            $($(`#${imageStyle1}`)).css('height', '19.48%');
            $($(`#${imageStyle1}`)).css('width', '19.48%');
            $($(`#${imageStyle2}`)).css('display', '');
            $($(`#${imageStyle2}`)).css('top', '26.05%');
            $($(`#${imageStyle2}`)).css('left', '41.22%');
            $($(`#${imageStyle2}`)).css('height', '19.48%');
            $($(`#${imageStyle2}`)).css('width', '19.48%');
            let shirtImage1Style = "transform: rotate(-1deg); top: 26.05%; left: 41.22%; height: 19.48%; width: 19.48%;"
            let shirtImage2Style = "transform: rotate(-1deg); top: 26.05%; left: 41.22%; height: 19.48%; width: 19.48%;"
            applyShirtStyles(shirtImage1Style, shirtImage2Style)
        }
        else if (sku == "TEE-CC-1717"){
            $($(`#${imageStyle1}`)).css('display', '');
            $($(`#${imageStyle1}`)).css('transform', 'rotate(2deg)');
            $($(`#${imageStyle2}`)).css('transform', 'rotate(2deg)');
            $($(`#${imageStyle1}`)).css('top', '22.88%');
            $($(`#${imageStyle1}`)).css('left', '42.36%');
            $($(`#${imageStyle1}`)).css('height', '16.76%');
            $($(`#${imageStyle1}`)).css('width', '16.76%');
            $($(`#${imageStyle2}`)).css('display', '');
            $($(`#${imageStyle2}`)).css('top', '22.88%');
            $($(`#${imageStyle2}`)).css('left', '42.36%');
            $($(`#${imageStyle2}`)).css('height', '16.76%');
            $($(`#${imageStyle2}`)).css('width', '16.76%');
            let shirtImage1Style = "transform: rotate(2deg); top: 22.88%; left: 42.36%; height: 16.76%; width: 16.76%;"
            let shirtImage2Style = "transform: rotate(2deg); top: 22.88%; left: 42.36%; height: 16.76%; width: 16.76%;"
            applyShirtStyles(shirtImage1Style, shirtImage2Style)
        }
        else if (sku == "TEE-SS-STTM559"){
            $($(`#${imageStyle1}`)).css('display', '');
            $($(`#${imageStyle1}`)).css('transform', 'rotate(-1deg)');
            $($(`#${imageStyle2}`)).css('transform', 'rotate(-1deg)');
            $($(`#${imageStyle1}`)).css('top', '23.33%');
            $($(`#${imageStyle1}`)).css('left', '40.09%');
            $($(`#${imageStyle1}`)).css('height', '19.93%');
            $($(`#${imageStyle1}`)).css('width', '19.93%');
            $($(`#${imageStyle2}`)).css('display', '');
            $($(`#${imageStyle2}`)).css('top', '23.33%');
            $($(`#${imageStyle2}`)).css('left', '40.09%');
            $($(`#${imageStyle2}`)).css('height', '19.93%');
            $($(`#${imageStyle2}`)).css('width', '19.93%');
            let shirtImage1Style = "transform: rotate(-1deg); top: 23.33%; left: 40.09%; height: 19.93%; width: 19.93%;"
            let shirtImage2Style = "transform: rotate(-1deg); top: 23.33%; left: 40.09%; height: 19.93%; width: 19.93%;"
            applyShirtStyles(shirtImage1Style, shirtImage2Style)
        }
        else if (sku == "TEE-SS-STTU758"){
            $($(`#${imageStyle1}`)).css('display', '');
            $($(`#${imageStyle1}`)).css('transform', 'rotate(-4deg)');
            $($(`#${imageStyle2}`)).css('transform', 'rotate(-4deg)');
            $($(`#${imageStyle1}`)).css('top', '26.5%');
            $($(`#${imageStyle1}`)).css('left', '36.01%');
            $($(`#${imageStyle1}`)).css('height', '19.03%');
            $($(`#${imageStyle1}`)).css('width', '19.03%');
            $($(`#${imageStyle2}`)).css('display', '');
            $($(`#${imageStyle2}`)).css('top', '26.5%');
            $($(`#${imageStyle2}`)).css('left', '36.01%');
            $($(`#${imageStyle2}`)).css('height', '19.03%');
            $($(`#${imageStyle2}`)).css('width', '19.03%');
            let shirtImage1Style = "transform: rotate(-4deg); top: 26.5%; left: 36.01%; height: 19.03%; width: 19.03%;"
            let shirtImage2Style = "transform: rotate(-4deg); top: 26.5%; left: 36.01%; height: 19.03%; width: 19.03%;"
            applyShirtStyles(shirtImage1Style, shirtImage2Style)
        }
        else if (sku == "TEE-SS-STTU959"){
            $($(`#${imageStyle1}`)).css('display', '');
            $($(`#${imageStyle1}`)).css('transform', 'rotateY(-10deg) rotate(-1deg)');
            $($(`#${imageStyle2}`)).css('transform', 'rotateY(-10deg) rotate(-1deg)');
            $($(`#${imageStyle1}`)).css('top', '21.06%');
            $($(`#${imageStyle1}`)).css('left', '36.92%');
            $($(`#${imageStyle1}`)).css('height', '20.39%');
            $($(`#${imageStyle1}`)).css('width', '20.39%');
            $($(`#${imageStyle2}`)).css('display', '');
            $($(`#${imageStyle2}`)).css('top', '21.06%');
            $($(`#${imageStyle2}`)).css('left', '36.92%');
            $($(`#${imageStyle2}`)).css('height', '20.39%');
            $($(`#${imageStyle2}`)).css('width', '20.39%');
            let shirtImage1Style = "transform: rotateY(-10deg) rotate(-1deg); top: 21.06%; left: 36.92%; height: 20.39%; width: 20.39%;"
            let shirtImage2Style = "transform: rotateY(-10deg) rotate(-1deg); top: 21.06%; left: 36.92%; height: 20.39%; width: 20.39%;"
            applyShirtStyles(shirtImage1Style, shirtImage2Style)
        }
        else if (sku == "HOOD-BC-3719"){
            $($(`#${imageStyle1}`)).css('display', '');
            $($(`#${imageStyle1}`)).css('transform', 'rotateY(-28deg)');
            $($(`#${imageStyle2}`)).css('transform', 'rotateY(-28deg)');
            $($(`#${imageStyle1}`)).css('top', '22.2%');
            $($(`#${imageStyle1}`)).css('left', '40.09%');
            $($(`#${imageStyle1}`)).css('height', '20.61%');
            $($(`#${imageStyle1}`)).css('width', '20.61%');
            $($(`#${imageStyle2}`)).css('display', '');
            $($(`#${imageStyle2}`)).css('top', '22.2%');
            $($(`#${imageStyle2}`)).css('left', '40.09%');
            $($(`#${imageStyle2}`)).css('height', '20.61%');
            $($(`#${imageStyle2}`)).css('width', '20.61%');
            let shirtImage1Style = "transform: rotateY(-28deg); top: 22.2%; left: 40.09%; height: 20.61%; width: 20.61%;"
            let shirtImage2Style = "transform: rotateY(-28deg); top: 22.2%; left: 40.09%; height: 20.61%; width: 20.61%;"
            applyShirtStyles(shirtImage1Style, shirtImage2Style)
        }
        else if (sku == "GLOBAL-LS-TEE-GIL-5400"){
            $($(`#${imageStyle1}`)).css('display', '');
            $($(`#${imageStyle1}`)).css('transform', 'rotate(-1deg)');
            $($(`#${imageStyle2}`)).css('transform', 'rotate(-1deg)');
            $($(`#${imageStyle1}`)).css('top', '22.88%');
            $($(`#${imageStyle1}`)).css('left', '41%');
            $($(`#${imageStyle1}`)).css('height', '15.63%');
            $($(`#${imageStyle1}`)).css('width', '15.63%');
            $($(`#${imageStyle2}`)).css('display', '');
            $($(`#${imageStyle2}`)).css('top', '22.88%');
            $($(`#${imageStyle2}`)).css('left', '41%');
            $($(`#${imageStyle2}`)).css('height', '15.63%');
            $($(`#${imageStyle2}`)).css('width', '15.63%');
            let shirtImage1Style = "transform: rotate(-1deg); top: 22.88%; left: 41%; height: 15.63%; width: 15.63%;"
            let shirtImage2Style = "transform: rotate(-1deg); top: 22.88%; left: 41%; height: 15.63%; width: 15.63%;"
            applyShirtStyles(shirtImage1Style, shirtImage2Style)
        }
        else if (sku == "LS-TEE-CC-6014"){
            $($(`#${imageStyle1}`)).css('display', '');
            $($(`#${imageStyle1}`)).css('transform', 'rotate(-1deg)');
            $($(`#${imageStyle2}`)).css('transform', 'rotate(-1deg)');
            $($(`#${imageStyle1}`)).css('top', '20.39%');
            $($(`#${imageStyle1}`)).css('left', '40.09%');
            $($(`#${imageStyle1}`)).css('height', '18.12%');
            $($(`#${imageStyle1}`)).css('width', '18.12%');
            $($(`#${imageStyle2}`)).css('display', '');
            $($(`#${imageStyle2}`)).css('top', '20.39%');
            $($(`#${imageStyle2}`)).css('left', '40.09%');
            $($(`#${imageStyle2}`)).css('height', '18.12%');
            $($(`#${imageStyle2}`)).css('width', '18.12%');
            let shirtImage1Style = "transform: rotate(-1deg); top: 20.39%; left: 40.09%; height: 18.12%; width: 18.12%;"
            let shirtImage2Style = "transform: rotate(-1deg); top: 20.39%; left: 40.09%; height: 18.12%; width: 18.12%;"
            applyShirtStyles(shirtImage1Style, shirtImage2Style)
        }
        else if (sku == "LS-TEE-SS-STTU199"){
            $($(`#${imageStyle1}`)).css('display', '');
            $($(`#${imageStyle1}`)).css('transform', 'rotate(5deg)');
            $($(`#${imageStyle2}`)).css('transform', 'rotate(5deg)');
            $($(`#${imageStyle1}`)).css('top', '24.69%');
            $($(`#${imageStyle1}`)).css('left', '38.51%');
            $($(`#${imageStyle1}`)).css('height', '20.39%');
            $($(`#${imageStyle1}`)).css('width', '20.39%');
            $($(`#${imageStyle2}`)).css('display', '');
            $($(`#${imageStyle2}`)).css('top', '24.69%');
            $($(`#${imageStyle2}`)).css('left', '38.51%');
            $($(`#${imageStyle2}`)).css('height', '20.39%');
            $($(`#${imageStyle2}`)).css('width', '20.39%');
            let shirtImage1Style = "transform: rotate(5deg); top: 24.69%; left: 38.51%; height: 20.39%; width: 20.39%;"
            let shirtImage2Style = "transform: rotate(5deg); top: 24.69%; left: 38.51%; height: 20.39%; width: 20.39%;"
            applyShirtStyles(shirtImage1Style, shirtImage2Style)
        }
        else if (sku == "GLOBAL-POLO-GIL-8800"){
            $($(`#${imageStyle1}`)).css('display', '');
            $($(`#${imageStyle1}`)).css('transform', 'rotate(1deg)');
            $($(`#${imageStyle2}`)).css('transform', 'rotate(1deg)');
            $($(`#${imageStyle1}`)).css('top', '37.83%');
            $($(`#${imageStyle1}`)).css('left', '42.36%');
            $($(`#${imageStyle1}`)).css('height', '15.18%');
            $($(`#${imageStyle1}`)).css('width', '15.18%');
            $($(`#${imageStyle2}`)).css('display', '');
            $($(`#${imageStyle2}`)).css('top', '37.83%');
            $($(`#${imageStyle2}`)).css('left', '42.36%');
            $($(`#${imageStyle2}`)).css('height', '15.18%');
            $($(`#${imageStyle2}`)).css('width', '15.18%');
            let shirtImage1Style = "transform: rotate(1deg); top: 37.83%; left: 42.36%; height: 15.18%; width: 15.18%;"
            let shirtImage2Style = "transform: rotate(1deg); top: 37.83%; left: 42.36%; height: 15.18%; width: 15.18%;"
            applyShirtStyles(shirtImage1Style, shirtImage2Style)
        }
        else if (sku == "TEE-POLO-PC-KP1500"){
            $($(`#${imageStyle1}`)).css('display', '');
            $($(`#${imageStyle1}`)).css('transform', 'initial');
            $($(`#${imageStyle2}`)).css('transform', 'initial');
            $($(`#${imageStyle1}`)).css('top', '28.31%');
            $($(`#${imageStyle1}`)).css('left', '39.64%');
            $($(`#${imageStyle1}`)).css('height', '19.71%');
            $($(`#${imageStyle1}`)).css('width', '19.71%');
            $($(`#${imageStyle2}`)).css('display', '');
            $($(`#${imageStyle2}`)).css('top', '28.31%');
            $($(`#${imageStyle2}`)).css('left', '39.64%');
            $($(`#${imageStyle2}`)).css('height', '19.71%');
            $($(`#${imageStyle2}`)).css('width', '19.71%');
            let shirtImage1Style = "transform: initial; top: 28.31%; left: 39.64%; height: 19.71%; width: 19.71%;"
            let shirtImage2Style = "transform: initial; top: 28.31%; left: 39.64%; height: 19.71%; width: 19.71%;"
            applyShirtStyles(shirtImage1Style, shirtImage2Style)
        }
        else if (sku == "TEE-POLO-PGN-100"){
            $($(`#${imageStyle1}`)).css('display', '');
            $($(`#${imageStyle1}`)).css('transform', 'rotate(2deg)');
            $($(`#${imageStyle2}`)).css('transform', 'rotate(2deg)');
            $($(`#${imageStyle1}`)).css('top', '33.98%');
            $($(`#${imageStyle1}`)).css('left', '38.51%');
            $($(`#${imageStyle1}`)).css('height', '21.74%');
            $($(`#${imageStyle1}`)).css('width', '21.74%');
            $($(`#${imageStyle2}`)).css('display', '');
            $($(`#${imageStyle2}`)).css('top', '33.98%');
            $($(`#${imageStyle2}`)).css('left', '38.51%');
            $($(`#${imageStyle2}`)).css('height', '21.74%');
            $($(`#${imageStyle2}`)).css('width', '21.74%');
            let shirtImage1Style = "transform: rotate(2deg); top: 33.98%; left: 38.51%; height: 21.74%; width: 21.74%;"
            let shirtImage2Style = "transform: rotate(2deg); top: 33.98%; left: 38.51%; height: 21.74%; width: 21.74%;"
            applyShirtStyles(shirtImage1Style, shirtImage2Style)
        }
        else if (sku == "SWEAT-ITC-SS3000"){
            $($(`#${imageStyle1}`)).css('display', '');
            $($(`#${imageStyle1}`)).css('transform', 'rotateY(371deg) rotate(7deg)');
            $($(`#${imageStyle2}`)).css('transform', 'rotateY(371deg) rotate(7deg)');
            $($(`#${imageStyle1}`)).css('top', '45.3%');
            $($(`#${imageStyle1}`)).css('left', '34.65%');
            $($(`#${imageStyle1}`)).css('height', '20.16%');
            $($(`#${imageStyle1}`)).css('width', '20.16%');
            $($(`#${imageStyle2}`)).css('display', '');
            $($(`#${imageStyle2}`)).css('top', '45.3%');
            $($(`#${imageStyle2}`)).css('left', '34.65%');
            $($(`#${imageStyle2}`)).css('height', '20.16%');
            $($(`#${imageStyle2}`)).css('width', '20.16%');
            let shirtImage1Style = "transform: rotateY(371deg) rotate(7deg); top: 45.3%; left: 34.65%; height: 20.16%; width: 20.16%;"
            let shirtImage2Style = "transform: rotateY(371deg) rotate(7deg); top: 45.3%; left: 34.65%; height: 20.16%; width: 20.16%;"
            applyShirtStyles(shirtImage1Style, shirtImage2Style)
        }
        else if (sku == "SWEAT-SS-STSU823"){
            $($(`#${imageStyle1}`)).css('display', '');
            $($(`#${imageStyle1}`)).css('transform', 'initial');
            $($(`#${imageStyle2}`)).css('transform', 'initial');
            $($(`#${imageStyle1}`)).css('top', '23.78%');
            $($(`#${imageStyle1}`)).css('left', '39.18%');
            $($(`#${imageStyle1}`)).css('height', '21.97%');
            $($(`#${imageStyle1}`)).css('width', '21.97%');
            $($(`#${imageStyle2}`)).css('display', '');
            $($(`#${imageStyle2}`)).css('top', '23.78%');
            $($(`#${imageStyle2}`)).css('left', '39.18%');
            $($(`#${imageStyle2}`)).css('height', '21.97%');
            $($(`#${imageStyle2}`)).css('width', '21.97%');
            let shirtImage1Style = "transform: initial; top: 23.78%; left: 39.18%; height: 21.97%; width: 21.97%;"
            let shirtImage2Style = "transform: initial; top: 23.78%; left: 39.18%; height: 21.97%; width: 21.97%;"
            applyShirtStyles(shirtImage1Style, shirtImage2Style)
        }
        else if (sku == "GLOBAL-TT-BC-3480"){
            $($(`#${imageStyle1}`)).css('display', '');
            $($(`#${imageStyle1}`)).css('transform', 'rotateY(6deg)');
            $($(`#${imageStyle2}`)).css('transform', 'rotateY(6deg)');
            $($(`#${imageStyle1}`)).css('top', '29.67%');
            $($(`#${imageStyle1}`)).css('left', '42.13%');
            $($(`#${imageStyle1}`)).css('height', '16.99%');
            $($(`#${imageStyle1}`)).css('width', '16.99%');
            $($(`#${imageStyle2}`)).css('display', '');
            $($(`#${imageStyle2}`)).css('top', '29.67%');
            $($(`#${imageStyle2}`)).css('left', '42.13%');
            $($(`#${imageStyle2}`)).css('height', '16.99%');
            $($(`#${imageStyle2}`)).css('width', '16.99%');
            let shirtImage1Style = "transform: rotateY(6deg); top: 29.67%; left: 42.13%; height: 16.99%; width: 16.99%;"
            let shirtImage2Style = "transform: rotateY(6deg); top: 29.67%; left: 42.13%; height: 16.99%; width: 16.99%;"
            applyShirtStyles(shirtImage1Style, shirtImage2Style)
        }
        else if (sku == "GLOBAL-TT-GIL-5200"){
            $($(`#${imageStyle1}`)).css('display', '');
            $($(`#${imageStyle1}`)).css('transform', 'rotateY(-28deg) rotate(-5deg)');
            $($(`#${imageStyle2}`)).css('transform', 'rotateY(-28deg) rotate(-5deg)');
            $($(`#${imageStyle1}`)).css('top', '40.54%');
            $($(`#${imageStyle1}`)).css('left', '38.73%');
            $($(`#${imageStyle1}`)).css('height', '13.36%');
            $($(`#${imageStyle1}`)).css('width', '13.36%');
            $($(`#${imageStyle2}`)).css('display', '');
            $($(`#${imageStyle2}`)).css('top', '40.54%');
            $($(`#${imageStyle2}`)).css('left', '38.73%');
            $($(`#${imageStyle2}`)).css('height', '13.36%');
            $($(`#${imageStyle2}`)).css('width', '13.36%');
            let shirtImage1Style = "transform: rotateY(-28deg) rotate(-5deg); top: 40.54%; left: 38.73%; height: 13.36%; width: 13.36%;"
            let shirtImage2Style = "transform: rotateY(-28deg) rotate(-5deg); top: 40.54%; left: 38.73%; height: 13.36%; width: 13.36%;"
            applyShirtStyles(shirtImage1Style, shirtImage2Style)
        }
        else if (sku == "GLOBAL-TEE-BC-3413"){
            $($(`#${imageStyle1}`)).css('display', '');
            $($(`#${imageStyle1}`)).css('transform', 'rotate(-1deg)');
            $($(`#${imageStyle2}`)).css('transform', 'rotate(-1deg)');
            $($(`#${imageStyle1}`)).css('top', '24.24%');
            $($(`#${imageStyle1}`)).css('left', '38.73%');
            $($(`#${imageStyle1}`)).css('height', '18.57%');
            $($(`#${imageStyle1}`)).css('width', '18.57%');
            $($(`#${imageStyle2}`)).css('display', '');
            $($(`#${imageStyle2}`)).css('top', '24.24%');
            $($(`#${imageStyle2}`)).css('left', '38.73%');
            $($(`#${imageStyle2}`)).css('height', '18.57%');
            $($(`#${imageStyle2}`)).css('width', '18.57%');
            let shirtImage1Style = "transform: rotate(-1deg); top: 24.24%; left: 38.73%; height: 18.57%; width: 18.57%;"
            let shirtImage2Style = "transform: rotate(-1deg); top: 24.24%; left: 38.73%; height: 18.57%; width: 18.57%;"
            applyShirtStyles(shirtImage1Style, shirtImage2Style)
        }
        else if (sku == "GLOBAL-TEE-BC-3005"){
            $($(`#${imageStyle1}`)).css('display', '');
            $($(`#${imageStyle1}`)).css('transform', 'rotateY(-4deg) rotate(-5deg)');
            $($(`#${imageStyle2}`)).css('transform', 'rotateY(-4deg) rotate(-5deg)');
            $($(`#${imageStyle1}`)).css('top', '29.45%');
            $($(`#${imageStyle1}`)).css('left', '38.05%');
            $($(`#${imageStyle1}`)).css('height', '18.57%');
            $($(`#${imageStyle1}`)).css('width', '18.57%');
            $($(`#${imageStyle2}`)).css('display', '');
            $($(`#${imageStyle2}`)).css('top', '29.45%');
            $($(`#${imageStyle2}`)).css('left', '38.05%');
            $($(`#${imageStyle2}`)).css('height', '18.57%');
            $($(`#${imageStyle2}`)).css('width', '18.57%');
            let shirtImage1Style = "transform: rotateY(-4deg) rotate(-5deg); top: 29.45%; left: 38.05%; height: 18.57%; width: 18.57%;"
            let shirtImage2Style = "transform: rotateY(-4deg) rotate(-5deg); top: 29.45%; left: 38.05%; height: 18.57%; width: 18.57%;"
            applyShirtStyles(shirtImage1Style, shirtImage2Style)
        }
        else if (sku == "GLOBAL-TEE-GIL-64V00"){
            $($(`#${imageStyle1}`)).css('display', '');
            $($(`#${imageStyle1}`)).css('transform', 'initial');
            $($(`#${imageStyle2}`)).css('transform', 'initial');
            $($(`#${imageStyle1}`)).css('top', '27.18%');
            $($(`#${imageStyle1}`)).css('left', '41%');
            $($(`#${imageStyle1}`)).css('height', '17.89%');
            $($(`#${imageStyle1}`)).css('width', '17.89%');
            $($(`#${imageStyle2}`)).css('display', '');
            $($(`#${imageStyle2}`)).css('top', '27.18%');
            $($(`#${imageStyle2}`)).css('left', '41%');
            $($(`#${imageStyle2}`)).css('height', '17.89%');
            $($(`#${imageStyle2}`)).css('width', '17.89%');
            let shirtImage1Style = "transform: initial; top: 27.18%; left: 41%; height: 17.89%; width: 17.89%;"
            let shirtImage2Style = "transform: initial; top: 27.18%; left: 41%; height: 17.89%; width: 17.89%;"
            applyShirtStyles(shirtImage1Style, shirtImage2Style)
        }
        else if (sku == "GLOBAL-SWEAT-DT-97100"){
            $($(`#${imageStyle1}`)).css('display', '');
            $($(`#${imageStyle1}`)).css('transform', 'initial');
            $($(`#${imageStyle2}`)).css('transform', 'initial');
            $($(`#${imageStyle1}`)).css('top', '26.95%');
            $($(`#${imageStyle1}`)).css('left', '39.18%');
            $($(`#${imageStyle1}`)).css('height', '19.93%');
            $($(`#${imageStyle1}`)).css('width', '19.93%');
            $($(`#${imageStyle2}`)).css('display', '');
            $($(`#${imageStyle2}`)).css('top', '26.95%');
            $($(`#${imageStyle2}`)).css('left', '39.18%');
            $($(`#${imageStyle2}`)).css('height', '19.93%');
            $($(`#${imageStyle2}`)).css('width', '19.93%');
            let shirtImage1Style = "transform: initial; top: 26.95%; left: 39.18%; height: 19.93%; width: 19.93%;"
            let shirtImage2Style = "transform: initial; top: 26.95%; left: 39.18%; height: 19.93%; width: 19.93%;"
            applyShirtStyles(shirtImage1Style, shirtImage2Style)
        }
        else if (sku == "GLOBAL-SWEAT-DT-99100"){
            $($(`#${imageStyle1}`)).css('display', '');
            $($(`#${imageStyle1}`)).css('transform', 'initial');
            $($(`#${imageStyle2}`)).css('transform', 'initial');
            $($(`#${imageStyle1}`)).css('top', '20.84%');
            $($(`#${imageStyle1}`)).css('left', '38.96%');
            $($(`#${imageStyle1}`)).css('height', '19.93%');
            $($(`#${imageStyle1}`)).css('width', '19.93%');
            $($(`#${imageStyle2}`)).css('display', '');
            $($(`#${imageStyle2}`)).css('top', '20.84%');
            $($(`#${imageStyle2}`)).css('left', '38.96%');
            $($(`#${imageStyle2}`)).css('height', '19.93%');
            $($(`#${imageStyle2}`)).css('width', '19.93%');
            let shirtImage1Style = "transform: initial; top: 20.84%; left: 38.96%; height: 19.93%; width: 19.93%;"
            let shirtImage2Style = "transform: initial; top: 20.84%; left: 38.96%; height: 19.93%; width: 19.93%;"
            applyShirtStyles(shirtImage1Style, shirtImage2Style)
        }
        else if (sku == "GLOBAL-HOOD-DT-99200"){
            $($(`#${imageStyle1}`)).css('display', '');
            $($(`#${imageStyle1}`)).css('transform', 'initial');
            $($(`#${imageStyle2}`)).css('transform', 'initial');
            $($(`#${imageStyle1}`)).css('top', '25.14%');
            $($(`#${imageStyle1}`)).css('left', '36.47%');
            $($(`#${imageStyle1}`)).css('height', '20.61%');
            $($(`#${imageStyle1}`)).css('width', '20.61%');
            $($(`#${imageStyle2}`)).css('display', '');
            $($(`#${imageStyle2}`)).css('top', '25.14%');
            $($(`#${imageStyle2}`)).css('left', '36.47%');
            $($(`#${imageStyle2}`)).css('height', '20.61%');
            $($(`#${imageStyle2}`)).css('width', '20.61%');
            let shirtImage1Style = "transform: initial; top: 25.14%; left: 36.47%; height: 20.61%; width: 20.61%;"
            let shirtImage2Style = "transform: initial; top: 25.14%; left: 36.47%; height: 20.61%; width: 20.61%;"
            applyShirtStyles(shirtImage1Style, shirtImage2Style)
        }
        else if (sku == "GLOBAL-LS-TEE-BC-3501"){
            $($(`#${imageStyle1}`)).css('display', '');
            $($(`#${imageStyle1}`)).css('transform', 'rotateY(-3deg) rotate(2deg)');
            $($(`#${imageStyle2}`)).css('transform', 'rotateY(-3deg) rotate(2deg)');
            $($(`#${imageStyle1}`)).css('top', '22.2%');
            $($(`#${imageStyle1}`)).css('left', '41.45%');
            $($(`#${imageStyle1}`)).css('height', '17.89%');
            $($(`#${imageStyle1}`)).css('width', '17.89%');
            $($(`#${imageStyle2}`)).css('display', '');
            $($(`#${imageStyle2}`)).css('top', '22.2%');
            $($(`#${imageStyle2}`)).css('left', '41.45%');
            $($(`#${imageStyle2}`)).css('height', '17.89%');
            $($(`#${imageStyle2}`)).css('width', '17.89%');
            let shirtImage1Style = "transform: rotateY(-3deg) rotate(2deg); top: 22.2%; left: 41.45%; height: 17.89%; width: 17.89%;"
            let shirtImage2Style = "transform: rotateY(-3deg) rotate(2deg); top: 22.2%; left: 41.45%; height: 17.89%; width: 17.89%;"
            applyShirtStyles(shirtImage1Style, shirtImage2Style)
        }
        //Women's Clothing
        else if (sku == "TEE-PKT-CC-6030"){
            $($(`#${imageStyle1}`)).css('display', '');
            $($(`#${imageStyle1}`)).css('transform', 'rotate(3deg)');
            $($(`#${imageStyle2}`)).css('transform', 'rotate(3deg)');
            $($(`#${imageStyle1}`)).css('top', '28.54%');
            $($(`#${imageStyle1}`)).css('left', '41.45%');
            $($(`#${imageStyle1}`)).css('height', '18.12%');
            $($(`#${imageStyle1}`)).css('width', '18.12%');
            $($(`#${imageStyle2}`)).css('display', '');
            $($(`#${imageStyle2}`)).css('top', '28.54%');
            $($(`#${imageStyle2}`)).css('left', '41.45%');
            $($(`#${imageStyle2}`)).css('height', '18.12%');
            $($(`#${imageStyle2}`)).css('width', '18.12%');
            let shirtImage1Style = "transform: rotate(3deg); top: 28.54%; left: 41.45%; height: 18.12%; width: 18.12%;"
            let shirtImage2Style = "transform: rotate(3deg); top: 28.54%; left: 41.45%; height: 18.12%; width: 18.12%;"
            applyShirtStyles(shirtImage1Style, shirtImage2Style)
        }
        else if (sku == "GLOBAL-TEE-BC-1010"){
            $($(`#${imageStyle1}`)).css('display', '');
            $($(`#${imageStyle1}`)).css('transform', 'rotateY(-8deg) rotate(3deg)');
            $($(`#${imageStyle2}`)).css('transform', 'rotateY(-8deg) rotate(3deg)');
            $($(`#${imageStyle1}`)).css('top', '36.69%');
            $($(`#${imageStyle1}`)).css('left', '34.43%');
            $($(`#${imageStyle1}`)).css('height', '27.63%');
            $($(`#${imageStyle1}`)).css('width', '26.95%');
            $($(`#${imageStyle2}`)).css('display', '');
            $($(`#${imageStyle2}`)).css('top', '36.69%');
            $($(`#${imageStyle2}`)).css('left', '34.43%');
            $($(`#${imageStyle2}`)).css('height', '27.63%');
            $($(`#${imageStyle2}`)).css('width', '26.95%');
            let shirtImage1Style = "transform: rotateY(-8deg) rotate(3deg); top: 36.69%; left: 34.43%; height: 27.63%; width: 26.95%;"
            let shirtImage2Style = "transform: rotateY(-8deg) rotate(3deg); top: 36.69%; left: 34.43%; height: 27.63%; width: 26.95%;"
            applyShirtStyles(shirtImage1Style, shirtImage2Style)
        }
        else if (sku == "HOOD-AWD-JH001F"){
            $($(`#${imageStyle1}`)).css('display', '');
            $($(`#${imageStyle1}`)).css('transform', 'initial');
            $($(`#${imageStyle2}`)).css('transform', 'initial');
            $($(`#${imageStyle1}`)).css('top', '33.3%');
            $($(`#${imageStyle1}`)).css('left', '39.18%');
            $($(`#${imageStyle1}`)).css('height', '19.03%');
            $($(`#${imageStyle1}`)).css('width', '19.03%');
            $($(`#${imageStyle2}`)).css('display', '');
            $($(`#${imageStyle2}`)).css('top', '33.3%');
            $($(`#${imageStyle2}`)).css('left', '39.18%');
            $($(`#${imageStyle2}`)).css('height', '19.03%');
            $($(`#${imageStyle2}`)).css('width', '19.03%');
            let shirtImage1Style = "transform: initial; top: 33.3%; left: 39.18%; height: 19.03%; width: 19.03%;"
            let shirtImage2Style = "transform: initial; top: 33.3%; left: 39.18%; height: 19.03%; width: 19.03%;"
            applyShirtStyles(shirtImage1Style, shirtImage2Style)
        }
        else if (sku == "TEE-AS-4008"){
            $($(`#${imageStyle1}`)).css('display', '');
            $($(`#${imageStyle1}`)).css('transform', 'rotate(-2deg)');
            $($(`#${imageStyle2}`)).css('transform', 'rotate(-2deg)');
            $($(`#${imageStyle1}`)).css('top', '26.95%');
            $($(`#${imageStyle1}`)).css('left', '41.45%');
            $($(`#${imageStyle1}`)).css('height', '18.8%');
            $($(`#${imageStyle1}`)).css('width', '18.8%');
            $($(`#${imageStyle2}`)).css('display', '');
            $($(`#${imageStyle2}`)).css('top', '26.95%');
            $($(`#${imageStyle2}`)).css('left', '41.45%');
            $($(`#${imageStyle2}`)).css('height', '18.8%');
            $($(`#${imageStyle2}`)).css('width', '18.8%');
            let shirtImage1Style = "transform: rotate(-2deg); top: 26.95%; left: 41.45%; height: 18.8%; width: 18.8%;"
            let shirtImage2Style = "transform: rotate(-2deg); top: 26.95%; left: 41.45%; height: 18.8%; width: 18.8%;"
            applyShirtStyles(shirtImage1Style, shirtImage2Style)
        }
        else if (sku == "TEE-CC-1566"){
            $($(`#${imageStyle1}`)).css('display', '');
            $($(`#${imageStyle1}`)).css('transform', 'rotateY(1deg)');
            $($(`#${imageStyle2}`)).css('transform', 'rotateY(1deg)');
            $($(`#${imageStyle1}`)).css('top', '38.05%');
            $($(`#${imageStyle1}`)).css('left', '40.32%');
            $($(`#${imageStyle1}`)).css('height', '16.53%');
            $($(`#${imageStyle1}`)).css('width', '16.53%');
            $($(`#${imageStyle2}`)).css('display', '');
            $($(`#${imageStyle2}`)).css('top', '38.05%');
            $($(`#${imageStyle2}`)).css('left', '40.32%');
            $($(`#${imageStyle2}`)).css('height', '16.53%');
            $($(`#${imageStyle2}`)).css('width', '16.53%');
            let shirtImage1Style = "transform: rotateY(1deg); top: 38.05%; left: 40.32%; height: 16.53%; width: 16.53%;"
            let shirtImage2Style = "transform: rotateY(1deg); top: 38.05%; left: 40.32%; height: 16.53%; width: 16.53%;"
            applyShirtStyles(shirtImage1Style, shirtImage2Style)
        }
        else if (sku == "GLOBAL-TT-BC-1012"){
            $($(`#${imageStyle1}`)).css('display', '');
            $($(`#${imageStyle1}`)).css('transform', 'initial');
            $($(`#${imageStyle2}`)).css('transform', 'initial');
            $($(`#${imageStyle1}`)).css('top', '38.51%');
            $($(`#${imageStyle1}`)).css('left', '42.58%');
            $($(`#${imageStyle1}`)).css('height', '16.99%');
            $($(`#${imageStyle1}`)).css('width', '16.99%');
            $($(`#${imageStyle2}`)).css('display', '');
            $($(`#${imageStyle2}`)).css('top', '38.51%');
            $($(`#${imageStyle2}`)).css('left', '42.58%');
            $($(`#${imageStyle2}`)).css('height', '16.99%');
            $($(`#${imageStyle2}`)).css('width', '16.99%');
            let shirtImage1Style = "transform: initial; top: 38.51%; left: 42.58%; height: 16.99%; width: 16.99%;"
            let shirtImage2Style = "transform: initial; top: 38.51%; left: 42.58%; height: 16.99%; width: 16.99%;"
            applyShirtStyles(shirtImage1Style, shirtImage2Style)
        }
        else if (sku == "GLOBAL-TT-BC-1013"){
            $($(`#${imageStyle1}`)).css('display', '');
            $($(`#${imageStyle1}`)).css('transform', 'rotateY(-8deg) rotate(6deg)');
            $($(`#${imageStyle2}`)).css('transform', 'rotateY(-8deg) rotate(6deg)');
            $($(`#${imageStyle1}`)).css('top', '48.47%');
            $($(`#${imageStyle1}`)).css('left', '42.81%');
            $($(`#${imageStyle1}`)).css('height', '16.99%');
            $($(`#${imageStyle1}`)).css('width', '16.99%');
            $($(`#${imageStyle2}`)).css('display', '');
            $($(`#${imageStyle2}`)).css('top', '48.47%');
            $($(`#${imageStyle2}`)).css('left', '42.81%');
            $($(`#${imageStyle2}`)).css('height', '16.99%');
            $($(`#${imageStyle2}`)).css('width', '16.99%');
            let shirtImage1Style = "transform: rotateY(-8deg) rotate(6deg); top: 48.47%; left: 42.81%; height: 16.99%; width: 16.99%;"
            let shirtImage2Style = "transform: rotateY(-8deg) rotate(6deg); top: 48.47%; left: 42.81%; height: 16.99%; width: 16.99%;"
            applyShirtStyles(shirtImage1Style, shirtImage2Style)
        }
        else if (sku == "GLOBAL-TT-BC-1019"){
            $($(`#${imageStyle1}`)).css('display', '');
            $($(`#${imageStyle1}`)).css('transform', 'rotateY(-4deg) rotate(1deg)');
            $($(`#${imageStyle2}`)).css('transform', 'rotateY(-4deg) rotate(1deg)');
            $($(`#${imageStyle1}`)).css('top', '31.71%');
            $($(`#${imageStyle1}`)).css('left', '36.92%');
            $($(`#${imageStyle1}`)).css('height', '18.8%');
            $($(`#${imageStyle1}`)).css('width', '18.8%');
            $($(`#${imageStyle2}`)).css('display', '');
            $($(`#${imageStyle2}`)).css('top', '31.71%');
            $($(`#${imageStyle2}`)).css('left', '36.92%');
            $($(`#${imageStyle2}`)).css('height', '18.8%');
            $($(`#${imageStyle2}`)).css('width', '18.8%');
            let shirtImage1Style = "transform: rotateY(-4deg) rotate(1deg); top: 31.71%; left: 36.92%; height: 18.8%; width: 18.8%;"
            let shirtImage2Style = "transform: rotateY(-4deg) rotate(1deg); top: 31.71%; left: 36.92%; height: 18.8%; width: 18.8%;"
            applyShirtStyles(shirtImage1Style, shirtImage2Style)
        }
        else if (sku == "GLOBAL-TT-BC-6008"){
            $($(`#${imageStyle1}`)).css('display', '');
            $($(`#${imageStyle1}`)).css('transform', 'rotateY(7deg) rotate(2deg)');
            $($(`#${imageStyle2}`)).css('transform', 'rotateY(7deg) rotate(2deg)');
            $($(`#${imageStyle1}`)).css('top', '33.52%');
            $($(`#${imageStyle1}`)).css('left', '42.13%');
            $($(`#${imageStyle1}`)).css('height', '17.89%');
            $($(`#${imageStyle1}`)).css('width', '17.89%');
            $($(`#${imageStyle2}`)).css('display', '');
            $($(`#${imageStyle2}`)).css('top', '33.52%');
            $($(`#${imageStyle2}`)).css('left', '42.13%');
            $($(`#${imageStyle2}`)).css('height', '17.89%');
            $($(`#${imageStyle2}`)).css('width', '17.89%');
            let shirtImage1Style = "transform: rotateY(7deg) rotate(2deg); top: 33.52%; left: 42.13%; height: 17.89%; width: 17.89%;"
            let shirtImage2Style = "transform: rotateY(7deg) rotate(2deg); top: 33.52%; left: 42.13%; height: 17.89%; width: 17.89%;"
            applyShirtStyles(shirtImage1Style, shirtImage2Style)
        }
        else if (sku == "GLOBAL-TT-BC-8800"){
            $($(`#${imageStyle1}`)).css('display', '');
            $($(`#${imageStyle1}`)).css('transform', 'rotateY(-51deg)');
            $($(`#${imageStyle2}`)).css('transform', 'rotateY(-51deg)');
            $($(`#${imageStyle1}`)).css('top', '29.22%');
            $($(`#${imageStyle1}`)).css('left', '36.01%');
            $($(`#${imageStyle1}`)).css('height', '14.72%');
            $($(`#${imageStyle1}`)).css('width', '14.72%');
            $($(`#${imageStyle2}`)).css('display', '');
            $($(`#${imageStyle2}`)).css('top', '29.22%');
            $($(`#${imageStyle2}`)).css('left', '36.01%');
            $($(`#${imageStyle2}`)).css('height', '14.72%');
            $($(`#${imageStyle2}`)).css('width', '14.72%');
            let shirtImage1Style = "transform: rotateY(-51deg); top: 29.22%; left: 36.01%; height: 14.72%; width: 14.72%;"
            let shirtImage2Style = "transform: rotateY(-51deg); top: 29.22%; left: 36.01%; height: 14.72%; width: 14.72%;"
            applyShirtStyles(shirtImage1Style, shirtImage2Style)
        }
        else if (sku == "GLOBAL-TT-BC-8803"){
            $($(`#${imageStyle1}`)).css('display', '');
            $($(`#${imageStyle1}`)).css('transform', 'rotate(-2deg)');
            $($(`#${imageStyle2}`)).css('transform', 'rotate(-2deg)');
            $($(`#${imageStyle1}`)).css('top', '22.88%');
            $($(`#${imageStyle1}`)).css('left', '39.86%');
            $($(`#${imageStyle1}`)).css('height', '15.63%');
            $($(`#${imageStyle1}`)).css('width', '15.63%');
            $($(`#${imageStyle2}`)).css('display', '');
            $($(`#${imageStyle2}`)).css('top', '22.88%');
            $($(`#${imageStyle2}`)).css('left', '39.86%');
            $($(`#${imageStyle2}`)).css('height', '15.63%');
            $($(`#${imageStyle2}`)).css('width', '15.63%');
            let shirtImage1Style = "transform: rotate(-2deg); top: 22.88%; left: 39.86%; height: 15.63%; width: 15.63%;"
            let shirtImage2Style = "transform: rotate(-2deg); top: 22.88%; left: 39.86%; height: 15.63%; width: 15.63%;"
            applyShirtStyles(shirtImage1Style, shirtImage2Style)
        }
        else if (sku == "GLOBAL-TEE-BC-8413"){
            $($(`#${imageStyle1}`)).css('display', '');
            $($(`#${imageStyle1}`)).css('transform', 'rotateY(-43deg)');
            $($(`#${imageStyle2}`)).css('transform', 'rotateY(-43deg)');
            $($(`#${imageStyle1}`)).css('top', '28.77%');
            $($(`#${imageStyle1}`)).css('left', '34.43%');
            $($(`#${imageStyle1}`)).css('height', '20.16%');
            $($(`#${imageStyle1}`)).css('width', '20.16%');
            $($(`#${imageStyle2}`)).css('display', '');
            $($(`#${imageStyle2}`)).css('top', '28.77%');
            $($(`#${imageStyle2}`)).css('left', '34.43%');
            $($(`#${imageStyle2}`)).css('height', '20.16%');
            $($(`#${imageStyle2}`)).css('width', '20.16%');
            let shirtImage1Style = "transform: rotateY(-43deg); top: 28.77%; left: 34.43%; height: 20.16%; width: 20.16%;"
            let shirtImage2Style = "transform: rotateY(-43deg); top: 28.77%; left: 34.43%; height: 20.16%; width: 20.16%;"
            applyShirtStyles(shirtImage1Style, shirtImage2Style)
        }
        else if (sku == "GLOBAL-TEE-BC-6005"){
            $($(`#${imageStyle1}`)).css('display', '');
            $($(`#${imageStyle1}`)).css('transform', 'initial');
            $($(`#${imageStyle2}`)).css('transform', 'initial');
            $($(`#${imageStyle1}`)).css('top', '31.94%');
            $($(`#${imageStyle1}`)).css('left', '39.18%');
            $($(`#${imageStyle1}`)).css('height', '18.35%');
            $($(`#${imageStyle1}`)).css('width', '18.35%');
            $($(`#${imageStyle2}`)).css('display', '');
            $($(`#${imageStyle2}`)).css('top', '31.94%');
            $($(`#${imageStyle2}`)).css('left', '39.18%');
            $($(`#${imageStyle2}`)).css('height', '18.35%');
            $($(`#${imageStyle2}`)).css('width', '18.35%');
            let shirtImage1Style = "transform: initial; top: 31.94%; left: 39.18%; height: 18.35%; width: 18.35%;"
            let shirtImage2Style = "transform: initial; top: 31.94%; left: 39.18%; height: 18.35%; width: 18.35%;"
            applyShirtStyles(shirtImage1Style, shirtImage2Style)
        }
        else if (sku == "GLOBAL-TEE-BC-6035"){
            $($(`#${imageStyle1}`)).css('display', '');
            $($(`#${imageStyle1}`)).css('transform', 'rotate(-2deg)');
            $($(`#${imageStyle2}`)).css('transform', 'rotate(-2deg)');
            $($(`#${imageStyle1}`)).css('top', '35.79%');
            $($(`#${imageStyle1}`)).css('left', '38.73%');
            $($(`#${imageStyle1}`)).css('height', '18.35%');
            $($(`#${imageStyle1}`)).css('width', '18.35%');
            $($(`#${imageStyle2}`)).css('display', '');
            $($(`#${imageStyle2}`)).css('top', '35.79%');
            $($(`#${imageStyle2}`)).css('left', '38.73%');
            $($(`#${imageStyle2}`)).css('height', '18.35%');
            $($(`#${imageStyle2}`)).css('width', '18.35%');
            let shirtImage1Style = "transform: rotate(-2deg); top: 35.79%; left: 38.73%; height: 18.35%; width: 18.35%;"
            let shirtImage2Style = "transform: rotate(-2deg); top: 35.79%; left: 38.73%; height: 18.35%; width: 18.35%;"
            applyShirtStyles(shirtImage1Style, shirtImage2Style)
        }
        else if (sku == "GLOBAL-TEE-GIL-64V00L"){
            $($(`#${imageStyle1}`)).css('display', '');
            $($(`#${imageStyle1}`)).css('transform', 'rotateY(-19deg) rotate(-1deg)');
            $($(`#${imageStyle2}`)).css('transform', 'rotateY(-19deg) rotate(-1deg)');
            $($(`#${imageStyle1}`)).css('top', '30.12%');
            $($(`#${imageStyle1}`)).css('left', '37.15%');
            $($(`#${imageStyle1}`)).css('height', '15.63%');
            $($(`#${imageStyle1}`)).css('width', '15.63%');
            $($(`#${imageStyle2}`)).css('display', '');
            $($(`#${imageStyle2}`)).css('top', '30.12%');
            $($(`#${imageStyle2}`)).css('left', '37.15%');
            $($(`#${imageStyle2}`)).css('height', '15.63%');
            $($(`#${imageStyle2}`)).css('width', '15.63%');
            let shirtImage1Style = "transform: rotateY(-19deg) rotate(-1deg); top: 30.12%; left: 37.15%; height: 15.63%; width: 15.63%;"
            let shirtImage2Style = "transform: rotateY(-19deg) rotate(-1deg); top: 30.12%; left: 37.15%; height: 15.63%; width: 15.63%;"
            applyShirtStyles(shirtImage1Style, shirtImage2Style)
        }
    }
}

function getAlignmentStylesForSku(sku) {
    // Returns alignment configuration for SKUs that have custom positioning
    // Returns null if SKU doesn't have custom alignment
    // Generated from align_unique_image_on_shirt function - 76 SKUs configured
    const alignmentConfig = {
        'GLOBAL-TEE-BC-3001': {
            image1: { transform: 'rotate(-14deg)', top: '16.99%', left: '14.72%', height: '15.86%', width: '15.86%' },
            image2: { transform: 'initial', top: '16.99%', left: '43.04%', height: '15.86%', width: '15.86%' }
        },
        'TEE-DT-11730': {
            image1: { transform: 'initial', top: '36.24%', left: '19.25%', height: '15.86%', width: '15.86%' },
            image2: { transform: 'initial', top: '24.46%', left: '44.17%', height: '15.86%', width: '15.86%' }
        },
        'GLOBAL-SWEAT-AWD-JH030': {
            image1: { transform: 'initial', top: '20.39%', left: '26.73%', height: '16.99%', width: '16.99%' },
            image2: { transform: 'initial', top: '20.39%', left: '26.73%', height: '16.99%', width: '16.99%' }
        },
        'GLOBAL-SWEAT-DT-97100': {
            image1: { transform: 'initial', top: '26.95%', left: '39.18%', height: '19.93%', width: '19.93%' },
            image2: { transform: 'initial', top: '26.95%', left: '39.18%', height: '19.93%', width: '19.93%' }
        },
        'GLOBAL-SWEAT-DT-99100': {
            image1: { transform: 'initial', top: '20.84%', left: '38.96%', height: '19.93%', width: '19.93%' },
            image2: { transform: 'initial', top: '20.84%', left: '38.96%', height: '19.93%', width: '19.93%' }
        },
        'GLOBAL-HOOD-AWD-JH001': {
            image1: { transform: 'initial', top: '19.25%', left: '14.72%', height: '13.59%', width: '13.59%' },
            image2: { transform: 'initial', top: '31.71%', left: '41.9%', height: '13.59%', width: '13.59%' }
        },
        'GLOBAL-HOOD-AWD-JH050': {
            image1: { display: 'none' },
            image2: { display: 'none' }
        },
        'GLOBAL-HOOD-DT-99200': {
            image1: { transform: 'initial', top: '25.14%', left: '36.47%', height: '20.61%', width: '20.61%' },
            image2: { transform: 'initial', top: '25.14%', left: '36.47%', height: '20.61%', width: '20.61%' }
        },
        'GLOBAL-LS-TEE-BC-3501': {
            image1: { transform: 'rotateY(-3deg) rotate(2deg)', top: '22.2%', left: '41.45%', height: '17.89%', width: '17.89%' },
            image2: { transform: 'rotateY(-3deg) rotate(2deg)', top: '22.2%', left: '41.45%', height: '17.89%', width: '17.89%' }
        },
        'GLOBAL-LS-TEE-GIL-2400': {
            image1: { transform: 'initial', top: '18.12%', left: '27.18%', height: '15.86%', width: '15.86%' },
            image2: { transform: 'initial', top: '18.12%', left: '27.18%', height: '15.86%', width: '15.86%' }
        },
        'GLOBAL-TEE-GIL-64000': {
            image1: { transform: 'initial', top: '16.31%', left: '24.24%', height: '15.86%', width: '15.86%' },
            image2: { transform: 'initial', top: '16.31%', left: '24.24%', height: '15.86%', width: '15.86%' }
        },
        'GLOBAL-TEE-BC-3005': {
            image1: { transform: 'rotateY(-4deg) rotate(-5deg)', top: '29.45%', left: '38.05%', height: '18.57%', width: '18.57%' },
            image2: { transform: 'rotateY(-4deg) rotate(-5deg)', top: '29.45%', left: '38.05%', height: '18.57%', width: '18.57%' }
        },
        'GLOBAL-TEE-GIL-64V00': {
            image1: { transform: 'initial', top: '27.18%', left: '41%', height: '17.89%', width: '17.89%' },
            image2: { transform: 'initial', top: '27.18%', left: '41%', height: '17.89%', width: '17.89%' }
        },
        'TEE-BC-3006': {
            image1: { transform: 'initial', top: '16.99%', left: '26.05%', height: '15.86%', width: '15.86%' },
            image2: { transform: 'initial', top: '16.99%', left: '26.05%', height: '15.86%', width: '15.86%' }
        },
        'TEE-AS-5001': {
            image1: { transform: 'rotate(-1deg)', top: '26.05%', left: '41.22%', height: '19.48%', width: '19.48%' },
            image2: { transform: 'rotate(-1deg)', top: '26.05%', left: '41.22%', height: '19.48%', width: '19.48%' }
        },
        'TT-GIL-64200': {
            image1: { transform: 'initial', top: '20.39%', left: '26.05%', height: '16.99%', width: '16.99%' },
            image2: { transform: 'initial', top: '20.39%', left: '26.05%', height: '16.99%', width: '16.99%' }
        },
        'GLOBAL-TEE-GIL-64000L': {
            image1: { transform: 'initial', top: '19.25%', left: '27.18%', height: '15.86%', width: '15.86%' },
            image2: { transform: 'initial', top: '19.25%', left: '27.18%', height: '15.86%', width: '15.86%' }
        },
        'GLOBAL-TEE-BC-6004': {
            image1: { transform: 'initial', top: '18.12%', left: '25.37%', height: '15.86%', width: '15.86%' },
            image2: { transform: 'initial', top: '18.12%', left: '25.37%', height: '15.86%', width: '15.86%' }
        },
        'GLOBAL-TEE-BC-6035': {
            image1: { transform: 'rotate(-2deg)', top: '35.79%', left: '38.73%', height: '18.35%', width: '18.35%' },
            image2: { transform: 'rotate(-2deg)', top: '35.79%', left: '38.73%', height: '18.35%', width: '18.35%' }
        },
        'TEE-AS-4008': {
            image1: { transform: 'rotate(-2deg)', top: '26.95%', left: '41.45%', height: '18.8%', width: '18.8%' },
            image2: { transform: 'rotate(-2deg)', top: '26.95%', left: '41.45%', height: '18.8%', width: '18.8%' }
        },
        'TEE-SS-STTW039': {
            image1: { transform: 'initial', top: '22.65%', left: '26.73%', height: '15.86%', width: '15.86%' },
            image2: { transform: 'initial', top: '22.65%', left: '26.73%', height: '15.86%', width: '15.86%' }
        },
        'TEE-SS-STTW023': {
            image1: { transform: 'initial', top: '33.98%', left: '26.05%', height: '15.86%', width: '15.86%' },
            image2: { transform: 'initial', top: '33.98%', left: '26.05%', height: '15.86%', width: '15.86%' }
        },
        'TEE-SS-STTW036': {
            image1: { transform: 'initial', top: '35.11%', left: '27.18%', height: '15.86%', width: '15.86%' },
            image2: { transform: 'initial', top: '35.11%', left: '27.18%', height: '15.86%', width: '15.86%' }
        },
        'TEE-SS-STTW032': {
            image1: { transform: 'initial', top: '28.31%', left: '26.73%', height: '13.59%', width: '13.59%' },
            image2: { transform: 'initial', top: '28.31%', left: '26.73%', height: '13.59%', width: '13.59%' }
        },
        'TEE-SS-STTW112': {
            image1: { transform: 'initial', top: '38.51%', left: '28.99%', height: '15.86%', width: '15.86%' },
            image2: { transform: 'initial', top: '38.51%', left: '28.99%', height: '15.86%', width: '15.86%' }
        },
        'TT-SS-STTW038': {
            image1: { transform: 'initial', top: '20.39%', left: '27.41%', height: '11.33%', width: '11.33%' },
            image2: { transform: 'initial', top: '20.39%', left: '27.41%', height: '11.33%', width: '11.33%' }
        },
        'HOOD-AWD-JH001F': {
            image1: { transform: 'initial', top: '33.3%', left: '39.18%', height: '19.03%', width: '19.03%' },
            image2: { transform: 'initial', top: '33.3%', left: '39.18%', height: '19.03%', width: '19.03%' }
        },
        'A-KS-JH030B': {
            image1: { transform: 'initial', top: '19.25%', left: '23.78%', height: '20.39%', width: '20.39%' },
            image2: { transform: 'initial', top: '19.25%', left: '23.78%', height: '20.39%', width: '20.39%' }
        },
        'A-KH-JH001B': {
            image1: { transform: 'initial', top: '19.25%', left: '24.46%', height: '20.39%', width: '20.39%' },
            image2: { transform: 'initial', top: '19.25%', left: '24.46%', height: '20.39%', width: '20.39%' }
        },
        'GLOBAL-TEE-RS-3321': {
            image1: { transform: 'rotate(3deg)', top: '47.11%', left: '40.09%', height: '16.76%', width: '16.76%' },
            image2: { transform: 'rotate(3deg)', top: '47.11%', left: '40.09%', height: '16.76%', width: '16.76%' }
        },
        'GLOBAL-TEE-LAT-6101': {
            image1: { transform: 'rotate(11deg)', top: '39.64%', left: '41.45%', height: '20.39%', width: '20.39%' },
            image2: { transform: 'rotate(11deg)', top: '39.64%', left: '41.45%', height: '20.39%', width: '20.39%' }
        },
        'TEE-GIL-64000B': {
            image1: { transform: 'initial', top: '16.99%', left: '24.24%', height: '19.25%', width: '19.25%' },
            image2: { transform: 'initial', top: '16.99%', left: '24.24%', height: '19.25%', width: '19.25%' }
        },
        'GLOBAL-BB-RS-4424': {
            image1: { transform: 'initial', top: '15.86%', left: '21.52%', height: '24.92%', width: '24.92%' },
            image2: { transform: 'initial', top: '15.86%', left: '21.52%', height: '24.92%', width: '24.92%' }
        },
        'GLOBAL-BB-RS-4411': {
            image1: { transform: 'initial', top: '29.9%', left: '39.41%', height: '18.35%', width: '18.35%' },
            image2: { transform: 'initial', top: '29.9%', left: '39.41%', height: '18.35%', width: '18.35%' }
        },
        'GLOBAL-TEE-RS-3322': {
            image1: { transform: 'rotate(-1deg)', top: '31.71%', left: '41%', height: '23.78%', width: '23.78%' },
            image2: { transform: 'rotate(-1deg)', top: '31.71%', left: '41%', height: '23.78%', width: '23.78%' }
        },
        'GLOBAL-HOOD-GIL-18500B': {
            image1: { transform: 'rotate(-1deg)', top: '27.18%', left: '40.54%', height: '17.89%', width: '17.89%' },
            image2: { transform: 'rotate(-1deg)', top: '27.18%', left: '40.54%', height: '17.89%', width: '17.89%' }
        },
        'GLOBAL-HOOD-GIL-18600B': {
            image1: { transform: 'rotate(-3deg)', top: '33.52%', left: '37.37%', height: '18.12%', width: '18.12%' },
            image2: { transform: 'rotate(-3deg)', top: '33.52%', left: '37.37%', height: '18.12%', width: '18.12%' }
        },
        'HOOD-AWD-JH001B': {
            image1: { transform: 'rotate(-2deg)', top: '26.05%', left: '41.68%', height: '18.57%', width: '18.57%' },
            image2: { transform: 'rotate(-2deg)', top: '26.05%', left: '41.68%', height: '18.57%', width: '18.57%' }
        },
        'HOOD-SS-STSK911': {
            image1: { transform: 'initial', top: '29.45%', left: '37.15%', height: '19.25%', width: '19.25%' },
            image2: { transform: 'initial', top: '29.45%', left: '37.15%', height: '19.25%', width: '19.25%' }
        },
        'GLOBAL-SWEAT-GIL-18000B': {
            image1: { transform: 'initial', top: '43.49%', left: '40.77%', height: '14.04%', width: '14.04%' },
            image2: { transform: 'initial', top: '43.49%', left: '40.77%', height: '14.04%', width: '14.04%' }
        },
        'SWEAT-AWD-JH030B': {
            image1: { transform: 'initial', top: '28.99%', left: '40.09%', height: '20.16%', width: '20.16%' },
            image2: { transform: 'initial', top: '28.99%', left: '40.09%', height: '20.16%', width: '20.16%' }
        },
        'GLOBAL-TEE-GIL-64000B': {
            image1: { transform: 'rotate(-2deg)', top: '29.9%', left: '38.73%', height: '19.48%', width: '19.48%' },
            image2: { transform: 'rotate(-2deg)', top: '29.9%', left: '38.73%', height: '19.48%', width: '19.48%' }
        },
        'GLOBAL-TEE-GIL-67000B': {
            image1: { transform: 'rotate(-2deg)', top: '24.24%', left: '42.13%', height: '16.53%', width: '16.53%' },
            image2: { transform: 'rotate(-2deg)', top: '24.24%', left: '42.13%', height: '16.53%', width: '16.53%' }
        },
        'GLOBAL-TEE-GIL-8000B': {
            image1: { transform: 'initial', top: '43.04%', left: '42.58%', height: '13.59%', width: '13.59%' },
            image2: { transform: 'initial', top: '43.04%', left: '42.58%', height: '13.59%', width: '13.59%' }
        },
        'TEE-SS-STTK909': {
            image1: { transform: 'initial', top: '25.59%', left: '38.73%', height: '19.25%', width: '19.25%' },
            image2: { transform: 'initial', top: '25.59%', left: '38.73%', height: '19.25%', width: '19.25%' }
        },
        'GLOBAL-3-4-TEE-BC-3200': {
            image1: { transform: 'rotateY(-22deg)', top: '26.5%', left: '42.58%', height: '14.5%', width: '14.5%' },
            image2: { transform: 'rotateY(-22deg)', top: '26.5%', left: '42.58%', height: '14.5%', width: '14.5%' }
        },
        'GLOBAL-TEE-BC-3003': {
            image1: { transform: 'rotateY(-29deg)', top: '26.05%', left: '37.6%', height: '16.76%', width: '16.76%' },
            image2: { transform: 'rotateY(-29deg)', top: '26.05%', left: '37.6%', height: '16.76%', width: '16.76%' }
        },
        'TEE-AA-2001': {
            image1: { transform: 'rotateY(-3deg) rotate(-3deg)', top: '26.27%', left: '37.6%', height: '15.18%', width: '15.18%' },
            image2: { transform: 'rotateY(-3deg) rotate(-3deg)', top: '26.27%', left: '37.6%', height: '15.18%', width: '15.18%' }
        },
        'TEE-CC-1717': {
            image1: { transform: 'rotate(2deg)', top: '22.88%', left: '42.36%', height: '16.76%', width: '16.76%' },
            image2: { transform: 'rotate(2deg)', top: '22.88%', left: '42.36%', height: '16.76%', width: '16.76%' }
        },
        'TEE-SS-STTM559': {
            image1: { transform: 'rotate(-1deg)', top: '23.33%', left: '40.09%', height: '19.93%', width: '19.93%' },
            image2: { transform: 'rotate(-1deg)', top: '23.33%', left: '40.09%', height: '19.93%', width: '19.93%' }
        },
        'TEE-SS-STTU758': {
            image1: { transform: 'rotate(-4deg)', top: '26.5%', left: '36.01%', height: '19.03%', width: '19.03%' },
            image2: { transform: 'rotate(-4deg)', top: '26.5%', left: '36.01%', height: '19.03%', width: '19.03%' }
        },
        'TEE-SS-STTU959': {
            image1: { transform: 'rotateY(-10deg) rotate(-1deg)', top: '21.06%', left: '36.92%', height: '20.39%', width: '20.39%' },
            image2: { transform: 'rotateY(-10deg) rotate(-1deg)', top: '21.06%', left: '36.92%', height: '20.39%', width: '20.39%' }
        },
        'HOOD-BC-3719': {
            image1: { transform: 'rotateY(-28deg)', top: '22.2%', left: '40.09%', height: '20.61%', width: '20.61%' },
            image2: { transform: 'rotateY(-28deg)', top: '22.2%', left: '40.09%', height: '20.61%', width: '20.61%' }
        },
        'GLOBAL-LS-TEE-GIL-5400': {
            image1: { transform: 'rotate(-1deg)', top: '22.88%', left: '41%', height: '15.63%', width: '15.63%' },
            image2: { transform: 'rotate(-1deg)', top: '22.88%', left: '41%', height: '15.63%', width: '15.63%' }
        },
        'LS-TEE-CC-6014': {
            image1: { transform: 'rotate(-1deg)', top: '20.39%', left: '40.09%', height: '18.12%', width: '18.12%' },
            image2: { transform: 'rotate(-1deg)', top: '20.39%', left: '40.09%', height: '18.12%', width: '18.12%' }
        },
        'LS-TEE-SS-STTU199': {
            image1: { transform: 'rotate(5deg)', top: '24.69%', left: '38.51%', height: '20.39%', width: '20.39%' },
            image2: { transform: 'rotate(5deg)', top: '24.69%', left: '38.51%', height: '20.39%', width: '20.39%' }
        },
        'GLOBAL-POLO-GIL-8800': {
            image1: { transform: 'rotate(1deg)', top: '37.83%', left: '42.36%', height: '15.18%', width: '15.18%' },
            image2: { transform: 'rotate(1deg)', top: '37.83%', left: '42.36%', height: '15.18%', width: '15.18%' }
        },
        'TEE-POLO-PC-KP1500': {
            image1: { transform: 'initial', top: '28.31%', left: '39.64%', height: '19.71%', width: '19.71%' },
            image2: { transform: 'initial', top: '28.31%', left: '39.64%', height: '19.71%', width: '19.71%' }
        },
        'TEE-POLO-PGN-100': {
            image1: { transform: 'rotate(2deg)', top: '33.98%', left: '38.51%', height: '21.74%', width: '21.74%' },
            image2: { transform: 'rotate(2deg)', top: '33.98%', left: '38.51%', height: '21.74%', width: '21.74%' }
        },
        'SWEAT-ITC-SS3000': {
            image1: { transform: 'rotateY(371deg) rotate(7deg)', top: '45.3%', left: '34.65%', height: '20.16%', width: '20.16%' },
            image2: { transform: 'rotateY(371deg) rotate(7deg)', top: '45.3%', left: '34.65%', height: '20.16%', width: '20.16%' }
        },
        'SWEAT-SS-STSU823': {
            image1: { transform: 'initial', top: '23.78%', left: '39.18%', height: '21.97%', width: '21.97%' },
            image2: { transform: 'initial', top: '23.78%', left: '39.18%', height: '21.97%', width: '21.97%' }
        },
        'GLOBAL-TT-BC-3480': {
            image1: { transform: 'rotateY(6deg)', top: '29.67%', left: '42.13%', height: '16.99%', width: '16.99%' },
            image2: { transform: 'rotateY(6deg)', top: '29.67%', left: '42.13%', height: '16.99%', width: '16.99%' }
        },
        'GLOBAL-TT-GIL-5200': {
            image1: { transform: 'rotateY(-28deg) rotate(-5deg)', top: '40.54%', left: '38.73%', height: '13.36%', width: '13.36%' },
            image2: { transform: 'rotateY(-28deg) rotate(-5deg)', top: '40.54%', left: '38.73%', height: '13.36%', width: '13.36%' }
        },
        'GLOBAL-TEE-BC-3413': {
            image1: { transform: 'rotate(-1deg)', top: '24.24%', left: '38.73%', height: '18.57%', width: '18.57%' },
            image2: { transform: 'rotate(-1deg)', top: '24.24%', left: '38.73%', height: '18.57%', width: '18.57%' }
        },
        'TEE-PKT-CC-6030': {
            image1: { transform: 'rotate(3deg)', top: '28.54%', left: '41.45%', height: '18.12%', width: '18.12%' },
            image2: { transform: 'rotate(3deg)', top: '28.54%', left: '41.45%', height: '18.12%', width: '18.12%' }
        },
        'GLOBAL-TEE-BC-1010': {
            image1: { transform: 'rotateY(-8deg) rotate(3deg)', top: '36.69%', left: '34.43%', height: '27.63%', width: '26.95%' },
            image2: { transform: 'rotateY(-8deg) rotate(3deg)', top: '36.69%', left: '34.43%', height: '27.63%', width: '26.95%' }
        },
        'TEE-CC-1566': {
            image1: { transform: 'rotateY(1deg)', top: '38.05%', left: '40.32%', height: '16.53%', width: '16.53%' },
            image2: { transform: 'rotateY(1deg)', top: '38.05%', left: '40.32%', height: '16.53%', width: '16.53%' }
        },
        'GLOBAL-TT-BC-1012': {
            image1: { transform: 'initial', top: '38.51%', left: '42.58%', height: '16.99%', width: '16.99%' },
            image2: { transform: 'initial', top: '38.51%', left: '42.58%', height: '16.99%', width: '16.99%' }
        },
        'GLOBAL-TT-BC-1013': {
            image1: { transform: 'rotateY(-8deg) rotate(6deg)', top: '48.47%', left: '42.81%', height: '16.99%', width: '16.99%' },
            image2: { transform: 'rotateY(-8deg) rotate(6deg)', top: '48.47%', left: '42.81%', height: '16.99%', width: '16.99%' }
        },
        'GLOBAL-TT-BC-1019': {
            image1: { transform: 'rotateY(-4deg) rotate(1deg)', top: '31.71%', left: '36.92%', height: '18.8%', width: '18.8%' },
            image2: { transform: 'rotateY(-4deg) rotate(1deg)', top: '31.71%', left: '36.92%', height: '18.8%', width: '18.8%' }
        },
        'GLOBAL-TT-BC-6008': {
            image1: { transform: 'rotateY(7deg) rotate(2deg)', top: '33.52%', left: '42.13%', height: '17.89%', width: '17.89%' },
            image2: { transform: 'rotateY(7deg) rotate(2deg)', top: '33.52%', left: '42.13%', height: '17.89%', width: '17.89%' }
        },
        'GLOBAL-TT-BC-8800': {
            image1: { transform: 'rotateY(-51deg)', top: '29.22%', left: '36.01%', height: '14.72%', width: '14.72%' },
            image2: { transform: 'rotateY(-51deg)', top: '29.22%', left: '36.01%', height: '14.72%', width: '14.72%' }
        },
        'GLOBAL-TT-BC-8803': {
            image1: { transform: 'rotate(-2deg)', top: '22.88%', left: '39.86%', height: '15.63%', width: '15.63%' },
            image2: { transform: 'rotate(-2deg)', top: '22.88%', left: '39.86%', height: '15.63%', width: '15.63%' }
        },
        'GLOBAL-TEE-BC-8413': {
            image1: { transform: 'rotateY(-43deg)', top: '28.77%', left: '34.43%', height: '20.16%', width: '20.16%' },
            image2: { transform: 'rotateY(-43deg)', top: '28.77%', left: '34.43%', height: '20.16%', width: '20.16%' }
        },
        'GLOBAL-TEE-BC-6005': {
            image1: { transform: 'initial', top: '31.94%', left: '39.18%', height: '18.35%', width: '18.35%' },
            image2: { transform: 'initial', top: '31.94%', left: '39.18%', height: '18.35%', width: '18.35%' }
        },
        'GLOBAL-TEE-GIL-64V00L': {
            image1: { transform: 'rotateY(-19deg) rotate(-1deg)', top: '30.12%', left: '37.15%', height: '15.63%', width: '15.63%' },
            image2: { transform: 'rotateY(-19deg) rotate(-1deg)', top: '30.12%', left: '37.15%', height: '15.63%', width: '15.63%' }
        }
    };

    return alignmentConfig[sku] || null;
}

function addSelectedProductToCart() {
    const lightspeedData = productCatalogState.lightspeedData;
    const familyData = lightspeedData.family_dict;

    // Validate we have a SKU selected
    if (!productCatalogState.currentSku) {
        alert('Please select all product options before adding to cart.');
        return;
    }

    // Validate we have a price calculated
    if (!productCatalogState.estimatedPrice) {
        alert('Please calculate the price before adding to cart.');
        return;
    }

    const sku = productCatalogState.currentSku;
    const variantSku = productCatalogState.currentVariantSku;
    const skuData = familyData.sub_skus[sku];

    // Get description
    const apiDesc = Array.isArray(lightspeedData.api_description) && lightspeedData.api_description.length > 0
        ? lightspeedData.api_description[0]
        : productCatalogState.selectedSkuFamily;

    const prodigiDesc = Array.isArray(lightspeedData.prodigi_description) && lightspeedData.prodigi_description.length > 0
        ? lightspeedData.prodigi_description[0]
        : '';

    // Extract currency from price (format: "123.45 (USD)" or "123.45;USD")
    const price = productCatalogState.estimatedPrice;
    let currency = '';

    if (price.includes('(') && price.includes(')')) {
        // Format: "123.45 (USD)"
        currency = price.split('(')[1].split(')')[0];
    } else if (price.includes(';')) {
        // Format: "123.45;USD"
        currency = price.split(';')[0];
    }

    // Check existing cart for currency match
    let cart = getUserSession2('shopping_cart');
    let currencyMismatch = false;
    let cartCurrency = '';

    if (cart && cart.length > 0) {
        for (let i = 0; i < cart.length; i++) {
            let existingPrice = cart[i].price;
            let existingCurrency = '';

            if (existingPrice.includes('(') && existingPrice.includes(')')) {
                existingCurrency = existingPrice.split('(')[1].split(')')[0];
            } else if (existingPrice.includes(';')) {
                existingCurrency = existingPrice.split(';')[0];
            }

            if (existingCurrency && currency && existingCurrency !== currency) {
                currencyMismatch = true;
                cartCurrency = existingCurrency;
                break;
            }
        }
    }

    if (currencyMismatch) {
        alert(`Currency mismatch! All items in your cart must use the same currency.\n\nYour cart is currently using: ${cartCurrency}\nThis product uses: ${currency}\n\nPlease select a product with the same currency or clear your cart.`);
        return;
    }

    // Cross-border payout compatibility check
    // ST (Separate Transfer) eligible: US platform can transfer to accounts in US, UK, EEA, CA, CH
    const ST_ELIGIBLE_COUNTRIES = ['US', 'GI', 'GB', 'AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE', 'GR', 'HU', 'IE', 'IT', 'LV', 'LT', 'LU', 'MT', 'NL', 'PL', 'PT', 'RO', 'SK', 'SI', 'ES', 'SE', 'CH', 'CA', 'NO', 'LI'];
    const newItemStore = productCatalogState.designOwnerStore || 'main';
    const newItemCountry = productCatalogState.designOwnerCountry || '';

    if (newItemStore !== 'main' && newItemCountry && cart && cart.length > 0) {
        const newItemIsSTEligible = ST_ELIGIBLE_COUNTRIES.includes(newItemCountry);

        // Get existing partner store items in cart (skip 'main' items)
        const existingPartnerItems = cart.filter(item => item.designOwnerStore && item.designOwnerStore !== 'main');

        if (existingPartnerItems.length > 0) {
            const existingCountry = existingPartnerItems[0].designOwnerCountry || '';
            const existingIsSTEligible = ST_ELIGIBLE_COUNTRIES.includes(existingCountry);

            // Cannot mix ST-eligible and non-ST items
            if (newItemIsSTEligible !== existingIsSTEligible) {
                alert(`This item cannot be added to your cart with the current items due to Stripe cross-border payout restrictions.\n\nPlease purchase this item separately.`);
                return;
            }

            // Non-ST items are locked to a single store per transaction
            if (!newItemIsSTEligible) {
                const existingStore = existingPartnerItems[0].designOwnerStore;
                if (newItemStore !== existingStore) {
                    alert(`Your cart contains items from "${existingStore}". Due to Stripe payout regulations, items from stores in different regions must be purchased separately.\n\nPlease purchase this item in a separate transaction.`);
                    return;
                }
            }
        }
    }

    // Get image data - either from storefront URL or canvas
    let dataURL;
    if (productCatalogState.storefrontImageUrl) {
        // Using storefront image URL directly
        dataURL = productCatalogState.storefrontImageUrl;
        console.log('Using storefront image URL:', dataURL);
    } else {
        // Get canvas data URL with all user modifications
        const canvas = document.getElementById('c');
        if (!canvas) {
            alert('No design found. Please create a design first.');
            return;
        }
        dataURL = canvas.toDataURL('image/png');
        console.log('Captured design from canvas');
    }

    // Get selected shirt style (wholeShirt vs pocket) if it exists
    let shirtStyle = 'centered-btn'; // Default to centered
    const shirtStyleElement = document.getElementById('selected-shirt-style');
    if (shirtStyleElement && shirtStyleElement.value) {
        shirtStyle = shirtStyleElement.value;
        console.log('Selected shirt style:', shirtStyle);
    }

    // Get alignment styles for this SKU and shirt style
    let shirtImage1Style = 'n/a';
    let shirtImage2Style = 'n/a';

    if (shirtStyle === 'wholeShirt-btn' || shirtStyle === 'centered-btn') {
        // Get alignment from align_unique_image_on_shirt logic
        const alignmentConfig = getAlignmentStylesForSku(sku);
        if (alignmentConfig) {
            // Convert object styles to CSS string
            shirtImage1Style = Object.entries(alignmentConfig.image1)
                .map(([key, val]) => `${key}: ${val}`)
                .join('; ');
            shirtImage2Style = Object.entries(alignmentConfig.image2)
                .map(([key, val]) => `${key}: ${val}`)
                .join('; ');
            console.log('Applied alignment config for SKU:', sku);
        } else {
            // Use default alignment if no specific config exists
            shirtImage1Style = 'transform: initial; top: 100px; left: 100px; height: 80px; width: 80px; display: none;';
            shirtImage2Style = 'transform: initial; top: 100px; left: 100px; height: 80px; width: 80px; display: none;';
            console.log('Using default alignment for SKU:', sku);
        }
    }

    // Update hidden form fields for save_data_url endpoint
    const quantityInput = document.getElementById('productQuantity');
    const quantity = quantityInput ? quantityInput.value : '1';

    // Convert attributes to JSON string for backend
    const attributesJson = JSON.stringify(productCatalogState.selectedAttributes);
    console.log('AttributesJSON: ',attributesJson)

    // Get print areas from SKU data (at SKU level)
    const printAreas = skuData?.printAreas || {};

    // Get print area sizes from the matching variant
    let printAreaSizes = {};
    if (skuData?.variants && Array.isArray(skuData.variants)) {
        // Find the variant that matches our selected attributes
        const matchingVariant = skuData.variants.find(variant => {
            const variantAttrs = variant.attributes || {};
            const selectedAttrs = productCatalogState.selectedAttributes;

            // Check if all selected attributes match this variant
            return Object.keys(selectedAttrs).every(key => {
                return variantAttrs[key] === selectedAttrs[key];
            });
        });

        if (matchingVariant && matchingVariant.printAreaSizes) {
            printAreaSizes = matchingVariant.printAreaSizes;
        }
    }

    const printAreasJson = JSON.stringify(printAreas);
    const printAreaSizesJson = JSON.stringify(printAreaSizes);
    console.log('Print Areas:', printAreas);
    console.log('Print Area Sizes:', printAreaSizes);
    console.log('Catalog State:', productCatalogState);

    const hiddenFields = {
        'dataUrlHidden': dataURL,
        'productList': productCatalogState.selectedCategory1,
        'subProductList': productCatalogState.selectedCategory2,
        'itemList': productCatalogState.selectedCategory4 || productCatalogState.selectedCategory3,
        'sizeList': productCatalogState.selectedAttributes.size || 'n/a',  // Keep for backwards compatibility
        'colorList': productCatalogState.selectedAttributes.color || 'n/a',  // Keep for backwards compatibility
        'prodigiAttributes': attributesJson,  // NEW: Send all attributes as JSON
        'printAreas': printAreasJson,  // NEW: Send print areas as JSON
        'printAreaSizes': printAreaSizesJson,  // NEW: Send print area sizes as JSON
        'quantityList': quantity,
        'countryList': productCatalogState.selectedCountry,
        'priceList': productCatalogState.estimatedPrice || '',
        'selected-shirt-style': shirtStyle,
        'shirtImage1Style': shirtImage1Style,
        'shirtImage2Style': shirtImage2Style,
        'skuList': sku,  // Add SKU for cart rendering
        'skuFamilyList': productCatalogState.selectedSkuFamily,  // Add SKU family
        'variantSkuList': variantSku,  // Add variant SKU
        'designCategory': productCatalogState.designCategory || '',  // Design category from storefront
        'designOwnerCountry': productCatalogState.designOwnerCountry || ''  // Country of design owner store
    };

    console.log('Hidden Fields: ', hiddenFields)

    // Update or create hidden fields
    Object.entries(hiddenFields).forEach(([id, value]) => {
        let input = document.getElementById(id);
        if (input) {
            // Update existing field
            input.value = value;
        } else {
            // Create new field if it doesn't exist
            input = document.createElement('input');
            input.type = 'hidden';
            input.id = id;
            input.value = value;
            document.body.appendChild(input);
        }
    });

    console.log('Hidden Fields 2', hiddenFields)

    console.log('Uploading canvas to MinIO and adding to cart...');

    // Use the existing save_data_url flow which uploads image to MinIO and adds to cart
    const add_to_cart_data = ['dataUrlHidden', 'productList', 'subProductList', 'itemList', 'prodigiAttributes', 'printAreas', 'printAreaSizes', 'quantityList', 'countryList', 'priceList', 'selected-shirt-style', 'shirtImage1Style', 'shirtImage2Style', 'skuList', 'skuFamilyList', 'variantSkuList', 'designCategory', 'designOwnerCountry'];
    let { data, responseType } = ajax_package(add_to_cart_data, 'json_only', 'save_data_url');
    // Per-item partner: use the design owner store, not the global partner_store
    data.partner = productCatalogState.designOwnerStore || 'main';

    console.log('Data being sent to save_data_url:', data);

    // Make the ajax request - response handler will add to cart
    ajax_request(data, responseType);

    // Close modal - success alert will show when response comes back
    // closeProductSelectionModal();
}


// =============================================================================
// DESIGN STUDIO - CANVAS EDITOR & IMAGE LIBRARY
// Extracted from OLD_FILES for intern design studio sandbox section
// =============================================================================

function createSelectWithOptions(parentElement, attributes, options, firstOption, startingValue = '', fonts = '') {
    const select = createAndAppendElement('select', attributes, parentElement);
    option(select, { value: startingValue, selected: true, innerHTML: firstOption });

    let fontsToLoad = [];
    if (fonts === 'fonts') {
        Object.keys(options).forEach(key => {
            createAndAppendElement('option', { value: key, innerHTML: options[key], style: `font-family: ${key};` }, select);
            fontsToLoad.push(key);
        });
    } else {
        Object.keys(options).forEach(key => {
            createAndAppendElement('option', { value: key, innerHTML: options[key] }, select);
        });
    }
    if (fonts === 'fonts') {
        WebFont.load({ google: { families: fontsToLoad } });
    }
}

// =============================================================================
// CANVA-STYLE CANVAS ENGINE
// =============================================================================

var _ceHistory = [];
var _ceHistoryIdx = -1;
var _ceMaxHistory = 30;
var _ceSuppressHistory = false;
var _ceClipboard = null;
var _ceIsPanning = false;
var _cePanLastX = 0;
var _cePanLastY = 0;
var _ceSpaceHeld = false;
var _ceZoomLevel = 1;
var _ceLayerCounter = 0;
var _ceOnChange = null;
var _ceArtboardWidth = 800;
var _ceArtboardHeight = 600;
var _ceArtboard = null;

function _ceCreateArtboard(color) {
    _ceArtboard = new fabric.Rect({
        left: 0,
        top: 0,
        width: _ceArtboardWidth,
        height: _ceArtboardHeight,
        fill: color || '#ffffff',
        selectable: false,
        evented: false,
        hasControls: false,
        hasBorders: false,
        hoverCursor: 'default',
        excludeFromExport: false,
        _ceIsArtboard: true
    });
    return _ceArtboard;
}

function _ceFitArtboardToView() {
    if (!myCanvas) return;
    var container = document.querySelector('.ce-canvas-area');
    if (!container) return;
    var cw = container.clientWidth;
    var ch = container.clientHeight;
    var padding = 40;
    var scaleX = (cw - padding * 2) / _ceArtboardWidth;
    var scaleY = (ch - padding * 2) / _ceArtboardHeight;
    var zoom = Math.min(scaleX, scaleY, 1);
    var vpx = (cw - _ceArtboardWidth * zoom) / 2;
    var vpy = (ch - _ceArtboardHeight * zoom) / 2;
    myCanvas.setViewportTransform([zoom, 0, 0, zoom, vpx, vpy]);
    _ceZoomLevel = zoom;
}

function _ceCenterViewport(zoom) {
    if (!myCanvas) return;
    var cw = myCanvas.getWidth();
    var ch = myCanvas.getHeight();
    var vpx = (cw - _ceArtboardWidth * zoom) / 2;
    var vpy = (ch - _ceArtboardHeight * zoom) / 2;
    myCanvas.setViewportTransform([zoom, 0, 0, zoom, vpx, vpy]);
}

function _ceResizeCanvasToContainer() {
    if (!myCanvas) return;
    var container = document.querySelector('.ce-canvas-area');
    if (!container) return;
    var cw = container.clientWidth;
    var ch = container.clientHeight;
    if (cw <= 0 || ch <= 0) return;
    myCanvas.setWidth(cw);
    myCanvas.setHeight(ch);
    _ceCenterViewport(_ceZoomLevel);
    myCanvas.renderAll();
}

function build_canvas(result, shirtColor, image_url) {
    var container = document.querySelector('.ce-canvas-area');
    var canvas_width = container ? container.clientWidth : _ceArtboardWidth;
    var canvas_height = container ? container.clientHeight : _ceArtboardHeight;

    if (myCanvas) {
        myCanvas.dispose();
    }

    myCanvas = new fabric.Canvas('c', {
        width: canvas_width,
        height: canvas_height,
        preserveObjectStacking: true,
        selection: true,
        backgroundColor: 'transparent'
    });

    _ceHistory = [];
    _ceHistoryIdx = -1;
    _ceClipboard = null;
    _ceZoomLevel = 1;
    _ceLayerCounter = 0;

    _ceSuppressHistory = true;
    myCanvas.add(_ceCreateArtboard('#ffffff'));
    _ceSuppressHistory = false;

    _ceFitArtboardToView();

    myCanvas.on('object:modified', function() { _cePushHistory(); _ceNotifyChange(); });
    myCanvas.on('object:added', function() { _cePushHistory(); _ceNotifyChange(); });
    myCanvas.on('object:removed', function() { _cePushHistory(); _ceNotifyChange(); });
    myCanvas.on('selection:created', function() { _ceNotifyChange(); });
    myCanvas.on('selection:updated', function() { _ceNotifyChange(); });
    myCanvas.on('selection:cleared', function() { _ceNotifyChange(); });

    myCanvas.on('mouse:wheel', function(opt) {
        if (!opt.e.ctrlKey && !opt.e.metaKey) return;
        opt.e.preventDefault();
        opt.e.stopPropagation();
        var delta = opt.e.deltaY;
        var zoom = myCanvas.getZoom();
        zoom *= 0.999 ** delta;
        zoom = Math.min(Math.max(0.1, zoom), 5);
        _ceZoomLevel = zoom;
        _ceCenterViewport(zoom);
        _ceNotifyChange();
    });

    myCanvas.on('mouse:down', function(opt) {
        if (_ceSpaceHeld) {
            _ceIsPanning = true;
            _cePanLastX = opt.e.clientX;
            _cePanLastY = opt.e.clientY;
            myCanvas.selection = false;
            myCanvas.setCursor('grabbing');
        }
    });

    myCanvas.on('mouse:move', function(opt) {
        if (_ceIsPanning) {
            var vpt = myCanvas.viewportTransform;
            vpt[4] += opt.e.clientX - _cePanLastX;
            vpt[5] += opt.e.clientY - _cePanLastY;
            _cePanLastX = opt.e.clientX;
            _cePanLastY = opt.e.clientY;
            myCanvas.requestRenderAll();
        }
    });

    myCanvas.on('mouse:up', function() {
        if (_ceIsPanning) {
            _ceIsPanning = false;
            myCanvas.selection = true;
            myCanvas.setCursor('default');
        }
    });

    window.addEventListener('resize', function() { _ceResizeCanvasToContainer(); });

    if (image_url) {
        ceAddImage(image_url);
    }

    _cePushHistory();
    _ceInitKeyboard();
}

function _cePushHistory() {
    if (_ceSuppressHistory) return;
    var json = JSON.stringify(myCanvas.toJSON(['_ceName', '_ceId', '_ceIsArtboard']));
    if (_ceHistoryIdx >= 0 && _ceHistory[_ceHistoryIdx] === json) return;
    _ceHistory = _ceHistory.slice(0, _ceHistoryIdx + 1);
    _ceHistory.push(json);
    if (_ceHistory.length > _ceMaxHistory) _ceHistory.shift();
    _ceHistoryIdx = _ceHistory.length - 1;
}

function _ceRelinkArtboard() {
    if (!myCanvas) return;
    var objs = myCanvas.getObjects();
    _ceArtboard = null;
    for (var i = 0; i < objs.length; i++) {
        if (objs[i]._ceIsArtboard) {
            _ceArtboard = objs[i];
            _ceArtboard.set({ selectable: false, evented: false, hasControls: false, hasBorders: false });
            break;
        }
    }
}

function ceUndo() {
    if (!myCanvas || _ceHistoryIdx <= 0) return;
    _ceHistoryIdx--;
    _ceSuppressHistory = true;
    myCanvas.loadFromJSON(_ceHistory[_ceHistoryIdx], function() {
        _ceRelinkArtboard();
        myCanvas.renderAll();
        _ceSuppressHistory = false;
        _ceNotifyChange();
    });
}

function ceRedo() {
    if (!myCanvas || _ceHistoryIdx >= _ceHistory.length - 1) return;
    _ceHistoryIdx++;
    _ceSuppressHistory = true;
    myCanvas.loadFromJSON(_ceHistory[_ceHistoryIdx], function() {
        _ceRelinkArtboard();
        myCanvas.renderAll();
        _ceSuppressHistory = false;
        _ceNotifyChange();
    });
}

function ceCanUndo() { return _ceHistoryIdx > 0; }
function ceCanRedo() { return _ceHistoryIdx < _ceHistory.length - 1; }

function ceAddImage(url, callback) {
    if (!myCanvas) return;
    fabric.Image.fromURL(url, function(img) {
        if (!img || !img.width || !img.height) return;
        var cw = myCanvas.getWidth();
        var ch = myCanvas.getHeight();
        var maxDim = Math.min(cw, ch) * 0.6;
        var scale = Math.min(maxDim / img.width, maxDim / img.height, 1);
        _ceLayerCounter++;
        img.set({
            scaleX: scale,
            scaleY: scale,
            left: (cw / 2) - (img.width * scale / 2) + ((_ceLayerCounter % 5) * 15),
            top: (ch / 2) - (img.height * scale / 2) + ((_ceLayerCounter % 5) * 15),
            selectable: true,
            hasControls: true,
            hasBorders: true,
            _ceName: 'Image ' + _ceLayerCounter,
            _ceId: 'layer_' + _ceLayerCounter
        });
        myCanvas.add(img);
        myCanvas.setActiveObject(img);
        myCanvas.renderAll();
        if (callback) callback(img);
    }, { crossOrigin: 'anonymous' });
}

function ceAddText(text, options) {
    if (!myCanvas) return;
    var cw = myCanvas.getWidth();
    var ch = myCanvas.getHeight();
    _ceLayerCounter++;
    var defaults = {
        left: cw / 2 - 60,
        top: ch / 2 - 20,
        fontFamily: 'Arial',
        fontSize: 28,
        fill: '#000000',
        fontWeight: 'normal',
        fontStyle: 'normal',
        underline: false,
        textAlign: 'left',
        _ceName: 'Text ' + _ceLayerCounter,
        _ceId: 'layer_' + _ceLayerCounter
    };
    if (options) Object.assign(defaults, options);
    var t = new fabric.IText(text || 'Type here', defaults);
    myCanvas.add(t);
    myCanvas.setActiveObject(t);
    myCanvas.renderAll();
    return t;
}

function ceDeleteSelected() {
    if (!myCanvas) return;
    var active = myCanvas.getActiveObject();
    if (!active) return;
    if (active._ceIsArtboard) return;
    if (active.type === 'activeSelection') {
        active.forEachObject(function(obj) {
            if (!obj._ceIsArtboard) myCanvas.remove(obj);
        });
        myCanvas.discardActiveObject();
    } else {
        myCanvas.remove(active);
    }
    myCanvas.renderAll();
}

function ceCopySelected() {
    if (!myCanvas) return;
    var active = myCanvas.getActiveObject();
    if (!active) return;
    active.clone(function(cloned) { _ceClipboard = cloned; });
}

function cePaste() {
    if (!myCanvas || !_ceClipboard) return;
    _ceClipboard.clone(function(cloned) {
        myCanvas.discardActiveObject();
        cloned.set({ left: cloned.left + 20, top: cloned.top + 20, evented: true });
        if (cloned.type === 'activeSelection') {
            cloned.canvas = myCanvas;
            cloned.forEachObject(function(obj) { myCanvas.add(obj); });
            cloned.setCoords();
        } else {
            _ceLayerCounter++;
            cloned.set({
                _ceName: (cloned._ceName || 'Object') + ' copy',
                _ceId: 'layer_' + _ceLayerCounter
            });
            myCanvas.add(cloned);
        }
        _ceClipboard.top += 20;
        _ceClipboard.left += 20;
        myCanvas.setActiveObject(cloned);
        myCanvas.renderAll();
    });
}

function ceDuplicate() {
    if (!myCanvas) return;
    var active = myCanvas.getActiveObject();
    if (!active) return;
    active.clone(function(cloned) {
        _ceLayerCounter++;
        cloned.set({
            left: cloned.left + 20,
            top: cloned.top + 20,
            _ceName: (active._ceName || 'Object') + ' copy',
            _ceId: 'layer_' + _ceLayerCounter
        });
        myCanvas.add(cloned);
        myCanvas.setActiveObject(cloned);
        myCanvas.renderAll();
    });
}

// Layer management
function ceGetLayers() {
    if (!myCanvas) return [];
    var objs = myCanvas.getObjects();
    var layers = [];
    objs.forEach(function(obj, i) {
        if (obj._ceIsArtboard) return;
        layers.push({
            index: i,
            type: obj.type === 'i-text' ? 'text' : (obj.type === 'image' ? 'image' : 'object'),
            name: obj._ceName || (obj.type === 'i-text' ? 'Text' : 'Object'),
            visible: obj.visible !== false,
            locked: !obj.selectable,
            id: obj._ceId || ('obj_' + i),
            obj: obj
        });
    });
    return layers;
}

function ceSelectLayer(index) {
    if (!myCanvas) return;
    var objs = myCanvas.getObjects();
    if (index < 0 || index >= objs.length) return;
    myCanvas.setActiveObject(objs[index]);
    myCanvas.renderAll();
}

function ceMoveLayer(index, direction) {
    if (!myCanvas) return;
    var objs = myCanvas.getObjects();
    if (index < 0 || index >= objs.length) return;
    var obj = objs[index];
    if (direction === 'up' && index < objs.length - 1) {
        myCanvas.moveTo(obj, index + 1);
    } else if (direction === 'down' && index > 0) {
        myCanvas.moveTo(obj, index - 1);
    }
    myCanvas.renderAll();
    _cePushHistory();
    _ceNotifyChange();
}

function ceToggleLayerVisibility(index) {
    if (!myCanvas) return;
    var objs = myCanvas.getObjects();
    if (index < 0 || index >= objs.length) return;
    objs[index].visible = !objs[index].visible;
    myCanvas.renderAll();
    _cePushHistory();
    _ceNotifyChange();
}

function ceToggleLayerLock(index) {
    if (!myCanvas) return;
    var objs = myCanvas.getObjects();
    if (index < 0 || index >= objs.length) return;
    var obj = objs[index];
    var locked = obj.selectable;
    obj.set({ selectable: !locked, evented: !locked, hasControls: !locked });
    if (locked && myCanvas.getActiveObject() === obj) {
        myCanvas.discardActiveObject();
    }
    myCanvas.renderAll();
    _ceNotifyChange();
}

// Zoom
function ceSetZoom(level) {
    if (!myCanvas) return;
    _ceZoomLevel = level;
    _ceCenterViewport(level);
    _ceNotifyChange();
}

function ceGetZoom() { return _ceZoomLevel; }

function ceResetView() {
    if (!myCanvas) return;
    _ceFitArtboardToView();
    _ceNotifyChange();
}

function ceSetBackground(color) {
    if (!myCanvas || !_ceArtboard) return;
    _ceArtboard.set({ fill: color || '#ffffff' });
    myCanvas.renderAll();
    _cePushHistory();
    _ceNotifyChange();
}

function ceGetBackgroundColor() {
    return _ceArtboard ? (_ceArtboard.fill || '#ffffff') : '#ffffff';
}

function ceClearCanvas() {
    if (!myCanvas) return;
    myCanvas.clear();
    myCanvas.backgroundColor = 'transparent';
    _ceSuppressHistory = true;
    myCanvas.add(_ceCreateArtboard('#ffffff'));
    _ceSuppressHistory = false;
    myCanvas.renderAll();
    _ceLayerCounter = 0;
    _cePushHistory();
    _ceNotifyChange();
}

function ceSetOnChange(fn) { _ceOnChange = fn; }

function _ceNotifyChange() {
    if (typeof _ceOnChange === 'function') _ceOnChange();
}

var _ceKeyboardInitialized = false;
function _ceInitKeyboard() {
    if (_ceKeyboardInitialized) return;
    _ceKeyboardInitialized = true;

    document.addEventListener('keydown', function(e) {
        if (!myCanvas) return;
        var tag = (e.target.tagName || '').toLowerCase();
        var isEditing = tag === 'input' || tag === 'textarea' || tag === 'select';
        var isTextEditing = myCanvas.getActiveObject() && myCanvas.getActiveObject().isEditing;
        if (isEditing) return;

        if (e.code === 'Space' && !isTextEditing) {
            e.preventDefault();
            _ceSpaceHeld = true;
            myCanvas.setCursor('grab');
            myCanvas.selection = false;
        }

        if ((e.key === 'Delete' || e.key === 'Backspace') && !isTextEditing) {
            e.preventDefault();
            ceDeleteSelected();
        }

        if ((e.ctrlKey || e.metaKey) && e.key === 'z' && !e.shiftKey) {
            e.preventDefault();
            ceUndo();
        }
        if ((e.ctrlKey || e.metaKey) && (e.key === 'y' || (e.key === 'z' && e.shiftKey))) {
            e.preventDefault();
            ceRedo();
        }
        if ((e.ctrlKey || e.metaKey) && e.key === 'c' && !isTextEditing) {
            e.preventDefault();
            ceCopySelected();
        }
        if ((e.ctrlKey || e.metaKey) && e.key === 'v' && !isTextEditing) {
            e.preventDefault();
            cePaste();
        }
        if ((e.ctrlKey || e.metaKey) && e.key === 'd' && !isTextEditing) {
            e.preventDefault();
            ceDuplicate();
        }
    });

    document.addEventListener('keyup', function(e) {
        if (e.code === 'Space') {
            _ceSpaceHeld = false;
            if (myCanvas) {
                myCanvas.setCursor('default');
                myCanvas.selection = true;
            }
        }
    });
}

// Compat shims for other code that may call these
function updateShirtCanvas() {}
function applyImageZoom() {}
function resetZoomSlider() {}
function selectImageForCanvas(imgSrc) { ceAddImage(imgSrc); }
function initImageLibrarySidebar() {}
function addImageToSidebarGrid() {}
function bringAllTextToFront() {}
