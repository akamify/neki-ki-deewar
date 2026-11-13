export default function Gallery() {
  return (
    <section className="section" id="gallery">
      <div className="wrap">
        <div className="center">
          <div className="eyebrow">MOMENTS THAT MATTER</div>
          <h2 className="heading">नेकी के कुछ सच्चे पल</h2>
          <p className="lead">
            वास्तविक गतिविधियों की तस्वीरें और अभियान के चित्रात्मक दृश्य—सहयोग, सेवा
            और समुदाय की झलक।
          </p>
        </div>
        <div className="new-gallery">
          <figure>
            <img
              loading="lazy"
              src="/assets/abgss-distribution-hero.jpg"
              alt="कपड़ा वितरण अभियान का चित्रात्मक दृश्य"
            />
            <figcaption>
              Community clothing support · illustrative scene
            </figcaption>
          </figure>
          <figure>
            <img
              loading="lazy"
              src="/assets/real-distribution.jpeg"
              alt="संस्थान के वास्तविक गतिविधि की तस्वीर"
            />
            <figcaption>Actual activity photograph supplied by NGO</figcaption>
          </figure>
          <figure>
            <img
              loading="lazy"
              src="/assets/abgss-community.jpg"
              alt="बाजपेयी जी सामाजिक सहायता करते हुए चित्रात्मक दृश्य"
            />
            <figcaption>Community support · illustrative composite</figcaption>
          </figure>
        </div>
        <p className="note center" style={{ marginTop: "15px" }}>
          Gallery includes organizer-provided original photographs and
          AI-assisted illustrative campaign composites. Illustrations do not
          document actual events.
        </p>
      </div>
    </section>
  );
}
