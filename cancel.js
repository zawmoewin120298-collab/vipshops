cat > functions/cancel.js << 'EOF'
export async function onRequest() {
  const html = `
    <!DOCTYPE html>
    <html>
      <head><title>Payment Cancelled</title></head>
      <body style="font-family: sans-serif; text-align: center; padding: 50px;">
        <h1>❌ ငွေပေးချေမှုပယ်ဖျက်လိုက်ပါသည်။</h1>
        <p>ထပ်မံကြိုးစားရန် အက်ပ်ကိုပြန်ဖွင့်ပါ။</p>
        <script>setTimeout(() => window.close(), 3000);</script>
      </body>
    </html>
  `;
  return new Response(html, { headers: { 'Content-Type': 'text/html' } });
}
EOF