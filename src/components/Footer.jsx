import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      
      <div className="footer-header">
        <h2>Do you want to step in to the<br/>future before others</h2>
        <button className="footer-btn">Request Early Access</button>
      </div>

      
      <div className="footer-content">
        <div className="footer-logo">
          <h3>GPT-3</h3>
          <p>
            Crechterwoord K12 182 DK <br />
            Alknjkcb, All Rights Reserved
          </p>
        </div>

        <div>
          <h4>Links</h4>
          <ul>
            <li>Overons</li>
            <li>Social Media</li>
            <li>Counters</li>
            <li>Contact</li>
          </ul>
        </div>

        <div>
          <h4>Company</h4>
          <ul>
            <li>Terms & Conditions</li>
            <li>Privacy Policy</li>
            <li>Contact</li>
          </ul>
        </div>

        <div>
          <h4>Get in touch</h4>
          <p>Crechterwoord K12 182 DK Alknjkcb</p>
          <p>085-132567</p>
          <p>info@payme.net</p>
        </div>
      </div>

      
      <div className="footer-bottom">
        © 2021 GPT-3. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
