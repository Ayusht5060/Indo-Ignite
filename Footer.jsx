import { Link } from "react-router-dom";
import { Activity, Mail, ArrowUpRight } from "lucide-react";

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">

        <div className="footer-brand">
          <div className="footer-logo">
            <Activity />
            <strong>Indo Ignite</strong>
          </div>

          <p>
            Intelligent machine health monitoring,
            industrial insights and workforce training
            for modern industries.
          </p>
        </div>

        <div>
          <h4>Explore</h4>
          <Link to="/">Home</Link>
          <Link to="/about">About Us</Link>
          <Link to="/product">Our Product</Link>
          <Link to="/customization">Customization</Link>
        </div>

        <div>
          <h4>Resources</h4>
          <Link to="/installation">Installation</Link>
          <Link to="/manuals">User Manuals</Link>
          <Link to="/courses">Employee Academy</Link>
          <Link to="/contact">Support</Link>
        </div>

        <div>
          <h4>Get in touch</h4>
          <p><Mail size={15} /> Contact our team</p>
          <Link to="/contact">
            Send an enquiry <ArrowUpRight size={15} />
          </Link>
        </div>

      </div>

      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} MHM. All rights reserved.</span>
        <span>Industrial Intelligence Platform</span>
      </div>
    </footer>
  );
}

export default Footer;
