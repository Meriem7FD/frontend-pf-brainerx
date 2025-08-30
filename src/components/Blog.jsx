
import "./blog.css";

const blogPosts = [
  {
    id: 1,
    date: "Sep 26, 2021",
    title: "GPT-3 and Open AI is the future. Let us explore how it is?",
    image: "/logo1.png", 
  },
  {
    id: 2,
    date: "Sep 26, 2021",
    title: "GPT-3 and Open AI is the future. Let us explore how it is?",
    image: "/logo2.png",
  },
  {
    id: 3,
    date: "Sep 26, 2021",
    title: "GPT-3 and Open AI is the future. Let us explore how it is?",
    image: "/logo3.png",
  },
  { 
    id: 4, date: "Sep 26, 2021",
    title: "GPT-3 and Open AI is the future. Let us explore how it is?",
    image: "logo4.png", 
  },
  {
     id: 5, date: "Sep 26, 2021",
     title: "GPT-3 and Open AI is the future. Let us explore how it is?", 
     image: "logo5.png",
     },
];


export default function Blog() {
  return (
    <section className="blog" id="blog">
      <div className="blog-header">
        <h2>
          A lot is happening, <br />
          <span>We are blogging about it.</span>
        </h2>
      </div>

      <div className="blog-grid">
        {blogPosts.map((post, index) => (
          <div
            key={post.id}
            className={`blog-card ${index === 0 ? "blog-card-large" : ""}`}
          >
            <img src={post.image} alt={post.title} />
            <div className="blog-content">
              <p className="date">{post.date}</p>
              <h3>{post.title}</h3>
              <a href="#">Read Full Article</a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
