export default function DonationItems() {
  return (
    <section className="section tint" id="items">
      <div className="wrap">
        <div className="eyebrow">WHAT YOU CAN DONATE</div>
        <h2 className="heading">आप क्या दान कर सकते हैं?</h2>
        <p className="lead">
          छोटी-सी मदद भी किसी की बड़ी जरूरत पूरी कर सकती है। कृपया केवल साफ,
          सुरक्षित और उपयोग योग्य वस्तुएँ दें।
        </p>
        <div className="categories">
          <div className="category">
            <span>👕</span>
            <h3>कपड़े</h3>
            <p>पुरुषों, महिलाओं और बच्चों के पहनने योग्य कपड़े</p>
          </div>
          <div className="category">
            <span>🧣</span>
            <h3>सर्दियों की सामग्री</h3>
            <p>स्वेटर, जैकेट, शॉल और कंबल</p>
          </div>
          <div className="category">
            <span>👟</span>
            <h3>जूते-चप्पल</h3>
            <p>अच्छी हालत में उपयोग योग्य फुटवियर</p>
          </div>
          <div className="category">
            <span>🎒</span>
            <h3>स्कूल सामग्री</h3>
            <p>उपयोगी स्कूल बैग और अन्य स्वीकृत सामग्री</p>
          </div>
        </div>
      </div>
    </section>
  );
}
