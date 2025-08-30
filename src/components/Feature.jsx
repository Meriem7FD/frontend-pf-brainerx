
import "./feature.css";

const features = [
  {
    title: "Improving end distrusts instantly",
    text: "From they fine john he give of rich he. They age and draw mrs like. Improving end distrusts may instantly was household applauded.",
  },
  {
    title: "Become the tended active",
    text: "Considered sympathize ten uncommonly occasional assistance sufficient not. Letter of on become he tended active enable to.",
  },
  {
    title: "Message or am nothing",
    text: "Led ask possible mistress relation elegance eat likewise debating. By message or am nothing amongst chiefly address.",
  },
  {
    title: "Really boy law county",
    text: "Really boy law county she unable her sister. Feet you off its like like six. Among sex are leave law built now. In built table in an rapid blush.",
  },
];

const Feature = () => {
  return (
    <section id="feature">
    <div className="feature-container">
      <div className="feature-left">
        <h1 className="feature-heading">
          The Future is Now and <br />
          You Just Need To Realize It. <br />
          Step into Future Today & <br />
          Make it Happen.
        </h1>
        <p className="feature-sub">Request Early Access to Get Started</p>
      </div>

      <div className="feature-right">
        {features.map((f, index) => (
          <div key={index} className="feature-item">
            <h2 className="feature-title">{f.title}</h2>
            <p className="feature-text">{f.text}</p>
          </div>
        ))}
      </div>
    </div>
    </section>
  );
};

export default Feature;
