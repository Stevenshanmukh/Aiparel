#from types import NoneType
from flask import Flask, render_template, send_from_directory
from flask import redirect, url_for
from flask import Response
#from dotenv import load_dotenv
from summit import *
from dotenv import load_dotenv
import time
from prodigi import prep_numbers_for_stripe
from prodigi import convert_currency_to_destination_country
from summit import generate_random_session_key
import urllib.parse
import threading

load_dotenv()

SCHEDULER_KEY = os.getenv('AIPAREL_USER_KEY')
YOUR_DOMAIN = os.getenv('YOUR_DOMAIN')

MAX_STREAM_DURATION = 60  # 1 minute

stripe_keys = {
    'secret_key': os.getenv('STRIPE_SECRET_KEY'),
    'publishable_key': os.getenv('STRIPE_PUBLISHABLE_KEY'),
    'stripe_endpoint_secret': os.getenv('STRIPE_ENDPOINT_SECRET')
}

stripe.api_version = '2023-10-16'

stripe.api_key = stripe_keys['secret_key']

app = Flask(__name__)

# Make sure you return a page='something' when you need to
# render_template. Most routing should happen on front end
# This is just to start it off and in unique situations you need to route to server
# Almost all interaction with the server should happen through AJAX
@app.route('/')
def home():

    page = request.args.get('page')
    session_id = request.args.get('session_id')
    session_key = None
    payload_object = request.args.get('payload')
    decoded_payload = None
    print('payload_object: ', payload_object)
    order_id = None

    if not page:
        return redirect(url_for('home', page='home'))

    if page == 'dashboard' and payload_object:
        print('in dashboard redirect')
        try:
            decoded_payload = json.loads(urllib.parse.unquote(payload_object))
            print('decoded_payload:', decoded_payload)
            decoded_json_payload = json.dumps(decoded_payload)
        except Exception as e:
            print('Failed to decode payload:', e)
            decoded_payload = None
        return render_template("index.html", page=page, payload=decoded_json_payload)

    return render_template("index.html", page=page, payload=session_key)


# 🌟 DON'T TOUCH THIS
# 🌟 YOU CAN COMMENT OUT PRINT STATEMENTS, but logic
# 🌟 is needed. You handle your logic for different
# 🌟 backend_flags and jobs in ajax_process
@app.route('/ajax_receive', methods=['POST'])
def ajax_receive():

    #Handles both file and JSON uploads by checking backend_flag.
    print('receive')
    # Determine if request is JSON or FormData
    if request.content_type.startswith('application/json'):
        try:
            data = request.get_json()
        except Exception as e:
            return ajax_responses(False, "Invalid JSON format", {}, False, False, {"logging_message": "ajax_receive function: Invalid json format sent to backend", "error": f"Error: {str(e)}"})

    elif request.content_type.startswith('multipart/form-data'):
        # Extract JSON-like fields from FormData
        data = request.form
    else:
        return ajax_responses(False, "Unsupported content type", {}, False, False, {"logging_message": "ajax_receive function: Unsupported content type sent to backend"})

    # $$$$ UNCOMMENT IF YOU WANT TO USE GOOGLE RECAPTCHA
    # Condition 1: Ensure token is present
    token = data.get("token")
    print("token: ", token)

    #if not token or not verify_recaptcha(token):
    #    return jsonify({"success": False, "backend_flag": False, "job": False, "message": "reCAPTCHA validation failed"}), 400
    # $$$$ UNCOMMENT IF YOU DON'T WANT TO USE GOOGLE RECAPTCHA

    backend_flag = data['backend_flag']
    job = data['job']
    print('bf: ', backend_flag)
    print('job: ', job)

    # Condition 2: Ensure backend_flag is present
    if 'backend_flag' not in data:
        return ajax_responses(False, "Missing backend_flag", {}, False, False, {"logging_message": "ajax_receive function: No backend_flag sent: invalid"})
    elif 'job' not in data:
        return ajax_responses(False, "Missing job", {}, backend_flag, False, {"logging_message": "ajax_receive function: No job sent: invalid"})


    if backend_flag == 'simple_post':

        return ajax_process(data, backend_flag, job)

    elif backend_flag == 'json_only':

        return ajax_process(data, backend_flag, job)

    elif backend_flag == 'single_file':
        print('single file')
        if not request.files or len(request.files) != 1 or 'singleFile' not in request.files:
            return ajax_responses(False, "Invalid upload: Only one file allowed", {}, backend_flag, job, {"logging_message": "ajax_receive function: single_file: Only one file allowed, multiple sent"})

        file = request.files['singleFile']

        if file.filename == '':
            return ajax_responses(False, "No selected file", {}, backend_flag, job, {"logging_message": "ajax_receive function: single_file: No filename present: Invalid"})

        # Forward file to processing function
        return ajax_process(file, backend_flag, job)

    elif backend_flag == 'single_file_and_json':
        print('single and json')
        if not request.files or len(request.files) != 1 or 'singleFileWithJson' not in request.files:
            return ajax_responses(False, "Invalid upload: Only one file allowed", {}, backend_flag, job, {"logging_message": "ajax_receive function: single_file_and_json: Only one file allowed, multiple sent: Invalid"})

        file = request.files['singleFileWithJson']

        if file.filename == '':
            return ajax_responses(False, "No selected file", {}, backend_flag, job, {"logging_message": "ajax_receive function: single_file_and_json: No filename present: Invalid"})

        # Forward file to processing function
        return ajax_process(file, backend_flag, job, data)

    elif backend_flag == 'multiple_files':
        print('multiple files (folder)')
        # Extract multiple files
        files = request.files.getlist('multiFiles')
        if not files:
            return ajax_responses(False, "No valid files found in request", {}, backend_flag, job, {"logging_message": "ajax_receive function: multiple_files: No files sent sent: Invalid"})
        return ajax_process(files, backend_flag, job)

    elif backend_flag == 'folder_and_json':
        print('folder and json')
        files = request.files.getlist('multiFiles')  # Extract multiple files
        if not files:
            return ajax_responses(False, "No valid files found in request", {}, backend_flag, job, {"logging_message": "ajax_receive function: folder_and_json: No files sent sent: Invalid"})
        return ajax_process(files, backend_flag, job, data)

    # Future conditions can be added here for different backend_flag values
    return ajax_responses(False, f"Invalid backend_flag value: {backend_flag}", {}, backend_flag, job, {"logging_message": "ajax_receive function: backend_flag was present, but did not match any backend_flags we use: Invalid"})


# =============================================================================
# SANDBOX NOTE: Removed routes not needed for mockup development:
# - /express-success (Stripe onboarding)
# - /stream/<task_id> (image generation SSE)
# - /task_result (worker callbacks)
# - /create_checkout_session (Stripe checkout)
# - /webhook (Stripe webhooks)
# - /affiliate-onboarding-refresh
# =============================================================================


if __name__ == '__main__':
    app.run(debug=True, port=5001)
