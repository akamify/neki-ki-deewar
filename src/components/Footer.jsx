import Brand from './Brand';
export default function Footer() { return (<footer className="footer">
        <div className="wrap">
            <div className="footer-grid">
                <div>
                    <Brand />
                    <p style={{"marginTop":"20px","maxWidth":"290px"}}>नेकी की दीवार — अखिल भारतीय ग्रामोद्योग सेवा संस्थान (ABGSS), बहराइच की सामाजिक पहल।<br /><span className="brand-note">Established 1985 · Bahraich, Uttar Pradesh</span></p>
                </div>
                <div>
                    <h3>EXPLORE</h3><a href="#about">About Initiative</a><a href="#how">How It Works</a><a
                        href="#gallery">Gallery</a>
                </div>
                <div>
                    <h3>GET INVOLVED</h3><a href="#donate">Donate</a><a href="#volunteer">Volunteer</a><a
                        href="#items">What to Donate</a>
                </div>
                <div>
                    <h3>GET IN TOUCH</h3><a href="mailto:abgss101@gmail.com">abgss101@gmail.com</a><p>Bahraich, Uttar Pradesh, India</p><p>Contact the team for pickup and donation assistance.</p>
                </div>
            </div>
            <div className="foot-bottom">© 2026 Akhil Bhartiya Gramodyog Seva Sansthan · Neki Ki Deewar · Payments powered by Razorpay</div>
        </div>
    </footer>); }
