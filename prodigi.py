

from requests import post, get
from dotenv import load_dotenv
import requests
from calculate_pricing import calculate_order_pricing
from summit import omnexus_request
import csv
import os
import sys
sys.stdout.flush()


def prep_numbers_for_stripe(destination_currency_code, total_price):

    # zero decimal places
    if ((destination_currency_code == 'BIF') or (destination_currency_code == 'CLP') or (destination_currency_code == 'DJF') or (destination_currency_code == 'GNF') or (destination_currency_code == 'JPY') or (destination_currency_code == 'KMF') or (destination_currency_code == 'KRW') or (destination_currency_code == 'MGA') or (destination_currency_code == 'PYG') or (destination_currency_code == 'RWF') or (destination_currency_code == 'UGX') or (destination_currency_code == 'VND') or (destination_currency_code == 'VUV') or (destination_currency_code == 'XAF') or (destination_currency_code == 'XOF') or (destination_currency_code == 'XPF')):

        # zero decimal places 
        return int(total_price)

    # Three decimal places
    elif ((destination_currency_code == 'BHD') or (destination_currency_code == 'JOD') or (destination_currency_code == 'KWD') or (destination_currency_code == 'OMR') or (destination_currency_code == 'TND')):
        
        u = round(int(total_price*1000))
        r = str(u)
        c = int(r[-1])
        e = u - c

        return 

    # special case - To maintain backwards compatibility, you must pass in amounts with two decimals. For example, to charge 5 ISK, provide an amount value of 500. The amount value must be evenly divisible by 100: 100, 200, 300, and so on. You can’t charge fractions of ISK
    elif ((destination_currency_code == 'ISK') or (destination_currency_code == 'UGX')):

        converted_amount = int(total_price * 100)
        print('\n')
        print('converted_amount: ', converted_amount)
        print('\n')

        return converted_amount
    
    # 2 decimal currencies like USD
    else:

        converted_amount = int(total_price * 100)

        return converted_amount


def exchange_currency(national_currency_exchange_rate, destination_currency_code, total_price, usd_exchange_rate, add_percent=True):
    
    if add_percent == True:
        # Adds 4% if not USD
        amount = float(total_price)
        print('amount: ', amount)
        amount = round((amount*1.04), 2)
        print('amount: ', amount)
        # ADD FUNCTIONALITY FOR ALL THE CURRENCY RULES

    else:
        amount = round(float(total_price), 2)
        print('amount_ec: ', amount)
    
    original_amount = (amount / usd_exchange_rate)
    converted_amount = round((original_amount * national_currency_exchange_rate), 2)
    print('converted_amount: ', converted_amount)

    # zero decimal places
    if ((destination_currency_code == 'BIF') or (destination_currency_code == 'CLP') or (destination_currency_code == 'DJF') or (destination_currency_code == 'GNF') or (destination_currency_code == 'JPY') or (destination_currency_code == 'KMF') or (destination_currency_code == 'KRW') or (destination_currency_code == 'MGA') or (destination_currency_code == 'PYG') or (destination_currency_code == 'RWF') or (destination_currency_code == 'UGX') or (destination_currency_code == 'VND') or (destination_currency_code == 'VUV') or (destination_currency_code == 'XAF') or (destination_currency_code == 'XOF') or (destination_currency_code == 'XPF')):

        # zero decimal places
        print(converted_amount)
        converted_amount = round(converted_amount)

    # three decimal places
    elif ((destination_currency_code == 'BHD') or (destination_currency_code == 'JOD') or (destination_currency_code == 'KWD') or (destination_currency_code == 'OMR') or (destination_currency_code == 'TND')):

        # three decimal places
        converted_amount = round(converted_amount, 3)

    # special case - To maintain backwards compatibility, you must pass in amounts with two decimals. For example, to charge 5 ISK, provide an amount value of 500. The amount value must be evenly divisible by 100: 100, 200, 300, and so on. You can’t charge fractions of ISK
    elif ((destination_currency_code == 'ISK') or (destination_currency_code == 'UGX')):

        converted_amount = round(converted_amount)

    else:

        converted_amount = round(converted_amount, 2)


    return [converted_amount, destination_currency_code]


def country_code_to_currency_dictionary():

    code_to_currency_dict = {'AF': ['AFN'], 'AX': ['EUR'], 'AL': ['ALL'], 'DZ': ['DZD'], 'AS': ['USD'], 'AD': ['EUR'], 'AO': ['AOA'], 'AI': ['XCD'], 'AG': ['XCD'], 'AR': ['ARS'], 'AM': ['AMD'], 'AW': ['AWG'], 'AU': ['AUD'], 'AT': ['EUR'], 'AZ': ['AZN'], 'BS': ['BSD'], 'BD': ['BDT'], 'BB': ['BBD'], 'BY': ['BYN'], 'BE': ['EUR'], 'BZ': ['BZD'], 'BJ': ['XOF'], 'BM': ['BMD'], 'BT': ['INR'], 'BO': ['BOB'], 'BA': ['BAM'], 'BW': ['BWP'], 'BV': ['NOK'], 'BR': ['BRL'], 'IO': ['USD'], 'BN': ['BND'], 'BG': ['BGN'], 'BF': ['XOF'], 'BI': ['BIF'], 'CV': ['CVE'], 'KH': ['KHR'], 'CM': ['XAF'], 'CA': ['CAD'], 'KY': ['KYD'], 'CF': ['XAF'], 'TD': ['XAF'], 'CL': ['CLP'], 'CN': ['CNY'], 'CX': ['AUD'], 'CC': ['AUD'], 'CO': ['COP'], 'KM': ['KMF'], 'CD': ['CDF'], 'CG': ['XAF'], 'CK': ['NZD'], 'CR': ['CRC'], 'CI': ['XOF'], 'CY': ['EUR'], 'CZ': ['CZK'], 'DK': ['DKK'], 'DJ': ['DJF'], 'DM': ['XCD'], 'DO': ['DOP'], 'EC': ['USD'], 'EG': ['EGP'], 'SV': ['USD'], 'GQ': ['XAF'], 'EE': ['EUR'], 'SZ': ['SZL'], 'ET': ['ETB'], 'FK': ['FKP'], 'FO': ['DKK'], 'FJ': ['FJD'], 'FI': ['EUR'], 'FR': ['EUR'], 'GF': ['EUR'], 'PF': ['XPF'], 'TF': ['EUR'], 'GA': ['XAF'], 'GM': ['GMD'], 'GE': ['GEL'], 'DE': ['EUR'], 'GI': ['GIP'], 'GR': ['EUR'], 'GL': ['DKK'], 'GD': ['XCD'], 'GP': ['EUR'], 'GU': ['USD'], 'GT': ['GTQ'], 'GG': ['GBP'], 'GN': ['GNF'], 'GW': ['XOF'], 'GY': ['GYD'], 'HM': ['AUD'], 'VA': ['EUR'], 'HN': ['HNL'], 'HK': ['HKD'], 'HU': ['HUF'], 'IS': ['ISK'], 'IN': ['INR'], 'ID': ['IDR'], 'IE': ['EUR'], 'IM': ['GBP'], 'IL': ['ILS'], 'IT': ['EUR'], 'JM': ['JMD'], 'JP': ['JPY'], 'JE': ['GBP'], 'KZ': ['KZT'], 'KE': ['KES'], 'KI': ['AUD'], 'KR': ['KRW'], 'KG': ['KGS'], 'LA': ['LAK'], 'LV': ['EUR'], 'LB': ['LBP'], 'LR': ['LRD'], 'LI': ['CHF'], 'LT': ['EUR'], 'LU': ['EUR'], 'MO': ['MOP'], 'MG': ['MGA'], 'MW': ['MWK'], 'MY': ['MYR'], 'MV': ['MVR'], 'ML': ['XOF'], 'MT': ['EUR'], 'MH': ['USD'], 'MQ': ['EUR'], 'MU': ['MUR'], 'YT': ['EUR'], 'MX': ['MXN'], 'FM': ['USD'], 'MD': ['MDL'], 'MC': ['EUR'], 'MN': ['MNT'], 'ME': ['EUR'], 'MS': ['XCD'], 'MA': ['MAD'], 'MZ': ['MZN'], 'MM': ['MMK'], 'NR': ['AUD'], 'NP': ['NPR'], 'NL': ['EUR'], 'NC': ['XPF'], 'NZ': ['NZD'], 'NI': ['NIO'], 'NE': ['XOF'], 'NG': ['NGN'], 'NU': ['NZD'], 'NF': ['AUD'], 'MP': ['USD'], 'NO': ['NOK'], 'PK': ['PKR'], 'PW': ['USD'], 'PS': ['ILS'], 'PG': ['PGK'], 'PY': ['PYG'], 'PE': ['PEN'], 'PH': ['PHP'], 'PN': ['NZD'], 'PL': ['PLN'], 'PT': ['EUR'], 'PR': ['USD'], 'QA': ['QAR'], 'MK': ['MKD'], 'RE': ['EUR'], 'RO': ['RON'], 'RU': ['RUB'], 'RW': ['RWF'], 'BL': ['EUR'], 'SH': ['SHP'], 'KN': ['XCD'], 'LC': ['XCD'], 'MF': ['EUR'], 'PM': ['EUR'], 'VC': ['XCD'], 'WS': ['WST'], 'SM': ['EUR'], 'SA': ['SAR'], 'SN': ['XOF'], 'RS': ['RSD'], 'SC': ['SCR'], 'SG': ['SGD'], 'SX': ['ANG'], 'SK': ['EUR'], 'SI': ['EUR'], 'SB': ['SBD'], 'SO': ['SOS'], 'ZA': ['ZAR'], 'GS': ['GBP'], 'ES': ['EUR'], 'LK': ['LKR'], 'SR': ['SRD'], 'SJ': ['NOK'], 'SE': ['SEK'], 'CH': ['CHF'], 'TW': ['TWD'], 'TJ': ['TJS'], 'TZ': ['TZS'], 'TH': ['THB'], 'TL': ['USD'], 'TG': ['XOF'], 'TK': ['NZD'], 'TO': ['TOP'], 'TT': ['TTD'], 'TR': ['TRY'], 'TC': ['USD'], 'TV': ['AUD'], 'UG': ['UGX'], 'UA': ['UAH'], 'AE': ['AED'], 'GB': ['GBP'], 'UM': ['USD'], 'US': ['USD'], 'UY': ['UYU'], 'UZ': ['UZS'], 'VU': ['VUV'], 'VN': ['VND'], 'VG': ['USD'], 'VI': ['USD'], 'WF': ['XPF'], 'EH': ['MAD'], 'YE': ['YER'], 'ZM': ['ZMW'], 'HT': ['HTG'], 'LS': ['LSL', 'ZAR'], 'NA': ['NAD', 'ZAR'], 'PA': ['PAB'], 'AN': ['USD'], 'BH': ['USD'], 'ER': ['USD'], 'GH': ['USD'], 'HR': ['USD'], 'IQ': ['USD'], 'JO': ['USD'], 'KW': ['USD'], 'LY': ['USD'], 'MR': ['USD'], 'OM': ['USD'], 'SD': ['USD'], 'ST': ['USD'], 'TM': ['USD'], 'TN': ['USD'], 'XK': ['USD'], 'XX': ['USD'], 'ZW': ['USD']}
    return code_to_currency_dict


def convert_currency_to_destination_country(total_price, destinationCountryCode, percent_flag=True):

    #print(type(total_price))
    #print(type(destinationCountryCode))

    prodigi_and_stripe_dictionary = country_code_to_currency_dictionary()

    destination_country_currency = prodigi_and_stripe_dictionary[destinationCountryCode]
    print(destination_country_currency)
    print(len(destination_country_currency))
    #print(type(destination_country_currency))

    # Extract price value if total_price is a list/tuple
    if isinstance(total_price, (list, tuple)):
        price_value = total_price[0]
    else:
        price_value = total_price

    # only currency is USD
    if ((len(destination_country_currency) == 1) and (destination_country_currency[0] == 'USD')):
        #usd_exchange_rate = exchange_rates['USD']
        return [[float(price_value), 'USD']]
    
    load_dotenv()
    open_exchange_api_key = os.getenv('OPEN_EXCHANGE_KEY')

    #open_exchange_api_key = '108c6d80ff1544e3ae5e84648059e338'
    url = f"https://openexchangerates.org/api/latest.json?app_id={open_exchange_api_key}"

    response = requests.get(url)

    data = response.json()
    exchange_rates = data["rates"]
    #print('exchange_rates: ', exchange_rates)

    #exchange_rates = {'AED': 3.673055, 'AFN': 84.282854, 'ALL': 94.466695, 'AMD': 389.59963, 'ANG': 1.808791, 'AOA': 824.917, 'ARS': 286.1763, 'AUD': 1.533443, 'AWG': 1.8025, 'AZN': 1.7, 'BAM': 1.779926, 'BBD': 2, 'BDT': 109.846109, 'BGN': 1.78008, 'BHD': 0.376936, 'BIF': 2844.114655, 'BMD': 1, 'BND': 1.350473, 'BOB': 6.934775, 'BRL': 4.892999, 'BSD': 1, 'BTC': 3.4041754e-05, 'BTN': 83.120997, 'BWP': 13.507462, 'BYN': 2.533218, 'BZD': 2.023025, 'CAD': 1.344455, 'CDF': 2489.999755, 'CHF': 0.876412, 'CLF': 0.030676, 'CLP': 846.45, 'CNH': 7.238495, 'CNY': 7.2059, 'COP': 4041.897641, 'CRC': 538.498843, 'CUC': 1, 'CUP': 25.75, 'CVE': 100.348533, 'CZK': 22.056201, 'DJF': 178.694943, 'DKK': 6.782322, 'DOP': 56.738943, 'DZD': 135.611465, 'EGP': 30.8987, 'ERN': 15, 'ETB': 55.345014, 'EUR': 0.910302, 'FJD': 2.2447, 'FKP': 0.788522, 'GBP': 0.788522, 'GEL': 2.600748, 'GGP': 0.788522, 'GHS': 11.265824, 'GIP': 0.788522, 'GMD': 60.383401, 'GNF': 8628.332119, 'GTQ': 7.893013, 'GYD': 209.9726, 'HKD': 7.817395, 'HNL': 24.685111, 'HRK': 6.85777, 'HTG': 136.994893, 'HUF': 350.874388, 'IDR': 15213.685723, 'ILS': 3.70889, 'IMP': 0.788522, 'INR': 82.755801, 'IQD': 1313.969405, 'IRR': 42250, 'ISK': 131.55, 'JEP': 0.788522, 'JMD': 155.041875, 'JOD': 0.7081, 'JPY': 144.68761111, 'KES': 142.71, 'KGS': 87.87, 'KHR': 4149.104597, 'KMF': 447.780971, 'KPW': 900, 'KRW': 1321.510486, 'KWD': 0.307648, 'KYD': 0.836367, 'KZT': 446.843627, 'LAK': 19507.45009, 'LBP': 15064.604536, 'LKR': 320.932058, 'LRD': 186.663001, 'LSL': 18.853386, 'LYD': 4.812523, 'MAD': 9.817985, 'MDL': 17.759374, 'MGA': 4524.020457, 'MKD': 56.074296, 'MMK': 2107.577521, 'MNT': 3450, 'MOP': 8.051815, 'MRU': 37.951575, 'MUR': 45.179996, 'MVR': 15.343001, 'MWK': 1088.732551, 'MXN': 17.1037, 'MYR': 4.584, 'MZN': 63.830001, 'NAD': 18.859135, 'NGN': 772.02, 'NIO': 36.721878, 'NOK': 10.318005, 'NPR': 132.996572, 'NZD': 1.665036, 'OMR': 0.38499, 'PAB': 1, 'PEN': 3.710287, 'PGK': 3.646705, 'PHP': 56.219504, 'PKR': 288.64048, 'PLN': 4.049195, 'PYG': 7275.371021, 'QAR': 3.658834, 'RON': 4.4987, 'RSD': 106.776, 'RUB': 97.795014, 'RWF': 1183.566119, 'SAR': 3.751809, 'SBD': 8.36879, 'SCR': 13.332909, 'SDG': 601.5, 'SEK': 10.703488, 'SGD': 1.349325, 'SHP': 0.788522, 'SLL': 20969.5, 'SOS': 571.532363, 'SRD': 38.1855, 'SSP': 130.26, 'STD': 22281.8, 'STN': 22.297051, 'SVC': 8.781398, 'SYP': 2512.53, 'SZL': 18.850565, 'THB': 35.129, 'TJS': 11.024554, 'TMT': 3.5, 'TND': 3.08748, 'TOP': 2.372383, 'TRY': 27.048605, 'TTD': 6.810157, 'TWD': 31.7925, 'TZS': 2504.018557, 'UAH': 36.877958, 'UGX': 3618.666076, 'USD': 1, 'UYU': 37.964377, 'UZS': 11709.017821, 'VES': 31.107638, 'VND': 23752.970461, 'VUV': 118.722, 'WST': 2.7185, 'XAF': 597.119269, 'XAG': 0.04408977, 'XAU': 0.0005226, 'XCD': 2.70255, 'XDR': 0.750728, 'XOF': 597.119269, 'XPD': 0.00077048, 'XPF': 108.627978, 'XPT': 0.00109368, 'YER': 250.21, 'ZAR': 18.860001, 'ZMW': 19.043502, 'ZWL': 322}

    usd_currency_price_and_currency_code = [price_value, 'USD']
    print('usd_list: ', usd_currency_price_and_currency_code)
    # only 1 currency and not USD
    if ((len(destination_country_currency) == 1) and (destination_country_currency[0] != 'USD')):
        if (percent_flag == True):
            print('1 currency - not USD')
            destination_currency_code = destination_country_currency[0]
            print('destination_current: ', destination_currency_code)
            national_currency_exchange_rate = exchange_rates[destination_currency_code]
            print('national: ', national_currency_exchange_rate)
            usd_exchange_rate = exchange_rates['USD']
            print('usd_exchange_rate: ', usd_exchange_rate)
            national_currency_price_and_currency_code = exchange_currency(national_currency_exchange_rate, destination_currency_code, total_price, usd_exchange_rate)
            print([national_currency_price_and_currency_code, usd_currency_price_and_currency_code])
            return [national_currency_price_and_currency_code, usd_currency_price_and_currency_code]
        else:
            print('1 currency - not USD')
            destination_currency_code = destination_country_currency[0]
            print('destination_current: ', destination_currency_code)
            national_currency_exchange_rate = exchange_rates[destination_currency_code]
            print('national: ', national_currency_exchange_rate)
            usd_exchange_rate = exchange_rates['USD']
            print('usd_exchange_rate: ', usd_exchange_rate)
            national_currency_price_and_currency_code = exchange_currency(national_currency_exchange_rate, destination_currency_code, total_price, usd_exchange_rate, add_percent=False)
            print([national_currency_price_and_currency_code, usd_currency_price_and_currency_code])
            return [national_currency_price_and_currency_code, usd_currency_price_and_currency_code]
    
    # 2 currencies and one is USD
    elif ((len(destination_country_currency) == 2) and ('USD' in destination_country_currency)):
        print('2 currencies and 1 is USD')
        for i in range(0, len(destination_country_currency)):
            if (destination_country_currency[i] == 'USD'):
                continue
            else:
                destination_currency_code = destination_country_currency[i]
                national_currency_exchange_rate = exchange_rates[destination_currency_code]
                usd_exchange_rate = exchange_rates['USD']

                national_currency_price_and_currency_code = exchange_currency(national_currency_exchange_rate, destination_currency_code, total_price, usd_exchange_rate)
                print([national_currency_price_and_currency_code, usd_currency_price_and_currency_code])
                return [national_currency_price_and_currency_code, usd_currency_price_and_currency_code]

    # 2 currencies and neither are USD
    elif ((len(destination_country_currency) == 2) and ('USD' not in destination_country_currency)):
        
        usd_exchange_rate = exchange_rates['USD']

        destination_currency_code0 = destination_country_currency[0]
        destination_currency_code1 = destination_country_currency[1]
        national_currency_exchange_rate0 = exchange_rates[destination_currency_code0]
        national_currency_exchange_rate1 = exchange_rates[destination_currency_code1]

        national_currency_price_and_currency_code0 = exchange_currency(national_currency_exchange_rate0, destination_currency_code0, total_price, usd_exchange_rate)

        national_currency_price_and_currency_code1 = exchange_currency(national_currency_exchange_rate1, destination_currency_code1, total_price, usd_exchange_rate)

        return [national_currency_price_and_currency_code0, national_currency_price_and_currency_code1, usd_currency_price_and_currency_code]
    
    """
    print('\n')
    print(exchange_rates)

    time.sleep(40)

    available_currencies = []
    for currency in exchange_rates.keys():
        available_currencies.append(currency)

    print(available_currencies)

    open_exchange_currencies = ['AED', 'AFN', 'ALL', 'AMD', 'ANG', 'AOA', 'ARS', 'AUD', 'AWG', 'AZN', 'BAM', 'BBD', 'BDT', 'BGN', 'BHD', 'BIF', 'BMD', 'BND', 'BOB', 'BRL', 'BSD', 'BTC', 'BTN', 'BWP', 'BYN', 'BZD', 'CAD', 'CDF', 'CHF', 'CLF', 'CLP', 'CNH', 'CNY', 'COP', 'CRC', 'CUC', 'CUP', 'CVE', 'CZK', 'DJF', 'DKK', 'DOP', 'DZD', 'EGP', 'ERN', 'ETB', 'EUR', 'FJD', 'FKP', 'GBP', 'GEL', 'GGP', 'GHS', 'GIP', 'GMD', 'GNF', 'GTQ', 'GYD', 'HKD', 'HNL', 'HRK', 'HTG', 'HUF', 'IDR', 'ILS', 'IMP', 'INR', 'IQD', 'IRR', 'ISK', 'JEP', 'JMD', 'JOD', 'JPY', 'KES', 'KGS', 'KHR', 'KMF', 'KPW', 'KRW', 'KWD', 'KYD', 'KZT', 'LAK', 'LBP', 'LKR', 'LRD', 'LSL', 'LYD', 'MAD', 'MDL', 'MGA', 'MKD', 'MMK', 'MNT', 'MOP', 'MRU', 'MUR', 'MVR', 'MWK', 'MXN', 'MYR', 'MZN', 'NAD', 'NGN', 'NIO', 'NOK', 'NPR', 'NZD', 'OMR', 'PAB', 'PEN', 'PGK', 'PHP', 'PKR', 'PLN', 'PYG', 'QAR', 'RON', 'RSD', 'RUB', 'RWF', 'SAR', 'SBD', 'SCR', 'SDG', 'SEK', 'SGD', 'SHP', 'SLL', 'SOS', 'SRD', 'SSP', 'STD', 'STN', 'SVC', 'SYP', 'SZL', 'THB', 'TJS', 'TMT', 'TND', 'TOP', 'TRY', 'TTD', 'TWD', 'TZS', 'UAH', 'UGX', 'USD', 'UYU', 'UZS', 'VES', 'VND', 'VUV', 'WST', 'XAF', 'XAG', 'XAU', 'XCD', 'XDR', 'XOF', 'XPD', 'XPF', 'XPT', 'YER', 'ZAR', 'ZMW', 'ZWL']

    time.sleep(9)
    """


def add_profit_to_total(theResponseData, destinationCountryCode, partner_store=''):

    y = theResponseData
    print(y)
    #total_without_profit_and_with_shipping = round(float(y['quotes'][0]['costSummary']['totalCost']['amount']), 2)
    item_cost = float(y['quotes'][0]['costSummary']['items']['amount'])
    shipping_cost = float(y['quotes'][0]['costSummary']['shipping']['amount'])
    copies = int(y['quotes'][0]['items'][0]['copies'])
    #print(total_without_profit_and_with_shipping)
    print('item_cost: ', item_cost)
    print('shipping_cost: ', shipping_cost)
    print('new copies zzzz: ', copies)

    # Configurable minimums
    partner_percentage_of_aiparel_fee = 0
    minimum_profit = 1.00 * copies
    minimum_partner_payout = 0

    prodigi_and_stripe_dictionary = country_code_to_currency_dictionary()

    buyer_country = destinationCountryCode
    buyer_currency = prodigi_and_stripe_dictionary[buyer_country]

    #partner_country = "US"
    #partner_currency = "USD"
    print('PARTNER_STORE (YYY): ', partner_store)
    print(type(partner_store))
    partner_country = "US"
    partner_currency = "USD"


    if partner_store != 'main' or partner_store != '':

        check_store = omnexus_request("mongo", "select", {
            "database": "aiparel_db",
            "collection": "accounts",
            "data": {"storeName": partner_store}
        })

        print('check_store: ', check_store)

        if check_store.get("success"):

            check_store = check_store.get('data')
            partner_country = check_store.get('country')
            partner_currency = prodigi_and_stripe_dictionary[partner_country]
            minimum_partner_payout = 2.00 * copies
            partner_percentage_of_aiparel_fee = 0.25

    result = calculate_order_pricing(
        item_cost,
        shipping_cost,
        partner_pct=partner_percentage_of_aiparel_fee,
        min_profit=minimum_profit,
        min_partner_payout=minimum_partner_payout,
        buyer_country=buyer_country,
        buyer_currency=buyer_currency,
        partner_country=partner_country,
        partner_currency=partner_currency,
        is_first_payout_this_month=True
    )

    total_with_profit = result['customer_total']
    print('total_with_profit: ', total_with_profit)
    #print(f"Customer Total: ${result['customer_total']}")
    aiparel_application_fee = result['aiparel_application_fee']
    partner_payout = result['partner_payout']
    aiparel_net = result['aiparel_net']

    print(f"Aiparel Application Fee: ${result['aiparel_application_fee']}")
    print(f"Partner Payout: ${result['partner_payout']}")
    print(f"Aiparel Net Profit: ${result['aiparel_net']}")

    #total_with_profit = round((total_without_profit_and_with_shipping + (copies * profit_factor)), 2)
    #total_with_profit = round((total_with_profit*1.04), 2)
    # Adds 4% if not USD
    #if (destinationCountryCode != 'US'):
    #    total_with_profit = round((total_with_profit*1.04), 2)
    """
    dollars_and_cents = str(total_with_profit).split('.')

    if len(dollars_and_cents) == 2:
        cents = dollars_and_cents[1]
        if len(cents) == 1:
            cents = cents + '0'
        dollars_and_cents_formatted = dollars_and_cents[0] + '.' + cents
    else:
        # No decimal point, add .00
        dollars_and_cents_formatted = dollars_and_cents[0] + '.00'
    """
    #dollars_and_cents_formatted = f"{total_with_profit:.2f}"
    #print(dollars_and_cents)
    #print(type(dollars_and_cents))
    #print('Total price: ', dollars_and_cents_formatted)

    return total_with_profit, aiparel_application_fee, partner_payout, aiparel_net


def get_product_colors(prodigi_key, url_start, package):

    theResponseData = get_product_details(prodigi_key, url_start, package)
    variants = theResponseData['variants']
    all_colors = theResponseData['attributes']['color']
    bs_list = ['airforce blue', 'anthracite', 'artic white', 'ash heather', 'athletic navy', 'black white', 'bright blue', 'bright orange', 'bright red', 'british khaki', 'camel', 'candy pink', 'canyon pink', 'caribbean blue', 'charity pink', 'cherry red', 'city green', 'coal', 'cotton pink', 'cream heather grey', 'dark heather blue', 'dark heather indigo', 'deep chocolate', 'desert dust', 'forest', 'french navy', 'fresh green', 'g. dyed black', 'g. dyed india ink grey aged', 'g. dyed light grey aged', 'g. dyed ochre', 'g. dyed rose clay aged', 'glazed green', 'golden yellow', 'green apple', 'hawaiian blue', 'heather', 'heather grape red', 'heather ice blue', 'heather mint', 'heliconia', 'independence red', 'india ink grey', 'key lime', 'khaki', 'kiwi', 'lake', 'lava grey', 'lime', 'lime green', 'majorelle blue', 'mandarin orange', 'marjorelle blue', 'mid heather blue', 'mid heather green', 'mid heather grey', 'moss', 'mushroom', 'neon pink', 'new french navy', 'oatmeal heather', 'ocean depth', 'ochre', 'off white', 'orange crush', 'plum', 'putty', 'red hot chilli', 'safety pink', 'sage', 'sapphire', 'sapphire blue', 'slate', 'smoke', 'soft cream', 'soft pink', 'spectra yellow', 'spring yellow', 'stargazer', 'storm grey', 'sunset orange', 'team purple', 'varsity green', 'vintage white', 'white asphalt', 'white black', 'white blue', 'white evergreen', 'white green', 'white navy', 'white neonpink', 'white red', 'white royal']
    cleaned_colors = []
    for j in range(0, len(all_colors)):
        if (all_colors[j] in bs_list):
            continue
        else: 
            cleaned_colors.append(all_colors[j])
    colors = []

    for i in range(0, len(variants)):
        if (variants[i]['attributes']['size'] == package[1]):
            if (variants[i]['attributes']['color'] in cleaned_colors):
                colors.append(variants[i]['attributes']['color'])
            else:
                continue

    return colors

def get_product_sizes(prodigi_key, url_start, package):

    theResponseData = get_product_details(prodigi_key, url_start, package)
    sizes = theResponseData['attributes']['size']

    sizes_in_order = ['newborn', '3-6 months', '6-12 months', '12-18 months', '18-24 months', '1-2 years', '3-4 years', '5-6 years', 'small 6y-8y', '7-8 years', 'medium 9y-10y', '9-11 years', 'large 11y-12y', '12-13 years', '12-14 years', '2xs', 'xs', 's', 'm', 'l', 'xl', '2xl', '3xl', '4xl', '5xl']
    
    sorted_size_list = []
    for i in range(0, len(sizes_in_order)):
        if (sizes_in_order[i] in sizes):
            sorted_size_list.append(sizes_in_order[i])

    return sorted_size_list
    

def get_product_countries(prodigi_key, url_start, package):

    theResponseData = get_product_details(prodigi_key, url_start, package)
    print('theResponseData')
    print(theResponseData)
    size = package[1]
    print('size: ', size)
    color = package[2]
    print('color: ', color)
    for i in range(0, len(theResponseData['variants'])):
        if ((theResponseData['variants'][i]['attributes']['size'] == size) and (theResponseData['variants'][i]['attributes']['color'] == color)):
            countries = theResponseData['variants'][i]['shipsTo']
            print
            cleaned_countries = prodigi_remove_canceled_countries(countries)

            countries = build_countryList(cleaned_countries)
            return countries
        
    return False
    # show a list of countries that the product delivers to!!!!!!!!!!
    # Drop down menu of available countries is populated



def get_all_the_countries(prodigi_key, url_start, package):

    all_the_countries = []

    url_start = url_start + package[0]
    
    response = get_from_Prodigi(prodigi_key, url_start)

    print(response)

    theResponseData = response.json()

    x = (theResponseData['product']['variants'])
    for i in range(0, len(x)):

        shipsTo = x[i]['shipsTo']

        for j in range(0, len(shipsTo)):
            if shipsTo[j] in all_the_countries:
                continue
            else:
                all_the_countries.append(shipsTo[j])

    return all_the_countries


def get_print_area_dimensions(prodigi_key, url_start, package):

    width = []
    height = []

    url_start = url_start + package[0]
    
    response = get_from_Prodigi(prodigi_key, url_start)

    theResponseData = response.json()
    myColor = package[1]
    mySize = package[2]

    pad = theResponseData
    pad = pad['product']['variants']
    for i in range(0, len(pad)):
        color = pad[i]['attributes']['color']
        size = pad[i]['attributes']['size']
        if (color == myColor and size == mySize):
            try:
                width = pad[i]['printAreaSizes']['default']['horizontalResolution']
                height = pad[i]['printAreaSizes']['default']['verticalResolution']
                dimensions = (width, height)
                return dimensions
            except:
                width = pad[i]['printAreaSizes']['back']['horizontalResolution']
                height = pad[i]['printAreaSizes']['back']['verticalResolution']
                dimensions = (width, height)
                return dimensions
            
    return 'no dimensions'


def get_product_details(prodigi_key, url_start, package):

    url_start = url_start + package[0]
    
    response = get_from_Prodigi(prodigi_key, url_start)

    theResponseData = response.json()

    print('TRD: ', theResponseData)

    return theResponseData['product']


def get_shipping_types(prodigi_key, url_start, package):

    sku = package[0]
    shippingMethod = package[1]
    destinationCountryCode = package[2]
    currencyCode = package[3]
    copies = int(package[4])
    size = package[5]
    color = package[6]
    if (sku == 'GLOBAL-HOOD-AWD-JH050'):
        payload = {
            "shippingMethod": shippingMethod,
            "destinationCountryCode": destinationCountryCode,
            "currencyCode": currencyCode,
            "items": [
                {
                    "sku": sku,
                    "copies": copies,
                    "attributes" : { 
                            "size": size,
                            "color": color 
                            },
                    "assets": [ 
                        {
                          "printArea": "back"
                        },
                        {
                          "printArea": "default"
                        }
                    ]
                }
            ]
        }
    else:
        payload = {
            "shippingMethod": shippingMethod,
            "destinationCountryCode": destinationCountryCode,
            "currencyCode": currencyCode,
            "items": [
                {
                    "sku": sku,
                    "copies": copies,
                    "attributes" : { 
                            "size": size,
                            "color": color 
                            },
                    "assets": [
                        { "printArea": "default"}
                    ]
                }
            ]
        }

    response = post_to_Prodigi(prodigi_key, url_start, payload)
    theResponseData = response.json()

    shipping_options = []
    for i in range(0, len(theResponseData['quotes'])):
        shipment_method = theResponseData['quotes'][i]['shipmentMethod']
        shipping_options.append(shipment_method)

    return shipping_options


def get_quotes(prodigi_key, url_start, package, partner_store):

    sku = package[0]
    shippingMethod = package[1]
    destinationCountryCode = package[2]
    currencyCode = package[3]
    copies = int(package[4])

    # Check if package[5] is a dictionary (new format) or string (old format)
    if isinstance(package[5], dict):
        # New format: full attributes dictionary
        attributes = package[5]
        print_areas = package[6] if len(package) > 6 and isinstance(package[6], dict) else {}
        print("GET QUOTE ATTRIBUTES: ", attributes)
        print("GET QUOTE PRINT AREAS: ", print_areas)
    else:
        # Old format: size and color as separate parameters
        size = package[5]
        color = package[6] if len(package) > 6 else ''
        attributes = {"size": size, "color": color}
        print_areas = {}

    print('sku: ', sku)
    print('shipping: ', shippingMethod)
    print('destinationCountry: ', destinationCountryCode)
    print('currencyCode: ', currencyCode)
    print('copies: ', copies)
    print('attributes: ', attributes)
    print('print_areas: ', print_areas)

    # Build assets array from print areas
    assets = []
    if print_areas and len(print_areas) > 0:
        # Use print areas from the product data
        for print_area_name in print_areas.keys():
            assets.append({"printArea": print_area_name})
    else:
        # Default to 'front' if no print areas specified
        assets.append({"printArea": "front"})

    print('assets: ', assets)

    payload = {
        "destinationCountryCode": destinationCountryCode,
        "currencyCode": currencyCode,
        "items": [
            {
                "sku": sku,
                "copies": copies,
                "attributes": attributes,  # Use full attributes dictionary
                "assets": assets  # Use dynamic print areas
            }
        ]
    }

    response = post_to_Prodigi(prodigi_key, url_start, payload)
    print('url_start: ', url_start)
    print('a response: ', response)
    theResponseData = response.json()
    print(theResponseData)

    if (theResponseData['outcome'] == 'NotAvailable'):
        print('NOT AVAILABLE 3')
        not_available = 'Not Available'
        return not_available, False, False, False, False
    elif (theResponseData['outcome'] == 'ValidationFailed'):
        print('NOT AVAILABLE 2')
        not_available = 'Not Available'
        return not_available, False, False, False, False
    else:
        #if with_profit == True:
        total_price_and_currency_type, aiparel_application_fee, partner_payout, aiparel_net = add_profit_to_total(theResponseData, destinationCountryCode, partner_store)
        print('tpct: ', total_price_and_currency_type)
        destination_prices_and_currencies = convert_currency_to_destination_country(total_price_and_currency_type, destinationCountryCode)
        print('dpc: ', destination_prices_and_currencies)
        #destination_prices_and_currencies.append(total_without_profit_and_with_shipping)
        return destination_prices_and_currencies, total_price_and_currency_type, aiparel_application_fee, partner_payout, aiparel_net
        #else:
        #    total_price_and_currency_type = add_profit_to_total(theResponseData, destinationCountryCode)
        #    print('tpct: ', total_price_and_currency_type)
        #    destination_prices_and_currencies = convert_currency_to_destination_country(total_price_and_currency_type, destinationCountryCode)
        #    print('dpc: ', destination_prices_and_currencies)
        #    return destination_prices_and_currencies

    # parse through all the data and get valuable data to package up
    # and send back as valuable information for the page


def get_from_Prodigi(prodigi_key, url_start):

    pwinty_headers = {
        'X-API-Key': prodigi_key,
        #'Content-Type': 'application/json'
        #'GET': url_start
    }
    response = get(url_start,headers=pwinty_headers)
    print('url_start: ',url_start)
    #print('ZEE RESPONSE: ', response)
    #theResponseData = response.json()
    #print('dDDD: ', theResponseData)
    return response

def post_to_Prodigi(prodigi_key, url_start, payload):

    pwinty_headers = {
        'X-API-Key': prodigi_key,
        'Content-Type': 'application/json'
    }

    response = post(url_start,headers=pwinty_headers, json=payload)
    return response


def Prodigi(subject, package=[], partner_store='main'): # subject - 'order', 'details', 'quote', package - list of data

    # $$$$ pull keys from .env
    print('You have entered the world of Prodigi')

    # LIVE KEY
    prodigi_sandbox_key = "35eb4185-ba31-44b6-8bfd-ff87e66422b7"
    url_start="https://api.prodigi.com/v4.0/Products/"

    # SANDBOX
    #prodigi_sandbox_key = "3669b161-41bf-4734-aa86-d4c8631e8f39"
    #url_start="https://api.sandbox.prodigi.com/v4.0/"
    
    if (subject == 'details'):
        url_start = url_start + "Products/"
        #url_start="https://api.prodigi.com/v4.0/Products/"
        json_object = get_product_details(prodigi_sandbox_key, url_start, package)
        return json_object
    #
    elif (subject == 'quote'):
        url_start = url_start + "Quotes"
        #url_start="https://api.prodigi.com/v4.0/Quotes"
        result = get_quotes(prodigi_sandbox_key, url_start, package)
        return result
    #
    elif (subject == 'quote_with_profit'):
        this_partner = partner_store
        url_start = url_start + "Quotes"
        #url_start="https://api.prodigi.com/v4.0/Quotes"
        destination_prices_and_currencies, total_price_and_currency_type, aiparel_application_fee, partner_payout, aiparel_net = get_quotes(prodigi_sandbox_key, url_start, package, this_partner)
        print("RESULTS: ", result)
        return destination_prices_and_currencies, total_price_and_currency_type, aiparel_application_fee, partner_payout, aiparel_net
    elif (subject == 'get_all_the_countries'):
        url_start = url_start + "Products/"
        #url_start="https://api.prodigi.com/v4.0/Products/"
        countries = get_all_the_countries(prodigi_sandbox_key, url_start, package)
        return countries
    elif (subject == 'sizes'):
        url_start = url_start + "Products/"
        #url_start="https://api.prodigi.com/v4.0/Products/"
        result = get_product_sizes(prodigi_sandbox_key, url_start, package)
        return result
    elif (subject == 'colors'):
        url_start = url_start + "Products/"
        #url_start="https://api.prodigi.com/v4.0/Products/"
        result = get_product_colors(prodigi_sandbox_key, url_start, package)
        return result
    #
    elif (subject == 'countries'):
        url_start = url_start + "Products/"
        #url_start="https://api.prodigi.com/v4.0/Products/"
        result = get_product_countries(prodigi_sandbox_key, url_start, package)
        return result
    elif (subject == 'get_every_color'):
        url_start = url_start + "Products/"
        #url_start="https://api.prodigi.com/v4.0/Products/"
        result = get_every_color(prodigi_sandbox_key, url_start, package)
        return result
    elif (subject == 'shipping_types'):
        url_start = url_start + "Quotes"
        #url_start="https://api.prodigi.com/v4.0/Quotes"
        result = get_shipping_types(prodigi_sandbox_key, url_start, package)
        return result
    elif (subject == 'print_area_dimensions'):
        url_start = url_start + "Products/"
        #url_start="https://api.prodigi.com/v4.0/Products/"
        result = get_print_area_dimensions(prodigi_sandbox_key, url_start, package)
        return result


def build_countryList(unedited_countries):

    #complete_country_data = [('Afghanistan', 'AF'), ('Åland Islands', 'AX'), ('Albania', 'AL'), ('Algeria', 'DZ'), ('American Samoa', 'AS'), ('Andorra', 'AD'), ('Angola', 'AO'), ('Anguilla', 'AI'), ('Antarctica', 'AQ'), ('Antigua and Barbuda', 'AG'), ('Argentina', 'AR'), ('Armenia', 'AM'), ('Aruba', 'AW'), ('Australia', 'AU'), ('Austria', 'AT'), ('Azerbaijan', 'AZ'), ('Bahamas (the)', 'BS'), ('Bahrain', 'BH'), ('Bangladesh', 'BD'), ('Barbados', 'BB'), ('Belarus', 'BY'), ('Belgium', 'BE'), ('Belize', 'BZ'), ('Benin', 'BJ'), ('Bermuda', 'BM'), ('Bhutan', 'BT'), ('Bolivia (Plurinational State of)', 'BO'), ('Bonaire, Sint Eustatius and Saba', 'BQ'), ('Bosnia and Herzegovina', 'BA'), ('Botswana', 'BW'), ('Bouvet Island', 'BV'), ('Brazil', 'BR'), ('British Indian Ocean Territory (the)', 'IO'), ('Brunei Darussalam', 'BN'), ('Bulgaria', 'BG'), ('Burkina Faso', 'BF'), ('Burundi', 'BI'), ('Cabo Verde', 'CV'), ('Cambodia', 'KH'), ('Cameroon', 'CM'), ('Canada', 'CA'), ('Cayman Islands (the)', 'KY'), ('Central African Republic (the)', 'CF'), ('Chad', 'TD'), ('Chile', 'CL'), ('China', 'CN'), ('Christmas Island', 'CX'), ('Cocos (Keeling) Islands (the)', 'CC'), ('Colombia', 'CO'), ('Comoros (the)', 'KM'), ('Congo (the Democratic Republic of the)', 'CD'), ('Congo (the)', 'CG'), ('Cook Islands (the)', 'CK'), ('Costa Rica', 'CR'), ("Côte d'Ivoire", 'CI'), ('Croatia', 'HR'), ('Cuba', 'CU'), ('Curaçao', 'CW'), ('Cyprus', 'CY'), ('Czechia', 'CZ'), ('Denmark', 'DK'), ('Djibouti', 'DJ'), ('Dominica', 'DM'), ('Dominican Republic (the)', 'DO'), ('Ecuador', 'EC'), ('Egypt', 'EG'), ('El Salvador', 'SV'), ('Equatorial Guinea', 'GQ'), ('Eritrea', 'ER'), ('Estonia', 'EE'), ('Eswatini', 'SZ'), ('Ethiopia', 'ET'), ('Falkland Islands (the) [Malvinas]', 'FK'), ('Faroe Islands (the)', 'FO'), ('Fiji', 'FJ'), ('Finland', 'FI'), ('France', 'FR'), ('French Guiana', 'GF'), ('French Polynesia', 'PF'), ('French Southern Territories (the)', 'TF'), ('Gabon', 'GA'), ('Gambia (the)', 'GM'), ('Georgia', 'GE'), ('Germany', 'DE'), ('Ghana', 'GH'), ('Gibraltar', 'GI'), ('Greece', 'GR'), ('Greenland', 'GL'), ('Grenada', 'GD'), ('Guadeloupe', 'GP'), ('Guam', 'GU'), ('Guatemala', 'GT'), ('Guernsey', 'GG'), ('Guinea', 'GN'), ('Guinea-Bissau', 'GW'), ('Guyana', 'GY'), ('Haiti', 'HT'), ('Heard Island and McDonald Islands', 'HM'), ('Holy See (the)', 'VA'), ('Honduras', 'HN'), ('Hong Kong', 'HK'), ('Hungary', 'HU'), ('Iceland', 'IS'), ('India', 'IN'), ('Indonesia', 'ID'), ('Iran (Islamic Republic of)', 'IR'), ('Iraq', 'IQ'), ('Ireland', 'IE'), ('Isle of Man', 'IM'), ('Israel', 'IL'), ('Italy', 'IT'), ('Jamaica', 'JM'), ('Japan', 'JP'), ('Jersey', 'JE'), ('Jordan', 'JO'), ('Kazakhstan', 'KZ'), ('Kenya', 'KE'), ('Kiribati', 'KI'), ("Korea (the Democratic People's Republic of)", 'KP'), ('Korea (the Republic of)', 'KR'), ('Kuwait', 'KW'), ('Kyrgyzstan', 'KG'), ("Lao People's Democratic Republic (the)", 'LA'), ('Latvia', 'LV'), ('Lebanon', 'LB'), ('Lesotho', 'LS'), ('Liberia', 'LR'), ('Libya', 'LY'), ('Liechtenstein', 'LI'), ('Lithuania', 'LT'), ('Luxembourg', 'LU'), ('Macao', 'MO'), ('Madagascar', 'MG'), ('Malawi', 'MW'), ('Malaysia', 'MY'), ('Maldives', 'MV'), ('Mali', 'ML'), ('Malta', 'MT'), ('Marshall Islands (the)', 'MH'), ('Martinique', 'MQ'), ('Mauritania', 'MR'), ('Mauritius', 'MU'), ('Mayotte', 'YT'), ('Mexico', 'MX'), ('Micronesia (Federated States of)', 'FM'), ('Moldova (the Republic of)', 'MD'), ('Monaco', 'MC'), ('Mongolia', 'MN'), ('Montenegro', 'ME'), ('Montserrat', 'MS'), ('Morocco', 'MA'), ('Mozambique', 'MZ'), ('Myanmar', 'MM'), ('Namibia', 'NA'), ('Nauru', 'NR'), ('Nepal', 'NP'), ('Netherlands (the)', 'NL'), ('New Caledonia', 'NC'), ('New Zealand', 'NZ'), ('Nicaragua', 'NI'), ('Niger (the)', 'NE'), ('Nigeria', 'NG'), ('Niue', 'NU'), ('Norfolk Island', 'NF'), ('Northern Mariana Islands (the)', 'MP'), ('Norway', 'NO'), ('Oman', 'OM'), ('Pakistan', 'PK'), ('Palau', 'PW'), ('Palestine, State of', 'PS'), ('Panama', 'PA'), ('Papua New Guinea', 'PG'), ('Paraguay', 'PY'), ('Peru', 'PE'), ('Philippines (the)', 'PH'), ('Pitcairn', 'PN'), ('Poland', 'PL'), ('Portugal', 'PT'), ('Puerto Rico', 'PR'), ('Qatar', 'QA'), ('Republic of North Macedonia', 'MK'), ('Réunion', 'RE'), ('Romania', 'RO'), ('Russian Federation (the)', 'RU'), ('Rwanda', 'RW'), ('Saint Barthélemy', 'BL'), ('Saint Helena, Ascension and Tristan da Cunha', 'SH'), ('Saint Kitts and Nevis', 'KN'), ('Saint Lucia', 'LC'), ('Saint Martin (French part)', 'MF'), ('Saint Pierre and Miquelon', 'PM'), ('Saint Vincent and the Grenadines', 'VC'), ('Samoa', 'WS'), ('San Marino', 'SM'), ('Sao Tome and Principe', 'ST'), ('Saudi Arabia', 'SA'), ('Senegal', 'SN'), ('Serbia', 'RS'), ('Seychelles', 'SC'), ('Sierra Leone', 'SL'), ('Singapore', 'SG'), ('Sint Maarten (Dutch part)', 'SX'), ('Slovakia', 'SK'), ('Slovenia', 'SI'), ('Solomon Islands', 'SB'), ('Somalia', 'SO'), ('South Africa', 'ZA'), ('South Georgia and the South Sandwich Islands', 'GS'), ('South Sudan', 'SS'), ('Spain', 'ES'), ('Sri Lanka', 'LK'), ('Sudan (the)', 'SD'), ('Suriname', 'SR'), ('Svalbard and Jan Mayen', 'SJ'), ('Sweden', 'SE'), ('Switzerland', 'CH'), ('Syrian Arab Republic', 'SY'), ('Taiwan (Province of China)', 'TW'), ('Tajikistan', 'TJ'), ('Tanzania, United Republic of', 'TZ'), ('Thailand', 'TH'), ('Timor-Leste', 'TL'), ('Togo', 'TG'), ('Tokelau', 'TK'), ('Tonga', 'TO'), ('Trinidad and Tobago', 'TT'), ('Tunisia', 'TN'), ('Turkey', 'TR'), ('Turkmenistan', 'TM'), ('Turks and Caicos Islands (the)', 'TC'), ('Tuvalu', 'TV'), ('Uganda', 'UG'), ('Ukraine', 'UA'), ('United Arab Emirates (the)', 'AE'), ('United Kingdom of Great Britain and Northern Ireland (the)', 'GB'), ('United States Minor Outlying Islands (the)', 'UM'), ('United States of America (the)', 'US'), ('Uruguay', 'UY'), ('Uzbekistan', 'UZ'), ('Vanuatu', 'VU'), ('Venezuela (Bolivarian Republic of)', 'VE'), ('Viet Nam', 'VN'), ('Virgin Islands (British)', 'VG'), ('Virgin Islands (U.S.)', 'VI'), ('Wallis and Futuna', 'WF'), ('Western Sahara', 'EH'), ('Yemen', 'YE'), ('Zambia', 'ZM'), ('Zimbabwe', 'ZW')]
    complete_country_data = [('Afghanistan', 'AF'), ('Åland Islands', 'AX'), ('Albania', 'AL'), ('Algeria', 'DZ'), ('Andorra', 'AD'), ('Angola', 'AO'), ('Anguilla', 'AI'), ('Antigua and Barbuda', 'AG'), ('Argentina', 'AR'), ('Armenia', 'AM'), ('Aruba', 'AW'), ('Australia', 'AU'), ('Austria', 'AT'), ('Azerbaijan', 'AZ'), ('Bahamas (the)', 'BS'), ('Bahrain', 'BH'), ('Bangladesh', 'BD'), ('Barbados', 'BB'), ('Belarus', 'BY'), ('Belgium', 'BE'), ('Belize', 'BZ'), ('Benin', 'BJ'), ('Bermuda', 'BM'), ('Bhutan', 'BT'), ('Bolivia', 'BO'), ('Bosnia and Herzegovina', 'BA'), ('Botswana', 'BW'), ('Bouvet Island', 'BV'), ('Brazil', 'BR'), ('British Indian Ocean Territory', 'IO'), ('British Virgin Islands', 'VG'), ('Brunei Darussalam', 'BN'), ('Bulgaria', 'BG'), ('Burkina Faso', 'BF'), ('Burundi', 'BI'), ('Cambodia', 'KH'), ('Cameroon', 'CM'), ('Canada', 'CA'), ('Cape Verde', 'CV'), ('Cayman Islands', 'KY'), ('Central African Republic', 'CF'), ('Chad', 'TD'), ('Chile', 'CL'), ('China', 'CN'), ('Colombia', 'CO'), ('Comoros', 'KM'), ('Congo - Brazzaville', 'CG'), ('Congo - Kinshasa', 'CD'), ('Cook Islands', 'CK'), ('Costa Rica', 'CR'), ("Côte d'Ivoire", 'CI'), ('Croatia', 'HR'), ('Cyprus', 'CY'), ('Czechia', 'CZ'), ('Denmark', 'DK'), ('Djibouti', 'DJ'), ('Dominica', 'DM'), ('Dominican Republic', 'DO'), ('Ecuador', 'EC'), ('Egypt', 'EG'), ('El Salvador', 'SV'), ('Equatorial Guinea', 'GQ'), ('Eritrea', 'ER'), ('Estonia', 'EE'), ('Eswatini', 'SZ'), ('Ethiopia', 'ET'), ('Falkland Islands', 'FK'), ('Faroe Islands', 'FO'), ('Fiji', 'FJ'), ('Finland', 'FI'), ('France', 'FR'), ('French Guiana', 'GF'), ('French Polynesia', 'PF'), ('French Southern Territories', 'TF'), ('Gabon', 'GA'), ('Gambia', 'GM'), ('Georgia', 'GE'), ('Germany', 'DE'), ('Ghana', 'GH'), ('Gibraltar', 'GI'), ('Greece', 'GR'), ('Greenland', 'GL'), ('Grenada', 'GD'), ('Guadeloupe', 'GP'), ('Guam', 'GU'), ('Guatemala', 'GT'), ('Guernsey', 'GG'), ('Guinea', 'GN'), ('Guinea-Bissau', 'GW'), ('Guyana', 'GY'), ('Haiti', 'HT'), ('Honduras', 'HN'), ('Hong Kong SAR China', 'HK'), ('Hungary', 'HU'), ('Iceland', 'IS'), ('India', 'IN'), ('Indonesia', 'ID'), ('Iraq', 'IQ'), ('Ireland', 'IE'), ('Isle of Man', 'IM'), ('Israel', 'IL'), ('Italy', 'IT'), ('Jamaica', 'JM'), ('Japan', 'JP'), ('Jersey', 'JE'), ('Jordan', 'JO'), ('Kazakhstan', 'KZ'), ('Kenya', 'KE'), ('Kiribati', 'KI'), ('Kuwait', 'KW'), ('Kyrgyzstan', 'KG'), ("Laos", 'LA'), ('Latvia', 'LV'), ('Lebanon', 'LB'), ('Lesotho', 'LS'), ('Liberia', 'LR'), ('Libya', 'LY'), ('Liechtenstein', 'LI'), ('Lithuania', 'LT'), ('Luxembourg', 'LU'), ('Macao SAR China', 'MO'), ('Madagascar', 'MG'), ('Malawi', 'MW'), ('Malaysia', 'MY'), ('Maldives', 'MV'), ('Mali', 'ML'), ('Malta', 'MT'), ('Martinique', 'MQ'), ('Mauritania', 'MR'), ('Mauritius', 'MU'), ('Mayotte', 'YT'), ('Mexico', 'MX'), ('Moldova', 'MD'), ('Monaco', 'MC'), ('Mongolia', 'MN'), ('Montenegro', 'ME'), ('Montserrat', 'MS'), ('Morocco', 'MA'), ('Mozambique', 'MZ'), ('Myanmar (Burma)', 'MM'), ('Namibia', 'NA'), ('Nauru', 'NR'), ('Nepal', 'NP'), ('Netherlands', 'NL'), ('New Caledonia', 'NC'), ('New Zealand', 'NZ'), ('Nicaragua', 'NI'), ('Niger', 'NE'), ('Nigeria', 'NG'), ('Niue', 'NU'), ('North Macedonia', 'MK'), ('Norway', 'NO'), ('Oman', 'OM'), ('Pakistan', 'PK'), ('Palestine', 'PS'), ('Panama', 'PA'), ('Papua New Guinea', 'PG'), ('Paraguay', 'PY'), ('Peru', 'PE'), ('Philippines', 'PH'), ('Pitcairn Islands', 'PN'), ('Poland', 'PL'), ('Portugal', 'PT'), ('Puerto Rico', 'PR'), ('Qatar', 'QA'), ('Réunion', 'RE'), ('Romania', 'RO'), ('Russia', 'RU'), ('Rwanda', 'RW'), ('Samoa', 'WS'), ('San Marino', 'SM'), ('Sao Tome and Principe', 'ST'), ('Saudi Arabia', 'SA'), ('Senegal', 'SN'), ('Serbia', 'RS'), ('Seychelles', 'SC'), ('Singapore', 'SG'), ('Sint Maarten', 'SX'), ('Slovakia', 'SK'), ('Slovenia', 'SI'), ('Solomon Islands', 'SB'), ('Somalia', 'SO'), ('South Africa', 'ZA'), ('South Georgia and the South Sandwich Islands', 'GS'), ('South Korea', 'KR'), ('Spain', 'ES'), ('Sri Lanka', 'LK'), ('St. Barthélemy', 'BL'), ('St. Helena', 'SH'), ('St. Kitts and Nevis', 'KN'), ('St. Lucia', 'LC'), ('St. Martin', 'MF'), ('St. Pierre and Miquelon', 'PM'), ('St. Vincent and the Grenadines', 'VC'), ('Suriname', 'SR'), ('Svalbard and Jan Mayen', 'SJ'), ('Sweden', 'SE'), ('Switzerland', 'CH'), ('Taiwan', 'TW'), ('Tajikistan', 'TJ'), ('Tanzania', 'TZ'), ('Thailand', 'TH'), ('Timor-Leste', 'TL'), ('Togo', 'TG'), ('Tokelau', 'TK'), ('Tonga', 'TO'), ('Trinidad and Tobago', 'TT'), ('Tunisia', 'TN'), ('Turkey', 'TR'), ('Turkmenistan', 'TM'), ('Turks and Caicos Islands', 'TC'), ('Tuvalu', 'TV'), ('Uganda', 'UG'), ('Ukraine', 'UA'), ('United Arab Emirates', 'AE'), ('United Kingdom', 'GB'), ('United States of America', 'US'), ('Uruguay', 'UY'), ('Uzbekistan', 'UZ'), ('Vanuatu', 'VU'), ('Vatican City', 'VA'), ('Vietnam', 'VN'), ('Wallis and Futuna', 'WF'), ('Western Sahara', 'EH'), ('Yemen', 'YE'), ('Zambia', 'ZM'), ('Zimbabwe', 'ZW')]
    
    #remove_countries = ['AC', 'AN', 'AQ', 'AS', 'BQ', 'CC', 'CW', 'CX', 'FM', 'HM', 'MH', 'MP', 'NF', 'PW', 'SD', 'SL', 'SS', 'TA', 'UM', 'VE', 'VI', 'XX', 'ZZ']
    sorted_countryList = []
    for i in range(0, len(complete_country_data)):
        for j in range(0, len(unedited_countries)):
            if (unedited_countries[j] == complete_country_data[i][1]):
                sorted_countryList.append(complete_country_data[i])
            else:
                continue
    return sorted_countryList

# Creates a Python dictionary of countries and associated skus

def get_every_color(prodigi_key, url_start, package):

    theResponseData = get_product_details(prodigi_key, url_start, package)
    color_list = theResponseData['attributes']['color']
    colors = []
    for i in range(0, len(color_list)):
        if (color_list[i] in colors):
            continue
        else:
            colors.append(color_list[i])
    return colors

def colors_offered_by_prodigi():
    
    colors_list = ['airforce blue', 'anthracite', 'apple', 'arctic white', 'army', 'artic white', 'ash', 'ash heather', 'asphalt', 'athletic heather', 'athletic navy', 'azalea', 'baby blue', 'berry', 'black', 'black white', 'bottle green', 'bright blue', 'bright orange', 'bright red', 'british khaki', 'brown', 'burgundy', 'butter', 'camel', 'candy pink', 'canyon pink', 'cardinal', 'caribbean blue', 'charcoal', 'charcoal heather', 'charity pink', 'cherry red', 'chocolate', 'city green', 'coal', 'cornsilk', 'cotton pink', 'cream heather grey', 'daisy', 'dark chocolate', 'dark grey', 'dark grey heather', 'dark heather', 'dark heather blue', 'dark heather grey', 'dark heather indigo', 'deep chocolate', 'denim heather', 'desert dust', 'fire red', 'forest', 'french navy', 'fresh green', 'fuschia', 'g. dyed black', 'g. dyed india ink grey aged', 'g. dyed light grey aged', 'g. dyed ochre', 'g. dyed rose clay aged', 'glazed green', 'gold', 'golden yellow', 'green apple', 'hawaiian blue', 'heather', 'heather grape red', 'heather grey', 'heather ice blue', 'heather mint', 'heather purple', 'heliconia', 'hot pink', 'independence red', 'india ink grey', 'irish green', 'jade', 'jet black', 'kelly', 'kelly green', 'key lime', 'khaki', 'kiwi', 'lake', 'lava grey', 'light blue', 'light pink', 'lime', 'lime green', 'majorelle blue', 'mandarin orange', 'marjorelle blue', 'maroon', 'mid heather blue', 'mid heather green', 'mid heather grey', 'military green', 'moss', 'mushroom', 'natural', 'navy', 'neon pink', 'new french navy', 'oatmeal heather', 'ocean depth', 'ochre', 'off white', 'orange', 'orange crush', 'oxford navy', 'pink', 'plum', 'purple', 'putty', 'red', 'red hot chilli', 'royal', 'royal blue', 'safety pink', 'sage', 'sand', 'sapphire', 'sapphire blue', 'silver', 'sky blue', 'slate', 'smoke', 'soft cream', 'soft pink', 'spectra yellow', 'sport grey', 'spring yellow', 'stargazer', 'storm grey', 'sun yellow', 'sunset orange', 'team purple', 'true royal', 'turf green', 'turquoise surf', 'varsity green', 'vintage royal', 'vintage white', 'white', 'white asphalt', 'white black', 'white blue', 'white evergreen', 'white green', 'white navy', 'white neonpink', 'white red', 'white royal']


def sort_product_sizes(sizes):
    
    sizes_in_order = ['newborn', '3-6 months', '6-12 months', '12-18 months', '18-24 months', '1-2 years', '3-4 years', '5-6 years', 'small 6y-8y', '7-8 years', 'medium 9y-10y', '9-11 years', 'large 11y-12y', '12-13 years', '12-14 years', '2xs', 'xs', 's', 'm', 'l', 'xl', '2xl', '3xl', '4xl', '5xl']
    
    sorted_size_list = []
    for i in range(0, len(sizes_in_order)):
        if (sizes_in_order[i] in sizes):
            sorted_size_list.append(sizes_in_order[i])
    return sorted_size_list

# Remove canceled countries, update list here if needed
def prodigi_remove_canceled_countries(countries):

    canceled_countries = {'AC', 'AQ', 'BQ', 'CU', 'CW', 'IR', 'KP', 'SL', 'SS', 'SY', 'TA', 'VE', 'XK', 'ZZ'}
    countries = set(countries)

    clean_list = list(countries - canceled_countries)
    return clean_list