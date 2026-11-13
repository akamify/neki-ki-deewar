export default function HowItWorks() {
  return (<section className="section" id="how">
            <div className="wrap">
                <div className="center">
                    <div className="eyebrow">HOW NEKI KI DEEWAR WORKS</div>
                    <h2 className="heading">आपकी मदद कैसे पहुँचती है?</h2>
                    <p className="lead">कपड़े देने से लेकर जरूरतमंद तक पहुँचाने की पूरी प्रक्रिया—सरल, व्यवस्थित और
                        सम्मानजनक।</p>
                </div>
                <div className="steps">
                    <div className="step"><span className="step-no">STEP 01 / DONATE</span>
                        <h3>सहयोग करें</h3>
                        <p>साफ और उपयोग योग्य कपड़े, कंबल या स्वीकृत आवश्यक वस्तुएँ दें।</p>
                    </div>
                    <div className="step"><span className="step-no">STEP 02 / COLLECT</span>
                        <h3>सामग्री एकत्रित</h3>
                        <p>उपलब्ध संग्रह व्यवस्था के अनुसार दान सामग्री प्राप्त की जाती है।</p>
                    </div>
                    <div className="step"><span className="step-no">STEP 03 / SORT</span>
                        <h3>छँटाई और पैकिंग</h3>
                        <p>वस्तुओं की गुणवत्ता, प्रकार और उपयोगिता के अनुसार उन्हें तैयार किया जाता है।</p>
                    </div>
                    <div className="step"><span className="step-no">STEP 04 / SHARE</span>
                        <h3>सम्मानपूर्वक वितरण</h3>
                        <p>आवश्यकता के अनुसार सामग्री जरूरतमंद परिवारों तक पहुँचाने का प्रयास।</p>
                    </div>
                </div>
                <div className="two" style={{"marginTop":"60px","gap":"55px"}}><img className="photo" src="/assets/abgss-distribution-hero.jpg"
                        alt="कपड़ों से भरी गाड़ी और वितरण गतिविधि का चित्रात्मक दृश्य" />
                    <div>
                        <div className="eyebrow">EVERY ITEM HAS VALUE</div>
                        <h3 className="heading">दान सिर्फ वस्तु का नहीं, एक अच्छे भाव का है।</h3>
                        <p className="lead">हर उपयोगी कपड़ा किसी को राहत, सुविधा और आत्मसम्मान दे सकता है। अभियान में सहयोग
                            करते समय वस्तुओं की स्वच्छता और उपयोगिता का ध्यान रखें।</p><a className="btn"
                            href="#contribute-form">Support This Initiative ↗</a>
                    </div>
                </div>
            </div>
        </section>);
}
