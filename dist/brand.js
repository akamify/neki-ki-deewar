(() => {
  const logoMarkup = '<span class="brand-icon"><img src="assets/abgss-logo.png" alt="ABGSS official logo"></span><span>नेकी की दीवार<small>BY ABGSS · BAHRAICH</small></span>';
  document.querySelectorAll('.brand').forEach(el => el.innerHTML = logoMarkup);
  document.querySelector('.top').textContent = 'AKHIL BHARTIYA GRAMODYOG SEVA SANSTHAN · EST. 1985 · BAHRAICH, UTTAR PRADESH';
  document.title = 'नेकी की दीवार | Akhil Bhartiya Gramodyog Seva Sansthan';
  const desc = document.querySelector('meta[name="description"]');
  if (desc) desc.content = 'नेकी की दीवार — Akhil Bhartiya Gramodyog Seva Sansthan (ABGSS), Bahraich की सामुदायिक पहल। कपड़े और आवश्यक वस्तुओं के लिए सहयोग करें।';
  const heroContent = document.querySelector('.hero-content');
  if (heroContent) {
    const label = document.createElement('div'); label.className = 'hero-campaign'; label.textContent = 'NEKI KI DEEWAR · ABGSS INITIATIVE';
    heroContent.insertBefore(label, heroContent.querySelector('.eyebrow'));
    const h = heroContent.querySelector('h1'); if(h) h.innerHTML = 'एक छोटी नेकी,<br>किसी की बड़ी उम्मीद।';
    const p = heroContent.querySelector('p'); if(p) p.textContent = 'कपड़े, कंबल और जरूरी सामान—आपका दिया हुआ सहयोग जरूरतमंद परिवारों तक सम्मान के साथ पहुँचाने की एक पहल। साथ आइए, बदलाव का हिस्सा बनिए।';
  }
  const about = document.querySelector('#about .eyebrow');
  if (about) about.textContent = 'A COMMUNITY CAMPAIGN BY ABGSS';
  const firstPhoto = document.querySelector('#about .photo');
  if (firstPhoto) {firstPhoto.src='assets/abgss-distribution-event.jpg';firstPhoto.alt='नेकी की दीवार कपड़े वितरण अभियान का चित्रात्मक दृश्य';}
  const aboutLead = document.querySelector('#about .lead');
  if (aboutLead) aboutLead.textContent = 'अखिल भारतीय ग्रामोद्योग सेवा संस्थान (ABGSS), बहराइच द्वारा समाज के सहयोग से जरूरतमंद परिवारों तक उपयोगी कपड़े और आवश्यक सामग्री पहुँचाने की मानवीय पहल है नेकी की दीवार।';
  const howPhoto = document.querySelector('#how .photo');
  if (howPhoto) {howPhoto.src='assets/abgss-distribution-hero.jpg';howPhoto.alt='कपड़ों से भरी गाड़ी और वितरण गतिविधि का चित्रात्मक दृश्य';}
  const founderPhoto = document.querySelector('.founder .photo');
  if (founderPhoto) {founderPhoto.src='assets/abgss-community.jpg';founderPhoto.alt='शिव शरण लाल बाजपेयी जी समुदाय के बीच कपड़े प्रदान करते हुए चित्रात्मक दृश्य';}
  const founderLead = document.querySelector('.founder .lead');
  if (founderLead) founderLead.textContent = 'श्री शिव शरण लाल बाजपेयी, संस्थान के सचिव, लंबे समय से ग्रामीण विकास और सामुदायिक सेवा की गतिविधियों से जुड़े हैं। संस्थान की 2023–24 वार्षिक रिपोर्ट में भी उनके नेतृत्व का उल्लेख है।';
  const mission = document.querySelector('#mission');
  if (mission) mission.insertAdjacentHTML('beforebegin', `<section class="abgss-trust" id="credibility"><div class="wrap"><div class="trust-head"><div><div class="eyebrow">REGISTERED ORGANISATION · LOCAL IMPACT</div><h2 class="heading">विश्वास की नींव,<br>चार दशक की सेवा।</h2></div><p class="lead">अखिल भारतीय ग्रामोद्योग सेवा संस्थान 1985 से बहराइच एवं ग्रामीण समुदायों में स्वास्थ्य, पोषण, स्वच्छता, शिक्षा और आजीविका से जुड़े विकास कार्यक्रमों पर कार्यरत रहा है।</p></div><div class="trust-grid"><div class="trust-item"><strong>1985</strong><span>संस्थान के पंजीकरण का वर्ष</span></div><div class="trust-item"><strong>384/85-86</strong><span>सोसाइटी पंजीकरण संख्या (वार्षिक रिपोर्ट अनुसार)</span></div><div class="trust-item"><strong>Bahraich, UP</strong><span>पंजीकृत जिला एवं जमीनी कार्यक्षेत्र</span></div></div><p class="trust-footnote">Source: ABGSS Annual Report 2023–24 and provided NGO Darpan details. Registration/benefit eligibility should be reconfirmed before donation receipts are issued.</p></div></section>`);
  const items = document.querySelector('#items');
  if (items) items.insertAdjacentHTML('afterend', `<section class="story-feature"><div class="wrap story-grid"><div><img src="assets/abgss-collection.jpg" alt="सामाजिक सहयोग अभियान में कपड़ों की बड़ी मात्रा, गाड़ी से उतरते हुए" loading="lazy"><p class="editorial-caption">Campaign illustration based on supplied activity references</p></div><div><span class="story-label">COLLECT · SORT · SHARE</span><h2>आपके घर से,<br>किसी की जरूरत तक।</h2><p>दान किए हुए साफ और उपयोग योग्य वस्त्रों को एकत्रित करने, आवश्यकता के अनुसार अलग रखने और फिर सही स्थान पर पहुँचाने का प्रयास। हर पड़ाव पर मानवीय सम्मान सबसे जरूरी है।</p><a href="#donate" class="btn">Support the Mission ↗</a></div></div></section>`);
  const gallery = document.querySelector('#gallery .gallery');
  if (gallery) gallery.outerHTML = `<div class="new-gallery"><figure><img loading="lazy" src="assets/abgss-distribution-hero.jpg" alt="कपड़ा वितरण अभियान का चित्रात्मक दृश्य"><figcaption>Community clothing support · illustrative scene</figcaption></figure><figure><img loading="lazy" src="assets/real-distribution.jpeg" alt="संस्थान के वास्तविक गतिविधि की तस्वीर"><figcaption>Actual activity photograph supplied by NGO</figcaption></figure><figure><img loading="lazy" src="assets/abgss-community.jpg" alt="बाजपेयी जी सामाजिक सहायता करते हुए चित्रात्मक दृश्य"><figcaption>Community support · illustrative composite</figcaption></figure></div>`;
  const galleryNote = document.querySelector('#gallery .note');
  if(galleryNote) galleryNote.textContent='Gallery includes organizer-provided original photographs and AI-assisted illustrative campaign composites. Illustrations do not document actual events.';
  const donateEyebrow = document.querySelector('#donate .eyebrow');
  if(donateEyebrow) donateEyebrow.textContent='SUPPORT NEKI KI DEEWAR · ABGSS';
  const footerDesc = document.querySelector('.footer-grid>div:first-child p');
  if(footerDesc) footerDesc.innerHTML = 'नेकी की दीवार — अखिल भारतीय ग्रामोद्योग सेवा संस्थान (ABGSS), बहराइच की सामाजिक पहल।<br><span class="brand-note">Established 1985 · Bahraich, Uttar Pradesh</span>';
  const contact = document.querySelector('.footer-grid>div:last-child');
  if(contact) contact.innerHTML = '<h3>GET IN TOUCH</h3><a href="mailto:abgss@rediffmail.com">abgss@rediffmail.com</a><p>Bahraich, Uttar Pradesh, India</p><p>Official payment and pickup details will be shared after verification.</p>';
  const footer = document.querySelector('.footer');
  if(footer) footer.insertAdjacentHTML('beforebegin','<div class="registration-band"><div class="wrap registration-flex"><div><b>ABGSS · अखिल भारतीय ग्रामोद्योग सेवा संस्थान</b><small>Registered in 1985 · Bahraich, Uttar Pradesh · Societies Registration No. 384/85-86</small></div><a href="mailto:abgss@rediffmail.com?subject=ABGSS%20registration%20and%20annual%20report%20request">Request Organisation Documents ↗</a></div></div>');
  document.querySelector('.foot-bottom').textContent = '© 2026 Akhil Bhartiya Gramodyog Seva Sansthan · Neki Ki Deewar · Donation and volunteer integrations pending';
  // Keep all contribution CTAs aimed at the form, including newly inserted campaign links.
  document.querySelectorAll('a[href="#donate"]').forEach(link => link.addEventListener('click', event => {
    const panel=document.getElementById('contribute-form');if(!panel)return;event.preventDefault();
    const navHeight=document.querySelector('.nav')?.getBoundingClientRect().height||72;
    window.scrollTo({top:window.scrollY+panel.getBoundingClientRect().top-navHeight-18,behavior:'smooth'});
    history.replaceState(null,'','#contribute-form');
  }));
})();
