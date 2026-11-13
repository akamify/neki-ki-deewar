export default function About() {
  return (
    <section className="section" id="about">
      <div className="wrap two">
        <div className="photo-block">
          <img
            className="photo contain"
            src="/assets/abgss-distribution-event.jpg"
            alt="नेकी की दीवार कपड़े वितरण अभियान का चित्रात्मक दृश्य"
          />
          <div className="photo-tag">
            <strong>एक पहल</strong>
            <span>जहाँ मदद के साथ सम्मान भी दिया जाता है।</span>
          </div>
        </div>
        <div>
          <div className="eyebrow">A COMMUNITY CAMPAIGN BY ABGSS</div>
          <h2 className="heading">
            नेकी की दीवार
            <br />
            क्या है?
          </h2>
          <p className="lead">
            अखिल भारतीय ग्रामोद्योग सेवा संस्थान (ABGSS), बहराइच द्वारा समाज के
            सहयोग से जरूरतमंद परिवारों तक उपयोगी कपड़े और आवश्यक सामग्री
            पहुँचाने की मानवीय पहल है नेकी की दीवार।
          </p>
          <p className="lead">
            नेकी की दीवार लोगों के सहयोग और जरूरतमंदों की आवश्यकताओं के बीच एक
            पुल बनाने का प्रयास है—ताकि उपयोगी वस्तुएँ सम्मानपूर्वक सही लोगों तक
            पहुँच सकें।
          </p>
          <p className="quote">
            “जो आपके लिए अतिरिक्त है, वह किसी की ज़रूरत हो सकती है।”
          </p>
          <a className="btn line" href="#mission">
            Explore Our Mission ↗
          </a>
        </div>
      </div>
    </section>
  );
}
