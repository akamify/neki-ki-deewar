export default function Faq() {
  return (
    <section className="section" id="faq">
      <div className="wrap">
        <div className="center">
          <div className="eyebrow">FREQUENTLY ASKED QUESTIONS</div>
          <h2 className="heading">आपके सवाल, हमारे जवाब</h2>
        </div>
        <div className="faq">
          <details open>
            <summary>नेकी की दीवार क्या है?</summary>
            <p>
              यह एक सामाजिक पहल है जो उपयोगी कपड़े, कंबल और जरूरत की सामग्री को
              जरूरतमंद लोगों तक पहुँचाने के प्रयास पर केंद्रित है।
            </p>
          </details>
          <details>
            <summary>क्या पुराने कपड़े दान कर सकते हैं?</summary>
            <p>हाँ, यदि कपड़े साफ, सुरक्षित और पहनने योग्य स्थिति में हों।</p>
          </details>
          <details>
            <summary>क्या घर से कपड़ों की pickup होगी?</summary>
            <p>
              यह स्थानीय संग्रह व्यवस्था और टीम की उपलब्धता पर निर्भर करेगा।
              कृपया संपर्क करके पुष्टि करें।
            </p>
          </details>
          <details>
            <summary>क्या आर्थिक सहयोग किया जा सकता है?</summary>
            <p>
              हाँ, आप Razorpay के सुरक्षित checkout से आर्थिक सहयोग कर सकते हैं।
              भुगतान की पुष्टि के बाद दिखाई गई Payment ID अपने पास रखें।
            </p>
          </details>
          <details>
            <summary>क्या मैं volunteer बन सकता हूँ?</summary>
            <p>
              जी हाँ। फॉर्म भरकर Send enquiry दबाएँ। आपकी जानकारी ABGSS टीम के पास
              सुरक्षित हो जाएगी। इसके बाद चाहें तो WhatsApp पर भी संपर्क कर सकते हैं।
              टीम से उपलब्ध अवसर और आगे की प्रक्रिया की पुष्टि करें।
            </p>
          </details>
        </div>
      </div>
    </section>
  );
}
