cat > functions/success.js << 'EOF'
export async function onRequest() {
  const html = `
    <!DOCTYPE html>
    <html>
      <head><title>Payment Success</title></head>
      <body style="font-family: sans-serif; text-align: center; padding: 50px;">
        <h1>✅ ငွေပေးချေမှုအောင်မြင်ပါသည်။</h1>
        <p>ကျေးဇူးတင်ပါတယ်။ သင့်အကောင့်ကို အဆင့်မြှင့်ပြီးပါပြီ။</p>
        <p>ကျေးဇူးပြုပြီး အက်ပ်ကိုပြန်ဖွင့်ပါ။</p>
        <script>setTimeout(() => window.close(), 3000);</script>
      </body>
    </html>
  `;
  return new Response(html, { headers: { 'Content-Type': 'text/html' } });
}
EOF