
//GOOGLE_RECAPTCHA_PUBLIC_KEY
var public_key_app;
//ngrok
//public_key_app = '6LczF2srAAAAAHwy3xgtKEXmt_sVetJPWjEUP4Pu'

//aiparel.io
public_key_app = '6LfM0ScoAAAAADPWEnSkTehzaAr9ALxfWzDrGZb2';

// AJAX PIPELINE
function ajax_validate(data, job, mode) {

    switch (mode) {
        
        //🌟 
        case 'simple_post':

            // Handle simple_post (LIKE A GET REQUEST)
            switch (job) {

                // ✅ ADD MORE CASES TO HANDLE HERE
                case 'ping':
                    console.log('simple_post testing');
                    return;

                // ✅
                default:
                    console.log('simple_post default');
                    return;
            }
        //🌟 
        case 'json_only':

            // Handle submitting json only (no files or folders)
            switch (job) {
                
                // ✅ ADD MORE CASES TO HANDLE HERE
                case 'handle_login':
                    return;
                case 'create_account':
                    return;
                case 'delete_account':
                    return;
                case 'handle_edit_account':
                    return;
                case 'check_stripe_verification':
                    return;
                case 'handle_topic':
                    return;
                case 'handle_get_store_images':
                    return;
                case 'process_save_store_image':
                    return;
                case 'process_delete_store_image':
                    return;
                case 'save_data_url':
                    return;
                case 'check_order_status':
                    return;
                case 'submit_contact_form':
                    return;
                case 'forgot_password':
                    return;
                case 'submit_password_reset':
                    return;
                case 'get_popular_images':
                    return;
                case 'get_images_by_category':
                    return;
                case 'get_scene_hierarchy':
                    return;
                case 'get_featured_stores':
                    return;
                case 'get_storefront_data':
                    return;
                case 'search_images':
                    return;
                // ✅ ADD MORE CASES TO HANDLE HERE
                case 'get_pending_skus':
                    return;
                case 'run_overlay_pipeline':
                    return;
                case 'save_recipe':
                    return;

                default:
                    console.log('json_only default');
                    return;
            }
        //🌟 
        case 'single_file':

            // Handle submitting only a single file
            switch (job) {

                // ✅
                case 'testing':
                    console.log('single_file testing');
                    return;

                // ✅ ADD MORE CASES TO HANDLE HERE

                // ✅
                default:
                    console.log('single_file default');
                    return;
            }
        //🌟 
        case 'single_file_and_json':

            // Handle submitting json data and a single file
            switch (job) {

                // ✅
                case 'testing_single_file_with_json':
                    let email = data.get("email");
                    if (!emailPattern.test(email)) {
                        alert("Invalid email format. Please enter a valid email.");
                        return;
                    }
                    return;
                
                // ✅ ADD MORE CASES TO HANDLE HERE

                // ✅
                default:
                    console.log('single_file_and_json default');
                    return;
            }
        //🌟 
        case 'folder_submission':

            // Handle submitting a folder (many files - will preserve folder structure)
            switch (job) {

                // ✅
                case 'testing':
                    console.log('folder_submission testing');
                    return;

                // ✅ ADD MORE CASES TO HANDLE HERE

                // ✅
                default:
                    console.log('folder_submission default');
                    return;
            }
        //🌟 
        case 'folder_and_json':

            // Handle submitting a folder (many files - will preserve folder structure) and json
            switch (job) {

                // ✅
                case 'testing_folder_with_json':

                    let email = data.get("email");
                    if (!emailPattern.test(email)) {
                        alert("Invalid email format. Please enter a valid email.");
                        return;
                    }
                    return;

                // ✅ ADD MORE CASES TO HANDLE HERE
                
                // ✅
                default:
                    console.log('folder_and_json default');
                    return;
            }
        //🌟
        default:
            console.log('Not a recognized mode');
            return;

    }
    
}


function listenToTask(task_id, taskType = "default") {
    const source = new EventSource(`/stream/${task_id}`);
    let done_flag = false;
    
    source.onmessage = function(event) {
        done_flag = true;
        const data = event.data;
        switch (taskType) {
            case "handle_topic":
                var returned_image_url = data;
                console.log("Image URL:", returned_image_url);
                const generationMessage = document.getElementById('generationMessage');
                if (returned_image_url === "False") {
                    
                    // INJECT A MESSAGE SOMEWHERE THAT SHOWS IT FAILED
                    generationMessage.innerHTML = "Error Generating Image: Please try a different prompt";
                    generationMessage.style.display = 'block';
                    document.getElementById('topic').value = "";

                    setTimeout(() => {
                        generationMessage.style.display= 'none';
                    }, 6000);
                    hideLoader();
                    break;
                } else {
                    const storageKey = 'image_urls';
                    const daysValid = 3;

                    let existing = [];
                    try {
                        const raw = localStorage.getItem(storageKey);
                        existing = raw ? JSON.parse(raw) : [];
                    } catch (e) {
                        console.warn("Corrupt image list, resetting.");
                        existing = [];
                    }

                    const now = Date.now();
                    const newEntry = {
                        src: event.data,
                        expiry: now + daysValid * 24 * 60 * 60 * 1000
                    };

                    // Add and store updated list
                    existing.push(newEntry);
                    localStorage.setItem(storageKey, JSON.stringify(existing));

                    // Add to sidebar grid
                    addImageToSidebarGrid(newEntry.src, 'generated-image-grid');
                    // Also update canvas with the new image
                    updateShirtCanvas('src_swap', newEntry.src);
                    document.getElementById('topic').value = "";
                    break;
                }
                
            
            // ✅ ADD MORE CASES TO HANDLE HERE

            default:
                console.warn("Unhandled task type:", taskType);
                console.log("Raw Data:", data);
                break;
        }
        source.close();
        hideLoader();
    };

    source.addEventListener("error", (event) => {
        if (done_flag) return; // Prevent error after success

        console.error(`[${taskType}] Stream error:`, event);
        source.close();
        hideLoader(); // ADD THIS LINE
        alert(`[${taskType}] Task failed or timed out.`);
    });

}


//🌟 Handle incoming requests 
function ajax_handle(responseType, response) {

    let status_code = null;
    console.log('responseT: ', response);

    // Check if response is an array and extract the first object
    if (Array.isArray(response)) {
        status_code = response[1];
        response = response[0];
    }
    console.log('status_code: ', status_code);
    // Ensure job exists in the response
    if (!response.job) {
        console.warn("No job specified in response:", response);
        return;
    }
    if (!response.backend_flag) {
        console.warn("No backend_flag specified in response:", response);
        return;
    }

    let mode = response.backend_flag;
    let job = response.job;

    console.log('ajax_handle (backend_flag): ', mode);
    console.log('ajax_handle (job): ', job);

    switch (mode) {

        //🌟 
        case 'simple_post':

            // Handle simple_post (LIKE A GET REQUEST)
            switch (job) {

                // ✅ ADD MORE CASES TO HANDLE HERE
                case 'ping':
                    console.log('ping handle testing');
                    console.log(response.message);
                    return;

                // ✅
                default:
                    console.log('simple_post handle default');
                    return;
            }

        //🌟 
        case 'json_only':

            // Handle submitting json only (no files or folders)
            switch (job) {
                
                // ✅
                case 'handle_login':
                    if (response.success) {
                        const { a, s, fname, lname, credits, storeName, country, yourLink, storeBio, socialLinks, stripe_verified } = response;
                        setUserSession({
                            a: a,
                            s: s,
                            fname: fname,
                            lname: lname,
                            credits: credits,
                            storeName: storeName,
                            country: country,
                            yourLink: yourLink,
                            storeBio: storeBio || '',
                            socialLinks: JSON.stringify(socialLinks || {}),
                            stripe_verified: stripe_verified ? 'true' : 'false'
                        });
                        document.getElementById('loginVerificationMessage').innerHTML = "";
                        navigate('dashboard');
                        return;
                    } else {
                        let passwordInput = document.getElementById('password1');
                        if (passwordInput) passwordInput.value = "";
                        login_verif_message = document.getElementById('loginVerificationMessage');
                        login_verif_message.innerHTML = "Email and password combination is incorrect";
                        login_verif_message.style.display = 'block';
                        console.error("Login Failed:", response.message);
                        setTimeout(() => {
                            login_verif_message.style.display = 'none';
                        }, 6000);
                        return;
                    }
                case 'create_account':
                    if (response.message === 'reCAPTCHA_error') {
                        console.log('reCAPTCHA ERROR');
                        hideLoader();
                        return;
                    } else if (response.message === 'Something Broke') {
                        document.getElementById('passwordMessage').style = 'color: red; font-size: 1.5em; padding-top: 10px;';
                        document.getElementById('passwordMessage').innerHTML = "We weren't able to create your account, please try again";
                        hideLoader();
                        return;
                    } else if (response.message === 'incorrect_combo') {
                        document.getElementById('passwordMessage').style = 'color: red; font-size: 1.5em; padding-top: 10px;';
                        document.getElementById('passwordMessage').innerHTML = "We weren't able to create your account, please try again";
                        hideLoader();
                        return;
                    } else if (response.message === 'storeName_bad') {
                        document.getElementById('emailMessage').innerHTML = "";
                        document.getElementById('storeNameMessage').style = 'color: red; font-size: 1.5em; padding-top: 10px;';
                        document.getElementById('storeNameMessage').innerHTML = "This store name is already in use, pick a different one";
                        hideLoader();
                        return;
                    } else if (response.message === 'letters_and_numbers') {
                        document.getElementById('emailMessage').innerHTML = "";
                        document.getElementById('storeNameMessage').style = 'color: red; font-size: 1.5em; padding-top: 10px;';
                        document.getElementById('storeNameMessage').innerHTML = "Your Store Name can only contain letters and numbers";
                        hideLoader();
                        return;
                    } else if (response.message === 'email_bad') {
                        document.getElementById('storeNameMessage').innerHTML = "";
                        document.getElementById('emailMessage').style = 'color: red; font-size: 1.5em; padding-top: 10px;';
                        document.getElementById('emailMessage').innerHTML = "This email is already in use";
                        hideLoader();
                        return;
                    } else if (response.message === 'email_and_storeName_bad') {
                        document.getElementById('passwordMessage').innerHTML = "";
                        document.getElementById('storeNameMessage').style = 'color: red; font-size: 1.5em; padding-top: 10px;';
                        document.getElementById('storeNameMessage').innerHTML = "This store name is already in use, pick a different one";
                        document.getElementById('emailMessage').style = 'color: red; font-size: 1.5em; padding-top: 10px;';
                        document.getElementById('emailMessage').innerHTML = "This email is already in use, try resetting your password";
                        hideLoader();
                        return;
                    } else if (response.message === 'granted') {
                        /*
                        const { a, s, fname, lname, credits, storeName, country, yourLink, url } = response;
                        console.log('a: ', a);
                        console.log('fname: ', fname);
                        setUserSession({
                            a: a,
                            s: s,
                            fname: fname,
                            lname: lname,
                            credits: credits,
                            storeName: storeName,
                            country: country,
                            yourLink: yourLink
                        });
                        */
                        const { s, url } = response;
                        console.log('url: ', url);
                        setUserSession({
                            s: s,
                        });
                        window.location.href = url;
                        //hideLoader();
                        return;
                    }
                    break;
                case 'delete_account':
                    if (response.success) {
                        console.log("Message: ", response.message);
                        localStorage.clear();
                        navigate('home');
                    }
                    break;
                case 'check_stripe_verification':
                    if (response.success) {
                        localStorage.setItem('stripe_verified', response.stripe_verified ? 'true' : 'false');
                        const stripeBtn = document.getElementById('stripeDashboardBtn');
                        if (stripeBtn) {
                            if (response.stripe_verified) {
                                stripeBtn.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="vertical-align: middle; margin-right: 6px;"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>Stripe Dashboard';
                            } else {
                                stripeBtn.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="vertical-align: middle; margin-right: 6px;"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>Finish Stripe Verification';
                            }
                        }
                    }
                    hideLoader();
                    break;
                case 'handle_edit_account':
                    if (response.message === 'money_matters') {
                        window.location.href = response.url;
                        sleep(5000);
                        hideLoader();
                        return;
                    } else if (response.message === 'finish_verification') {
                        window.location.href = response.url;
                        sleep(5000);
                        hideLoader();
                        return;
                    } else if (response.message === 'granted') {
                        var change = document.getElementById('change_this_value').value;
                        var changeFlag = document.getElementById('change_flag').value;

                        if (changeFlag === 'fname') {
                            setUserSession({ fname: change });
                            const titleEl = document.querySelector('.main-header-title');
                            if (titleEl) titleEl.innerHTML = `Welcome, ${change}!`;
                            const modalField = document.getElementById('edit-fname');
                            if (modalField) modalField.value = change;
                        } else if (changeFlag === 'lname') {
                            setUserSession({ lname: change });
                            const modalField = document.getElementById('edit-lname');
                            if (modalField) modalField.value = change;
                        } else if (changeFlag === 'storeName') {
                            var new_yourLink = response.yourLink;
                            setUserSession({ storeName: change, yourLink: new_yourLink });
                            const storeNameEl = document.getElementById('the_store_name');
                            if (storeNameEl) storeNameEl.innerHTML = change;
                            const linkCode = document.getElementById('storeLinkCode');
                            if (linkCode) linkCode.textContent = new_yourLink;
                            const modalField = document.getElementById('edit-storeName');
                            if (modalField) modalField.value = change;
                        } else if (changeFlag === 'storeBio') {
                            setUserSession({ storeBio: change });
                        } else if (changeFlag === 'socialLinks') {
                            // Update localStorage with the cleaned links from server
                            const cleanLinks = response.socialLinks || JSON.parse(change);
                            setUserSession({ socialLinks: JSON.stringify(cleanLinks) });
                        }

                        if (typeof showEditAccountMessage === 'function') {
                            showEditAccountMessage("Saved successfully", "success");
                        }
                        hideLoader();
                        return;
                    } else if (response.message === 'failed') {
                        if (typeof showEditAccountMessage === 'function') {
                            showEditAccountMessage("Change could not be made at this time", "error");
                        }
                        hideLoader();
                        return;
                    } else if (response.message === 'store_name_in_use') {
                        if (typeof showEditAccountMessage === 'function') {
                            showEditAccountMessage("Store name is already in use", "error");
                        }
                        hideLoader();
                        return;
                    } else if (response.message === 'letters_and_numbers') {
                        if (typeof showEditAccountMessage === 'function') {
                            showEditAccountMessage("Store name can only contain letters and numbers", "error");
                        }
                        hideLoader();
                        return;
                    }
                    break;
                case "handle_topic":
                    if (response.success) {
                        // Keep loader spinning until SSE returns the generated image
                        console.log('response: ', response)
                        const task_id = response.task_id;
                        console.log('task_id: ', task_id);
                        listenToTask(task_id, job); // ← fires SSE, hideLoader called on completion
                        return;
                    }
                    hideLoader();
                    if (response.message === 'prompt_flagged') {
                        console.log('PROMPT FLAGGED:', response.flagged_categories);
                        const generationMessage = document.getElementById('generationMessage');
                        if (generationMessage) {
                            generationMessage.innerHTML = response.message || 'Your prompt was flagged for inappropriate content. Please try a different prompt.';
                            generationMessage.style.color = 'red';
                            generationMessage.style.display = 'block';
                        }
                        const resultsDiv = document.getElementById('results');
                        if (resultsDiv) {
                            resultsDiv.innerText = 'Your prompt was flagged for inappropriate content. Please try a different prompt.';
                            resultsDiv.style.display = 'block';
                            resultsDiv.style.color = 'red';
                        }
                        return;
                    } else if (response.message === 'moderation_error') {
                        console.log('MODERATION ERROR:', response.error);
                        const resultsDiv = document.getElementById('results');
                        if (resultsDiv) {
                            resultsDiv.innerText = 'Unable to verify content safety. Please try again.';
                            resultsDiv.style.display = 'block';
                            resultsDiv.style.color = 'red';
                        }
                        return;
                    } else {
                        showError("Failed to submit topic.");
                        return;
                    }
                    //break;
                case "handle_get_store_images":
                    if (response.success) {
                        console.log('IN THE HANDLE STORE IMAGES');
                    }
                    break;
                case 'process_productType':
                    if (response.success) {
                        console.log('Products: ', response.products);
                        build_subProductList(response.products);
                        return;
                    }
                case 'process_subProductType':
                    if (response.success) {
                        console.log('sorted_sizes: ', response.sorted_sizes);
                        build_sizeList(response.sorted_sizes);
                        return;
                    }
                case 'process_sizeType':
                    if (response.success) {
                        console.log('colors: ', response.colors);
                        build_colorList(response.colors);
                        return;
                    }
                case 'process_colorType':
                    if (response.success) {
                        console.log('countries: ', response.countries);
                        build_countryList(response.countries);
                        return;
                    } else {
                        document.getElementById('colorMessage').innerHTML = 'Color Not Available';
                        return;
                    }
                case 'process_getQuote':
                    if (response.success) {
                        if (response.message === 'not_available') {
                            console.log('Not AVAILABLE');
                            document.getElementById('countryMessage').innerHTML = 'This item is currently unavailable';
                            document.getElementById('countryMessage').style = 'display: block;'
                            //document.getElementById('countryMessage').style = 'color: red;';
                        } else {
                            //console.log('countries: ', response.quote);
                            display_price(response.quote);
                        }
                        hideLoader();
                        return;
                    } else if (response.message === 'not_available') {
                        console.log('QUOTE ERROR');
                        hideLoader();
                        return;
                    }
                case 'process_save_store_image':
                    if (response.success) {
                        console.log('IMAGE SAVED! ')
                        console.log(response.image_url);
                        // Add to sidebar store grid
                        addImageToSidebarGrid(response.image_url, 'store-image-grid');
                        addPopularImage(response.image_url);
                        return;
                    }
                case 'process_delete_store_image':
                    if (response.success) {
                        console.log('IMAGE DELETED!');
                        return;
                    }
                case 'upload_user_image':
                    console.log('GETTING TO RESPONSE');
                    console.log('RESPONSE: ', response)
                    hideLoader();
                    if (response.success) {
                        console.log('USER IMAGE APPROVED!');
                        // Load the uploaded image into the canvas for positioning
                        loadUploadedImageToCanvas(response.image_data_url);
                        return;
                    } else if (response.message === 'image_flagged') {
                        console.log('IMAGE FLAGGED:', response.flagged_categories);
                        const uploadMessage = document.getElementById('uploadImageMessage');
                        if (uploadMessage) {
                            uploadMessage.innerHTML = 'Your image was flagged for inappropriate content. Please upload a different image.';
                            uploadMessage.style.color = 'red';
                            uploadMessage.style.display = 'block';
                        } else {
                            alert('Your image was flagged for inappropriate content. Please upload a different image.');
                        }
                        return;
                    } else {
                        console.error('UPLOAD FAILED:', response);
                        const uploadMessage = document.getElementById('uploadImageMessage');
                        if (uploadMessage) {
                            uploadMessage.innerHTML = 'Failed to upload image. Please try again.';
                            uploadMessage.style.color = 'red';
                            uploadMessage.style.display = 'block';
                        } else {
                            alert('Failed to upload image. Please try again.');
                        }
                        return;
                    }
                case 'save_data_url':
                    if (response.success) {
                        console.log('✅ IMAGE SAVED TO MINIO!');
                        console.log('Response:', response);
                        console.log('Image URL:', response.image_url);

                        // Only add to carousel if it exists (design studio page)
                        if (document.getElementById('rightCarousel')) {
                            addImageToCarousel(response.image_url, 'Generated Image', 'rightCarousel');
                        }

                        addToShoppingCartFromResponse(response);
                        showToast('Product added to cart!', 'success', 3000);

                        // Close the product selection modal if it's open
                        if (typeof closeProductSelectionModal === 'function') {
                            closeProductSelectionModal();
                        }
                        return;
                    } else {
                        console.error('❌ Failed to save image:', response);
                        showToast('Failed to add to cart. Please try again.', 'error', 4000);
                        return;
                    }
                case 'check_order_status':
                    if (response.success) {
                        hideLoader();
                        console.log('Got order status!');
                        const shipments = response.shipment_details;
                        const container = document.getElementById('shipmentCardsContainer');
                        container.innerHTML = '';  // Clear previous contents

                        if (shipments.length === 0) {
                            container.innerHTML = '<p>No order found. If you just processed an order, check back in a few minutes.</p>';
                            return;
                        }

                        const global = shipments[0];

                        // Shared order info
                        const createdDate = new Date(global.created).toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' });
                        const lastUpdatedDate = new Date(global.lastUpdated).toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' });

                        const globalCard = document.createElement('div');
                        globalCard.className = 'shipment-card';
                        globalCard.innerHTML = `
                            <h3>Order Overview</h3>
                            <p><strong>Created:</strong> ${createdDate}</p>
                            <p><strong>Shipping Method:</strong> ${global.shippingMethod}</p>
                            <p><strong>Shipping Status:</strong> ${global.shipping}</p>
                            <p><strong>Recipient:</strong> ${global.recipient_name}</p>
                            <p><strong>Address:</strong> ${global.recipient_address_line1}, ${global.recipient_address_line2}, ${global.recipient_city}, ${global.recipient_stateOrCounty}, ${global.recipient_postal}, ${global.recipient_country}</p>
                        `;
                        container.appendChild(globalCard);

                    
                        shipments.forEach((item, index) => {
                            const itemCard = document.createElement('div');
                            itemCard.className = 'product-card';

                            // Get color from attributes for building clothing link
                            const colorForLink = item.attributes?.color || '';
                            const baseSku = item.sku || '';
                            const skuFamily = item.skuFamily || '';

                            // Build cascading fallback chain:
                            // 1. Try SKU + color (if color exists)
                            // 2. Fall back to base SKU
                            // 3. Fall back to skuFamily (if available and different from SKU)
                            const clothingLink = colorForLink
                                ? `https://nublings.com/public-images/${baseSku}_${colorForLink.replace(/\s+/g, '')}.png`
                                : `https://nublings.com/public-images/${baseSku}.png`;

                            const productShowcaseId = `productShowcase${index}`;
                            const shirtImage1Id = `shirtImage1-${index}`;
                            const shirtImage2Id = `shirtImage2-${index}`;

                            // Check if SKU has alignment data (apparel product)
                            const hasAlignment = typeof getAlignmentStylesForSku === 'function' && getAlignmentStylesForSku(baseSku) !== null;

                            // Build attributes HTML dynamically
                            let attributesHTML = '';
                            if (item.attributes && typeof item.attributes === 'object') {
                                Object.entries(item.attributes).forEach(([key, value]) => {
                                    if (value && value !== 'DNE' && value !== 'N/A') {
                                        const formattedKey = key.charAt(0).toUpperCase() + key.slice(1);
                                        attributesHTML += `<div><span class="label-info">${formattedKey}:</span> ${String(value).toUpperCase()}</div>`;
                                    }
                                });
                            }

                            // If SKU has alignment data, show overlay design on product
                            // Otherwise, show product and design side-by-side
                            if (hasAlignment) {
                                itemCard.innerHTML = `
                                    <h4>Item ${index + 1}</h4>
                                    <div id="${productShowcaseId}" class="parent">
                                        <img src="${clothingLink}" id="productImage${index}" class="plainShirt" alt="Clothing Image" style="width: 300px; height: 300px;">
                                        <img src="${item.thumbnailUrl}" id="${shirtImage1Id}" class="shirtImageOrders" alt="Overlay 1">
                                        <img src="${item.thumbnailUrl}" id="${shirtImage2Id}" class="shirtImage2Orders" alt="Overlay 2">
                                    </div>
                                    <div class="product-info-grid">
                                        ${attributesHTML}
                                        <div><span class="label-info">Copies:</span> ${item.copies}</div>
                                        <div><span class="label-info">SKU:</span> ${item.sku}</div>
                                        <div><span class="label-info">Price:</span> ${item.currency_amount} (${item.currency_code})</div>
                                    </div>
                                `;
                            } else {
                                // Non-apparel: show product and design side-by-side
                                itemCard.innerHTML = `
                                    <h4>Item ${index + 1}</h4>
                                    <div style="display: flex; gap: 20px; justify-content: center; align-items: flex-start;">
                                        <div style="text-align: center;">
                                            <p style="margin-bottom: 10px; font-weight: bold;">Product</p>
                                            <img src="${clothingLink}" id="productImage${index}" alt="Product Image" style="width: 200px; height: 200px; object-fit: contain; border: 1px solid #ddd;">
                                        </div>
                                        <div style="text-align: center;">
                                            <p style="margin-bottom: 10px; font-weight: bold;">Design</p>
                                            <img src="${item.thumbnailUrl}" alt="Design Image" style="width: 200px; height: 200px; object-fit: contain; border: 1px solid #ddd;">
                                        </div>
                                    </div>
                                    <div class="product-info-grid">
                                        ${attributesHTML}
                                        <div><span class="label-info">Copies:</span> ${item.copies}</div>
                                        <div><span class="label-info">SKU:</span> ${item.sku}</div>
                                        <div><span class="label-info">Price:</span> ${item.currency_amount} (${item.currency_code})</div>
                                    </div>
                                `;
                            }

                            container.appendChild(itemCard);

                            // Add cascading error handler with multiple fallback levels
                            const imgElement = document.getElementById(`productImage${index}`);
                            if (imgElement) {
                                let fallbackAttempt = 0;
                                imgElement.onerror = function() {
                                    fallbackAttempt++;

                                    if (fallbackAttempt === 1 && colorForLink) {
                                        // First fallback: try base SKU without color
                                        this.src = `https://nublings.com/public-images/${baseSku}.png`;
                                    } else if (fallbackAttempt === 2 && skuFamily && skuFamily !== baseSku) {
                                        // Second fallback: try skuFamily
                                        this.src = `https://nublings.com/public-images/${skuFamily}.png`;
                                    } else {
                                        // Final fallback: placeholder
                                        this.onerror = null; // Prevent infinite loop
                                        this.src = '/static/images/placeholder.png';
                                    }
                                };
                            }

                            // Only call alignment function for apparel products with alignment data
                            if (hasAlignment) {
                                setTimeout(() => {
                                    align_unique_image_on_shirt(item.sku, `productImage${index}`, shirtImage1Id, shirtImage2Id);
                                }, 0);
                            }
                        });

                        return;
                    } else {
                        hideLoader();
                        const orderMessage = document.getElementById('orderStatusMessage');
                        orderMessage.innerHTML = 'Unable to retrieve order status.';
                        orderMessage.style.display = 'block';

                        setTimeout(() => {
                            orderMessage.style.display= 'none';
                            }, 6000);
                        return;
                    }
                case 'submit_contact_form':
                    hideLoader();
                    if (response.success) {
                        document.getElementById('messageMessage').style = 'color: green; font-size: 1.5em; padding-top: 10px;'
                        document.getElementById('messageMessage').innerHTML = "We got your message, give us some time to get back to you!";
                        return;
                    } else {
                        document.getElementById('messageMessage').style = 'color: red; font-size: 1.5em; padding-top: 10px;'
                        document.getElementById('messageMessage').innerHTML = "We weren't able to get your message, try again";
                        return;
                    }
                case 'forgot_password':
                    hideLoader();
                    if (response.success) {
                        document.getElementById('forgotPasswordVerificationMessage').style = 'color: green; font-size: 1.5em; padding-top: 10px;'
                        document.getElementById('forgotPasswordVerificationMessage').innerHTML = "Email has been sent!";
                        return;
                    } else {
                        document.getElementById('forgotPasswordVerificationMessage').style = 'color: red; font-size: 1.5em; padding-top: 10px;'
                        document.getElementById('forgotPasswordVerificationMessage').innerHTML = "Email could not be sent.";
                        return;
                    }
                case 'submit_password_reset':
                    hideLoader();
                    if (response.success) {
                        document.getElementById('passwordMessage').style = 'color: green; font-size: 1.5em; padding-top: 10px;'
                        document.getElementById('passwordMessage').innerHTML = "Password has been reset!";
                        return;
                    } else {
                        document.getElementById('passwordMessage').style = 'color: red; font-size: 1.5em; padding-top: 10px;'
                        document.getElementById('passwordMessage').innerHTML = "Password could not be reset.";
                        return;
                        //navigate('login');
                    }
                // ✅ ADD MORE CASES TO HANDLE HERE
                
                // ✅
                default:
                    console.log('json_only handle default');
                    return;
            }

        //🌟 
        case 'single_file':

            // Handle submitting only a single file
            switch (job) {

                // ✅ ADD MORE CASES TO HANDLE HERE

                // ✅
                default:
                    console.log('single_file handle default');
                    return;
            }

        //🌟 
        case 'single_file_and_json':

            // Handle submitting json data and a single file
            switch (job) {
                
                // ✅ ADD MORE CASES TO HANDLE HERE

                // ✅
                default:
                    console.log('single_file_and_json handle default');
                    return;
            }


        //🌟 
        case 'folder_submission':

            // Handle submitting a folder (many files - will preserve folder structure)
            switch (job) {

                // ✅ ADD MORE CASES TO HANDLE HERE

                // ✅
                default:
                    console.log('folder_submission handle default');
                    return;
            }

        //🌟 
        case 'folder_and_json':

            // Handle submitting a folder (many files - will preserve folder structure) and json
            switch (job) {

                // ✅ ADD MORE CASES TO HANDLE HERE
                
                // ✅
                default:
                    console.log('folder_and_json handle default');
                    return;
            }
        
        //🌟
        default:
            console.log('Not a recognized mode - handle error');
            return;
    }
}

// DON'T TOUCH
// Package your ajax calls with this
function ajax_package(formElements, mode, job) {
    console.log('ajax_package (backend_flag): ', mode);
    console.log('ajax_package (job): ', job)
    if (mode === 'simple_post') {
        let jsonData = {
            backend_flag: "simple_post",
            job: job
        };
        return { data: jsonData, responseType: "json" };   
    }
    if (mode === 'json_only') {
        let jsonData = {
            backend_flag: "json_only",
            job: job
        };
        formElements.forEach(id => {
            let the_input = document.getElementById(id);
            if (the_input) {
                jsonData[id] = the_input.value.trim();
            }
        });
        // Add Validation
        ajax_validate(jsonData, job, mode);
        return { data: jsonData, responseType: "json" };
    } else if (mode === 'single_file') {
        let formData = new FormData();
        formData.append("backend_flag", 'single_file');
        formData.append("job", job);
        formElements.forEach(id => {
            let input = document.getElementById(id);
            if (input && input.files.length > 0) {
                formData.append(id, input.files[0]);
            }
        });
        // Add Validation
        ajax_validate(formData, job, mode);
        return { data: formData, responseType: "json" };
    } else if (mode === 'single_file_and_json') {
        let formData = new FormData();
        formData.append("backend_flag", 'single_file_and_json');
        formData.append("job", job);
        formElements.forEach(id => {
            //console.log('id: ', id);
            let input = document.getElementById(id);
            if (!input) return;
            if (input.type === "file" && input.files.length > 0) {
                formData.append(id, input.files[0]);
            } else if (input.tagName === "SELECT") {
                formData.append(id, input.value);
            } else {
                formData.append(id, input.value.trim());
            }
        });
        ajax_validate(formData, job, mode);
        return { data: formData, responseType: "json" };
    } else if (mode === 'folder_submission') {
        var inputId = formElements[0];
        let formData = new FormData();
        formData.append("backend_flag", 'multiple_files');
        formData.append("job", job);
        fileSelections[inputId].forEach(file => {
            formData.append("multiFiles", file, file.webkitRelativePath);
        });
        // Add Validation
        ajax_validate(formData, job, mode);
        return { data: formData, responseType: "json" };
    } else if (mode === 'folder_and_json') {
        var inputId = formElements[0];
        let formData = new FormData();
        formData.append("backend_flag", 'folder_and_json');
        formData.append("job", job);
        formElements.forEach(id => {
            let input = document.getElementById(id);
            if (!input) return;

            if (input.type !== "file" && input.tagName !== "SELECT") {
                formData.append(id, input.value.trim());
            } else if (input.type !== "file" && input.tagName === "SELECT") {
                formData.append(id, input.value);
            }
        });        
        fileSelections[inputId].forEach(file => {
            formData.append("multiFiles", file, file.webkitRelativePath);
        });
        // Add Validation
        ajax_validate(formData, job, mode);
        return { data: formData, responseType: "json" };
    }
}

function ajax_request(data, responseType, callback = null) {
    let endpoint = '/ajax_receive';
    let method = 'POST';

    return new Promise((resolve, reject) => {
        const sendAjax = () => {
            $.ajax({
                type: method || "POST",
                url: endpoint,
                data: data instanceof FormData ? data : JSON.stringify(data),
                contentType: data instanceof FormData ? false : "application/json",
                processData: !(data instanceof FormData),
                dataType: "json",
                success: function(response) {
                    ajax_handle(responseType, response);
                    if (callback) callback(response);
                    resolve(response); // 🔑 Return data for await
                },
                error: function(xhr, status, error) {
                    const response = { success: false, message: "Request failed: " + error };
                    console.error("AJAX Error:", status, error);
                    ajax_handle(responseType, response);
                    if (callback) callback(response);
                    reject(response); // 🔑 Handle as async failure
                }
            });
        };

        // If reCAPTCHA is unavailable or fails (e.g. wrong host/site key), continue without token.
        if (!window.grecaptcha || typeof public_key_app === 'undefined' || !public_key_app) {
            sendAjax();
            return;
        }

        grecaptcha.ready(function() {
            grecaptcha.execute(public_key_app, {action: 'submit'}).then(function(token) {
                if (!(data instanceof FormData)) {
                    data = { ...data, token: token };
                } else {
                    data.append("token", token);
                }
                sendAjax();
            }).catch(function(error) {
                console.warn("reCAPTCHA failed, continuing without token:", error);
                sendAjax();
            });
        });
    });
}
