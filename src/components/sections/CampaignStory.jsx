export default function CampaignStory() {
  return (
    <section className="story-feature">
      <div className="wrap story-grid">
        <div>
          <img
            src="/assets/abgss-collection.jpg"
            alt="सामाजिक सहयोग अभियान में कपड़ों की बड़ी मात्रा, गाड़ी से उतरते हुए"
            loading="lazy"
          />
          <p className="editorial-caption">
            Campaign illustration based on supplied activity references
          </p>
        </div>
        <div>
          <span className="story-label">COLLECT · SORT · SHARE</span>
          <h2>
            आपके घर से,
            <br />
            किसी की जरूरत तक।
          </h2>
          <p>
            दान किए हुए साफ और उपयोग योग्य वस्त्रों को एकत्रित करने, आवश्यकता के
            अनुसार अलग रखने और फिर सही स्थान पर पहुँचाने का प्रयास। हर पड़ाव पर
            मानवीय सम्मान सबसे जरूरी है।
          </p>
          <a href="#contribute-form" className="btn">
            Support the Mission ↗
          </a>
        </div>
      </div>
    </section>
  );
}
