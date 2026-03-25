
from flask import request, jsonify, stream_with_context
#from prodigi import sort_product_sizes
from cryptography.fernet import Fernet
#from prodigi import Prodigi
from dotenv import load_dotenv
from datetime import datetime, timezone
from urllib.parse import urlparse
import traceback
import requests
import hashlib
import socket
import random
import resend
import string
import stripe
import base64
import gevent
import pytz
import time
import json
import sys
import re
import os
from openai import OpenAI
sys.stdout.flush()

ALERT_COOLDOWN_SECONDS = 60
_last_alert_sent = {}

def should_send_alert(key: str):
    now = time.time()
    last = _last_alert_sent.get(key, 0)
    if now - last > ALERT_COOLDOWN_SECONDS:
        _last_alert_sent[key] = now
        return True
    return False

client_streams = {}  # task_id: {"done": False, "data": None, "start_time": time.time()}

load_dotenv()

# AIPAREL
YOUR_DOMAIN = os.getenv('YOUR_DOMAIN')
beginning_live = os.getenv('BEGINNING_LIVE')

# SCHEDULER AND ENCRYPTION
AIPAREL_USER_KEY = os.getenv('AIPAREL_USER_KEY')

# RESEND API
resend.api_key = os.getenv("RESEND_API_KEY")
sender_email = os.getenv("SUPPORT_EMAIL")

# STRIPE API
stripe_keys = {
    'secret_key': os.getenv('STRIPE_SECRET_KEY'),
    'publishable_key': os.getenv('STRIPE_PUBLISHABLE_KEY'),
    'stripe_endpoint_secret': os.getenv('STRIPE_ENDPOINT_SECRET')
}
stripe.api_version = '2023-10-16'

# OMNEXUS API
OMNEXUS_URL = os.getenv("OMNEXUS_URL")
OMNEXUS_KEY = os.getenv("OMNEXUS_KEY")

# RECAPTCHA
RECAPTCHA_SECRET_KEY = os.getenv('RECAPTCHA_SECRET_KEY')
RECAPTCHA_URL = os.getenv("RECAPTCHA_URL")

# OPENAI MODERATION
OPENAI_API_KEY = os.getenv("OPEN_AI_KEY")

# PRODIGI
prodigi_key = os.getenv("PRODIGI_API_KEY")
PRODIGI_URL_START = os.getenv("PRODIGI_URL_START")
PRODIGI_URL_START_QUOTES = os.getenv("PRODIGI_URL_START_QUOTES")

model_choices = ['dall-e-3', 'imagen-3.0-generate-002']

email_pattern = r"^[^\s@]+@[^\s@]+\.[^\s@]+$"


def ajax_process(file, backend_flag, job, data=False):
    print('ajax_process')

    match backend_flag:
        # 🌟
        case 'simple_post':
            match job:

                # ✅ ADD CASES HERE

                # ✅
                case _:
                    return ajax_responses(False, "Invalid job for simple_post", {}, backend_flag, job, {"logging_message": "ajax_process function: An invalid job was sent to simple_post."})
        # 🌟
        case 'json_only':
            if not isinstance(file, dict):
                return ajax_responses(False, "Invalid JSON data", {}, backend_flag, job, {"logging_message": "ajax_process function: Invalid JSON data was sent to json_only."})
            match job:
                # ✅
                case "calculate_product_price_v2":
                    return calculate_product_price_v2(file, backend_flag, job)
                # This is used when someone adds to Cart - expires after 3 days
                case "save_data_url":
                    return save_data_url(file, backend_flag, job)

                # =============================================================================
                # SANDBOX NOTE: Removed jobs not needed for mockup development:
                # - handle_login, create_account, delete_account, handle_edit_account
                # - check_stripe_verification, handle_topic
                # - handle_get_store_images, get_popular_images, get_scene_hierarchy
                # - get_images_by_category, get_featured_stores, get_storefront_data
                # - search_images, process_save_store_image, process_delete_store_image
                # - check_order_status, submit_contact_form, forgot_password
                # - submit_password_reset, upload_user_image
                # =============================================================================

                # ✅ ADD CASES HERE
                case "get_pending_skus":
                    return get_pending_skus(file, backend_flag, job)
                case "run_overlay_pipeline":
                    return run_overlay_pipeline(file, backend_flag, job)
                case "save_recipe":
                    return save_recipe(file, backend_flag, job)
                case "handle_get_store_images":
                    return handle_get_store_images(file, backend_flag, job)

                # ✅
                case _:
                    return ajax_responses(False, "Invalid job for JSON processing", {}, backend_flag, job, {"logging_message": "ajax_process function: Invalid job was sent to json_only."})
        # 🌟
        case 'single_file':
            match job:
                # ✅ ADD CASES HERE

                # ✅
                case _:
                    return ajax_responses(False, "Invalid job for single file upload", {}, backend_flag, job, {"logging_message": "ajax_process function: Invalid job was sent to single_file."})
        # 🌟
        case 'single_file_and_json':
            match job:
                # ✅ ADD CASES HERE

                # ✅
                case _:
                    return ajax_responses(False, "Invalid job for single_file_and_json", {}, backend_flag, job, {"logging_message": "ajax_process function: Invalid job was sent to single_file_and_json."})
        # 🌟
        case 'multiple_files':
            match job:
                # ✅ ADD CASES HERE

                # ✅
                case _:
                    return ajax_responses(False, "Invalid job for multiple files", {}, backend_flag, job, {"logging_message": "ajax_process function: Invalid job was sent to multiple_files."})
        # 🌟
        case 'folder_and_json':
            match job:
                # ✅ ADD CASES HERE

                # ✅
                case _:
                    return ajax_responses(False, "Invalid job for folder_and_json", {}, backend_flag, job, {"logging_message": "ajax_process function: Invalid job was sent to folder_and_json."})
        # 🌟
        case _:
            return ajax_responses(False, "Invalid backend flag", {}, backend_flag, job, {"logging_message": "ajax_process function: Invalid backend_flag was sent to ajax_process."})


def ajax_responses(success, message, payload, backend_flag, job, logging_data=None, critical=False):
    """
    Standardized response builder for all backend jobs.
    Returns a Flask JSON response + status code.

    :param success: Boolean
    :param message: String
    :param payload: Dict (can be empty)
    :param backend_flag: String
    :param job: String
    :return: Flask response object with status code
    """
    base_response = {
        "success": success,
        "message": message,
        "backend_flag": backend_flag,
        "job": job,
    }

    # Merge in any extra payload
    if payload:
        base_response.update(payload)

    # Route to appropriate status code
    match backend_flag:
        case 'simple_post':
            match job:
                case 'ping':
                    return jsonify(base_response), 200 if success else 400
                case _:
                    return jsonify(base_response), 400

        case 'json_only':
            match job:
                case 'calculate_product_price_v2':
                    return jsonify(base_response), 200 if success else 400
                case 'save_data_url':
                    return jsonify(base_response), 200 if success else 400

                # ✅ ADD CASES HERE
                case 'get_pending_skus':
                    return jsonify(base_response), 200 if success else 400
                case 'run_overlay_pipeline':
                    return jsonify(base_response), 200 if success else 400
                case 'save_recipe':
                    return jsonify(base_response), 200 if success else 400

                case _:
                    return jsonify(base_response), 400

        case 'single_file':
            match job:
                case _:
                    return jsonify(base_response), 400

        case 'single_file_and_json':
            match job:
                case _:
                    return jsonify(base_response), 400

        case 'folder_submission':
            match job:
                case _:
                    return jsonify(base_response), 400

        case 'folder_and_json':
            match job:
                case _:
                    return jsonify(base_response), 400

        case _:
            return jsonify(base_response), 400



# $$$$$$$$$$$$$$$$$$$$$$$ OMNEXUS $$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$
# $$$$$$$$$$$$$$$$$$$$$$$ OMNEXUS $$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$


def omnexus_request(namespace, endpoint, params=None, files=None, method="POST"):

    #General function to interact with Omnexus API.

    #:param namespace: The namespace ('minio', 'mongo', 'ai').
    #:param endpoint: The specific endpoint within the namespace.
    #:param params: Dictionary of parameters for the request.
    #:param files: Dictionary or list of files to upload (for MinIO actions).
    #:param method: HTTP method ('POST' only).
    #:return: Dictionary with API response.

    if files:
        # Base data payload
        data = {
            "api_key": OMNEXUS_KEY,
            "namespace": namespace,
            "endpoint": endpoint,
        }
        if params:
            data.update(params)

        response = requests.post(OMNEXUS_URL, files=files, data=data)

    else:
        data = {
            "api_key": OMNEXUS_KEY,
            "namespace": namespace,
            "endpoint": endpoint,
            "params": params or {}
        }
        response = requests.post(OMNEXUS_URL, json=data)

    try:

        # Attempt to parse JSON response
        return response.json()

    except requests.exceptions.JSONDecodeError:
        return ajax_responses(False, f'Omnexus Invalid JSON response: {response.text}', {}, False, False, {"logging_message": f'omnexus_request function: Omnexus Invalid JSON response - {response.text}'})

    except requests.exceptions.RequestException as e:
        print('OMNEXUS FAILURE')
        return ajax_responses(False, f"Request failed: {str(e)}", {}, False, False, {"logging_message": f"CRITICAL! omnexus_request function: Omnexus Request failed: {str(e)}", "namespace": namespace, "endpoint": endpoint}, True)


def verify_recaptcha(token):
    # Verify reCAPTCHA token with Google
    response = requests.post(RECAPTCHA_URL, data={
        "secret": RECAPTCHA_SECRET_KEY,
        "response": token
    })
    result = response.json()
    return result.get("success", False)


# $$$$$$$$$$$$$$$$$$$$$$$ YOUR FUNCTIONS $$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$
# $$$$$$$$$$$$$$$$$$$$$$$ YOUR FUNCTIONS $$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$

# 🌟 Make sure all function responses are packaged in the following format:
# 🌟 {"success": True/False, "backend_flag": backend_flag, "job": job, "message": "Your message", "additional_data": "Add as many as you need"}, 200/300/400/etc.
# 🌟 This makes it easier to integrate with full communication pipeline.


# =============================================================================
# SANDBOX NOTE: Removed account/login/store/contact/password functions.
# Only keeping product catalog and cart-related functions below.
# =============================================================================


def calculate_product_price_v2(file, backend_flag, job):
    """
    New endpoint for calculating product prices with the new product catalog structure.
    Expects:
    - variantSku: the specific variant SKU for Prodigi
    - country: destination country code
    - quantity: number of copies
    - attributes: dict of ALL product attributes (size, color, and any other attributes)
    """
    print("GETTING HERE")
    variant_sku = file.get('variantSku')
    country = file.get('country')
    quantity = file.get('quantity', 1)
    attributes = file.get('attributes', {})
    print_areas = file.get('printAreas', {})
    partner_store = file.get('theStore', '')

    print(f"Calculating price for SKU: {variant_sku}")
    print(f"Country: {country}, Quantity: {quantity}")
    print(f"Attributes: {attributes}")
    print(f"Print Areas: {print_areas}")

    # Call Prodigi API with dynamic attributes
    # We'll pass the attributes dict and print areas
    try:
        # Build the package for Prodigi quote
        # package = [sku, shippingMethod, destinationCountryCode, currencyCode, copies, attributes_dict, print_areas]
        package = [variant_sku, 'BUDGET', country, 'USD', quantity, attributes, print_areas]

        result = get_quotes_with_attributes(package, partner_store)

        if result == 'Not Available':
            response = 'Not Available'
        else:
            response, _, _, _, _, _ = result

        if (response == 'Not Available'):
            # Try STANDARD shipping
            package[1] = 'STANDARD'
            result2 = get_quotes_with_attributes(package, partner_store)

            if result2 == 'Not Available':
                response2 = 'Not Available'
            else:
                response2, _, _, _, _, _ = result2

            if (response2 == 'Not Available'):
                return ajax_responses(True, "not_available", {"quote": response2}, backend_flag, job, {"logging_message": 'calculate_product_price_v2 function: product price was not available for Budget or Standard and response sent to frontend'})
            else:
                if isinstance(response2, list) and len(response2) > 1:
                    response2 = [item for item in response2 if item[1] != 'USD']
                price_data = response2[0] if (isinstance(response2, list) and len(response2) > 0) else response2
                return ajax_responses(True, "Price Received", {"quote": price_data}, backend_flag, job, {"logging_message": 'calculate_product_price_v2 function: product price was not available for Budget, but Standard was available and response sent to frontend'})
        else:
            if isinstance(response, list) and len(response) > 1:
                response = [item for item in response if item[1] != 'USD']
            price_data = response[0] if (isinstance(response, list) and len(response) > 0) else response
            return ajax_responses(True, "Price Received", {"quote": price_data}, backend_flag, job, {"logging_message": 'calculate_product_price_v2 function: product price was available for Budget and response sent to frontend'})

    except Exception as e:
        print(f"Error calculating price: {e}")
        traceback.print_exc()
        return ajax_responses(False, "error", {"error": str(e)}, backend_flag, job, {"logging_message": 'CRITICAL! calculate_product_price_v2 function: product price functionality failed', "error": f"Error: {str(e)}"}, True)


def get_quotes_with_attributes(package, partner_store):
    """
    Modified quote function that accepts attributes as a dictionary.
    package = [sku, shippingMethod, destinationCountryCode, currencyCode, copies, attributes_dict, print_areas]
    """
    from prodigi import post_to_Prodigi, add_profit_to_total, convert_currency_to_destination_country
    sku = package[0]
    shippingMethod = package[1]
    destinationCountryCode = package[2]
    currencyCode = package[3]
    copies = int(package[4])
    attributes = package[5] if len(package) > 5 else {}
    print_areas = package[6] if len(package) > 6 else {}

    print('='*80)
    print('PRODIGI API REQUEST - DETAILED DEBUG')
    print('='*80)
    print(f'SKU: {sku}')
    print(f'Shipping: {shippingMethod}')
    print(f'Country: {destinationCountryCode}')
    print(f'Currency: {currencyCode}')
    print(f'Copies: {copies}')
    print(f'Attributes: {attributes}')
    print(f'Attributes Type: {type(attributes)}')
    print(f'Print Areas: {print_areas}')

    # Filter out non-Prodigi attributes (gender, size values like 'mens'/'womens' are display-only)
    # Only include attributes that Prodigi actually recognizes
    prodigi_attributes = {}

    # If attributes contain values like 'mens', 'womens' for size, or just 'gender', skip them
    # These are display attributes, not Prodigi API attributes
    for key, value in attributes.items():
        # Skip display-only attributes
        if key in ['gender'] or value in ['mens', 'womens']:
            print(f'  Skipping display-only attribute: {key}={value}')
            continue
        prodigi_attributes[key] = value

    print(f'Filtered Prodigi attributes: {prodigi_attributes}')

    # Build assets array from print areas
    assets = []
    if print_areas:
        for print_area_name in print_areas.keys():
            assets.append({"printArea": print_area_name})
    else:
        # Default to 'front' if no print areas specified
        assets.append({"printArea": "front"})

    print(f'Assets (print areas): {assets}')

    # Build payload with filtered attributes
    item_data = {
        "sku": sku,
        "copies": copies,
        "assets": assets
    }

    # Only include attributes if there are any valid Prodigi attributes
    if prodigi_attributes:
        item_data["attributes"] = prodigi_attributes

    payload = {
        "destinationCountryCode": destinationCountryCode,
        "currencyCode": currencyCode,
        "items": [item_data]
    }

    print('\n--- FULL PAYLOAD BEING SENT TO PRODIGI ---')
    import json as json_module
    print(json_module.dumps(payload, indent=2))
    print('--- END PAYLOAD ---\n')


    print(f'Sending POST request to: {PRODIGI_URL_START_QUOTES}')
    response = post_to_Prodigi(prodigi_key, PRODIGI_URL_START_QUOTES, payload)
    print(f'\n--- PRODIGI RESPONSE ---')
    print(f'Response status code: {response.status_code}')
    print(f'Response headers: {dict(response.headers)}')

    theResponseData = response.json()
    print(f'\n--- FULL RESPONSE DATA FROM PRODIGI ---')
    print(json_module.dumps(theResponseData, indent=2))
    print('--- END RESPONSE ---\n')

    if theResponseData.get('outcome') == 'NotAvailable':
        print('NOT AVAILABLE - NotAvailable')
        return 'Not Available'
    elif theResponseData.get('outcome') == 'ValidationFailed':
        print('NOT AVAILABLE - ValidationFailed')
        return 'Not Available'
    else:
        # Extract total cost from Prodigi response (without profit)
        total_without_profit_and_with_shipping = float(theResponseData['quotes'][0]['costSummary']['totalCost']['amount'])

        total_price_and_currency_type, aiparel_application_fee, partner_payout, aiparel_net = add_profit_to_total(theResponseData, destinationCountryCode, partner_store=partner_store)
        print(f'Total price: {total_price_and_currency_type}')
        destination_prices_and_currencies = convert_currency_to_destination_country(total_price_and_currency_type, destinationCountryCode)
        print(f'Converted prices: {destination_prices_and_currencies}')
        return destination_prices_and_currencies, total_price_and_currency_type, aiparel_application_fee, partner_payout, aiparel_net, total_without_profit_and_with_shipping


def generate_unique_filename():
    result = ''.join(random.choices(string.ascii_lowercase + string.ascii_uppercase + string.digits, k=42))
    image_key = f"{result}.png"
    return image_key


def convert_dataURL_to_base64(dataURL):
    #Function to convert dataURL to base64
    # Strip off the prefix of the data URL (i.e. "data:image/png;base64,")
    base64_data = dataURL.split(',')[1]
    return base64_data


def upload_image_to_minio(image_bytes, bucket, file_name):

    files = {"file": (file_name, image_bytes)}
    response = omnexus_request("minio", "upload_anything", {
        "bucket": bucket,
        "filename": file_name
    }, files=files)

    if not response.get("success"):
        return False

    return True


def save_data_url(file, backend_flag, job):

    #print('FILE', file)
    print('zzzzzzzz', file.get('productList'))

    dataURL = file.get('dataUrlHidden')
    category = file.get('productList')
    subcategory = file.get('subProductList')
    item = file.get('itemList')
    quantity = file.get('quantityList')
    country = file.get('countryList')
    price = file.get('priceList')
    selectedShirtStyle = file.get('selected-shirt-style')
    shirtImage1Style = file.get('shirtImage1Style')
    shirtImage2Style = file.get('shirtImage2Style')
    partner = file.get('partner')
    sku = file.get('skuList')
    skuFamily = file.get('skuFamilyList')
    variantSku = file.get('variantSkuList')
    design_category = file.get('designCategory', '')
    design_owner_country = file.get('designOwnerCountry', '')

    # New: Get attributes as JSON string and parse it
    attributes_json = file.get('prodigiAttributes')
    print('AttributesJSON: ', attributes_json)
    if attributes_json:
        try:
            attributes = json.loads(attributes_json)
            print('Attributes: ', attributes)
        except:
            attributes = {}
    else:
        # Fallback to old format for backwards compatibility
        attributes = {
            'color': file.get('colorList'),
            'size': file.get('sizeList')
        }

    # Get print areas and print area sizes
    print_areas_json = file.get('printAreas')
    print_area_sizes_json = file.get('printAreaSizes')
    print('PrintAreasJSON: ', print_areas_json)
    print('PrintAreaSizesJSON: ', print_area_sizes_json)

    if print_areas_json:
        try:
            print_areas = json.loads(print_areas_json)
        except:
            print_areas = {}
    else:
        print_areas = {}

    if print_area_sizes_json:
        try:
            print_area_sizes = json.loads(print_area_sizes_json)
        except:
            print_area_sizes = {}
    else:
        print_area_sizes = {}

    # Check if dataURL is already a URL (from storefront) or a base64 data URL (from canvas)
    if dataURL.startswith('http://') or dataURL.startswith('https://'):
        # Storefront image - already a URL, use it directly
        image_url = dataURL
        print('Using existing image URL from storefront:', image_url)
    else:
        # Canvas data URL - needs to be converted and uploaded
        base64_data = convert_dataURL_to_base64(dataURL)
        image_bytes = base64.b64decode(base64_data)
        file_name = generate_unique_filename()
        bucket = 'public-generated-images'

        upload_response = upload_image_to_minio(image_bytes, bucket, file_name)
        if not upload_response:
            return ajax_responses(False, 'save_data_url', {}, backend_flag, job, {"logging_message": 'save_data_url function: Unable to save image'})

        image_url = "https://nublings.com/public-generated-images/" + file_name

    return ajax_responses(
        True,
        'save_data_url',
        {
            "image_url": image_url,
            "category": category,
            "subcategory": subcategory,
            "item": item,
            "prodigiAttributes": attributes,
            "printAreas": print_areas,
            "printAreaSizes": print_area_sizes,
            "quantity": quantity,
            "country": country,
            "price": price,
            "shirtStyle": selectedShirtStyle,
            'shirtImage1Style': shirtImage1Style,
            'shirtImage2Style': shirtImage2Style,
            'partner': partner,
            'sku': sku,
            'skuFamily': skuFamily,
            'variantSku': variantSku,
            'designCategory': design_category,
            'designOwnerCountry': design_owner_country
        },
        backend_flag,
        job,
        {"logging_message": 'save_data_url function: Image saved'}
    )


# =============================================================================
# SANDBOX NOTE: Removed functions not needed for mockup development:
# - handle_login, create_account, delete_account, handle_edit_account
# - check_stripe_verification, handle_topic, handle_get_store_images
# - get_popular_images, get_scene_hierarchy, get_images_by_category
# - get_featured_stores, get_storefront_data, search_images
# - process_save_store_image, process_delete_store_image
# - check_order_status, submit_contact_form, forgot_password
# - submit_password_reset, upload_user_image
# - search_milvus_images, moderation_check_text, moderation_check_image
# - send_password_reset_email, send_order_confirmation_email
# =============================================================================


def send_alert_email(email_body):
    try:
        subject = "Aiparel Alert"

        body_text = email_body
        # Use a verified sender email
        response = resend.Emails.send({
            "from": sender_email,
            "to": ['morgan@thinkbubble.io'],
            "subject": subject,
            "text": body_text
        })

        if response and "id" in response:
            print("✅ Alert email sent via Resend.")
            return True
        else:
            print("❌ Resend API did not return expected response.")
            print("🔎 Full Response:", response)
            return False

    except Exception as e:
        print("❌ Exception occurred during order confirmation email flow:")
        traceback.print_exc()
        return False

# $$$$$$$$$$$$$$$$$$$$$$$ SUPPORT FUNCTIONS $$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$
# $$$$$$$$$$$$$$$$$$$$$$$ SUPPORT FUNCTIONS $$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$

# Build supporting functions here
def get_local_ip():
    try:
        s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
        s.connect(("8.8.8.8", 80))
        ip_address = s.getsockname()[0]
        s.close()
        return ip_address
    except Exception:
        return "127.0.0.1"

def generate_random_session_key():

    N = 35
    result = ''.join(random.choices(string.ascii_lowercase + string.ascii_uppercase + string.digits, k=N))
    return result

# Choose a random integer between two points
def choose_random_integer(start, end):
    return random.randint(start, end)

# Chooses a random item from a list
def choose_random_item(item_list):

    if not item_list:
        return None  # Return None if the list is empty
    return random.choice(item_list)

def hash_password(password):

    salt = "@\x06\xd1\x06~\xba&\xd6\x8a\x9f\x9d![c\xf4\xc81\xfcD\xdc\xdb\xaa\x0b2p\xc9kX\x17\xfc&/"
    salt = bytes(salt, 'utf-8')

    key = hashlib.pbkdf2_hmac(
        'sha256',
        password.encode('utf-8'),
        salt,
        100000,
        dklen = 32
    )
    return str(key)

def get_current_timestamp_new_york():
    time_zone_new_york = pytz.timezone('America/New_York')
    now = datetime.now(time_zone_new_york)
    timestamp = int(round(now.timestamp()))
    timestamp = str(timestamp)
    return timestamp

def encrypt_user_id(user_id, application_key):

    load_dotenv()
    string_key = os.getenv(application_key)

    # Decode the Base64 string to bytes
    key = base64.urlsafe_b64decode(string_key.encode('utf-8'))

    # Initialize the cipher system
    cipher = Fernet(key)
    # Encrypts a user ID
    # Ensure user_id is a string, encode to bytes
    user_id_bytes = user_id.encode('utf-8')
    encrypted_user_id = cipher.encrypt(user_id_bytes)
    return encrypted_user_id.decode('utf-8')  # Return as string for easier storage and transmission


def decrypt_user_id(encrypted_user_id, application_key):

    load_dotenv()
    string_key = os.getenv(application_key)

    # Decode the Base64 string to bytes
    key = base64.urlsafe_b64decode(string_key.encode('utf-8'))

    # Initialize the cipher system
    cipher = Fernet(key)
    # Decrypts an encrypted user ID
    # Encrypted user_id needs to be bytes, but is stored/transferred as string, so decode it back to bytes
    encrypted_user_id_bytes = encrypted_user_id.encode('utf-8')
    decrypted_user_id_bytes = cipher.decrypt(encrypted_user_id_bytes)
    return decrypted_user_id_bytes.decode('utf-8') # Once returned convert to ObjectId(this)


# =============================================================================
# RECIPE BUILDER JOBS
# =============================================================================

ANALYSIS_JSON_PATH = os.path.join(os.path.dirname(__file__), 'static', 'data', 'analysis_json.json')
MOCKUPS_DIR = os.path.join(os.path.dirname(__file__), 'static', 'mockups')


def _flatten_skus(analysis_data):
    """Walk analysis_json and return list of dicts with sku, image_url, category, etc."""
    skus = []
    seen = set()
    def walk(obj, cat='', subcat='', ptype=''):
        if isinstance(obj, dict):
            if 'image_url' in obj and 'sub_skus' in obj:
                desc = obj.get('api_description', [''])[0] if obj.get('api_description') else ''
                sub_skus = obj.get('sub_skus', {})
                if isinstance(sub_skus, dict) and sub_skus:
                    # One recipe row per actual SKU id (not product type label).
                    for sub_sku in sub_skus.keys():
                        if sub_sku in seen:
                            continue
                        seen.add(sub_sku)
                        skus.append({
                            'sku': sub_sku,
                            'image_url': obj['image_url'],
                            'category': cat,
                            'subcategory': subcat,
                            'product_type': ptype,
                            'description': desc,
                        })
                elif ptype:
                    # Fallback for unexpected shapes.
                    if ptype not in seen:
                        seen.add(ptype)
                        skus.append({
                            'sku': ptype,
                            'image_url': obj['image_url'],
                            'category': cat,
                            'subcategory': subcat,
                            'product_type': ptype,
                            'description': desc,
                        })
            else:
                for k, v in obj.items():
                    if not cat:
                        walk(v, k, '', '')
                    elif not subcat:
                        walk(v, cat, k, '')
                    elif not ptype:
                        walk(v, cat, subcat, k)
                    else:
                        walk(v, cat, subcat, ptype)
    walk(analysis_data)
    return skus


def _load_saved_recipe_skus():
    """Return set of SKUs that already have a saved recipe."""
    saved = set()
    if not os.path.isdir(MOCKUPS_DIR):
        return saved
    for fname in os.listdir(MOCKUPS_DIR):
        if fname.endswith('_recipe.json'):
            saved.add(fname[:-len('_recipe.json')])
    return saved


def get_pending_skus(file, backend_flag, job):
    try:
        with open(ANALYSIS_JSON_PATH) as f:
            analysis = json.load(f)
        all_skus = _flatten_skus(analysis)
        saved = _load_saved_recipe_skus()
        pending = [s for s in all_skus if s['sku'] not in saved]
        done = [s for s in all_skus if s['sku'] in saved]
        return ajax_responses(True, "OK", {'pending': pending, 'done': done}, backend_flag, job)
    except Exception as e:
        return ajax_responses(False, f"Error: {e}", {}, backend_flag, job)


SYNTHWAVE_PATH = os.path.join(os.path.dirname(__file__), 'static', 'images', 'synthwave.png')


def _order_points(pts):
    import cv2 as _cv2
    import numpy as _np
    pts = _np.array(pts, dtype=_np.float32)
    s = pts.sum(axis=1)
    diff = _np.diff(pts, axis=1).reshape(-1)
    tl = pts[int(_np.argmin(s))]
    br = pts[int(_np.argmax(s))]
    tr = pts[int(_np.argmin(diff))]
    bl = pts[int(_np.argmax(diff))]
    return _np.array([tl, tr, br, bl], dtype=_np.float32)


def _auto_mask_and_quad(base_bgr, k=4, cluster_selector='darkest', morph_kernel=31):
    """
    Auto-detect print panel mask and quad from a product image.
    cluster_selector: 'darkest' | 'lightest' | 'most_saturated' | 'largest'
    Returns (mask_u8, quad_np) where quad_np is float32 [TL,TR,BR,BL].
    """
    import cv2 as _cv2
    import numpy as _np

    h, w = base_bgr.shape[:2]

    # Downsample for fast clustering
    small = _cv2.resize(base_bgr, (400, 400), interpolation=_cv2.INTER_AREA)
    lab = _cv2.cvtColor(small, _cv2.COLOR_BGR2LAB).reshape((-1, 3)).astype(_np.float32)

    criteria = (_cv2.TERM_CRITERIA_EPS + _cv2.TERM_CRITERIA_MAX_ITER, 30, 0.5)
    _, labels, centers = _cv2.kmeans(lab, k, None, criteria, 5, _cv2.KMEANS_PP_CENTERS)
    labels = labels.reshape((400, 400))
    centers = centers.astype(_np.float32)

    # Pick target cluster
    if cluster_selector == 'darkest':
        target_k = int(_np.argmin(centers[:, 0]))
    elif cluster_selector == 'lightest':
        target_k = int(_np.argmax(centers[:, 0]))
    elif cluster_selector == 'most_saturated':
        # use a+b magnitude as proxy for saturation
        sat = _np.sqrt(centers[:, 1]**2 + centers[:, 2]**2)
        target_k = int(_np.argmax(sat))
    elif cluster_selector == 'largest':
        counts = [int(_np.sum(labels == i)) for i in range(k)]
        target_k = int(_np.argmax(counts))
    else:
        target_k = int(_np.argmin(centers[:, 0]))  # default: darkest

    mask_small = (labels == target_k).astype(_np.uint8) * 255
    mask = _cv2.resize(mask_small, (w, h), interpolation=_cv2.INTER_NEAREST)

    # Keep only the largest connected component
    num, cc, stats, _ = _cv2.connectedComponentsWithStats((mask > 0).astype(_np.uint8), 8)
    if num > 1:
        areas = stats[1:, _cv2.CC_STAT_AREA]
        largest = 1 + int(_np.argmax(areas))
        mask = (cc == largest).astype(_np.uint8) * 255

    # Morphology cleanup
    ksize = max(3, morph_kernel | 1)  # ensure odd
    kernel = _cv2.getStructuringElement(_cv2.MORPH_ELLIPSE, (ksize, ksize))
    mask = _cv2.morphologyEx(mask, _cv2.MORPH_CLOSE, kernel, iterations=2)
    mask = _cv2.morphologyEx(mask, _cv2.MORPH_OPEN, kernel, iterations=1)

    # Quad from largest contour -> convex hull -> minAreaRect
    contours, _ = _cv2.findContours(mask, _cv2.RETR_EXTERNAL, _cv2.CHAIN_APPROX_SIMPLE)
    if not contours:
        # Fallback: full image quad
        quad = _np.array([[0, 0], [w, 0], [w, h], [0, h]], dtype=_np.float32)
        return mask, quad

    cnt = max(contours, key=_cv2.contourArea)
    hull = _cv2.convexHull(cnt)
    rect = _cv2.minAreaRect(hull)
    box = _cv2.boxPoints(rect)
    quad = _order_points(box)

    return mask, quad


def _intrinsic_shading(base_bgr, blur_sigma=25):
    """Compute shading map via intrinsic image decomposition (illumination divide)."""
    import cv2 as _cv2
    import numpy as _np
    gray = _cv2.cvtColor(base_bgr, _cv2.COLOR_BGR2GRAY).astype(_np.float32) / 255.0
    illum = _cv2.GaussianBlur(gray, (0, 0), blur_sigma)
    illum = _np.clip(illum, 1e-3, 1.0)
    shading = _np.clip(gray / illum, 0.6, 1.4)
    shading_norm = (shading - shading.min()) / (shading.max() - shading.min() + 1e-6)
    return (shading_norm * 255).astype(_np.uint8)


def _fill_mask_holes(mask_u8):
    """Fill interior holes while preserving the outer silhouette."""
    import cv2 as _cv2
    import numpy as _np
    contours, _ = _cv2.findContours((mask_u8 > 0).astype(_np.uint8), _cv2.RETR_EXTERNAL, _cv2.CHAIN_APPROX_SIMPLE)
    filled = _np.zeros_like(mask_u8, dtype=_np.uint8)
    if contours:
        _cv2.drawContours(filled, contours, -1, 255, thickness=_cv2.FILLED)
    return filled


def _circle_assist_mask_for_quad(base_bgr, quad_np, quad_mask_u8):
    """
    Build a circular/elliptical mask inside a manual quad. Best-effort:
    1) Try Hough circle detection in ROI.
    2) Fallback to inscribed ellipse from the quad rectangle.
    Returns uint8 full-image mask (0/255), clipped to quad.
    """
    import cv2 as _cv2
    import numpy as _np

    h, w = base_bgr.shape[:2]
    x, y, bw, bh = _cv2.boundingRect(quad_np.astype(_np.int32))
    if bw < 8 or bh < 8:
        return _np.zeros((h, w), dtype=_np.uint8)

    pad = max(4, int(round(min(bw, bh) * 0.08)))
    rx = max(0, x - pad)
    ry = max(0, y - pad)
    rw = min(w - rx, bw + 2 * pad)
    rh = min(h - ry, bh + 2 * pad)
    if rw < 8 or rh < 8:
        return _np.zeros((h, w), dtype=_np.uint8)

    roi = base_bgr[ry:ry + rh, rx:rx + rw]
    gray = _cv2.cvtColor(roi, _cv2.COLOR_BGR2GRAY)
    gray = _cv2.GaussianBlur(gray, (5, 5), 1.0)

    quad_roi = quad_mask_u8[ry:ry + rh, rx:rx + rw]
    quad_area = float(_cv2.countNonZero(quad_roi))
    if quad_area < 50:
        return _np.zeros((h, w), dtype=_np.uint8)

    # Build a stronger edge map for pendant boundaries.
    edges = _cv2.Canny(gray, 45, 140)
    edges = _cv2.dilate(edges, _np.ones((3, 3), _np.uint8), iterations=1)
    edges = _cv2.bitwise_and(edges, quad_roi)

    # 1) Prefer real contour fit near quad center (more faithful than raw Hough).
    contours, _ = _cv2.findContours((edges > 0).astype(_np.uint8), _cv2.RETR_EXTERNAL, _cv2.CHAIN_APPROX_SIMPLE)
    qcx = float(quad_np[:, 0].mean())
    qcy = float(quad_np[:, 1].mean())

    best_fit = None
    best_score = -1e9
    for cnt in contours:
        area = float(_cv2.contourArea(cnt))
        if area < max(30.0, quad_area * 0.14) or area > quad_area * 0.95:
            continue
        per = float(_cv2.arcLength(cnt, True))
        if per <= 1.0:
            continue
        circ = (4.0 * _np.pi * area) / (per * per)
        if circ < 0.52:
            continue

        m = _cv2.moments(cnt)
        if m['m00'] <= 1e-6:
            continue
        ccx = (m['m10'] / m['m00'])
        ccy = (m['m01'] / m['m00'])
        cx = ccx + rx
        cy = ccy + ry

        # Fit ellipse/circle and reject elongated or sparse fits.
        if len(cnt) >= 5:
            fit = _cv2.fitEllipse(cnt)
            (ecx, ecy), (ew, eh), eang = fit
            ax = max(1.0, ew * 0.5)
            ay = max(1.0, eh * 0.5)
        else:
            (ecx, ecy), rr = _cv2.minEnclosingCircle(cnt)
            eang = 0.0
            ax = max(1.0, float(rr))
            ay = max(1.0, float(rr))
        aspect = max(ax, ay) / max(1e-6, min(ax, ay))
        if aspect > 1.35:
            continue
        ellipse_area = _np.pi * ax * ay
        fill_ratio = area / max(1.0, ellipse_area)
        if fill_ratio < 0.55:
            continue

        center_dist = _np.hypot(cx - qcx, cy - qcy)
        # Reward circularity/fill/area, penalize drift and elongation.
        score = (
            (circ * 3.0)
            + (fill_ratio * 1.8)
            + (area / max(1.0, quad_area))
            - (center_dist / max(12.0, min(rw, rh) * 0.32))
            - ((aspect - 1.0) * 1.8)
        )
        if score > best_score:
            best_score = score
            best_fit = (ecx + rx, ecy + ry, ax, ay, eang)

    if best_fit is not None:
        out = _np.zeros((h, w), dtype=_np.uint8)
        ecx, ecy, ax, ay, eang = best_fit
        _cv2.ellipse(
            out,
            (int(round(ecx)), int(round(ecy))),
            (max(2, int(round(ax))), max(2, int(round(ay)))),
            float(eang),
            0,
            360,
            255,
            -1
        )
        out = _cv2.bitwise_and(out, quad_mask_u8)
        if int(_cv2.countNonZero(out)) >= 80:
            return out

    # 2) Hough fallback with tighter center preference.
    out = _np.zeros((h, w), dtype=_np.uint8)
    min_dim = float(min(rw, rh))
    circles = _cv2.HoughCircles(
        gray,
        _cv2.HOUGH_GRADIENT,
        dp=1.2,
        minDist=max(10, int(min_dim * 0.30)),
        param1=120,
        param2=18,
        minRadius=max(6, int(min_dim * 0.18)),
        maxRadius=max(10, int(min_dim * 0.62)),
    )
    if circles is not None and len(circles) > 0:
        circles = _np.round(circles[0]).astype(int)
        best = None
        best_d = 1e18
        for c in circles:
            cx = rx + int(c[0])
            cy = ry + int(c[1])
            r = int(c[2])
            d = (cx - qcx) ** 2 + (cy - qcy) ** 2
            if d < best_d:
                best_d = d
                best = (cx, cy, r)
        if best is not None:
            center_tol = max(10.0, min_dim * 0.25)
            if _np.hypot(best[0] - qcx, best[1] - qcy) > center_tol:
                best = None
        if best is not None:
            _cv2.circle(out, (best[0], best[1]), max(1, best[2]), 255, thickness=-1)
            out = _cv2.bitwise_and(out, quad_mask_u8)
            if int(_cv2.countNonZero(out)) >= 80:
                return out

    # 3) Deterministic fallback: centered inscribed ellipse from quad geometry.
    rect = _cv2.minAreaRect(quad_np.astype(_np.float32))
    (cx, cy), (rw2, rh2), angle = rect
    ell = _np.zeros((h, w), dtype=_np.uint8)
    axes = (max(2, int(round(rw2 * 0.48))), max(2, int(round(rh2 * 0.48))))
    _cv2.ellipse(ell, (int(round(cx)), int(round(cy))), axes, angle, 0, 360, 255, -1)
    return _cv2.bitwise_and(ell, quad_mask_u8)


def _extract_print_area_wh(print_area_sizes_obj):
    """
    Return (w, h) from a printAreaSizes dict that may be either:
    - {"horizontalResolution":..., "verticalResolution":...}
    - {"default": {...}, "back": {...}, ...}
    """
    if not isinstance(print_area_sizes_obj, dict):
        return None

    if 'horizontalResolution' in print_area_sizes_obj and 'verticalResolution' in print_area_sizes_obj:
        try:
            w = int(print_area_sizes_obj['horizontalResolution'])
            h = int(print_area_sizes_obj['verticalResolution'])
            if w > 0 and h > 0:
                return (w, h)
        except Exception:
            return None

    preferred_keys = ['default', 'front', 'back']
    for key in preferred_keys:
        child = print_area_sizes_obj.get(key)
        wh = _extract_print_area_wh(child)
        if wh:
            return wh

    for child in print_area_sizes_obj.values():
        wh = _extract_print_area_wh(child)
        if wh:
            return wh

    return None


def _lookup_print_area_wh_for_sku(analysis_obj, sku):
    """Find a representative printAreaSizes (w,h) for a SKU/product-family in analysis_json."""
    if isinstance(analysis_obj, dict):
        # Direct hit: key is the SKU or product-family id
        if sku in analysis_obj and isinstance(analysis_obj[sku], dict):
            node = analysis_obj[sku]

            # Variant SKU node: has variants
            variants = node.get('variants')
            if isinstance(variants, list):
                for var in variants:
                    wh = _extract_print_area_wh(var.get('printAreaSizes', {}))
                    if wh:
                        return wh

            # Product-family node: has sub_skus
            sub_skus = node.get('sub_skus')
            if isinstance(sub_skus, dict):
                for sub in sub_skus.values():
                    if not isinstance(sub, dict):
                        continue
                    variants = sub.get('variants')
                    if isinstance(variants, list):
                        for var in variants:
                            wh = _extract_print_area_wh(var.get('printAreaSizes', {}))
                            if wh:
                                return wh

        # Recursive walk
        for v in analysis_obj.values():
            wh = _lookup_print_area_wh_for_sku(v, sku)
            if wh:
                return wh

    elif isinstance(analysis_obj, list):
        for item in analysis_obj:
            wh = _lookup_print_area_wh_for_sku(item, sku)
            if wh:
                return wh

    return None


def _to_bool(value, default=False):
    if isinstance(value, bool):
        return value
    if isinstance(value, (int, float)):
        return value != 0
    if isinstance(value, str):
        return value.strip().lower() in {'1', 'true', 'yes', 'on'}
    return default


def run_overlay_pipeline(file, backend_flag, job):
    """
    Auto-detect mask/quad/shading from the product image, then render mockup.
    Expects: {
        sku, image_url,
        quad (optional, [[x,y]x4] — if provided, skips auto-detection),
        k_clusters (int, default 4),
        cluster_selector ('darkest'|'lightest'|'most_saturated'|'largest'),
        morph_kernel (int odd, default 31),
        shading_blur (float, default 25),
        shading_strength (0..1, default 0.45),
        shading_detail_blur (float px sigma, default 12),
        use_design_alpha (bool, default false; false = full overprint),
        mask_expand_px (int px, default 0),
        mask_feather_px (float sigma, default 0),
        print_opacity (0..1, default 1)
    }
    Returns: { mockup_data_url, mask_data_url, shading_data_url, auto_quad }
    """
    import urllib.request as _urlreq
    import cv2 as _cv2
    import numpy as _np
    import base64 as _b64
    from image_overlay import render_mockup


    print("file:", file)
    sku = file.get('sku', '').strip()
    image_url = file.get('image_url', '').strip()
    if not sku or not image_url:
        return ajax_responses(False, "Missing sku or image_url", {}, backend_flag, job)

    # Pipeline params (with defaults)
    k = max(2, min(8, int(file.get('k_clusters', 4))))
    cluster_selector = file.get('cluster_selector', 'darkest')
    morph_kernel = max(3, int(file.get('morph_kernel', 31)))
    shading_blur = max(1.0, float(file.get('shading_blur', 25)))
    shading_strength = max(0.0, min(1.0, float(file.get('shading_strength', 0.45))))
    shading_detail_blur = max(0.0, float(file.get('shading_detail_blur', 12)))
    use_design_alpha = _to_bool(file.get('use_design_alpha', False), default=False)
    mask_expand_px = int(file.get('mask_expand_px', 0))
    mask_feather_px = max(0.0, float(file.get('mask_feather_px', 0)))
    print_opacity = max(0.0, min(1.0, float(file.get('print_opacity', 1.0))))
    manual_quad = file.get('quad')  # None = auto-detect
    manual_quads = file.get('quads') if isinstance(file.get('quads'), list) else None
    manual_mask_data_url = file.get('manual_mask_data_url')
    manual_mask_data_urls = file.get('manual_mask_data_urls') if isinstance(file.get('manual_mask_data_urls'), list) else None
    manual_mask_shape_mode = str(file.get('manual_mask_shape_mode', 'default')).strip().lower()
    if manual_mask_shape_mode not in {'default', 'circle_assist', 'full_quad'}:
        manual_mask_shape_mode = 'default'

    normalized_manual_quads = []
    if manual_quads:
        for q in manual_quads:
            if isinstance(q, list) and len(q) == 4:
                normalized_manual_quads.append(q)
    if not normalized_manual_quads and isinstance(manual_quad, list) and len(manual_quad) == 4:
        normalized_manual_quads = [manual_quad]

    # Try to mirror Prodigi order-time aspect normalization in preview.
    prodigi_print_wh = None
    try:
        with open(ANALYSIS_JSON_PATH, 'r') as _af:
            analysis = json.load(_af)
        prodigi_print_wh = _lookup_print_area_wh_for_sku(analysis, sku)
    except Exception:
        prodigi_print_wh = None

    # Fetch base product image
    try:
        req = _urlreq.Request(image_url, headers={'User-Agent': 'Mozilla/5.0'})
        with _urlreq.urlopen(req, timeout=10) as resp:
            img_bytes = resp.read()
        img_arr = _np.frombuffer(img_bytes, _np.uint8)
        base_bgr = _cv2.imdecode(img_arr, _cv2.IMREAD_COLOR)
        if base_bgr is None:
            return ajax_responses(False, "Could not decode product image", {}, backend_flag, job)
    except Exception as e:
        return ajax_responses(False, f"Failed to fetch product image: {e}", {}, backend_flag, job)

    h, w = base_bgr.shape[:2]

    def _decode_manual_mask_data_url_to_u8(data_url_str):
        if not isinstance(data_url_str, str) or not data_url_str.startswith('data:image'):
            return None
        try:
            b64 = data_url_str.split(',', 1)[1]
            raw = _b64.b64decode(b64)
            arr = _np.frombuffer(raw, _np.uint8)
            mm = _cv2.imdecode(arr, _cv2.IMREAD_UNCHANGED)
            if mm is None:
                return None
            if mm.ndim == 3 and mm.shape[2] == 4:
                alpha = mm[:, :, 3]
            elif mm.ndim == 3:
                alpha = _cv2.cvtColor(mm, _cv2.COLOR_BGR2GRAY)
            else:
                alpha = mm
            if alpha.shape[:2] != (h, w):
                alpha = _cv2.resize(alpha, (w, h), interpolation=_cv2.INTER_NEAREST)
            _, out = _cv2.threshold(alpha, 10, 255, _cv2.THRESH_BINARY)
            if int(_cv2.countNonZero(out)) < 20:
                return None
            return out
        except Exception:
            return None

    # Optional explicit user-painted mask (magic-wand fallback).
    manual_painted_mask_u8 = _decode_manual_mask_data_url_to_u8(manual_mask_data_url)
    per_quad_painted_masks_u8 = []
    if manual_mask_data_urls:
        for durl in manual_mask_data_urls:
            per_quad_painted_masks_u8.append(_decode_manual_mask_data_url_to_u8(durl))

    # Build mask + quad(s)
    manual_quads_np = []
    per_quad_masks = []
    if normalized_manual_quads:
        auto_mask_u8, _ = _auto_mask_and_quad(base_bgr, k=k,
                                              cluster_selector=cluster_selector,
                                              morph_kernel=morph_kernel)
        auto_filled_u8 = _fill_mask_holes(auto_mask_u8)
        mask_u8 = _np.zeros((h, w), dtype=_np.uint8)

        for q in normalized_manual_quads:
            quad_np_local = _np.array(q, dtype=_np.float32)
            manual_quads_np.append(quad_np_local)
            quad_mask = _np.zeros((h, w), dtype=_np.uint8)
            pts = quad_np_local.astype(_np.int32).reshape((-1, 1, 2))
            _cv2.fillPoly(quad_mask, [pts], 255)

            painted_for_this_quad = None
            if per_quad_painted_masks_u8 and len(per_quad_painted_masks_u8) >= len(manual_quads_np):
                painted_for_this_quad = per_quad_painted_masks_u8[len(manual_quads_np) - 1]
            if painted_for_this_quad is None:
                painted_for_this_quad = manual_painted_mask_u8

            if painted_for_this_quad is not None:
                candidate = _cv2.bitwise_and(painted_for_this_quad, quad_mask)
                if int(_cv2.countNonZero(candidate)) >= 20:
                    quad_region = candidate
                else:
                    quad_region = quad_mask
            else:
                if manual_mask_shape_mode == 'full_quad':
                    quad_region = quad_mask
                elif manual_mask_shape_mode == 'circle_assist':
                    candidate = _circle_assist_mask_for_quad(base_bgr, quad_np_local, quad_mask)
                    if int(_cv2.countNonZero(candidate)) >= 80:
                        quad_region = candidate
                    else:
                        quad_region = _cv2.bitwise_and(auto_filled_u8, quad_mask)
                else:
                    # Keep original working behavior as default.
                    quad_region = _cv2.bitwise_and(auto_filled_u8, quad_mask)

            if int(_cv2.countNonZero(quad_region)) < 50:
                quad_region = quad_mask

            per_quad_masks.append(quad_region)
            mask_u8 = _cv2.bitwise_or(mask_u8, quad_region)

        quad_np = manual_quads_np[0]
        auto_quad = normalized_manual_quads[0]
    else:
        if manual_painted_mask_u8 is not None:
            # Use painted mask directly when no manual quad list was provided.
            mask_u8 = manual_painted_mask_u8.copy()
            contours, _ = _cv2.findContours((mask_u8 > 0).astype(_np.uint8), _cv2.RETR_EXTERNAL, _cv2.CHAIN_APPROX_SIMPLE)
            if contours:
                c = max(contours, key=_cv2.contourArea)
                rect = _cv2.minAreaRect(c)
                box = _cv2.boxPoints(rect).astype(_np.float32)
                quad_np = _order_points(box)
                auto_quad = quad_np.tolist()
            else:
                mask_u8, quad_np = _auto_mask_and_quad(base_bgr, k=k,
                                                        cluster_selector=cluster_selector,
                                                        morph_kernel=morph_kernel)
                auto_quad = quad_np.tolist()
        else:
            mask_u8, quad_np = _auto_mask_and_quad(base_bgr, k=k,
                                                    cluster_selector=cluster_selector,
                                                    morph_kernel=morph_kernel)
            auto_quad = quad_np.tolist()

    # Shading map via intrinsic decomposition
    shading_u8 = _intrinsic_shading(base_bgr, blur_sigma=shading_blur)

    # Load synthwave design
    design_rgba = _cv2.imread(SYNTHWAVE_PATH, _cv2.IMREAD_UNCHANGED)
    if design_rgba is None:
        return ajax_responses(False, "Could not load synthwave.png", {}, backend_flag, job)
    if design_rgba.shape[2] == 3:
        design_rgba = _cv2.cvtColor(design_rgba, _cv2.COLOR_BGR2BGRA)

    try:
        if manual_quads_np and per_quad_masks:
            mockup_bgr = base_bgr.copy()
            for i, qnp in enumerate(manual_quads_np):
                mockup_bgr = render_mockup(
                    mockup_bgr,
                    design_rgba,
                    per_quad_masks[i],
                    qnp,
                    shading_map_u8=shading_u8,
                    use_design_alpha=use_design_alpha,
                    shading_strength=shading_strength,
                    shading_detail_blur=shading_detail_blur,
                    mask_expand_px=mask_expand_px,
                    mask_feather_px=mask_feather_px,
                    print_opacity=print_opacity,
                    design_aspect_wh=prodigi_print_wh
                )
        else:
            mockup_bgr = render_mockup(
                base_bgr,
                design_rgba,
                mask_u8,
                quad_np,
                shading_map_u8=shading_u8,
                use_design_alpha=use_design_alpha,
                shading_strength=shading_strength,
                shading_detail_blur=shading_detail_blur,
                mask_expand_px=mask_expand_px,
                mask_feather_px=mask_feather_px,
                print_opacity=print_opacity,
                design_aspect_wh=prodigi_print_wh
            )

        print("Mockup_bgr:", mockup_bgr)
    except Exception as e:
        return ajax_responses(False, f"render_mockup failed: {e}", {}, backend_flag, job)

    def to_data_url(img):
        _, buf = _cv2.imencode('.png', img)
        b64 = _b64.b64encode(buf.tobytes()).decode()
        return f'data:image/png;base64,{b64}'

    return ajax_responses(True, "Pipeline complete", {
        'mockup_data_url': to_data_url(mockup_bgr),
        'mask_data_url': to_data_url(mask_u8),
        'shading_data_url': to_data_url(shading_u8),
        'auto_quad': auto_quad,
        'params': {
            'k_clusters': k,
            'cluster_selector': cluster_selector,
            'morph_kernel': morph_kernel,
            'shading_blur': shading_blur,
            'shading_strength': shading_strength,
            'shading_detail_blur': shading_detail_blur,
            'use_design_alpha': use_design_alpha,
            'mask_expand_px': mask_expand_px,
            'mask_feather_px': mask_feather_px,
            'print_opacity': print_opacity,
            'prodigi_print_area_wh': prodigi_print_wh,
            'manual_mask_count': len(manual_quads_np),
            'manual_mask_shape_mode': manual_mask_shape_mode,
            'manual_painted_mask_used': bool(manual_painted_mask_u8 is not None),
        },
    }, backend_flag, job)


def save_recipe(file, backend_flag, job):
    """
    Save recipe JSON + mask/shading/mockup preview PNGs for a SKU.
    Expects: { sku, image_url, quad, mask_data_url, shading_data_url, mockup_data_url }
    """
    import base64 as _b64

    sku = file.get('sku', '').strip()
    if not sku:
        return ajax_responses(False, "Missing sku", {}, backend_flag, job)

    os.makedirs(MOCKUPS_DIR, exist_ok=True)

    def save_data_url_to_file(data_url, filename):
        _, b64 = data_url.split(',', 1)
        raw = _b64.b64decode(b64)
        path = os.path.join(MOCKUPS_DIR, filename)
        with open(path, 'wb') as f:
            f.write(raw)

    try:
        save_data_url_to_file(file['mask_data_url'], f'{sku}_mask.png')
        save_data_url_to_file(file['shading_data_url'], f'{sku}_shading.png')
        save_data_url_to_file(file['mockup_data_url'], f'{sku}_mockup_preview.png')
    except Exception as e:
        return ajax_responses(False, f"Failed to save images: {e}", {}, backend_flag, job)

    recipe = {
        'sku': sku,
        'base_image': file.get('image_url', ''),
        'mask': f'static/mockups/{sku}_mask.png',
        'quad_tl_tr_br_bl_px': file.get('quad'),
        'quads_tl_tr_br_bl_px': file.get('quads'),
        'fit_mode': 'cover',
        'warp': 'perspective',
        'shading': {
            'mode': 'intrinsic_divide',
            'file': f'static/mockups/{sku}_shading.png',
            'strength': max(0.0, min(1.0, float(file.get('shading_strength', 0.45)))),
            'detail_blur': max(0.0, float(file.get('shading_detail_blur', 12))),
        },
        'composite': {
            'use_design_alpha': _to_bool(file.get('use_design_alpha', False), default=False),
            'opaque_fill_bgr': [255, 255, 255],
            'mask_expand_px': int(file.get('mask_expand_px', 0)),
            'mask_feather_px': max(0.0, float(file.get('mask_feather_px', 0))),
            'print_opacity': max(0.0, min(1.0, float(file.get('print_opacity', 1.0)))),
            'manual_mask_shape_mode': str(file.get('manual_mask_shape_mode', 'default')).strip().lower(),
        },
        'pipeline_params': {
            'k_clusters': max(2, min(8, int(file.get('k_clusters', 4)))),
            'cluster_selector': file.get('cluster_selector', 'darkest'),
            'morph_kernel': max(3, int(file.get('morph_kernel', 31))),
            'shading_blur': max(1.0, float(file.get('shading_blur', 25))),
        },
    }
    recipe_path = os.path.join(MOCKUPS_DIR, f'{sku}_recipe.json')
    with open(recipe_path, 'w') as f:
        json.dump(recipe, f, indent=2)

    return ajax_responses(True, f"Recipe saved for {sku}", {}, backend_flag, job)


# =============================================================================
# DESIGN STUDIO - Image Library
# Returns hardcoded image lists (no DB/MinIO needed in sandbox)
# =============================================================================

DESIGN_STUDIO_POPULAR_IMAGES = [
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
    '/static/images/websiteImages/aiparel_logo.png',
]

def handle_get_store_images(file, backend_flag, job):
    """
    Returns hardcoded popular image list for the design studio image library.
    In production this queries MongoDB/MinIO; here we just return a static list.
    """
    skip = int(file.get('skip', 0))
    limit = int(file.get('limit', len(DESIGN_STUDIO_POPULAR_IMAGES)))
    batch = DESIGN_STUDIO_POPULAR_IMAGES[skip:skip + limit]
    has_more = (skip + limit) < len(DESIGN_STUDIO_POPULAR_IMAGES)
    return ajax_responses(True, "ok", {
        "store_image_urls": batch,
        "total_count": len(DESIGN_STUDIO_POPULAR_IMAGES),
        "has_more": has_more
    }, backend_flag, job)
