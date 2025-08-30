
import "./girle.css";


const Girle = () => {
  return (
    <section id="girle">
    <div className="girle-container">
      
      <div className="girle-left">
        <img src="/girle.png" alt="VR Girl" className="girle-image" />
        <div className="girle-badge">
          <span className="girle-icon">💬</span>
          <span className="girle-text">My Apps</span>
        </div>
      </div>

      
      <div className="girle-right">
        <p className="girle-sub">Request Early Access to Get Started</p>
        <h1 className="girle-heading">
          The possibilities are <br /> beyond your imagination
        </h1>
        <p className="girle-description">
          Yet bed any for travelling assistance indulgence unpleasing. Not<br/>
          thoughts all exercise blessing. Indulgence way everything joy<br/>
          alteration boisterous the attachment. Party we years to order allow<br/>
          asked of.
        </p>
        <p className="girle-cta">Request Early Access to Get Started</p>
      </div>
    </div>
    </section>
  );
};

export default Girle;
