import './Footer.css';

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="cta-section">
        <h2 className="cta-title">Wear Something That Stands for More.</h2>
        <div className="cta-buttons">
          <button className="btn-primary">Shop Now</button>
          <button className="btn-secondary" style={{ borderColor: 'var(--bg-primary)', color: 'var(--bg-primary)' }}>Join the Movement</button>
        </div>
      </div>

      <div className="footer-main container">
        <div className="footer-brand">
          <div className="footer-logo">SUI Dhaga Global</div>
          <p className="footer-tagline">Stitched with Strength.</p>
        </div>
        
        <div className="footer-links">
          <div className="link-group">
            <h4>Explore</h4>
            <a href="#story">Our Story</a>
            <a href="#artisans">The Artisans</a>
            <a href="#collection">Collection</a>
          </div>
          <div className="link-group">
            <h4>Contact</h4>
            <a href="mailto:hello@suidhagaglobal.com">hello@suidhagaglobal.com</a>
            <a href="tel:+1234567890">+1 (234) 567-890</a>
            <span>123 Tailor Street, NY 10001</span>
          </div>
          <div className="link-group">
            <h4>Social</h4>
            <a href="#">Instagram</a>
            <a href="#">LinkedIn</a>
            <a href="#">Journal</a>
          </div>
        </div>
      </div>
      
      <div className="footer-bottom container">
        <p>&copy; {new Date().getFullYear()} SUI Dhaga Global. All rights reserved.</p>
        <div className="footer-legal">
          <a href="#">Privacy Policy</a>
          <a href="#">Impact Report</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
