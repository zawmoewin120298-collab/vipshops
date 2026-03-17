export async function onRequest(context) {
  const { request, env } = context;
  
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'POST, GET, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  };

  // OPTIONS request
  if (request.method === 'OPTIONS') {
    return new Response(null, { headers });
  }

  // GET request - test အတွက်
  if (request.method === 'GET') {
    return new Response(JSON.stringify({ message: 'API is working' }), {
      headers: { ...headers, 'Content-Type': 'application/json' }
    });
  }

  // POST request
  if (request.method === 'POST') {
    try {
      const { packageType } = await request.json();
      
      let amount;
      let description;
      switch(packageType) {
        case 'month':
          amount = 399;
          description = 'VIP 1 Month';
          break;
        case '6months':
          amount = 1999;
          description = 'VIP 6 Months';
          break;
        case 'year':
          amount = 2999;
          description = 'VIP 1 Year';
          break;
        default:
          return new Response(JSON.stringify({ error: 'Invalid package' }), {
            status: 400,
            headers: { ...headers, 'Content-Type': 'application/json' }
          });
      }

      // Stripe API ကိုခေါ်မယ်
      const formData = new URLSearchParams();
      formData.append('success_url', 'https://vipshops.pages.dev/success');
      formData.append('cancel_url', 'https://vipshops.pages.dev/cancel');
      formData.append('mode', 'payment');
      formData.append('line_items[0][price_data][currency]', 'usd');
      formData.append('line_items[0][price_data][product_data][name]', description);
      formData.append('line_items[0][price_data][unit_amount]', amount);
      formData.append('line_items[0][quantity]', '1');

      const stripeResponse = await fetch('https://api.stripe.com/v1/checkout/sessions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${env.STRIPE_SECRET_KEY}`,
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: formData.toString(),
      });

      const session = await stripeResponse.json();
      
      return new Response(JSON.stringify({ url: session.url }), {
        headers: { ...headers, 'Content-Type': 'application/json' }
      });
      
    } catch (error) {
      return new Response(JSON.stringify({ error: error.message }), {
        status: 500,
        headers: { ...headers, 'Content-Type': 'application/json' }
      });
    }
  }

  return new Response('Method not allowed', { status: 405 });
}