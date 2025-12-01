import "./Footer.css";
import { Link } from "react-router-dom";

function Footer() {
    return (
        <div className="Footer">
            <div className="above-hr">
            <div className="useful">
                <h3>Useful Links</h3>
                <div className="listItems-footer">
                    <ul>
                        <li className="items"><Link to="/">Home</Link></li>
                        <li className="items"><Link to="/biletral_relation">Biletral Relations</Link></li>
                        <li className="items"><Link to="/consular_services">Consular Services</Link></li>
                        <li className="items"><Link to="/notarial_services">Notarial Services</Link></li>
                        <li className="items"><Link to="/media">Media</Link></li>
                        <li className="items"><Link to="/education">Eduaction</Link></li>
                        <li className="items"><Link to="/faqs">FAQs</Link></li>
                        <li className="items"><Link to="/contact">Contact Us</Link></li>
                    </ul>
                </div>
            </div>
            <div className="ContactUs">
                <h3>Contact Us</h3>
                <p className="address-footer">
                26, Poorvi Marg, Block F, Vasant Vihar
                </p>
                <p className="address-footer">
                New Delhi-110016, India
                </p>
                <p className="telephone-footer">
                    Telephone: +91 11 4222 2222
                </p>
                <p className="email-footer">
                    Email:sicbodan.uzunov@mfa.gov.mk
                </p>
            </div>
            <div className="policy_support">
                <h3>Policies & Support</h3>
                <ul>
                    <li>Terms & Conditions</li>
                    <li>Privacy Policy</li>
                    <li>Copyright Policy</li>
                    <li>Hyperlinking Process</li>
                    <li>Accessibility Statement</li>
                    <li>FAQs</li>
                </ul>
            </div>
            </div>
            <hr className="hr-footer" />
            <div className="copyright">
                <p>@.2024 Embassy of Republic of North Macedonia,New Delhi,India. All Rights Reserved.</p>
            </div>
        </div>
    );
}

export default Footer;
