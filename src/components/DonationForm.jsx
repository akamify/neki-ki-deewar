'use client';

import { useEffect, useRef, useState } from 'react';
import { useDonationMinimum } from "../lib/use-donation-minimum";
import { prepareCheckoutViewport } from '../lib/checkout-viewport';

const PENDING_KEY = 'nkd-pending-payment';
const id = 'contribute-form';
const campaignName = 'Neki Ki Deewar';
const amounts = [200, 500, 1000];

const MAX_DONATION_RUPEES = 100_000;
const formatAmount = amount => amount.toLocaleString('en-IN');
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
  const card = useRef(null);
  const details = useRef(null);
  const detailsHeading = useRef(null);
  const [checkoutAmount, setCheckoutAmount] = useState('');
  const [chooseAmount, setChooseAmount] = useState(false);
  const [detailsMessage, setDetailsMessage] = useState('');
  const disabled = busy || Boolean(pending);
  const minimum = useDonationMinimum();
  const presets = amounts.filter(value => value >= minimum);
  if (!presets.length) presets.push(minimum);
  const selectedPreset = selectedAmount >= minimum ? selectedAmount : presets[0];

  useEffect(() => {
    try {
      const previous = JSON.parse(sessionStorage.getItem(PENDING_KEY));
      if (previous?.razorpay_payment_id && previous?.orderToken) {
        setPending(previous);
        setMessage('पिछले भुगतान की पुष्टि बाकी है। नया भुगतान करने से पहले Check payment status दबाएँ।');
        return;
      }
    } catch { rememberPayment(null); }
    if (window.location.hash === '#' + id) openDetails(true);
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

  function openDetails(fromLink) {
    if (inFlight.current || details.current?.open) return;
    if (pending) {
      card.current?.scrollIntoView({ block: 'start', behavior: 'instant' });
      return;
    }
    const value = fromLink ? '' : (customAmount || String(selectedPreset));
    const amount = Math.round(Number(value) * 100);
    if (!fromLink && (!/^\d+(\.\d{1,2})?$/.test(value) ||
      !Number.isSafeInteger(amount) || amount < minimum * 100 || amount > 10_000_000)) {
      setMessage(`कृपया ₹${formatAmount(minimum)} से ₹1,00,000 के बीच की राशि चुनें।`);
      return;
    }
    setMessage('');
    setDetailsMessage('');
    setCheckoutAmount(value);
    setChooseAmount(fromLink);
    details.current?.showModal();
    detailsHeading.current?.focus({ preventScroll: true });
  }

  useEffect(() => {
    function click(event) {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey ||
          event.ctrlKey || event.shiftKey || event.altKey || !(event.target instanceof Element)) return;
      const link = event.target.closest('a[href]');
      if (!link || link.target || link.hasAttribute('download')) return;
      const url = new URL(link.href);
      if (url.origin !== window.location.origin || url.pathname !== window.location.pathname ||
          url.search !== window.location.search || url.hash !== '#' + id) return;
      event.preventDefault();
      setTimeout(() => openDetails(true), 0);
    }
    document.addEventListener('click', click, true);
    return () => document.removeEventListener('click', click, true);
  });

  async function handleSubmit(event) {
    event.preventDefault();
    if (inFlight.current || pending || !details.current?.open) return;
    const amount = Math.round(Number(checkoutAmount) * 100);
    const fields = new FormData(event.currentTarget);
    const donor = {
      name: String(fields.get('donorName') || '').trim(),
      email: String(fields.get('donorEmail') || '').trim(),
      phone: String(fields.get('donorPhone') || '').trim().replace(/[\s().-]/g, ''),
    };
    if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
    inFlight.current = true;
    setBusy(true);
    setPaid(false);
    setDetailsMessage('सुरक्षित भुगतान खोला जा रहा है…');
    try {
      await loadCheckout();
      const order = await postPayment('orders', { amount, donor });
      let submitted = false;
      const checkout = new window.Razorpay({
        key: order.keyId, order_id: order.orderId, amount: order.amount, currency: order.currency,
        name: 'Neki Ki Deewar · ABGSS', description: 'Neki Ki Deewar contribution',
        image: `${window.location.origin}/assets/abgss-logo.png`,
        theme: { color: '#126b52' },
        prefill: { name: donor.name, email: donor.email, ...(donor.phone && { contact: donor.phone }) },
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
      details.current?.close();
      card.current?.scrollIntoView({ block: 'start', behavior: 'instant' });
      document.body.classList.add('checkout-open');
      checkout.open();
    } catch (error) {
      document.body.classList.remove('checkout-open');
      inFlight.current = false;
      setBusy(false);
      const showError = details.current?.open ? setDetailsMessage : setMessage;
      showError(error.name === 'AbortError' ? 'भुगतान सेवा से संपर्क में समय लग रहा है। कृपया थोड़ी देर बाद प्रयास करें।' : error.message || 'Checkout could not open. Please try again.');
    }
  }

  return <><div ref={card} className="donate-panel" id="contribute-form" tabIndex={-1}>
    <div className="micro">CONTRIBUTE TO THE CAUSE</div>
    <h3>अपना सहयोग चुनें</h3>
    <p className="note">कोई भी सहयोग छोटा नहीं होता। अपनी सहयोग राशि चुनें।</p>
    <form onSubmit={event => { event.preventDefault(); openDetails(false); }} aria-busy={busy}>
      <div className="amounts" role="group" aria-label="Donation amount">
        {presets.map(amount => <button type="button" disabled={busy || Boolean(pending)} className={`amount${customAmount === '' && selectedPreset === amount ? ' active' : ''}`} aria-pressed={customAmount === '' && selectedPreset === amount} key={amount} onClick={() => { setSelectedAmount(amount); setCustomAmount(''); setMessage(''); setPaid(false); }}>₹{amount.toLocaleString('en-IN')}</button>)}
      </div>
      <label className="amount-label" htmlFor="custom">Other Amount (₹)</label>
      <input id="custom" className="field" type="number" inputMode="decimal" min={minimum} max="100000" step="0.01" disabled={busy || Boolean(pending)} placeholder={`Minimum ₹${formatAmount(minimum)}`} value={customAmount} onChange={event => { setCustomAmount(event.target.value); setMessage(''); setPaid(false); }} />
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
  </div>
      <dialog
        className="donor-dialog"
        ref={details}
        aria-labelledby={`${id}-donor-title`}
        onCancel={(event) => {
          if (inFlight.current) event.preventDefault();
        }}
      >
        <form onSubmit={handleSubmit} aria-busy={busy}>
          <button
            className="dialog-close"
            type="button"
            aria-label="Close donation form"
            disabled={busy}
            onClick={() => details.current?.close()}
          >
            <span aria-hidden="true">×</span>
          </button>
          <h2 id={`${id}-donor-title`} ref={detailsHeading} tabIndex={-1}>
            Your donation details
          </h2>
          {chooseAmount ? (
            <fieldset className="donor-amount" disabled={disabled}>
              <legend>Choose your amount</legend>
              <div className="donor-presets">
                {presets.map((value) => (
                  <button key={value} type="button" aria-pressed={Number(checkoutAmount) === value}
                    onClick={() => setCheckoutAmount(String(value))}>₹{formatAmount(value)}</button>
                ))}
              </div>
              <label>
                Enter amount (₹)
                <input type="number" inputMode="decimal" min={minimum}
                  max={MAX_DONATION_RUPEES} step="0.01" required
                  placeholder={`Minimum ₹${formatAmount(minimum)}`} value={checkoutAmount}
                  onChange={(event) => setCheckoutAmount(event.target.value)} />
              </label>
            </fieldset>
          ) : (
            <p className="donor-total">
              {campaignName} <strong>₹{formatAmount(Number(checkoutAmount))}</strong>
            </p>
          )}
          <fieldset className="donor-details" disabled={disabled}>
            <label>
              Full name
              <input
                name="donorName"
                autoComplete="name"
                maxLength={100}
                required
              />
            </label>
            <label>
              Email for your receipt
              <input
                name="donorEmail"
                type="email"
                autoComplete="email"
                maxLength={254}
                required
              />
            </label>
            <label>
              <span>WhatsApp number (optional)</span>
              <input
                name="donorPhone"
                type="tel"
                autoComplete="tel"
                maxLength={24}
              />
            </label>
          </fieldset>
          <button
            className="donor-continue"
            type="submit"
            disabled={disabled}
          >
            {busy ? "Opening checkout…" : "Continue to Razorpay"}
            <span aria-hidden="true">→</span>
          </button>
          <p className="payment-status" role="status">
            {detailsMessage}
          </p>
        </form>
      </dialog>
  </>;
}
