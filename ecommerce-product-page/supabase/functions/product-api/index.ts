Deno.serve(async (req) => {
    const corsHeaders = {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
        'Access-Control-Allow-Methods': 'POST, GET, OPTIONS, PUT, DELETE, PATCH',
        'Access-Control-Max-Age': '86400',
        'Access-Control-Allow-Credentials': 'false'
    };

    if (req.method === 'OPTIONS') {
        return new Response(null, { status: 200, headers: corsHeaders });
    }

    try {
        const url = new URL(req.url);
        const path = url.pathname.split('/').pop();
        const method = req.method;

        const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
        const supabaseUrl = Deno.env.get('SUPABASE_URL');

        if (!serviceRoleKey || !supabaseUrl) {
            throw new Error('Supabase configuration missing');
        }

        // GET /product - get all products
        if (method === 'GET' && path === 'product') {
            const searchParams = url.searchParams;
            const category = searchParams.get('category');
            const brand = searchParams.get('brand');
            const limit = parseInt(searchParams.get('limit') || '20');
            const offset = parseInt(searchParams.get('offset') || '0');

            let query = `${supabaseUrl}/rest/v1/products?select=*&order=created_at.desc&limit=${limit}&offset=${offset}`;
            
            if (category) {
                query += `&category=eq.${category}`;
            }
            if (brand) {
                query += `&brand=eq.${brand}`;
            }

            const response = await fetch(query, {
                headers: {
                    'Authorization': `Bearer ${serviceRoleKey}`,
                    'apikey': serviceRoleKey,
                    'Content-Type': 'application/json'
                }
            });

            if (!response.ok) {
                throw new Error(`Failed to fetch products: ${await response.text()}`);
            }

            const products = await response.json();
            return new Response(JSON.stringify({ data: products }), {
                headers: { ...corsHeaders, 'Content-Type': 'application/json' }
            });
        }

        // GET /product/:id - get single product with reviews
        if (method === 'GET' && path && !isNaN(parseInt(path))) {
            const productId = path;

            // Get product
            const productResponse = await fetch(`${supabaseUrl}/rest/v1/products?id=eq.${productId}`, {
                headers: {
                    'Authorization': `Bearer ${serviceRoleKey}`,
                    'apikey': serviceRoleKey,
                    'Content-Type': 'application/json'
                }
            });

            if (!productResponse.ok) {
                throw new Error(`Failed to fetch product: ${await productResponse.text()}`);
            }

            const products = await productResponse.json();
            if (products.length === 0) {
                return new Response(JSON.stringify({ error: 'Product not found' }), {
                    status: 404,
                    headers: { ...corsHeaders, 'Content-Type': 'application/json' }
                });
            }

            const product = products[0];

            // Get reviews for this product
            const reviewsResponse = await fetch(`${supabaseUrl}/rest/v1/reviews?product_id=eq.${productId}&order=created_at.desc`, {
                headers: {
                    'Authorization': `Bearer ${serviceRoleKey}`,
                    'apikey': serviceRoleKey,
                    'Content-Type': 'application/json'
                }
            });

            let reviews = [];
            if (reviewsResponse.ok) {
                reviews = await reviewsResponse.json();
            }

            // Calculate average rating if reviews exist
            if (reviews.length > 0) {
                const totalRating = reviews.reduce((sum, review) => sum + review.rating, 0);
                product.rating = Math.round((totalRating / reviews.length) * 10) / 10;
                product.reviewCount = reviews.length;
            }

            return new Response(JSON.stringify({ 
                data: { 
                    product, 
                    reviews 
                } 
            }), {
                headers: { ...corsHeaders, 'Content-Type': 'application/json' }
            });
        }

        // POST /product - create new product
        if (method === 'POST' && path === 'product') {
            const { title, description, price, originalPrice, currency, availability, brand, category, specifications, tags, images, variants } = await req.json();

            if (!title || !price) {
                throw new Error('Title and price are required');
            }

            const productData = {
                title,
                description: description || '',
                price: parseFloat(price),
                original_price: originalPrice ? parseFloat(originalPrice) : null,
                currency: currency || 'USD',
                availability: availability || 'in-stock',
                brand: brand || '',
                category: category || '',
                specifications: specifications || {},
                tags: tags || [],
                images: images || [],
                variants: variants || [],
                rating: 0,
                review_count: 0
            };

            const response = await fetch(`${supabaseUrl}/rest/v1/products`, {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${serviceRoleKey}`,
                    'apikey': serviceRoleKey,
                    'Content-Type': 'application/json',
                    'Prefer': 'return=representation'
                },
                body: JSON.stringify(productData)
            });

            if (!response.ok) {
                throw new Error(`Failed to create product: ${await response.text()}`);
            }

            const product = await response.json();
            return new Response(JSON.stringify({ data: product[0] }), {
                headers: { ...corsHeaders, 'Content-Type': 'application/json' }
            });
        }

        // POST /review - add new review
        if (method === 'POST' && path === 'review') {
            const { product_id, user_name, user_avatar, rating, title, content, date, verified } = await req.json();

            if (!product_id || !user_name || !rating || !title || !content) {
                throw new Error('Product ID, user name, rating, title, and content are required');
            }

            if (rating < 1 || rating > 5) {
                throw new Error('Rating must be between 1 and 5');
            }

            const reviewData = {
                product_id,
                user_name,
                user_avatar: user_avatar || null,
                rating: parseInt(rating),
                title,
                content,
                date: date || new Date().toISOString().split('T')[0],
                verified: verified || false,
                helpful: 0
            };

            const response = await fetch(`${supabaseUrl}/rest/v1/reviews`, {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${serviceRoleKey}`,
                    'apikey': serviceRoleKey,
                    'Content-Type': 'application/json',
                    'Prefer': 'return=representation'
                },
                body: JSON.stringify(reviewData)
            });

            if (!response.ok) {
                throw new Error(`Failed to create review: ${await response.text()}`);
            }

            const review = await response.json();
            return new Response(JSON.stringify({ data: review[0] }), {
                headers: { ...corsHeaders, 'Content-Type': 'application/json' }
            });
        }

        // POST /helpful - update review helpful count
        if (method === 'POST' && path === 'helpful') {
            const { review_id } = await req.json();

            if (!review_id) {
                throw new Error('Review ID is required');
            }

            // Get current helpful count
            const currentResponse = await fetch(`${supabaseUrl}/rest/v1/reviews?id=eq.${review_id}&select=helpful`, {
                headers: {
                    'Authorization': `Bearer ${serviceRoleKey}`,
                    'apikey': serviceRoleKey,
                    'Content-Type': 'application/json'
                }
            });

            if (!currentResponse.ok) {
                throw new Error('Failed to fetch review');
            }

            const reviews = await currentResponse.json();
            if (reviews.length === 0) {
                throw new Error('Review not found');
            }

            const currentHelpful = reviews[0].helpful || 0;

            // Update helpful count
            const response = await fetch(`${supabaseUrl}/rest/v1/reviews?id=eq.${review_id}`, {
                method: 'PATCH',
                headers: {
                    'Authorization': `Bearer ${serviceRoleKey}`,
                    'apikey': serviceRoleKey,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ helpful: currentHelpful + 1 })
            });

            if (!response.ok) {
                throw new Error(`Failed to update helpful count: ${await response.text()}`);
            }

            return new Response(JSON.stringify({ data: { helpful: currentHelpful + 1 } }), {
                headers: { ...corsHeaders, 'Content-Type': 'application/json' }
            });
        }

        throw new Error('Invalid endpoint or method');

    } catch (error) {
        console.error('Product API error:', error);

        const errorResponse = {
            error: {
                code: 'PRODUCT_API_ERROR',
                message: error.message
            }
        };

        return new Response(JSON.stringify(errorResponse), {
            status: 500,
            headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        });
    }
});