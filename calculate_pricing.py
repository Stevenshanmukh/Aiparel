customer_item = 50
customer_shipping = 10

# Stripe fees
stripe_flat_fee = 0.30
stripe_percentage_fee = 0.029
stripe_international_cross_border_fee = 0.015
stripe_currency_conversion = 0.01

# Our costs
dreamstudio_upscale_flat_fee = 0.8

# Partner/payout fees
monthly_active_account_flat_fee = 2
per_payout_flat_fee = 0.25
per_payout_percentage = 0.0025
per_payout_international_conversion_rate = 0.01
converting_to_partner_other_currency_fee = 0.01

# Configurable minimums
partner_percentage_of_aiparel_fee = 0.25
minimum_profit = 1.00
minimum_partner_payout = 2.00


def calculate_order_pricing(
    item_cost,
    shipping_cost,
    partner_pct=None,
    min_profit=None,
    min_partner_payout=None,
    buyer_country="US",
    buyer_currency="USD",
    partner_country="US",
    partner_currency="USD",
    is_first_payout_this_month=True
):
    """
    Calculate complete order pricing with itemized breakdown.
    
    Returns dictionary with:
    - customer_total: Amount to charge customer in Stripe
    - aiparel_gross: Your gross cut (before fees)
    - aiparel_net: Your net profit (after all fees)
    - partner_payout: Amount partner receives
    - itemized_fees: All fees broken down for MongoDB
    """
    
    # Use global defaults if not provided
    if partner_pct is None:
        partner_pct = partner_percentage_of_aiparel_fee
    if min_profit is None:
        min_profit = minimum_profit
    if min_partner_payout is None:
        min_partner_payout = minimum_partner_payout
    
    # Initialize to avoid UnboundLocalError
    aiparel_from_partner = 0

    # Calculate rates
    stripe_in_rate = stripe_percentage_fee
    if buyer_country != "US":
        stripe_in_rate += stripe_international_cross_border_fee
    if buyer_currency != "USD":
        stripe_in_rate += stripe_currency_conversion
    
    payout_rate = per_payout_percentage
    if partner_country != "US":
        payout_rate += per_payout_international_conversion_rate
    if partner_currency != "USD":
        payout_rate += converting_to_partner_other_currency_fee
    
    # Adjust monthly fee based on whether this is first payout
    monthly_fee = monthly_active_account_flat_fee if is_first_payout_this_month else 0
    
    # CONSTRAINT 1: Your minimum profit
    rhs = (
        min_profit +
        stripe_flat_fee +
        dreamstudio_upscale_flat_fee +
        per_payout_flat_fee +
        monthly_fee +
        (item_cost + shipping_cost) * stripe_in_rate
    )
    
    coefficient = 1 - stripe_in_rate - partner_pct * (1 + payout_rate)
    aiparel_from_profit = rhs / coefficient
    
    if (partner_pct != 0):
        # CONSTRAINT 2: Partner minimum
        aiparel_from_partner = min_partner_payout / partner_pct
    
    # Take maximum to satisfy both
    aiparel_fee = max(aiparel_from_profit, aiparel_from_partner)
    
    # Calculate all amounts
    customer_total = item_cost + shipping_cost + aiparel_fee
    partner_payout = aiparel_fee * partner_pct
    aiparel_application_fee = aiparel_fee - partner_payout  # For Stripe application_fee_amount
    
    # Stripe incoming fees
    stripe_incoming_percentage_fee = customer_total * stripe_in_rate
    stripe_incoming_total = stripe_incoming_percentage_fee + stripe_flat_fee
    
    # Partner payout fees
    payout_percentage_fee = partner_payout * payout_rate
    payout_total_fees = payout_percentage_fee + per_payout_flat_fee + monthly_fee
    
    # Your costs
    total_costs = (
        stripe_incoming_total +
        item_cost +
        shipping_cost +
        dreamstudio_upscale_flat_fee +
        partner_payout +
        payout_total_fees
    )
    
    aiparel_net_profit = customer_total - total_costs
    
    return {
        # What to charge customer in Stripe
        "customer_total": round(customer_total, 2),
        
        # Breakdown for customer
        "customer_breakdown": {
            "item": round(item_cost, 2),
            "shipping": round(shipping_cost, 2),
            "platform_fee": round(aiparel_fee, 2),
        },
        
        # Your amounts
        "aiparel_gross": round(aiparel_fee, 2),  # Before any fees
        "aiparel_application_fee": round(aiparel_application_fee, 2),  # For Stripe application_fee_amount
        "aiparel_net": round(aiparel_net_profit, 2),  # After all fees (your actual profit)
        
        # Partner amount
        "partner_payout": round(partner_payout, 2),
        
        # Complete itemized fees (for MongoDB)
        "fees_breakdown": {
            # Stripe incoming (customer payment processing)
            "stripe_incoming": {
                "percentage_fee": round(stripe_incoming_percentage_fee, 2),
                "flat_fee": round(stripe_flat_fee, 2),
                "total": round(stripe_incoming_total, 2),
                "rate_applied": round(stripe_in_rate * 100, 2),  # as percentage
            },
            
            # Your operational costs
            "operational": {
                "item_cost": round(item_cost, 2),
                "shipping_cost": round(shipping_cost, 2),
                "dreamstudio_upscale": round(dreamstudio_upscale_flat_fee, 2),
                "total": round(item_cost + shipping_cost + dreamstudio_upscale_flat_fee, 2),
            },
            
            # Partner payout fees
            "payout": {
                "percentage_fee": round(payout_percentage_fee, 2),
                "flat_fee": round(per_payout_flat_fee, 2),
                "monthly_account_fee": round(monthly_fee, 2),
                "total": round(payout_total_fees, 2),
                "rate_applied": round(payout_rate * 100, 2),  # as percentage
            },
            
            # Summary
            "total_fees": round(
                stripe_incoming_total +
                payout_total_fees +
                dreamstudio_upscale_flat_fee,
                2
            ),
        },
        
        # Metadata for records
        "metadata": {
            "partner_percentage": round(partner_pct * 100, 2),
            "buyer_country": buyer_country,
            "buyer_currency": buyer_currency,
            "partner_country": partner_country,
            "partner_currency": partner_currency,
            "is_first_payout_this_month": is_first_payout_this_month,
            "binding_constraint": "partner_minimum" if aiparel_from_partner >= aiparel_from_profit else "profit_minimum",
        },
    }



"""
# Test different item and shipping amounts (all worst case scenario)

print("=" * 60)
print("SCENARIO 1: $50 item, $10 shipping")
print("=" * 60)
result = calculate_order_pricing(
    item_cost=50,
    shipping_cost=10,
    buyer_country="IR",
    buyer_currency="IRD",
    partner_country="CA",
    partner_currency="CAD"
)
print(f"Customer Total: ${result['customer_total']}")
print(f"Aiparel Application Fee: ${result['aiparel_application_fee']}")
print(f"Partner Payout: ${result['partner_payout']}")
print(f"Aiparel Net Profit: ${result['aiparel_net']}")
print()

print("=" * 60)
print("SCENARIO 2: $5 item, $5 shipping")
print("=" * 60)
result = calculate_order_pricing(
    item_cost=5,
    shipping_cost=5,
    buyer_country="IR",
    buyer_currency="IRD",
    partner_country="CA",
    partner_currency="CAD"
)
print(f"Customer Total: ${result['customer_total']}")
print(f"Aiparel Application Fee: ${result['aiparel_application_fee']}")
print(f"Partner Payout: ${result['partner_payout']}")
print(f"Aiparel Net Profit: ${result['aiparel_net']}")
print()

print("=" * 60)
print("SCENARIO 3: $200 item, $20 shipping")
print("=" * 60)
result = calculate_order_pricing(
    item_cost=200,
    shipping_cost=20,
    buyer_country="IR",
    buyer_currency="IRD",
    partner_country="CA",
    partner_currency="CAD"
)
print(f"Customer Total: ${result['customer_total']}")
print(f"Aiparel Application Fee: ${result['aiparel_application_fee']}")
print(f"Partner Payout: ${result['partner_payout']}")
print(f"Aiparel Net Profit: ${result['aiparel_net']}")
print()

print("=" * 60)
print("SCENARIO 4: $100 item, $15 shipping")
print("=" * 60)
result = calculate_order_pricing(
    item_cost=100,
    shipping_cost=15,
    buyer_country="IR",
    buyer_currency="IRD",
    partner_country="CA",
    partner_currency="CAD"
)
print(f"Customer Total: ${result['customer_total']}")
print(f"Aiparel Application Fee: ${result['aiparel_application_fee']}")
print(f"Partner Payout: ${result['partner_payout']}")
print(f"Aiparel Net Profit: ${result['aiparel_net']}")
print()

print("=" * 60)
print("SCENARIO 5: $25 item, $8 shipping")
print("=" * 60)
result = calculate_order_pricing(
    item_cost=25,
    shipping_cost=8,
    buyer_country="IR",
    buyer_currency="IRD",
    partner_country="CA",
    partner_currency="CAD"
)
print(f"Customer Total: ${result['customer_total']}")
print(f"Aiparel Application Fee: ${result['aiparel_application_fee']}")
print(f"Partner Payout: ${result['partner_payout']}")
print(f"Aiparel Net Profit: ${result['aiparel_net']}")

"""