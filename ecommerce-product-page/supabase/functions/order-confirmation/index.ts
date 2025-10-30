Deno.serve(async (req) => {
    const corsHeaders = {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type, stripe-signature',
        'Access-Control-Allow-Methods': 'POST, GET, OPTIONS, PUT, DELETE, PATCH',
        'Access-Control-Max-Age': '86400',
        'Access-Control-Allow-Credentials': 'false'
    };

    if (req.method === 'OPTIONS') {
        return new Response(null, { status: 200, headers: corsHeaders });
    }

    try {
        const { paymentIntentId } = await req.json();

        if (!paymentIntentId) {
            throw new Error('Payment intent ID is required');
        }

        // Get environment variables
        const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
        const supabaseUrl = Deno.env.get('SUPABASE_URL');

        if (!serviceRoleKey || !supabaseUrl) {
            throw new Error('Supabase configuration missing');
        }

        console.log('Confirming order for payment intent:', paymentIntentId);

        // Update order status to 'paid'
        const updateOrderResponse = await fetch(`${supabaseUrl}/rest/v1/orders?stripe_payment_intent_id=eq.${paymentIntentId}`, {
            method: 'PATCH',
            headers: {
                'Authorization': `Bearer ${serviceRoleKey}`,
                'apikey': serviceRoleKey,
                'Content-Type': 'application/json',
                'Prefer': 'return=representation'
            },
            body: JSON.stringify({
                status: 'paid',
                updated_at: new Date().toISOString()
            })
        });

        if (!updateOrderResponse.ok) {
            const errorText = await updateOrderResponse.text();
            console.error('Failed to update order status:', errorText);
            throw new Error(`Failed to update order status: ${errorText}`);
        }

        const updatedOrders = await updateOrderResponse.json();
        
        if (updatedOrders.length === 0) {
            throw new Error('Order not found');
        }

        const order = updatedOrders[0];
        console.log('Order status updated to paid:', order.id);

        // Get order items for confirmation
        const orderItemsResponse = await fetch(`${supabaseUrl}/rest/v1/order_items?order_id=eq.${order.id}`, {
            headers: {
                'Authorization': `Bearer ${serviceRoleKey}`,
                'apikey': serviceRoleKey,
                'Content-Type': 'application/json'
            }
        });

        let orderItems = [];
        if (orderItemsResponse.ok) {
            orderItems = await orderItemsResponse.json();
        }

        const result = {
            data: {
                orderId: order.id,
                paymentIntentId: paymentIntentId,
                status: 'confirmed',
                totalAmount: order.total_amount,
                currency: order.currency,
                items: orderItems,
                customerEmail: order.customer_email,
                shippingAddress: order.shipping_address,
                billingAddress: order.billing_address,
                createdAt: order.created_at,
                updatedAt: order.updated_at
            }
        };

        console.log('Order confirmation completed successfully');

        return new Response(JSON.stringify(result), {
            headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        });

    } catch (error) {
        console.error('Order confirmation error:', error);

        const errorResponse = {
            error: {
                code: 'ORDER_CONFIRMATION_FAILED',
                message: error.message,
                timestamp: new Date().toISOString()
            }
        };

        return new Response(JSON.stringify(errorResponse), {
            status: 500,
            headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        });
    }
});