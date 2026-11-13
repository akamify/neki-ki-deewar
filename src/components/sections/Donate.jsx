import DonationForm from "../DonationForm";

export default function Donate() {
  return (
    <section className="section dark" id="donate">
      <div className="wrap two">
        <div>
          <div className="eyebrow" style={{ color: "#e0c38e" }}>
            SUPPORT NEKI KI DEEWAR · ABGSS
          </div>
          <h2 className="heading">
            आज आप किसी की
            <br />
            उम्मीद बन सकते हैं।
          </h2>
          <p className="lead">
            कपड़ों के संग्रह, छँटाई, पैकिंग, परिवहन और वितरण जैसी गतिविधियों के
            लिए संसाधनों की जरूरत हो सकती है। आपके आर्थिक सहयोग से इस पहल को आगे
            बढ़ाने में मदद मिल सकती है।
          </p>
          <p style={{ color: "#a9c7b9" }}>
            ✓ सहयोग का सम्मान &nbsp; ✓ स्पष्ट अभियान उद्देश्य &nbsp; ✓ जिम्मेदार
            उपयोग
          </p>
          <div
            style={{ fontSize: "14px", color: "#bdcec2", marginTop: "25px" }}
          >
            अपना सहयोग Razorpay के सुरक्षित checkout से दें। पुष्टि के बाद Payment ID अपने पास रखें।
          </div>
        </div>
        <DonationForm />
      </div>
    </section>
  );
}
