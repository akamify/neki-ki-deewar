'use client';

import { useEffect, useRef, useState } from 'react';
import { prepareCheckoutViewport } from '../lib/checkout-viewport';

const PENDING_KEY = 'nkd-pending-payment';
let checkoutScript;

function loadCheckout() {
  if (window.Razorpay) return Promise.resolve();
  if (checkoutScript) return checkoutScript;
  checkoutScript = new Promise((resolve, reject) => {
    const script = document.createElement('script');
    const timer = setTimeout(() => fail(), 15000);
    function fail() {
      clearTimeout(timer);
      script.remove();
      checkoutScript = undefined;
      reject(new Error('Payment checkout could not load. Please check your connection and try again.'));
    }
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    script.onload = () => { clearTimeout(timer); if (window.Razorpay) resolve(); else fail(); };
    script.onerror = fail;
    document.head.appendChild(script);
  });
  return checkoutScript;
}

async function postPayment(path, body) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 25000);
  try {
    const response = await fetch(`/api/donations/${path}`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body), signal: controller.signal,
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || 'Unable to complete the payment request.');
    return data;
  } finally {
    clearTimeout(timeout);
  }
}

function rememberPayment(payment) {
  try {
    if (payment) sessionStorage.setItem(PENDING_KEY, JSON.stringify(payment));
    else sessionStorage.removeItem(PENDING_KEY);
  } catch { /* Checkout still works when browser storage is unavailable. */ }
}

export default function DonationForm() {
  const [selectedAmount, setSelectedAmount] = useState(500);
  const [customAmount, setCustomAmount] = useState('');
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const [pending, setPending] = useState(null);
  const [paid, setPaid] = useState(false);
  const inFlight = useRef(false);

  useEffect(() => {
    try {
      const previous = JSON.parse(sessionStorage.getItem(PENDING_KEY));
      if (previous?.razorpay_payment_id && previous?.orderToken) {
        setPending(previous);
        setMessage('पिछले भुगतान की पुष्टि बाकी है। नया भुगतान करने से पहले Check payment status दबाएँ।');
      }
    } catch { rememberPayment(null); }
  }, []);

  useEffect(() => () => { document.body.classList.remove('checkout-open'); }, []);

  async function confirmPayment(payment) {
    setPending(payment);
    rememberPayment(payment);
    setPaid(false);
    setMessage('भुगतान की पुष्टि की जा रही है…');
    try {
      const result = await postPayment('verify', payment);
      if (result.status === 'paid') {
        setPaid(true);
        setPending(null);
        rememberPayment(null);
        setMessage(`धन्यवाद! ₹${(result.amount / 100).toLocaleString('en-IN')} का सहयोग प्राप्त हुआ। Payment ID: ${result.paymentId}`);
      } else {
        setMessage(`भुगतान की पुष्टि अभी बाकी है। कृपया दोबारा भुगतान न करें। Payment ID: ${result.paymentId}`);
      }
    } catch {
      setMessage(`भुगतान की पुष्टि नहीं हो सकी। Check payment status से दोबारा जाँचें या टीम से संपर्क करें। दोबारा भुगतान न करें। Payment ID: ${payment.razorpay_payment_id}`);
    } finally {
      inFlight.current = false;
      setBusy(false);
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (inFlight.current || pending) return;
    const value = customAmount === '' ? String(selectedAmount) : customAmount;
    if (!/^\d+(\.\d{1,2})?$/.test(value)) {
      setMessage('कृपया अधिकतम दो दशमलव अंकों वाली मान्य राशि भरें।');
      return;
    }
    const amount = Math.round(Number(value) * 100);
    if (!Number.isSafeInteger(amount) || amount < 100 || amount > 10_000_000) {
      setMessage('कृपया ₹1 से ₹1,00,000 के बीच की राशि चुनें।');
      return;
    }
    if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
    inFlight.current = true;
    setBusy(true);
    setPaid(false);
    setMessage('सुरक्षित भुगतान खोला जा रहा है…');
    try {
      await loadCheckout();
      const order = await postPayment('orders', { amount });
      let submitted = false;
      const checkout = new window.Razorpay({
        key: order.keyId, order_id: order.orderId, amount: order.amount, currency: order.currency,
        name: 'Neki Ki Deewar · ABGSS', description: 'Neki Ki Deewar contribution',
        image: `${window.location.origin}/assets/abgss-logo.png`,
        theme: { color: '#126b52' },
        handler: response => {
          document.body.classList.remove('checkout-open');
          submitted = true;
          void confirmPayment({ ...response, orderToken: order.orderToken });
        },
        modal: { confirm_close: false, handleback: true, ondismiss: () => {
          document.body.classList.remove('checkout-open');
          if (submitted) return;
          inFlight.current = false;
          setBusy(false);
          setMessage('Checkout बंद किया गया। यदि राशि कटी हो तो नया भुगतान करने से पहले टीम से संपर्क करें।');
        } },
      });
      checkout.on('payment.failed', () => setMessage('भुगतान पूरा नहीं हुआ। Checkout में फिर प्रयास कर सकते हैं। राशि कटने पर पहले टीम से पुष्टि करें।'));
      await prepareCheckoutViewport();
      document.body.classList.add('checkout-open');
      checkout.open();
    } catch (error) {
      document.body.classList.remove('checkout-open');
      inFlight.current = false;
      setBusy(false);
      setMessage(error.name === 'AbortError' ? 'भुगतान सेवा से संपर्क में समय लग रहा है। कृपया थोड़ी देर बाद प्रयास करें।' : error.message || 'Checkout could not open. Please try again.');
    }
  }

  return <div className="donate-panel" id="contribute-form" tabIndex={-1}>
    <div className="micro">CONTRIBUTE TO THE CAUSE</div>
    <h3>अपना सहयोग चुनें</h3>
    <p className="note">कोई भी सहयोग छोटा नहीं होता। अपनी सहयोग राशि चुनें।</p>
    <form onSubmit={handleSubmit} aria-busy={busy}>
      <div className="amounts" role="group" aria-label="Donation amount">
        {[200, 500, 1000].map(amount => <button type="button" disabled={busy || Boolean(pending)} className={`amount${customAmount === '' && selectedAmount === amount ? ' active' : ''}`} aria-pressed={customAmount === '' && selectedAmount === amount} key={amount} onClick={() => { setSelectedAmount(amount); setCustomAmount(''); setMessage(''); setPaid(false); }}>₹{amount.toLocaleString('en-IN')}</button>)}
      </div>
      <label className="amount-label" htmlFor="custom">Other Amount (₹)</label>
      <input id="custom" className="field" type="number" inputMode="decimal" min="1" max="100000" step="0.01" disabled={busy || Boolean(pending)} placeholder="Other Amount (₹)" value={customAmount} onChange={event => { setCustomAmount(event.target.value); setMessage(''); setPaid(false); }} />
      <button type="submit" disabled={busy || Boolean(pending)} className="btn full-width">{busy ? 'Please wait…' : 'Donate securely with Razorpay ↗'}</button>
    </form>
    <p className="note">Secure checkout powered by Razorpay. भुगतान विवरण Razorpay के checkout में भरें।</p>
    <p className="form-status" role="status" aria-live="polite">{message}</p>
    {pending && <button type="button" className="btn full-width" disabled={busy} onClick={() => {
      if (inFlight.current) return;
      inFlight.current = true;
      setBusy(true);
      void confirmPayment(pending);
    }}>Check payment status</button>}
    {paid && <p className="note">कृपया Payment ID अपने पास रखें। सहायता: <a href="mailto:abgss101@gmail.com">abgss101@gmail.com</a></p>}
    <div className="donate-alternative"><a href="#volunteer">Donate clothes instead →</a></div>
  </div>;
}
