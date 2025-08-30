import "./Header.css";

const Header = () => {
  return (
    <header id="home" className="header">
      <div className="header-text">
       
        <h1>
          Let’s Build Something <br />
          amazing with GPT-3 <br />
          OpenAI
        </h1>

        <p>
          Yet bed any for travelling assistance indulgence unpleasing. Not thoughts all
          exercise blessing. Indulgence way everything joy alteration boisterous the
          attachment. Party we years to order allow asked of.
        </p>

        
        <div className="header-action">
          <input type="email" placeholder="Your Email Address" />
          <button>Commencer</button>
        </div>
      </div>

      <div>
        <img src="/hero.png" alt="Hero" />
      </div>
    </header>
  );
};

export default Header;
