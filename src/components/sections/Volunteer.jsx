import VolunteerForm from '../VolunteerForm';

export default function Volunteer() {
  return (<section className="section tint" id="volunteer">
            <div className="wrap two">
                <div>
                    <div className="eyebrow">GIVE YOUR TIME</div>
                    <h2 className="heading">आपका समय भी<br />एक अनमोल दान है।</h2>
                    <p className="lead">कपड़ों की छँटाई, पैकिंग, संग्रह और जागरूकता गतिविधियों में स्वयंसेवक बनकर इस सामाजिक
                        पहल का हिस्सा बनें।</p>
                    <div className="quote">“कभी थोड़ा समय, कभी कुछ कपड़े—हर सहयोग मायने रखता है।”</div>
                </div>
                <VolunteerForm /></div></section>);
}
