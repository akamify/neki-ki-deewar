import Hero from '../components/sections/Hero';
import ValuesStrip from '../components/sections/ValuesStrip';
import About from '../components/sections/About';
import Credibility from '../components/sections/Credibility';
import Mission from '../components/sections/Mission';
import HowItWorks from '../components/sections/HowItWorks';
import DonationItems from '../components/sections/DonationItems';
import CampaignStory from '../components/sections/CampaignStory';
import Founder from '../components/sections/Founder';
import Donate from '../components/sections/Donate';
import Gallery from '../components/sections/Gallery';
import Volunteer from '../components/sections/Volunteer';
import Faq from '../components/sections/Faq';
import CallToAction from '../components/sections/CallToAction';
import Header from '../components/Header';
import Footer from '../components/Footer';
import RegistrationBand from '../components/sections/RegistrationBand';

export default function Home() {
 return <><Header />
   <main id="main-content"><Hero />
   <ValuesStrip />
   <About />
   <Credibility />
   <Mission />
   <HowItWorks />
   <DonationItems />
   <CampaignStory />
   <Founder />
   <Donate />
   <Gallery />
   <Volunteer />
   <Faq />
   <CallToAction />
   </main><RegistrationBand />
   <Footer />
   <nav className="campaign-dock" aria-label="Campaign shortcuts">
      <a href="#mission">Mission</a>
      <a href="#volunteer">Volunteer</a>
      <a className="dock-give" href="#contribute-form"><span aria-hidden="true">♥</span> Donate</a>
    </nav></>;
}